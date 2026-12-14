/* =========================================================
   All site content lives here. Edit this file to update the
   portfolio; app.js only handles layout and behaviour.
   ========================================================= */

window.SITE = {
  name: "Rayan Shahzad",
  headline: "Process Engineer | MSc @ KAUST",
  location: "Thuwal, Saudi Arabia",
  email: "rayan.shahzad81@gmail.com",
  linkedin: "https://www.linkedin.com/in/rayanshahzad",
  resume: "assets/Rayan_Shahzad_Resume.pdf",
  reel: "assets/reel.mp4",
  reelPoster: "assets/reel-poster.jpg",
  photo: "assets/profile.jpg", // leave empty to show initials
  banner: "",  // e.g. "assets/banner.jpg"
};

/* Line-art thumbnails for project rows */
const _svg = (body) => `<svg viewBox="0 0 160 100" fill="none" stroke="#cfcfcf" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
window.THUMBS = {
  line: _svg(`<path d="M10 70h140"/><rect x="18" y="44" width="30" height="26"/><rect x="62" y="38" width="36" height="32" rx="4"/><circle cx="80" cy="54" r="9"/><rect x="112" y="48" width="30" height="22"/><path d="M48 58h14M98 58h14"/><path d="M30 44v-14h100v18" stroke-dasharray="3 4"/>`),
  turbine: _svg(`<circle cx="70" cy="50" r="30"/><circle cx="70" cy="50" r="6"/><path d="M70 44q16-20 0-26M76 50q20 16 26 0M70 56q-16 20 0 26M64 50q-20-16-26 0"/><path d="M100 50h20"/><rect x="120" y="38" width="26" height="24" rx="3"/>`),
  water: _svg(`<rect x="22" y="22" width="34" height="30" rx="3"/><path d="M28 30h22M28 37h22M28 44h22"/><path d="M56 37h22"/><circle cx="92" cy="37" r="12"/><path d="M104 37h18v30"/><path d="M122 70q-6 8 0 12q6-4 0-12z"/><path d="M106 86h32"/>`),
};

/* ---------- Notes app ---------- */
window.NOTES = [
  {
    id: "about",
    title: "About me",
    pinned: true,
    time: "9:41 AM",
    preview: "Building Elexint, KAUST grad",
    html: `
      <h1>About me</h1>
      <p>Right now I'm building <a href="#" data-open-note="projects">Elexint</a>: your own perfume, mixed by
      a machine one weighed drop at a time.</p>
      <p>I just finished my MSc in Technology Innovation and Entrepreneurship at KAUST. This summer I was in
      Shenzhen at Innox Academy, building hardware prototypes and the circuit boards inside them.</p>
      <p>Before that I spent almost two years at British American Tobacco as a Process Lead. My favourite win
      there was leading the touchless automation project of the primary manufacturing department.</p>
      <p>I like making physical things work, then measuring whether they do. Off the clock it's
      <a href="#" data-open-app="interests">squash, quiz nights and travel</a>.</p>
      <p>Always happy to meet people who are building something. <a href="#" data-open-app="mail">Say hi.</a></p>
    `,
  },
  {
    id: "work",
    title: "Work",
    pinned: true,
    time: "9:40 AM",
    preview: "Innox, BAT, Ingredion, Nestlé",
    html: `
      <h1>Work</h1>
      <div class="rows">
        <div class="row"><span>Technical Fellow, Innox Academy</span><span>Summer 2026</span></div>
        <div class="row"><span>Process Lead, British American Tobacco</span><span>2023 – 2025</span></div>
        <div class="row"><span>Management Trainee, Ingredion</span><span>Fall 2023</span></div>
        <div class="row"><span>Supply Chain Intern, Nestlé</span><span>Summer 2022</span></div>
      </div>
      <p class="muted">Also: I started Alif Nagri, a nonprofit with 130+ volunteers, and I mentor founders at
      Madinah Tech Cultivator. The full version is in my <a href="#" data-open-app="resume">resume</a>.</p>
    `,
  },
  {
    id: "projects",
    title: "Projects",
    pinned: true,
    time: "9:39 AM",
    preview: "Elexint, a touchless line, a tiny turbine",
    html: `
      <h1>Projects</h1>
      <p>Things I've built.</p>
      <div class="projects">
        <article class="proj">
          <div class="thumb thumb-elexint"><img src="assets/logos/elexint.png" alt="Elexint" /></div>
          <div>
            <h3>Elexint</h3>
            <p class="tag">Fragrance dispenser</p>
            <p>Eight pumps, one bottle. It weighs every drop instead of timing the pump. ESP32, a load cell and a custom PCB.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.line}</div>
          <div>
            <h3>Touchless line</h3>
            <p class="tag">British American Tobacco</p>
            <p>A £0.4M production line with 600+ control loops. 80% fewer manual touches.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.turbine}</div>
          <div>
            <h3>Tiny turbine</h3>
            <p class="tag">Energy recovery</p>
            <p>Takes the cooling water from a lab engine and turns it into charge for night lights.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.water}</div>
          <div>
            <h3>Water from air</h3>
            <p class="tag">Refrigeration</p>
            <p>A small refrigeration loop that pulls water out of humid air.</p>
          </div>
        </article>
      </div>
    `,
  },
  {
    id: "build-list",
    title: "Build list",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 1,
    preview: "A dispenser that fixes its own drift",
    html: `
      <h1>Build list</h1>
      <ul class="checks">
        <li>A dispenser that notices its own drift and fixes it</li>
        <li>More litres of water per kWh, from air</li>
        <li>Micro hydro from the waste water in buildings</li>
      </ul>
    `,
  },
  {
    id: "school",
    title: "School",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 3,
    preview: "KAUST and UET Lahore",
    html: `
      <h1>School</h1>
      <div class="rows">
        <div class="row"><span>MSc, Technology Innovation and Entrepreneurship, KAUST</span><span>2026</span></div>
        <div class="row"><span>BSc, Mechanical Engineering, UET Lahore</span><span>2023</span></div>
      </div>
    `,
  },
];

/* ---------- Interests app ---------- */
window.INTERESTS = {
  title: "Off the clock",
  items: [
    { icon: "squash", name: "Squash", text: "My sport. Up for a game if you are." },
    { icon: "quiz", name: "Quiz nights", text: "Always keen for one." },
    { icon: "chip", name: "Building gadgets", text: "A Raspberry Pi camera, a pocket voice assistant and a Telegram bot for my calendar." },
  ],
  travel: [
    { country: "Saudi Arabia", places: ["AlUla", "Tabuk", "NEOM", "Riyadh", "Yanbu", "Umluj", "Madinah", "Makkah", "Taif"] },
    { country: "China", places: ["Shenzhen", "Guangzhou", "Chongqing", "Zhangjiajie"] },
    { country: "Pakistan", places: ["Hunza", "Swat", "Kalam"] },
  ],
};

/* ---------- "Ask Rayan" scripted assistant ---------- */
window.AI = {
  intro: "Scripted answers from my resume. Ask away.",
  suggestions: ["Tell me about yourself", "What are you up to now?", "Are you open to work?", "What did you do at BAT?", "Squash?"],
  answers: [
    { k: ["open to work", "open to", "hire", "hiring", "job", "role", "available", "opportunit", "work with", "work together", "looking for"],
      a: "Yes, I'm open to work. Always up for building stuff, so if you're working on something in manufacturing or hardware, I'd like to hear about it. Email is best: <a href='mailto:rayan.shahzad81@gmail.com'>rayan.shahzad81@gmail.com</a>." },
    { k: ["yourself", "who are you", "about you", "introduce", "background", "hi", "hello", "hey"],
      a: "I'm Rayan, a mechanical engineer and KAUST grad. Right now I'm building Elexint. Before that, process lead at BAT and hardware prototyping in Shenzhen." },
    { k: ["now", "up to", "working on", "current", "these days"],
      a: "Building Elexint: your own perfume, mixed by a machine one weighed drop at a time." },
    { k: ["kaust", "msc", "master", "graduat"],
      a: "I just finished my MSc in Technology Innovation and Entrepreneurship at KAUST." },
    { k: ["bat", "british american", "tobacco", "process lead"],
      a: "Process Lead for almost two years. A recipe change that cut waste by 46%, and a touchless line with 600+ control loops." },
    { k: ["built", "projects", "project", "build", "prototype", "elexint", "hardware"],
      a: "Elexint, a fragrance dispenser that weighs every drop. Also a tiny turbine and a machine that pulls water from air. The Projects note has more." },
    { k: ["innox", "shenzhen", "china", "fellow"],
      a: "Three months in Shenzhen at Innox Academy. 15 prototypes and 20+ custom PCBs." },
    { k: ["squash", "sport", "sports", "game"],
      a: "Squash is my sport. Up for a game if you are." },
    { k: ["quiz", "trivia"],
      a: "Quiz nights, whenever there is one going." },
    { k: ["travel", "travelled", "traveled", "trip", "countries", "been to"],
      a: "Mostly around Saudi Arabia, China and Pakistan, from AlUla to Zhangjiajie to Hunza." },
    { k: ["fun", "hobby", "hobbies", "free time", "outside", "weekend"],
      a: "Squash, quiz nights, travel and small builds with a Raspberry Pi." },
    { k: ["education", "degree", "university", "uet", "study", "gpa", "cgpa"],
      a: "MSc at KAUST and a BSc in Mechanical Engineering from UET Lahore." },
    { k: ["alif", "nonprofit", "volunteer", "mentor"],
      a: "I started Alif Nagri, a nonprofit with 130+ volunteers, and I mentor founders at Madinah Tech Cultivator." },
    { k: ["contact", "email", "reach", "linkedin", "mail", "resume", "cv"],
      a: "Email is best: <a href='mailto:rayan.shahzad81@gmail.com'>rayan.shahzad81@gmail.com</a>. I'm also on <a href='https://www.linkedin.com/in/rayanshahzad' target='_blank' rel='noopener'>LinkedIn</a>." },
  ],
  fallback: "I don't have an answer for that one here. Get in touch over email to know more about me: <a href='mailto:rayan.shahzad81@gmail.com'>rayan.shahzad81@gmail.com</a>.",
};
