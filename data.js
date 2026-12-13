/* =========================================================
   All site content lives here. Edit this file to update the
   portfolio; app.js only handles layout and behaviour.
   ========================================================= */

window.SITE = {
  name: "Rayan Shahzad",
  email: "rayan.shahzad81@gmail.com",
  linkedin: "https://www.linkedin.com/in/rayanshahzad",
  resume: "assets/Rayan_Shahzad_Resume.pdf",
  reel: "assets/reel.mp4",
  reelPoster: "assets/reel-poster.jpg",
};

/* Line-art thumbnails for project cards */
const _svg = (body) => `<svg viewBox="0 0 160 100" fill="none" stroke="#e8e8e8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
window.THUMBS = {
  line: _svg(`<path d="M10 70h140"/><rect x="18" y="44" width="30" height="26"/><rect x="62" y="38" width="36" height="32" rx="4"/><circle cx="80" cy="54" r="9"/><rect x="112" y="48" width="30" height="22"/><path d="M48 58h14M98 58h14"/><path d="M30 44v-14h100v18" stroke-dasharray="3 4"/><circle cx="30" cy="30" r="3"/><circle cx="130" cy="30" r="3"/><path d="M76 20l8 0M80 16v8"/>`),
  vision: _svg(`<rect x="20" y="24" width="38" height="24" rx="4"/><circle cx="39" cy="36" r="7"/><path d="M58 32l16-6v20l-16-6"/><rect x="96" y="20" width="46" height="62" stroke-dasharray="4 3"/><circle cx="119" cy="36" r="7"/><path d="M110 30q9-10 18 0"/><path d="M119 43v18M106 52l13-6 13 6M112 80l7-19 7 19"/>`),
  turbine: _svg(`<circle cx="70" cy="50" r="30"/><circle cx="70" cy="50" r="6"/><path d="M70 44q16-20 0-26M76 50q20 16 26 0M70 56q-16 20 0 26M64 50q-20-16-26 0"/><path d="M100 50h20"/><rect x="120" y="38" width="26" height="24" rx="3"/><path d="M128 46l6 8 6-8"/><path d="M10 20q10 6 20 0t20 0" stroke-dasharray="2 3"/>`),
  water: _svg(`<rect x="22" y="22" width="34" height="30" rx="3"/><path d="M28 30h22M28 37h22M28 44h22"/><path d="M56 37h22"/><circle cx="92" cy="37" r="12"/><path d="M86 37h12M92 31v12"/><path d="M104 37h18v30"/><path d="M122 70q-6 8 0 12q6-4 0-12z"/><path d="M106 86h32"/><path d="M14 66q6-4 12 0t12 0t12 0" /><path d="M14 74q6-4 12 0t12 0t12 0"/>`),
  chip: _svg(`<rect x="52" y="26" width="56" height="48" rx="4"/><rect x="66" y="38" width="28" height="24"/><path d="M60 26v-10M72 26v-10M84 26v-10M96 26v-10M60 74v10M72 74v10M84 74v10M96 74v10M52 38h-12M52 50h-12M52 62h-12M108 38h12M108 50h12M108 62h12"/>`),
};

/* ---------- Notes app ----------
   pinned: shown under "Pinned". time: label in the list.
   preview: grey text in the list. html: the note body.      */
window.NOTES = [
  {
    id: "about",
    title: "About me",
    pinned: true,
    time: "9:41 AM",
    preview: "Mechanical engineer, KAUST MSc, ex BAT",
    html: `
      <h1>About me</h1>
      <p>I'm a mechanical engineer finishing an MSc in Technology Innovation and Entrepreneurship at
      <a href="https://www.kaust.edu.sa" target="_blank" rel="noopener">KAUST</a> (December 2026).
      Most recently I was a Technical Fellow at Innox Academy in Shenzhen, taking AI enabled consumer
      hardware from design to tested units: 15 prototypes and 20+ custom PCBs in three months.</p>
      <p>Before that I spent almost two years at <a href="#" data-open-note="work">British American Tobacco</a>
      as Process Lead and IWS Loss Elimination Pillar Lead. I revised a blend recipe for the lowest tobacco
      waste in the company's history (46% less net waste, about £0.82M a year), commissioned a £0.4M
      touchless line across 600+ PID loops, and kept OEE above 85% with a team of 40+ operators.</p>
      <p>What I like most is building the whole system and then measuring it: the mechanics, the
      electronics, the firmware and the software around it, judged against real numbers like OEE,
      waste and cost.</p>
      <p>Outside work I founded <strong>Alif Nagri</strong>, a nonprofit with 130+ volunteers, and I mentor
      founders in Cohort 2 at Madinah Tech Cultivator.</p>
      <p>Always happy to talk about manufacturing, hardware and new ideas.
      <a href="#" data-open-app="mail">Say hi.</a></p>
    `,
  },
  {
    id: "work",
    title: "Work",
    pinned: true,
    time: "9:40 AM",
    preview: "Innox Academy, British American Tobacco, Ingredion, Nestlé",
    html: `
      <h1>Work</h1>
      <p class="muted small">Tap a role to see what I did there.</p>
      <div class="jobs">
        <details class="job">
          <summary>
            <img class="dark-logo" src="assets/logos/innox.png" alt="" />
            <span class="job-t"><b>Technical Fellow, Rapid Prototyping and Mechatronics</b><i>Innox Academy · Shenzhen, China</i></span>
            <span class="job-d">Jul – Sep 2026</span>
          </summary>
          <ul>
            <li>Took 15 hardware prototypes and 20+ custom PCBs for AI enabled consumer products from design to tested units.</li>
            <li>Added IoT monitoring with PLC and HMI integration that reduced equipment downtime by 20%.</li>
            <li>Wrote the software for each device across 4 layers: embedded firmware, Flask web servers, web apps and mobile apps.</li>
          </ul>
        </details>
        <details class="job">
          <summary>
            <img src="assets/logos/bat.png" alt="" />
            <span class="job-t"><b>Process Lead and IWS Loss Elimination Pillar Lead</b><i>British American Tobacco · Jhelum, Pakistan</i></span>
            <span class="job-d">Dec 2023 – Jul 2025</span>
          </summary>
          <ul>
            <li>Revised a blend recipe for the lowest tobacco waste in company history: 46% less net waste, about £0.82M a year.</li>
            <li>Project lead for the first touchless operations pilot in BAT's Pakistan factories: a £0.4M line commissioned with a system integrator across 600+ PID loops, removing 80% of manual touches.</li>
            <li>Applied 5 Whys, fishbone, Pareto and 8D to stoppages as Pillar Lead, keeping waste below 2% and OEE above 85%.</li>
            <li>Ran a value stream mapping pilot across 4 production areas: 15 second takt and 25% cost savings worth £2.44M.</li>
            <li>Closed month end stock gaps to bring process waste from 3.53% to 1.63%, saving £0.57M.</li>
            <li>Coordinated 10 to 12 new product trials a month and took a flavoured variant through the full NPI cycle.</li>
            <li>Built a computer vision PPE system for ISO 45001 with 90% fewer noncompliances, and cut utilities use 15% through ISO 14001 IoT projects.</li>
            <li>Managed 40+ operators across shifts, keeping weekly OEE above 90%.</li>
          </ul>
        </details>
        <details class="job">
          <summary>
            <img src="assets/logos/ingredion.png" alt="" />
            <span class="job-t"><b>Management Trainee Officer, Operations</b><i>Ingredion · Faisalabad, Pakistan</i></span>
            <span class="job-d">Oct – Dec 2023</span>
          </summary>
          <ul>
            <li>Reworked the flushing routine for the MVR evaporators, raising efficiency by over 7.5%.</li>
            <li>Oversaw process operations across 20+ GMP plant sections, including wet milling, dry starch and sweeteners.</li>
            <li>Streamlined permit issuance between process and mechanical teams, lowering downtime by up to 30%.</li>
          </ul>
        </details>
        <details class="job">
          <summary>
            <img src="assets/logos/nestle.png" alt="" />
            <span class="job-t"><b>Supply Chain Engineering Intern</b><i>Nestlé · Lahore, Pakistan</i></span>
            <span class="job-d">Jun – Aug 2022</span>
          </summary>
          <ul>
            <li>Selected for the Flagship Nesternship program (0.5% acceptance).</li>
            <li>Checked vendor documents against data models, bringing inventory errors down by 50%.</li>
            <li>Set up an invoice management system that saved 6 months of processing time.</li>
            <li>Updated a plant freight management system, holding logistics costs steady through a 100% fuel price increase.</li>
          </ul>
        </details>
      </div>
      <p class="muted">Also: founder of Alif Nagri, a nonprofit with 130+ volunteers, and startup mentor
      for Cohort 2 at Madinah Tech Cultivator.</p>
    `,
  },
  {
    id: "projects",
    title: "Projects",
    pinned: true,
    time: "9:39 AM",
    preview: "Elexint dispenser, touchless line, turbine, water from air",
    html: `
      <h1>Projects</h1>
      <p>Things I've built, then measured.</p>
      <div class="projects">
        <article class="proj">
          <div class="thumb thumb-elexint"><img src="assets/logos/elexint.png" alt="Elexint" /></div>
          <div>
            <h3>Elexint fragrance dispenser</h3>
            <p class="tag">Mechatronics · Fluidics · Custom PCB</p>
            <p>An eight channel gravimetric dispenser that doses each ingredient by measured mass, not pump
            run time. ESP32 dosing firmware, eight 12 V peristaltic pumps on TB6612FNG drivers, an HX711 load
            cell loop, RFID cartridges and a Raspberry Pi touch UI. Rev A and Rev B carrier boards designed in
            Autodesk Fusion.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.line}</div>
          <div>
            <h3>Touchless primary line, BAT</h3>
            <p class="tag">Automation · SCADA · IIoT</p>
            <p>The first touchless operations pilot in BAT Pakistan primary manufacturing: a £0.4M line with
            600+ PID loops, wireless bale tracking and new dryer instrumentation. 80% fewer manual touches.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.vision}</div>
          <div>
            <h3>Computer vision PPE system</h3>
            <p class="tag">Python · Computer vision · ISO 45001</p>
            <p>Camera based PPE detection on the shop floor: 55% better violation detection and 90% fewer
            noncompliances.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.turbine}</div>
          <div>
            <h3>Micro hydropower from cooling water</h3>
            <p class="tag">Turbomachinery · Power electronics</p>
            <p>A Francis runner, generator and charge controller that recover energy from laboratory engine
            cooling water and store it in lithium ion cells for night lighting.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.water}</div>
          <div>
            <h3>Atmospheric water generator</h3>
            <p class="tag">Thermodynamics · HVAC</p>
            <p>A vapor compression cycle built from components that condenses water from humid air, analysed
            with a psychrometric energy budget in kWh per litre.</p>
          </div>
        </article>
        <article class="proj">
          <div class="thumb">${THUMBS.chip}</div>
          <div>
            <h3>Innox prototypes</h3>
            <p class="tag">Pi 5 · ESP32 · Flask · Mobile</p>
            <p>15 AI enabled consumer hardware prototypes in Shenzhen, from breadboard to custom PCB, with the
            full software stack around each device.</p>
          </div>
        </article>
      </div>
      <h2>Smaller builds</h2>
      <ul class="clean">
        <li><b>Edge voice assistant</b>: Whisper speech to text, an LLM reply and text to speech on a touchscreen single board computer.</li>
        <li><b>Environmental logger</b>: BME280 over I²C, logged to CSV and published over MQTT.</li>
        <li><b>Raspberry Pi camera</b>: a vlog camera on picamera2 with its own touchscreen UI.</li>
        <li><b>Personal automation agent</b>: n8n, Telegram and Gemini on a Pi, routing requests to Calendar and Docs.</li>
        <li><b>Scheduled data pipeline</b>: a daily GitHub Actions job that pulls two APIs and pushes filtered results to Telegram.</li>
      </ul>
    `,
  },
  {
    id: "education",
    title: "Education",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 1,
    preview: "KAUST MSc 3.92, UET BSc 3.78",
    html: `
      <h1>Education</h1>
      <div class="jobs">
        <div class="job static">
          <div class="summary">
            <img src="assets/logos/kaust.png" alt="" />
            <span class="job-t"><b>MSc, Technology Innovation and Entrepreneurship</b><i>KAUST · Thuwal, Saudi Arabia · CGPA 3.92 / 4.0</i></span>
            <span class="job-d">2025 – 2026</span>
          </div>
        </div>
        <div class="job static">
          <div class="summary">
            <img src="assets/logos/uet.png" alt="" />
            <span class="job-t"><b>BSc, Mechanical Engineering</b><i>UET Lahore · CGPA 3.78 / 4.0 · Dean's Honor Roll, 6 semesters</i></span>
            <span class="job-d">2019 – 2023</span>
          </div>
        </div>
      </div>
      <p class="muted">Winner of IBPC KAUST 2026.</p>
    `,
  },
  {
    id: "skills",
    title: "Skills",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 2,
    preview: "Process, automation, embedded, CAD, data",
    html: `
      <h1>Skills</h1>
      <dl class="skills">
        <dt>Process engineering</dt><dd>Process optimization, recipe and formulation changes, trials and scale up, yield and waste reduction, drying, conditioning, MVR evaporation</dd>
        <dt>Continuous improvement</dt><dd>Root cause analysis, 5 Whys, fishbone, Pareto, 8D, CAPA, Lean, Six Sigma (DMAIC), VSM, TPM, OEE, SQDC</dd>
        <dt>Automation and control</dt><dd>SCADA, PLC, HMI, PID control, M2M, instrumentation, commissioning, Industry 4.0</dd>
        <dt>Embedded and IoT</dt><dd>ESP32, Raspberry Pi, NVIDIA Jetson, firmware, PCB design in Autodesk Fusion, wireless sensors</dd>
        <dt>Software and AI</dt><dd>Python, computer vision, Flask, web and mobile apps, n8n and Gemini agents</dd>
        <dt>Data</dt><dd>Power BI, Power Query, Excel, SAP, KPI dashboards</dd>
        <dt>Engineering tools</dt><dd>SolidWorks, FEA, AutoCAD, 3DExperience, Delmia</dd>
        <dt>Quality</dt><dd>SOPs, ECN and ECO change control, BOMs, GMP, ISO 9001, ISO 14001, ISO 45001</dd>
        <dt>Languages</dt><dd>English (fluent), Urdu (native)</dd>
      </dl>
    `,
  },
  {
    id: "awards",
    title: "Awards and leadership",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 4,
    preview: "IBPC KAUST 2026, IWS Level 4, Alif Nagri",
    html: `
      <h1>Awards and leadership</h1>
      <ul class="clean">
        <li><b>Winner</b>, IBPC KAUST 2026</li>
        <li><b>IWS Level 4</b>, Integrated Work Systems, British American Tobacco</li>
        <li><b>Six Sigma White Belt</b> and <b>Lean Six Sigma White Belt</b></li>
        <li><b>Founder, Alif Nagri</b>: a nonprofit with 130+ volunteers</li>
        <li><b>Startup Mentor</b>, Cohort 2, Madinah Tech Cultivator</li>
        <li><b>Flagship Nesternship</b>, Nestlé (0.5% acceptance)</li>
        <li><b>Dean's Honor Roll</b>, UET Lahore, 6 semesters</li>
      </ul>
    `,
  },
  {
    id: "interests",
    title: "Research interests",
    pinned: false,
    group: "Previous 7 Days",
    daysAgo: 6,
    preview: "Precision mechatronics, fluidics, energy recovery",
    html: `
      <h1>Research interests</h1>
      <ul class="checks">
        <li><b>Precision mechatronics.</b> How far can low cost actuators go with good sensing and calibration?</li>
        <li><b>Embedded sensing and control.</b> Instruments that detect and correct their own drift.</li>
        <li><b>Intelligent fluidics.</b> Model based dosing that holds accuracy across viscosity and temperature.</li>
        <li><b>Efficient thermal systems.</b> More litres per kWh in atmospheric water harvesting.</li>
        <li><b>Energy recovery.</b> Harvesting low head and waste streams in labs and buildings.</li>
        <li><b>Experimental optimization.</b> Designed experiments and logging that turn prototypes into characterized systems.</li>
      </ul>
      <p class="muted">What I bring to any of these: I can build the rig, instrument it and run the experiment.</p>
    `,
  },
];

/* ---------- Places (globe) ---------- */
window.PLACES = [
  { name: "Thuwal", country: "Saudi Arabia", lat: 22.31, lon: 39.1, what: "MSc at KAUST, 2025 – 2026" },
  { name: "Shenzhen", country: "China", lat: 22.54, lon: 114.06, what: "Technical Fellow, Innox Academy, 2026" },
  { name: "Jhelum", country: "Pakistan", lat: 32.94, lon: 73.73, what: "Process Lead, British American Tobacco, 2023 – 2025" },
  { name: "Faisalabad", country: "Pakistan", lat: 31.42, lon: 73.08, what: "Operations trainee, Ingredion, 2023" },
  { name: "Lahore", country: "Pakistan", lat: 31.52, lon: 74.36, what: "BSc at UET and Nestlé internship, 2019 – 2023" },
];
/* ISO numeric codes of countries to highlight on the globe */
window.VISITED = ["682", "156", "586"];

/* ---------- "Ask Rayan" scripted assistant ----------
   Each entry: keywords to match, and the answer (HTML ok). */
window.AI = {
  intro: "A scripted assistant that answers from my resume. Ask about my work, projects or background.",
  suggestions: ["Tell me about yourself", "What are you working on now?", "What did you do at BAT?", "What have you built?"],
  answers: [
    { k: ["yourself", "who are you", "about you", "introduce", "background", "hi", "hello", "hey"],
      a: "I'm Rayan, a mechanical engineer finishing an MSc at KAUST. I spent almost two years as a Process Lead at British American Tobacco, then built hardware prototypes in Shenzhen. I like building the whole system and then measuring it." },
    { k: ["now", "working on", "current", "these days", "kaust", "msc", "master"],
      a: "I'm finishing my MSc in Technology Innovation and Entrepreneurship at KAUST (CGPA 3.92, done December 2026). Before that I was a Technical Fellow at Innox Academy in Shenzhen, building AI enabled consumer hardware." },
    { k: ["bat", "british american", "tobacco", "process lead", "pillar"],
      a: "At BAT I was Process Lead and IWS Loss Elimination Pillar Lead. Highlights: a blend recipe with 46% less net waste (about £0.82M a year), a £0.4M touchless line across 600+ PID loops, OEE above 85% with waste under 2%, and a VSM pilot worth £2.44M." },
    { k: ["built", "projects", "project", "build", "prototype", "elexint", "hardware"],
      a: "A few: Elexint, an eight channel gravimetric fragrance dispenser (ESP32, load cell loop, RFID, custom PCB); a micro hydropower turbine; an atmospheric water generator; a computer vision PPE system; and 15 prototypes at Innox. Open the Projects note for more." },
    { k: ["innox", "shenzhen", "china", "fellow"],
      a: "At Innox Academy in Shenzhen I took 15 hardware prototypes and 20+ custom PCBs from design to tested units, and wrote the software for each across firmware, Flask servers, web and mobile apps." },
    { k: ["ingredion", "faisalabad", "mvr", "starch"],
      a: "At Ingredion I reworked the MVR flushing routine for over 7.5% more efficiency and cut downtime up to 30% by streamlining permits across 20+ GMP plant sections." },
    { k: ["nestle", "nestlé", "intern", "supply chain"],
      a: "I was a Flagship Nesternship intern at Nestlé (0.5% acceptance). I cut inventory errors by 50% and set up an invoice system that saved 6 months of processing time." },
    { k: ["skill", "tools", "stack", "software", "plc", "scada", "python", "cad"],
      a: "Process engineering and Lean Six Sigma, SCADA, PLC and PID control, ESP32 and Raspberry Pi firmware, PCB design in Fusion, Python and computer vision, Power BI and SAP, plus SolidWorks, FEA and AutoCAD." },
    { k: ["education", "degree", "university", "uet", "study", "gpa", "cgpa"],
      a: "MSc in Technology Innovation and Entrepreneurship at KAUST (3.92/4.0) and BSc Mechanical Engineering at UET Lahore (3.78/4.0, Dean's Honor Roll for 6 semesters)." },
    { k: ["award", "win", "won", "certif", "six sigma", "iws"],
      a: "Winner of IBPC KAUST 2026, IWS Level 4, Six Sigma and Lean Six Sigma White Belts, and Dean's Honor Roll at UET." },
    { k: ["alif", "nonprofit", "volunteer", "mentor", "leadership", "lead"],
      a: "I founded Alif Nagri, a nonprofit with 130+ volunteers, and I mentor founders in Cohort 2 at Madinah Tech Cultivator. At BAT I managed 40+ operators across shifts." },
    { k: ["hire", "job", "role", "looking", "open to", "available", "opportunit"],
      a: "I'm open to process, automation, continuous improvement and hardware roles. The quickest way to reach me is email, or grab my resume from the desktop." },
    { k: ["contact", "email", "reach", "linkedin", "mail", "phone"],
      a: "Email me at <a href='mailto:rayan.shahzad81@gmail.com'>rayan.shahzad81@gmail.com</a> or find me on <a href='https://www.linkedin.com/in/rayanshahzad' target='_blank' rel='noopener'>LinkedIn</a>." },
    { k: ["fun", "hobby", "hobbies", "free time", "outside"],
      a: "I tinker with small builds: a Raspberry Pi vlog camera, an edge voice assistant, and an n8n agent that routes my requests to Google Calendar and Docs." },
  ],
  fallback: "I only know what's on my resume, so I might not have that one. Try asking about BAT, my projects, KAUST or how to reach me.",
};
