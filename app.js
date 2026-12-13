/* Rayan Shahzad portfolio: room scene, laptop desktop, apps. */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const room = $("#room"), stage = $("#stage"), scene = $("#scene"), hint = $("#hint");
  const computer = $("#computer"), screen = $("#screen"), desktop = $("#desktop"), dock = $("#dock");
  const tip = $("#tip");

  /* ---------------- sound ---------------- */
  let soundOn = localStorage.getItem("sound") === "on";
  let actx = null;
  const soundBtn = $("#soundBtn");
  function paintSound() { soundBtn.textContent = soundOn ? "Sound on" : "Sound off"; soundBtn.setAttribute("aria-pressed", soundOn); }
  paintSound();
  soundBtn.addEventListener("click", () => { soundOn = !soundOn; localStorage.setItem("sound", soundOn ? "on" : "off"); paintSound(); blip(880, .06); });
  function tone(f1, f2, dur, type = "sine", vol = .05) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + .02);
    } catch (_) { /* audio unavailable */ }
  }
  const blip = (f = 660, d = .05) => tone(f, f * 1.01, d, "sine", .05);
  const whoosh = (up = true) => tone(up ? 180 : 700, up ? 700 : 180, .5, "triangle", .035);

  /* ---------------- room scene ---------------- */
  function fitScene() {
    const r = stage.getBoundingClientRect();
    const portrait = r.width / r.height < 1.05;
    scene.setAttribute("viewBox", portrait ? "140 190 950 350" : "90 150 1020 440");
    if (r.width < 760) hint.textContent = "Tap the laptop";
  }
  fitScene();
  addEventListener("resize", () => { if (!inComputer) fitScene(); });

  const actions = {
    "o-laptop": () => enterComputer(true),
    "o-window": () => { scene.classList.toggle("is-night"); blip(scene.classList.contains("is-night") ? 440 : 880, .12); },
    "o-lamp": () => { scene.classList.toggle("lamp-on"); blip(1200, .03); },
    "o-mug": (el) => replay(el, "sip", 900, () => tone(300, 200, .2, "sine", .04)),
    "o-plant": (el) => { el.classList.toggle("grow"); blip(520, .1); },
    "o-bed": (el) => replay(el, "sleep", 2900, () => tone(400, 200, .6, "sine", .03)),
    "o-shelf": () => { const r = $(".runner", scene); r.classList.add("spin"); tone(200, 900, .9, "sawtooth", .015); clearTimeout(r._t); r._t = setTimeout(() => r.classList.remove("spin"), 2200); },
    "o-me": (el) => replay(el, "talk", 2600, () => blip(760, .08)),
  };
  function replay(el, cls, ms, sfx) {
    el.classList.remove(cls); void el.getBBox?.(); el.classList.add(cls); sfx && sfx();
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove(cls), ms);
  }
  $$(".obj", scene).forEach((el) => {
    const run = () => actions[el.id]?.(el);
    el.addEventListener("click", run);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(); } });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      tip.textContent = el.dataset.tip; tip.style.left = e.clientX - r.left + "px"; tip.style.top = e.clientY - r.top + "px";
      tip.classList.add("on");
    });
    el.addEventListener("pointerleave", () => tip.classList.remove("on"));
  });

  /* ---------------- room <-> computer ---------------- */
  let inComputer = false, booted = false;

  function enterComputer(animate) {
    if (inComputer) return;
    inComputer = true;
    tip.classList.remove("on");
    if (location.hash !== "#computer" && !/^#(note|app)=/.test(location.hash)) history.pushState(null, "", "#computer");
    const show = () => {
      room.classList.add("fade");
      computer.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => computer.classList.add("in")));
      setTimeout(() => { screen.classList.add("on"); boot(); }, animate ? 350 : 0);
    };
    if (!animate) { show(); return; }
    whoosh(true);
    const s = $("#laptopScreen").getBoundingClientRect(), st = stage.getBoundingClientRect();
    const cx = s.left + s.width / 2 - st.left, cy = s.top + s.height / 2 - st.top;
    const k = Math.min(st.width * .92 / s.width, st.height * .8 / s.height);
    scene.classList.add("zooming");
    scene.style.transformOrigin = `${cx}px ${cy}px`;
    scene.style.transform = `translate(${st.width / 2 - cx}px, ${st.height / 2 - cy}px) scale(${k})`;
    hint.style.opacity = 0;
    setTimeout(show, 850);
  }

  function exitComputer() {
    if (!inComputer) return;
    inComputer = false;
    whoosh(false);
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
    computer.classList.remove("in");
    screen.classList.remove("on");
    setTimeout(() => {
      computer.hidden = true;
      room.classList.remove("fade");
      fitScene();
      requestAnimationFrame(() => { scene.style.transform = ""; hint.style.opacity = ""; setTimeout(() => scene.classList.remove("zooming"), 1100); });
    }, 450);
  }
  $("#backBtn").addEventListener("click", exitComputer);

  function boot() {
    const deep = parseHash();
    if (deep.note) { openNote(deep.note); }
    else if (deep.app) { openApp(deep.app); }
    else if (!booted) { openNote("about"); }
    if (!booted) setTimeout(showToast, 2200);
    booted = true;
  }

  /* little "Ask me anything" notification, once per visit */
  function showToast() {
    if (!inComputer || wins.has("ai")) return;
    const t = h(`<button type="button" class="toast" aria-label="Open Ask Rayan">
      <span class="ic ic-ai">${ICONS.ai}</span>
      <span class="toast-t"><b>Ask Rayan</b><span>Ask me anything.</span></span><span class="toast-now">now</span></button>`);
    t.addEventListener("click", () => { t.remove(); openApp("ai"); });
    screen.append(t);
    blip(1040, .06);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 400); }, 6500);
  }
  function parseHash() {
    const m = location.hash.match(/^#(note|app)=([\w-]+)/);
    return m ? { [m[1]]: m[2] } : {};
  }
  addEventListener("popstate", () => {
    if (location.hash) { if (!inComputer) enterComputer(false); else boot(); }
    else exitComputer();
  });

  /* ---------------- clock ---------------- */
  function tick() {
    const d = new Date();
    const day = d.toLocaleDateString("en-US", { weekday: "short" });
    const t = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace("AM", "a.m.").replace("PM", "p.m.");
    $("#clock").textContent = `${day} ${t}`;
  }
  tick(); setInterval(tick, 15000);

  /* ---------------- window manager ---------------- */
  let zTop = 10;
  const wins = new Map(); // appId -> element

  function desktopSize() { return { W: desktop.clientWidth, H: desktop.clientHeight }; }

  function createWindow(id, { title, w, h: hh, x, y, body, onClose, cls = "" }) {
    if (wins.has(id)) { const el = wins.get(id); restore(el); focus(el); return el; }
    const el = h(`
      <section class="win ${cls}" role="dialog" aria-label="${esc(title)}">
        <div class="titlebar">
          <div class="lights"><span class="r" title="Close" data-act="close"></span><span class="y" title="Minimize" data-act="min"></span><span class="g" title="Zoom" data-act="max"></span></div>
          <span class="wt">${esc(title)}</span>
        </div>
        <div class="win-body"></div>
        <div class="resize" aria-hidden="true"></div>
      </section>`);
    el.dataset.win = id;
    el._onClose = onClose;
    el._spec = { w, h: hh, x, y };
    place(el);
    $(".win-body", el).append(body);
    desktop.append(el);
    wins.set(id, el);
    focus(el);
    makeDraggable(el);
    el.addEventListener("pointerdown", () => focus(el));
    $(".lights", el).addEventListener("click", (e) => {
      const act = e.target.dataset.act;
      if (act === "close") closeWindow(id);
      if (act === "min") minimize(el);
      if (act === "max") el.classList.toggle("max");
    });
    $(".titlebar", el).addEventListener("dblclick", (e) => { if (!e.target.dataset.act) el.classList.toggle("max"); });
    paintDock();
    blip(720, .04);
    return el;
  }

  /* size a window from its spec (fractions of the desktop), unless the visitor moved it */
  function place(el) {
    if (el._touched) return;
    const { w, h: hh, x, y } = el._spec;
    const { W, H } = desktopSize();
    const usableH = Math.max(200, H - 70);
    const ww = Math.round(Math.max(280, Math.min(W * w.f, w.max || 9999, W - 16)));
    const wh = Math.round(Math.max(200, Math.min(usableH * hh.f, hh.max || 9999)));
    el.style.width = ww + "px"; el.style.height = wh + "px";
    el.style.left = Math.round(Math.max(8, Math.min(W - ww - 8, W * x))) + "px";
    el.style.top = Math.round(Math.max(6, Math.min(usableH - wh, usableH * y))) + "px";
  }
  addEventListener("resize", () => wins.forEach(place));

  function focus(el) {
    if (el.classList.contains("focused") && +el.style.zIndex === zTop) return;
    $$(".win.focused", desktop).forEach((w) => w.classList.remove("focused"));
    el.classList.add("focused");
    el.style.zIndex = ++zTop;
  }
  function minimize(el) {
    el.classList.add("min");
    setTimeout(() => { el.hidden = true; el.classList.remove("min"); }, 300);
  }
  function restore(el) { el.hidden = false; }
  function closeWindow(id) {
    const el = wins.get(id); if (!el) return;
    wins.delete(id);
    el._onClose?.();
    el.classList.add("closing");
    setTimeout(() => el.remove(), 200);
    paintDock();
  }

  function makeDraggable(el) {
    const bar = $(".titlebar", el), grip = $(".resize", el);
    let sx, sy, ox, oy, mode = null;
    const down = (m) => (e) => {
      if (e.target.dataset.act || el.classList.contains("max")) return;
      mode = m; sx = e.clientX; sy = e.clientY; el._touched = true;
      ox = m === "move" ? el.offsetLeft : el.offsetWidth;
      oy = m === "move" ? el.offsetTop : el.offsetHeight;
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!mode) return;
      const { W, H } = desktopSize();
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (mode === "move") {
        el.style.left = Math.max(-el.offsetWidth + 90, Math.min(W - 90, ox + dx)) + "px";
        el.style.top = Math.max(0, Math.min(H - 40, oy + dy)) + "px";
      } else {
        el.style.width = Math.max(280, ox + dx) + "px";
        el.style.height = Math.max(200, oy + dy) + "px";
      }
    };
    const up = () => { mode = null; };
    [bar, grip].forEach((t, i) => {
      t.addEventListener("pointerdown", down(i ? "size" : "move"));
      t.addEventListener("pointermove", move);
      t.addEventListener("pointerup", up);
      t.addEventListener("pointercancel", up);
    });
  }

  /* ---------------- icons ---------------- */
  const ICONS = {
    notes: `<svg viewBox="0 0 24 24" fill="none" stroke="#b9b9b9" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h16M4 11h16M4 16h11"/></svg>`,
    reel: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.2v5.6l4.8-2.8z" fill="#fff"/></svg>`,
    interests: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"><ellipse cx="14.5" cy="8.5" rx="5" ry="6" transform="rotate(40 14.5 8.5)"/><path d="M11 13l-6.5 7"/><path d="M12 5l5 6M10.5 8l4.5 5M14 3.8l4.5 4.8" stroke-width=".8" opacity=".7"/><circle cx="6" cy="6" r="1.6" fill="#fff" stroke="none"/></svg>`,
    resume: `<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4"/><path d="M9 11h6M9 14h6M9 17h4"/></svg>`,
    linkedin: `in`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="5" r="2.4"/><path d="M11 7.5v7.5M11 15l-3 6M11 15l3 6M11 10l-4 3M11 10l4-4 1.5-2.5"/><path d="M18 3.5l1 1.2M19.5 7h1.4M19 9.8l1.1.8" stroke-width="1.2"/></svg>`,
  };

  /* ---------------- apps ---------------- */
  const APPS = [
    { id: "notes", name: "Notes", open: () => openNote() },
    { id: "interests", name: "Interests", open: openInterests },
    { id: "reel", name: "Reel", open: openReel },
    { id: "linkedin", name: "LinkedIn", open: openLinkedIn },
    { id: "mail", name: "Mail", open: openMail },
    { id: "ai", name: "Ask Rayan", open: openAI },
    { id: "resume", name: "Resume", open: openResume, hidden: true },
  ];
  function openApp(id) {
    const app = APPS.find((a) => a.id === id); if (!app) return;
    const item = $(`.dock-item[data-app="${id}"]`, dock);
    if (item && !wins.has(id)) { item.classList.remove("bounce"); void item.offsetWidth; item.classList.add("bounce"); }
    app.open();
  }
  APPS.filter((a) => !a.hidden).forEach((a) => {
    const b = h(`<button type="button" class="dock-item" data-app="${a.id}" aria-label="${a.name}">
      <span class="ic ic-${a.id}">${ICONS[a.id]}</span><span class="lbl">${a.name}</span><span class="dot"></span></button>`);
    b.addEventListener("click", () => openApp(a.id));
    dock.append(b);
  });
  function paintDock() { $$(".dock-item", dock).forEach((d) => d.classList.toggle("open", wins.has(d.dataset.app))); }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-note],[data-app],[data-open-note],[data-open-app]");
    if (!t || t.classList.contains("dock-item") || t.classList.contains("win") || !computer.contains(t)) return;
    e.preventDefault();
    const note = t.dataset.note || t.dataset.openNote, app = t.dataset.app || t.dataset.openApp;
    if (note) openNote(note); else if (app) openApp(app);
  });

  /* ---------------- Notes ---------------- */
  let notesApi = null;
  function openNote(noteId) {
    if (!wins.has("notes")) {
      const body = h(`<div class="notes">
        <div class="notes-toolbar">
          <button class="tb keep" data-tb="side" title="Toggle sidebar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M6 2.5v11"/></svg></button>
          <button class="tb" title="List"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M5.5 4h8M5.5 8h8M5.5 12h8"/><circle cx="2.5" cy="4" r=".6"/><circle cx="2.5" cy="8" r=".6"/><circle cx="2.5" cy="12" r=".6"/></svg></button>
          <button class="tb" title="Gallery"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg></button>
          <button class="tb" data-tb="share" title="Copy link to this note"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2.5h4.5V7M13.5 2.5L7 9M12 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"/></svg></button>
          <span class="tb-gap"></span>
          <label class="search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input type="search" placeholder="Search" aria-label="Search notes" /></label>
        </div>
        <aside class="notes-side" aria-label="Notes list"></aside>
        <div class="notes-body"><div class="note-date"></div><article class="note"></article></div>
      </div>`);
      createWindow("notes", { title: "Notes", w: { f: .66, max: 860 }, h: { f: .9, max: 580 }, x: .05, y: .04, body, onClose: () => (notesApi = null) });
      notesApi = buildNotes(body);
    } else { const el = wins.get("notes"); restore(el); focus(el); }
    notesApi.select(noteId || notesApi.current || "about");
  }

  function noteDate(n) {
    const d = new Date();
    if (n.daysAgo) d.setDate(d.getDate() - n.daysAgo);
    const date = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    return `${date} at ${n.time || "8:15 PM"}`;
  }
  function listLabel(n) {
    if (!n.daysAgo) return n.time;
    if (n.daysAgo === 1) return "Yesterday";
    const d = new Date(); d.setDate(d.getDate() - n.daysAgo);
    return d.toLocaleDateString("en-US", { weekday: "long" });
  }

  function buildNotes(root) {
    const side = $(".notes-side", root), noteEl = $(".note", root), dateEl = $(".note-date", root), bodyEl = $(".notes-body", root);
    const input = $("input", root);
    const text = Object.fromEntries(NOTES.map((n) => [n.id, h(`<div>${n.html}</div>`).textContent.toLowerCase()]));
    const api = { current: null };
    const pin = `<svg class="pin" viewBox="0 0 10 10" fill="currentColor"><path d="M3 1h4l-.6 3 1.6 1.6H2L3.6 4z"/><path d="M5 5.6V9.5" stroke="currentColor" stroke-width=".9"/></svg>`;

    function renderList(q = "") {
      q = q.trim().toLowerCase();
      const match = NOTES.filter((n) => !q || n.title.toLowerCase().includes(q) || text[n.id].includes(q));
      const groups = [["Pinned", match.filter((n) => n.pinned)], ...[...new Set(match.filter((n) => !n.pinned).map((n) => n.group))].map((g) => [g, match.filter((n) => !n.pinned && n.group === g)])];
      side.innerHTML = groups.filter(([, l]) => l.length).map(([g, l]) => `<div class="side-h">${g}</div>` + l.map((n) =>
        `<button class="nitem${n.id === api.current ? " active" : ""}" data-id="${n.id}">${n.pinned ? pin : ""}<b>${esc(n.title)}</b><span><em>${listLabel(n)}</em>${esc(n.preview)}</span></button>`).join("")).join("")
        || `<div class="side-h">No results</div>`;
    }
    side.addEventListener("click", (e) => { const b = e.target.closest(".nitem"); if (b) { api.select(b.dataset.id); blip(900, .025); } });
    input.addEventListener("input", () => renderList(input.value));
    $('[data-tb="side"]', root).addEventListener("click", () => root.classList.toggle("nosb"));
    $('[data-tb="share"]', root).addEventListener("click", async (e) => {
      const url = location.origin + location.pathname + "#note=" + api.current;
      try { await navigator.clipboard.writeText(url); e.currentTarget.title = "Link copied"; blip(1000, .08); } catch (_) { prompt("Link to this note:", url); }
    });

    api.select = (id) => {
      const n = NOTES.find((x) => x.id === id) || NOTES[0];
      api.current = n.id;
      dateEl.textContent = noteDate(n);
      noteEl.innerHTML = n.html;
      noteEl.style.animation = "none"; void noteEl.offsetWidth; noteEl.style.animation = "";
      bodyEl.scrollTop = 0;
      renderList(input.value);
    };
    renderList();
    return api;
  }

  /* ---------------- Reel ---------------- */
  function openReel() {
    const body = h(`<div class="reel"><video src="${SITE.reel}" poster="${SITE.reelPoster}" controls playsinline loop autoplay muted preload="metadata"></video></div>`);
    const { H } = desktopSize();
    const hh = Math.min((H - 70) * .94, 720), ww = Math.round((hh - 34) * 9 / 16);
    const { W } = desktopSize();
    createWindow("reel", { title: "Portfolio Reel.mp4", w: { f: ww / W }, h: { f: hh / (H - 70) }, x: .6, y: .02, body, onClose: () => $("video", body).pause() });
  }

  /* ---------------- Resume ---------------- */
  function openResume() {
    const file = SITE.resume.split("/").pop();
    const body = h(`<div class="pdf">
      <div class="pdf-bar"><span>${esc(file)}</span><span><a href="${SITE.resume}" target="_blank" rel="noopener">Open</a> <a href="${SITE.resume}" download>Download</a></span></div>
      <iframe src="${SITE.resume}#view=FitH&toolbar=0" title="Resume"></iframe></div>`);
    createWindow("resume", { title: "Preview: Resume", w: { f: .56, max: 760 }, h: { f: .96 }, x: .22, y: .02, body });
  }

  /* ---------------- Mail ---------------- */
  function openMail() {
    const body = h(`<form class="mail">
      <div class="mail-row"><label>To:</label><input value="${esc(SITE.name)} <${esc(SITE.email)}>" readonly /></div>
      <div class="mail-row"><label>Subject:</label><input name="s" value="Hi Rayan" /></div>
      <textarea name="b" aria-label="Message" placeholder="Write a message...">Hi Rayan,

I came across your portfolio and wanted to say hello.

</textarea>
      <div class="mail-actions"><span class="mail-note">Opens in your email app</span><button class="send" type="submit">Send</button></div>
    </form>`);
    body.addEventListener("submit", (e) => {
      e.preventDefault();
      const s = encodeURIComponent(body.s.value), b = encodeURIComponent(body.b.value);
      location.href = `mailto:${SITE.email}?subject=${s}&body=${b}`;
    });
    createWindow("mail", { title: "New Message", w: { f: .5, max: 620 }, h: { f: .7, max: 460 }, x: .28, y: .08, body });
    setTimeout(() => { const t = body.b; t.focus(); t.setSelectionRange(t.value.length, t.value.length); }, 50);
  }

  /* ---------------- Ask Rayan (scripted) ---------------- */
  function openAI() {
    const body = h(`<div class="ai">
      <div class="ai-log">
        <div class="ai-hero">
          <div class="ic ic-ai">${ICONS.ai}</div>
          <h3>Ask Rayan anything</h3>
          <p>${esc(AI.intro)}</p>
          <div class="chips">${AI.suggestions.map((s) => `<button type="button" class="chip">${esc(s)}</button>`).join("")}</div>
        </div>
      </div>
      <form class="ai-form"><input placeholder="Ask about my work, projects, background..." aria-label="Your question" maxlength="200" /><button type="submit" aria-label="Send"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5"/></svg></button></form>
    </div>`);
    const log = $(".ai-log", body), input = $("input", body);
    const ask = (q) => {
      q = q.trim(); if (!q) return;
      $(".ai-hero", log)?.remove();
      log.append(h(`<div class="msg me">${esc(q)}</div>`));
      const typing = h(`<div class="msg bot typing"><span></span><span></span><span></span></div>`);
      log.append(typing); log.scrollTop = log.scrollHeight;
      blip(980, .04);
      setTimeout(() => {
        typing.replaceWith(h(`<div class="msg bot">${answer(q)}</div>`));
        log.scrollTop = log.scrollHeight; blip(620, .06);
      }, 550 + Math.random() * 500);
    };
    $(".chips", body).addEventListener("click", (e) => { if (e.target.classList.contains("chip")) ask(e.target.textContent); });
    const send = () => { ask(input.value); input.value = ""; };
    $("form", body).addEventListener("submit", (e) => { e.preventDefault(); send(); });
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); send(); } });
    createWindow("ai", { title: "Ask Rayan", w: { f: .46, max: 560 }, h: { f: .9, max: 620 }, x: .3, y: .04, body });
    setTimeout(() => input.focus(), 50);
  }
  function answer(q) {
    const s = q.toLowerCase();
    let best = null, score = 0;
    for (const item of AI.answers) {
      let n = 0;
      for (const k of item.k) {
        const hit = k.length > 3 || k.includes(" ") ? s.includes(k) : new RegExp(`\\b${k}\\b`).test(s);
        if (hit) n += k.length > 3 ? 2 : 1;
      }
      if (n > score) { score = n; best = item; }
    }
    return best ? best.a : AI.fallback;
  }

  /* ---------------- Interests ---------------- */
  const LINE_ICONS = {
    squash: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><ellipse cx="19" cy="11" rx="6.5" ry="8" transform="rotate(40 19 11)"/><path d="M14.5 17.5L6 27"/><circle cx="8" cy="8" r="2"/></svg>`,
    quiz: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 11a5 5 0 1 1 7 4.6c-1.3.6-2 1.6-2 3V20"/><circle cx="16" cy="25" r=".9" fill="currentColor"/></svg>`,
    chip: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="9" y="9" width="14" height="14" rx="2"/><rect x="13" y="13" width="6" height="6"/><path d="M13 9V5M19 9V5M13 27v-4M19 27v-4M9 13H5M9 19H5M27 13h-4M27 19h-4"/></svg>`,
    plane: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l24-9-6 16-5-6-6 4 1-6z"/><path d="M17 19l11-10"/></svg>`,
  };
  function openInterests() {
    const I = INTERESTS;
    const count = I.travel.reduce((n, c) => n + c.places.length, 0);
    const body = h(`<div class="interests">
      <h2>${esc(I.title)}</h2>
      <ul class="int-list">
        ${I.items.map((it) => `<li><span class="int-ic">${LINE_ICONS[it.icon] || ""}</span><span><b>${esc(it.name)}</b><i>${esc(it.text)}</i></span></li>`).join("")}
        <li><span class="int-ic">${LINE_ICONS.plane}</span><span><b>Travel</b><i>${count} places so far.</i></span></li>
      </ul>
      ${I.travel.map((c) => `<div class="trip"><h4>${esc(c.country)}</h4><div class="tags">${c.places.map((p) => `<span>${esc(p)}</span>`).join("")}</div></div>`).join("")}
    </div>`);
    createWindow("interests", { title: "Interests", w: { f: .44, max: 520 }, h: { f: .9, max: 600 }, x: .3, y: .04, body });
  }

  /* ---------------- LinkedIn-style profile ---------------- */
  function openLinkedIn() {
    const initials = SITE.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
    const avatar = SITE.photo ? `<img src="${SITE.photo}" alt="${esc(SITE.name)}" />` : `<span>${esc(initials)}</span>`;
    const banner = SITE.banner ? `style="background-image:url('${SITE.banner}')"` : "";
    const body = h(`<div class="li">
      <section class="li-card">
        <div class="li-banner" ${banner}></div>
        <div class="li-avatar">${avatar}</div>
        <div class="li-main">
          <h2>${esc(SITE.name)}</h2>
          <p class="li-head">${esc(SITE.headline)}</p>
          <p class="li-loc">${esc(SITE.location)} · <a href="#" data-open-app="mail">Contact info</a></p>
          <div class="li-org"><img src="assets/logos/kaust.png" alt="" /><b>King Abdullah University of Science and Technology</b></div>
          <div class="li-btns">
            <a class="li-btn solid" href="${SITE.linkedin}" target="_blank" rel="noopener">Connect</a>
            <a class="li-btn" href="#" data-open-app="mail">Message</a>
          </div>
        </div>
      </section>
      <section class="li-card li-cta">
        <h3>Let's connect.</h3>
        <p>KAUST grad, ex BAT, building Elexint. Happy to talk.</p>
        <a class="li-btn solid" href="${SITE.linkedin}" target="_blank" rel="noopener">Connect on LinkedIn</a>
        <a class="li-link" href="#" data-open-app="resume">View resume</a>
      </section>
    </div>`);
    createWindow("linkedin", { title: `${SITE.name} · LinkedIn`, w: { f: .56, max: 640 }, h: { f: .94, max: 640 }, x: .2, y: .03, body });
  }

  /* ---------------- keyboard ---------------- */
  addEventListener("keydown", (e) => {
    if (!inComputer || e.key !== "Escape") return;
    const f = $(".win.focused", desktop);
    if (f && !f.contains(document.activeElement)) closeWindow(f.dataset.win);
  });

  /* ---------------- moving wallpaper ----------------
     Slow desert dunes; the sky follows the visitor's local time. */
  (function wallpaper() {
    const cv = $("#wallpaper"); if (!cv) return;
    const ctx = cv.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const RES = 1 / 3; // draw small, let CSS upscale: soft and cheap
    let W = 0, H = 0, last = 0;

    // [hour, skyTop, skyBottom, dune far, dune mid, dune near, glow]
    const KEYS = [
      [0,  "#0e1317", "#222b2a", "#202726", "#181e1d", "#111514", "#cfd8ff"],
      [5,  "#141a22", "#3a3a40", "#2b2c2f", "#212225", "#17181a", "#ffd2a8"],
      [7,  "#2b3140", "#8f8170", "#5c544d", "#46403c", "#302c2a", "#ffd9a8"],
      [10, "#2a383a", "#6c7764", "#5a5d4b", "#47493b", "#33352b", "#fff1d0"],
      [16, "#2b373a", "#717863", "#5c5c4a", "#48473a", "#34332a", "#fff0cc"],
      [18, "#292533", "#8a6853", "#5a4a42", "#433739", "#2e272a", "#ffb37a"],
      [20, "#161a24", "#3b3a44", "#2c2b31", "#212026", "#17161a", "#d9e0ff"],
      [24, "#0e1317", "#222b2a", "#202726", "#181e1d", "#111514", "#cfd8ff"],
    ];
    const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
    function palette() {
      const d = new Date(), hr = d.getHours() + d.getMinutes() / 60;
      let i = 0; while (KEYS[i + 1][0] <= hr) i++;
      const a = KEYS[i], b = KEYS[i + 1], k = (hr - a[0]) / (b[0] - a[0]);
      return { hr, c: a.slice(1).map((v, j) => mix(v, b[j + 1], k)) };
    }
    const stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * .55, Math.random() * .8 + .3]);

    function size() {
      W = Math.max(1, Math.round(cv.clientWidth * RES)); H = Math.max(1, Math.round(cv.clientHeight * RES));
      cv.width = W; cv.height = H; draw(performance.now());
    }
    new ResizeObserver(size).observe(cv);

    function dune(base, amp, freq, speed, t, phase, color) {
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W + 4; x += 4) {
        const u = x / W * Math.PI * 2 * freq + phase + t * speed;
        const y = base * H - amp * H * (Math.sin(u) * .6 + Math.sin(u * 2.3 + phase) * .25 + Math.sin(u * .5 - phase) * .15);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    }

    function draw(now) {
      if (!W) return;
      const t = now / 1000, { hr, c } = palette();
      const [top, bottom, far, mid, near, glow] = c;
      const night = hr < 5.5 || hr > 19.5;

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, top); sky.addColorStop(.75, bottom);
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

      if (night) {
        ctx.fillStyle = "#fff";
        for (const [x, y, s] of stars) { ctx.globalAlpha = .25 + .2 * Math.sin(t * .4 + x * 40); ctx.fillRect(x * W, y * H, s, s); }
        ctx.globalAlpha = 1;
      }

      // sun or moon: a soft glow that drifts very slowly
      const gx = W * (.72 + .03 * Math.sin(t * .02)), gy = H * (.34 + .02 * Math.cos(t * .015));
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, H * .45);
      g.addColorStop(0, glow); g.addColorStop(.06, glow); g.addColorStop(.07, "rgba(255,255,255,.18)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = night ? .35 : .55; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;

      // haze band
      const hz = ctx.createLinearGradient(0, H * .5, 0, H * .75);
      hz.addColorStop(0, "rgba(255,255,255,0)"); hz.addColorStop(1, "rgba(255,255,255,.06)");
      ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);

      dune(.66, .05, 1.1, .020, t, 0.0, far);
      dune(.76, .06, 1.6, .035, t, 1.7, mid);
      dune(.88, .07, 2.2, .060, t, 3.4, near);
    }

    function loop(now) {
      requestAnimationFrame(loop);
      if (!inComputer || document.hidden) return;
      if (now - last < (reduce ? 60000 : 40)) return; // ~25 fps, or once a minute
      last = now; draw(now);
    }
    requestAnimationFrame(loop);
  })();

  /* ---------------- start ---------------- */
  if (location.hash) enterComputer(false);
})();
