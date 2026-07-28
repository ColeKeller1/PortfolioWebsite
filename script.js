/* ==========================================================================
   PORTFOLIO SCRIPT
   Sections are marked "EDIT ME" — that's where your real content goes.
   ========================================================================== */

/* ---------------------------------------------------------------------
   1. YOUR DATA — edit this array/object with your real info.
   --------------------------------------------------------------------- */

const PROJECTS = [
  {
    name: "AntiPoachTracker",
    role: "Team Lead — EPICS",
    description: "A LoRa-based ankle tracking system built with EPICS to help combat rhino poaching in South Africa. Leads a student team through hardware selection, firmware, and field-deployment logistics for long-range, low-power wildlife tracking.",
    tags: ["Python", "LoRa", "Raspberry Pi Pico", "Embedded Systems"],
    demo: "#",
    code: "#"
  },
  {
    name: "SquidSat",
    role: "Software Team — Sun Devil Satellite Lab",
    description: "Flight software for a cube satellite mission through ASU's Sun Devil Satellite Lab. Works on the real-time software stack that runs the satellite's onboard systems.",
    tags: ["FreeRTOS", "Zephyr", "C", "Embedded Systems"],
    demo: "#",
    code: "#"
  },
  {
    name: "Crab Robot",
    role: "Personal Project — Olympus Industries",
    description: "A walking crab-legged robot built independently under Olympus Industries (personal LLC). Uses LoRa-enabled ESP32s for wireless control and coordination between the robot's legs.",
    tags: ["Python", "ESP32", "LoRa", "Robotics"],
    demo: "#",
    code: "#"
  }
  // EDIT ME: add more projects here, same shape as above
];

const SKILLS = {
  languages: ["Python", "C", "C++", "JavaScript", "HTML5", "CSS3"],
  embedded: ["FreeRTOS", "Zephyr", "Raspberry Pi Pico", "ESP32", "LoRa"],
  tools: ["Git", "GitHub", "VS Code", "Linux"]
  // EDIT ME: rename groups or add new ones — the render code below
  // will pick up any keys you add automatically.
};

const TYPEWRITER_PHRASES = [
  "computer engineer.",
  "embedded systems builder.",
  "firmware developer.",
  "team lead at EPICS.",
  "a robot builder on the side."
];

/* ---------------------------------------------------------------------
   2. Typewriter effect in the hero
   --------------------------------------------------------------------- */

function startTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    el.textContent = TYPEWRITER_PHRASES[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = TYPEWRITER_PHRASES[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
      setTimeout(tick, 55);
    } else {
      charIndex--;
      el.textContent = phrase.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % TYPEWRITER_PHRASES.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 30);
    }
  }
  tick();
}

function renderProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;

  list.innerHTML = PROJECTS.map(p => `
    <article class="project-entry">
      <div class="project-top">
        <h4>${escapeHtml(p.name)}</h4>
        ${p.role ? `<span class="project-role">${escapeHtml(p.role)}</span>` : ""}
      </div>
      <p class="project-desc">${escapeHtml(p.description)}</p>
      <div class="project-tags">
        ${p.tags.map(tag => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="project-links">
        ${p.demo && p.demo !== "#" ? `<a href="${p.demo}" target="_blank" rel="noopener">Write-up →</a>` : ""}
        ${p.code && p.code !== "#" ? `<a href="${p.code}" target="_blank" rel="noopener">Source code →</a>` : ""}
        ${(!p.demo || p.demo === "#") && (!p.code || p.code === "#") ? `<span class="project-links-hint">add links in script.js</span>` : ""}
      </div>
    </article>
  `).join("");
}

function renderSkills() {
  const container = document.getElementById("skillsGroups");
  if (!container) return;

  container.innerHTML = Object.entries(SKILLS).map(([group, items]) => `
    <div class="skills-group">
      <h4>${escapeHtml(group)}</h4>
      <div class="skill-chips">
        ${items.map(item => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------------------------------------------------------------
   3. Contact form (no backend — swap in your own endpoint or
      keep the mailto fallback)
   --------------------------------------------------------------------- */

const CONTACT_EMAIL = "you@example.com"; // EDIT ME: your real email

document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const output = document.getElementById("termOutput");

  if (!name || !email || !message) {
    output.textContent = "Please fill in all fields.";
    output.style.color = "#e5556a";
    return;
  }

  // EDIT ME: replace this mailto fallback with a real form endpoint
  // (e.g. Formspree, Netlify Forms, or your own backend) if you want
  // messages delivered without opening the visitor's email client.
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  output.style.color = "var(--accent)";
  output.textContent = "Opening your email client to send this message...";
  e.target.reset();
});

/* ---------------------------------------------------------------------
   4. Theme toggle (dark / light)
   --------------------------------------------------------------------- */

document.getElementById("themeToggle")?.addEventListener("click", () => {
  const isLight = document.body.getAttribute("data-theme") === "light";
  document.body.setAttribute("data-theme", isLight ? "dark" : "light");
});

/* ---------------------------------------------------------------------
   5. Highlight the active rail icon as you scroll
   --------------------------------------------------------------------- */

const railLinks = document.querySelectorAll(".rail-nav .rail-icon");
const trackedSections = ["top", "about", "projects", "skills", "contact"]
  .map(id => document.getElementById(id))
  .filter(Boolean);

function updateActiveRailIcon() {
  let currentId = trackedSections[0]?.id;
  for (const section of trackedSections) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      currentId = section.id;
    }
  }
  railLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

if (trackedSections.length) {
  window.addEventListener("scroll", updateActiveRailIcon, { passive: true });
  updateActiveRailIcon();
}

/* ---------------------------------------------------------------------
   5. Footer year
   --------------------------------------------------------------------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------------------------------------------------------------
   Init
   --------------------------------------------------------------------- */

renderProjects();
renderSkills();
startTypewriter();