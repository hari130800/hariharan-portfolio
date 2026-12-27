/* ============================================================================
   HARIHARAN S — INTERACTIVE PORTFOLIO ENGINE
   Features: Live Linux Terminal, Evidence-Backed Skill Inspector, Project
   Dossier Modal with Blueprint SVG Diagrams, Ctrl+K Command Palette, Theme
   Toggle, IST Clock, Scroll Spy, and Mailto/Copy Contact Composer.
   ========================================================================== */

(() => {
  "use strict";

  const PROFILE = {
    name: "Hariharan S",
    phone: "+91 9345989627",
    email: "hariharan130800@gmail.com",
    location: "Dharmapuri, India",
    github: "https://github.com/hari130800",
    linkedin: "https://www.linkedin.com/in/hariharan130800",
    degree: "Bachelor of Computer Science and Engineering",
    college: "Jayalakshmi Institute of Technology",
    cohort: "2022 – 2026",
    languages: ["English (Fluent)", "Hindi (Intermediate)"],
    extracurricular: [
      "Participated in coding competitions",
      "Completed online certifications",
      "Practiced UI/UX design",
    ],
  };

  const SKILLS = [
    {
      id: "linux",
      name: "Linux Administration",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Core system administration, user & service management, server operations, and troubleshooting on Linux environments.",
      evidence: [
        "Linux Administrator & Cloud Computing Intern — vSphere Technologies, Bangalore (Jan–Mar 2026)",
        "Certification: Linux Administration",
        "Professional focus on server management and automation",
      ],
    },
    {
      id: "aws",
      name: "AWS",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Hands-on exposure working with Amazon Web Services for cloud deployment and infrastructure management.",
      evidence: [
        "Worked with AWS cloud platform at vSphere Technologies",
        "Assisted in cloud deployment and infrastructure management",
        "Multi-cloud foundation alongside Azure and Google Cloud",
      ],
    },
    {
      id: "gcp",
      name: "Google Cloud (GCP)",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Cloud engineering fundamentals and infrastructure deployment concepts on Google Cloud Platform.",
      evidence: [
        "Certification: Google Cloud Engineering",
        "Listed under Technical Skills: Cloud Computing (AWS, GCP)",
      ],
    },
    {
      id: "azure",
      name: "Microsoft Azure",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Foundational familiarity with Microsoft Azure cloud services within a multi-cloud engineering skill set.",
      evidence: [
        "Included in Professional Summary cloud platform experience",
        "Complements AWS & GCP infrastructure workflows",
      ],
    },
    {
      id: "shell",
      name: "Shell Scripting",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Writing scripts to streamline Linux administration, repetitive tasks, and deployment automation.",
      evidence: [
        "Highlighted in Professional Summary alongside Linux & automation",
        "Applied during server management and infrastructure tasks",
      ],
    },
    {
      id: "networking",
      name: "Networking Basics",
      category: "cloud",
      catLabel: "Cloud & Linux",
      description:
        "Core computer networking principles supporting Linux server connectivity and cloud infrastructure.",
      evidence: [
        "Core Technical Skill: Networking Basics",
        "Supports cloud deployment and system administration work",
      ],
    },
    {
      id: "react",
      name: "React.js",
      category: "web",
      catLabel: "Web & Full Stack",
      description:
        "Building interactive, component-driven web user interfaces with modern React.js patterns.",
      evidence: [
        "Worked on React.js projects at Livewire Hope College, Coimbatore",
        "Strong foundation highlighted in Professional Summary & Technical Skills",
      ],
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "web",
      catLabel: "Web & Full Stack",
      description:
        "Client-side interactivity, DOM engineering, state handling, and application logic for modern web apps.",
      evidence: [
        "Core Web Development Technical Skill",
        "Used across React.js and full stack internship work",
      ],
    },
    {
      id: "htmlcss",
      name: "HTML & CSS",
      category: "web",
      catLabel: "Web & Full Stack",
      description:
        "Semantic markup, responsive layouts, accessibility foundations, and crisp modern UI styling.",
      evidence: [
        "Strong foundation listed in Professional Summary",
        "Combined with ongoing UI/UX design practice",
      ],
    },
    {
      id: "python",
      name: "Python",
      category: "web",
      catLabel: "Web & Full Stack",
      description:
        "Developing web applications and backend logic using Python across full stack projects.",
      evidence: [
        "Web Development Intern — Livewire Hope College (Aug–Sep 2024)",
        "Certification: Web Development using Python (August 2024)",
        "Project: Web applications using Python and full stack technologies",
      ],
    },
    {
      id: "fullstack",
      name: "Full Stack Dev",
      category: "web",
      catLabel: "Web & Full Stack",
      description:
        "Connecting responsive frontend interfaces with backend services to deliver end-to-end web applications.",
      evidence: [
        "Worked on full stack development projects at Livewire Hope College",
        "Listed under Technical Skills and Projects",
      ],
    },
    {
      id: "uiux",
      name: "UI/UX & Problem Solving",
      category: "core",
      catLabel: "Core & Design",
      description:
        "User-centered layout thinking sharpened through UI/UX practice and competitive coding events.",
      evidence: [
        "Extra-Curricular: Practiced UI/UX design",
        "Extra-Curricular: Participated in coding competitions",
        "Certification: Oracle Business Intelligence Foundation",
      ],
    },
  ];

  // Inline SVG blueprint visuals (unique per project, zero external image deps)
  const PROJECT_SVGS = {
    fullstack: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full stack architecture diagram">
        <rect x="18" y="34" width="90" height="82" rx="8" stroke="#FF7A59" stroke-width="1.5" fill="rgba(255,122,89,0.1)"/>
        <rect x="28" y="48" width="70" height="8" rx="2" fill="#FF7A59" opacity="0.65"/>
        <rect x="28" y="64" width="52" height="5" rx="2" fill="#9CB8B0" opacity="0.5"/>
        <rect x="28" y="75" width="64" height="5" rx="2" fill="#9CB8B0" opacity="0.35"/>
        <rect x="28" y="92" width="38" height="12" rx="3" fill="#4FD1B5" opacity="0.72"/>
        <text x="63" y="132" text-anchor="middle" fill="#9CB8B0" font-family="monospace" font-size="9">REACT UI</text>

        <path d="M108 75 H138" stroke="#FF7A59" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="138,71 146,75 138,79" fill="#FF7A59"/>

        <rect x="148" y="42" width="76" height="66" rx="8" stroke="#4FD1B5" stroke-width="1.5" fill="rgba(79,209,181,0.1)"/>
        <text x="186" y="72" text-anchor="middle" fill="#F4F1E8" font-family="monospace" font-size="10" font-weight="700">PYTHON</text>
        <text x="186" y="86" text-anchor="middle" fill="#4FD1B5" font-family="monospace" font-size="8">API / LOGIC</text>
        <text x="186" y="132" text-anchor="middle" fill="#9CB8B0" font-family="monospace" font-size="9">BACKEND</text>

        <path d="M224 75 H254" stroke="#4FD1B5" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="254,71 262,75 254,79" fill="#4FD1B5"/>

        <ellipse cx="300" cy="54" rx="34" ry="11" stroke="#E9C46A" stroke-width="1.5" fill="rgba(233,196,106,0.1)"/>
        <path d="M266 54 V96 C266 102 281 107 300 107 C319 107 334 102 334 96 V54" stroke="#E9C46A" stroke-width="1.5"/>
        <path d="M266 75 C266 81 281 86 300 86 C319 86 334 81 334 75" stroke="#E9C46A" stroke-width="1" opacity="0.6"/>
        <text x="300" y="132" text-anchor="middle" fill="#9CB8B0" font-family="monospace" font-size="9">DATA STORE</text>
      </svg>`,
    ml: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Distributed ML pipeline diagram">
        <g stroke="#E9C46A" stroke-width="1.4" fill="rgba(233,196,106,0.1)">
          <rect x="20" y="24" width="54" height="26" rx="5"/>
          <rect x="20" y="62" width="54" height="26" rx="5"/>
          <rect x="20" y="100" width="54" height="26" rx="5"/>
        </g>
        <text x="47" y="40" text-anchor="middle" fill="#F4E3B2" font-family="monospace" font-size="8">NODE 01</text>
        <text x="47" y="78" text-anchor="middle" fill="#F4E3B2" font-family="monospace" font-size="8">NODE 02</text>
        <text x="47" y="116" text-anchor="middle" fill="#F4E3B2" font-family="monospace" font-size="8">NODE 03</text>

        <path d="M74 37 L134 75 M74 75 L134 75 M74 113 L134 75" stroke="#9CB8B0" stroke-width="1.2" opacity="0.7"/>

        <circle cx="176" cy="75" r="38" stroke="#FF7A59" stroke-width="1.5" fill="rgba(255,122,89,0.12)"/>
        <circle cx="176" cy="75" r="24" stroke="#E9C46A" stroke-width="1" stroke-dasharray="3 3" opacity="0.85"/>
        <text x="176" y="72" text-anchor="middle" fill="#F4F1E8" font-family="monospace" font-size="9" font-weight="700">DISTRIB.</text>
        <text x="176" y="84" text-anchor="middle" fill="#FF9F7F" font-family="monospace" font-size="8">ML MODEL</text>

        <path d="M214 75 H254" stroke="#4FD1B5" stroke-width="1.5"/>
        <polygon points="254,71 262,75 254,79" fill="#4FD1B5"/>

        <rect x="266" y="36" width="76" height="32" rx="6" stroke="#4FD1B5" stroke-width="1.4" fill="rgba(79,209,181,0.12)"/>
        <text x="304" y="55" text-anchor="middle" fill="#4FD1B5" font-family="monospace" font-size="9" font-weight="700">GENUINE ✓</text>

        <rect x="266" y="82" width="76" height="32" rx="6" stroke="#FF7A59" stroke-width="1.4" fill="rgba(255,122,89,0.12)"/>
        <text x="304" y="101" text-anchor="middle" fill="#FF9F7F" font-family="monospace" font-size="9" font-weight="700">FAKE !!</text>
      </svg>`,
    ai: `
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI medical chatbot dialogue diagram">
        <rect x="20" y="24" width="128" height="36" rx="8" stroke="#E9C46A" stroke-width="1.4" fill="rgba(233,196,106,0.1)"/>
        <text x="34" y="40" fill="#F4E3B2" font-family="monospace" font-size="8">USER INPUT</text>
        <rect x="34" y="46" width="84" height="4" rx="2" fill="#F4F1E8" opacity="0.5"/>

        <rect x="196" y="46" width="144" height="42" rx="8" stroke="#FF7A59" stroke-width="1.5" fill="rgba(255,122,89,0.12)"/>
        <text x="210" y="64" fill="#FF9F7F" font-family="monospace" font-size="8" font-weight="700">AI TRIAGE ENGINE</text>
        <text x="210" y="77" fill="#D2DCD7" font-family="monospace" font-size="7.5">NLP + Symptom Mapping</text>

        <path d="M148 42 H172 V67 H196" stroke="#9CB8B0" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M268 88 V108 H196" stroke="#4FD1B5" stroke-width="1.2" stroke-dasharray="3 3"/>

        <rect x="54" y="92" width="142" height="40" rx="8" stroke="#4FD1B5" stroke-width="1.4" fill="rgba(79,209,181,0.12)"/>
        <text x="70" y="110" fill="#4FD1B5" font-family="monospace" font-size="8" font-weight="700">GUIDED RESPONSE</text>
        <text x="70" y="122" fill="#D2DCD7" font-family="monospace" font-size="7.5">Self-diagnosis insights</text>

        <g transform="translate(306 102)">
          <rect x="0" y="6" width="24" height="12" rx="2" fill="#4FD1B5" opacity="0.85"/>
          <rect x="6" y="0" width="12" height="24" rx="2" fill="#4FD1B5" opacity="0.85"/>
        </g>
      </svg>`,
  };

  const PROJECTS = [
    {
      id: "python-fullstack",
      code: "PRJ-01",
      category: "fullstack",
      catLabel: "Full Stack Web",
      title: "Python & Full Stack Web Applications",
      shortDesc:
        "End-to-end web applications built using Python and modern full stack technologies with responsive UI design.",
      summary:
        "Designed and developed web applications combining Python backends with full stack frontend technologies (HTML, CSS, JavaScript, and React.js). Focused on clean architecture, responsive layouts, and reliable client-server workflows.",
      highlights: [
        "Developed full stack web applications powered by Python.",
        "Built responsive user interfaces using HTML, CSS, JavaScript, and React.js.",
        "Reinforced during Web Development Internship at Livewire Hope College, Coimbatore.",
      ],
      arch: ["Client UI (HTML/CSS/React)", "Application Layer (Python)", "Data Persistence", "Deployment"],
      tags: ["Python", "React.js", "JavaScript", "HTML / CSS", "Full Stack"],
      svg: PROJECT_SVGS.fullstack,
    },
    {
      id: "fake-product-ml",
      code: "PRJ-02",
      category: "ml",
      catLabel: "Big Data & ML",
      title: "Big Data ML-Based Fake Product Detection",
      shortDesc:
        "Identifying counterfeit products using Big Data machine learning workflows powered by distributed learning.",
      summary:
        "An analytical machine learning initiative leveraging distributed learning over large-scale product datasets to distinguish authentic items from counterfeit listings.",
      highlights: [
        "Applies distributed learning principles to handle big data workloads.",
        "Evaluates product attributes and patterns to flag potentially fake products.",
        "Combines data engineering thinking with practical ML classification.",
      ],
      arch: ["Multi-Source Data", "Distributed Nodes", "ML Classifier", "Authenticity Signal"],
      tags: ["Big Data", "Machine Learning", "Distributed Learning", "Analytics"],
      svg: PROJECT_SVGS.ml,
    },
    {
      id: "medical-chatbot",
      code: "PRJ-03",
      category: "ai",
      catLabel: "AI / Healthcare",
      title: "AI-Powered Medical Chatbot for Self-Diagnosis",
      shortDesc:
        "An innovative healthcare solution enabling users to explore symptoms and receive guided AI-powered health information.",
      summary:
        "Artificial Intelligence-Powered Medical Chatbot for Self-Diagnosis: an accessible conversational healthcare interface designed to interpret user queries and provide structured self-diagnosis guidance.",
      highlights: [
        "Conversational interface focused on intuitive symptom intake.",
        "Applies AI concepts to make preliminary health guidance more accessible.",
        "Designed as an innovative healthcare support solution (not a replacement for licensed clinicians).",
      ],
      arch: ["User Query", "AI / NLP Processing", "Symptom Context", "Guided Output"],
      tags: ["Artificial Intelligence", "Chatbot", "Healthcare", "Self-Diagnosis"],
      svg: PROJECT_SVGS.ai,
    },
  ];

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text, label = "Value") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}: ${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`Copied ${label}`);
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  // ---------------------------------------------------------------------------
  // Theme Switcher
  // ---------------------------------------------------------------------------
  const root = document.documentElement;
  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("hs-theme", next); } catch {}
  }
  const savedTheme = (() => {
    try { return localStorage.getItem("hs-theme"); } catch { return null; }
  })();
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);

  $("#themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    showToast(`Switched to ${next === "dark" ? "Abyssal Pine" : "Sage Parchment"} theme`);
  });

  // ---------------------------------------------------------------------------
  // Live IST Clock & Year
  // ---------------------------------------------------------------------------
  function updateClock() {
    const el = $("#liveClock");
    if (!el) return;
    try {
      const now = new Date();
      const t = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      el.textContent = `IST ${t}`;
    } catch {
      el.textContent = "IST LIVE";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------------------
  // Scroll Progress, Scroll Spy & Reveal Animations
  // ---------------------------------------------------------------------------
  const progressBar = $("#scrollProgress");
  const navLinks = $$(".main-nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }

    const offset = window.scrollY + 130;
    let current = "";
    for (const s of sections) {
      if (s.offsetTop <= offset) current = s.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            if (e.target.dataset.countTarget) {
              animateMetricCounter(e.target);
            }
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );
    $$(".reveal").forEach((el) => obs.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in-view"));
  }

  function animateMetricCounter(cell) {
    const target = Number(cell.dataset.countTarget || 0);
    const numEl = cell.querySelector(".metric-num");
    if (!numEl || !target) return;
    const duration = 760;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * target);
      numEl.textContent = String(val).padStart(2, "0");
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---------------------------------------------------------------------------
  // Mobile Drawer
  // ---------------------------------------------------------------------------
  const menuToggle = $("#menuToggle");
  const mobileDrawer = $("#mobileDrawer");
  function setDrawer(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("open", open);
  }
  menuToggle?.addEventListener("click", () => {
    setDrawer(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  $$(".mobile-nav a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  // Copy buttons
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.copyLabel || "Value");
    });
  });

  // ---------------------------------------------------------------------------
  // Skill Matrix & Inspector
  // ---------------------------------------------------------------------------
  let activeSkillId = SKILLS[0].id;
  let skillFilter = "all";

  function renderInspector(skill) {
    if (!skill) return;
    $("#inspectorCat").textContent = skill.catLabel.toUpperCase();
    $("#inspectorTitle").textContent = skill.name;
    $("#inspectorDesc").textContent = skill.description;
    const ul = $("#inspectorList");
    ul.innerHTML = skill.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  function renderSkills() {
    const grid = $("#skillGrid");
    if (!grid) return;
    const list = skillFilter === "all" ? SKILLS : SKILLS.filter((s) => s.category === skillFilter);
    if (!list.some((s) => s.id === activeSkillId)) {
      activeSkillId = list[0]?.id || SKILLS[0].id;
    }
    grid.innerHTML = list
      .map(
        (s) => `
      <button type="button" class="skill-tile ${s.id === activeSkillId ? "active" : ""}" data-skill-id="${s.id}">
        <span class="skill-cat-tag">${escapeHtml(s.catLabel)}</span>
        <span class="skill-name">${escapeHtml(s.name)}</span>
        <span class="skill-count">${s.evidence.length} ref${s.evidence.length > 1 ? "s" : ""}</span>
      </button>`
      )
      .join("");

    $$(".skill-tile", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillId = btn.dataset.skillId;
        $$(".skill-tile", grid).forEach((b) => b.classList.toggle("active", b === btn));
        renderInspector(SKILLS.find((s) => s.id === activeSkillId));
      });
    });

    renderInspector(SKILLS.find((s) => s.id === activeSkillId));
  }

  $$("[data-skill-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      skillFilter = tab.dataset.skillFilter;
      $$("[data-skill-filter]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderSkills();
    });
  });
  renderSkills();

  // ---------------------------------------------------------------------------
  // Projects Grid & Dossier Modal
  // ---------------------------------------------------------------------------
  let projectFilter = "all";
  const projectModal = $("#projectModal");

  function openProjectModal(project) {
    if (!project || !projectModal) return;
    $("#modalKicker").textContent = `${project.code} · ${project.catLabel.toUpperCase()}`;
    $("#modalTitle").textContent = project.title;
    $("#modalVisual").innerHTML = project.svg;
    $("#modalSummary").textContent = project.summary;
    $("#modalPoints").innerHTML = project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    $("#modalArch").innerHTML = project.arch
      .map((step, i) => `${i > 0 ? '<span class="arch-arrow">→</span>' : ""}<span class="arch-step">${escapeHtml(step)}</span>`)
      .join("");
    $("#modalTags").innerHTML = project.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("");
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $("#modalClose")?.addEventListener("click", closeProjectModal);
  $("#modalCloseSecondary")?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const list = projectFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);
    grid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-visual">
          <span class="project-code">${escapeHtml(p.code)}</span>
          ${p.svg}
        </div>
        <div class="project-content">
          <span class="project-cat">${escapeHtml(p.catLabel)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.shortDesc)}</p>
          <div class="chip-row">
            ${p.tags.slice(0, 3).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button type="button" class="project-btn" data-open-project="${p.id}">Inspect Dossier →</button>
            <a href="${PROFILE.github}" target="_blank" rel="noreferrer" class="project-ext">GitHub ↗</a>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-open-project]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(PROJECTS.find((p) => p.id === btn.dataset.openProject));
      });
    });
  }

  $$("[data-project-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      projectFilter = tab.dataset.projectFilter;
      $$("[data-project-filter]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });
  renderProjects();

  // ---------------------------------------------------------------------------
  // Interactive Linux Terminal
  // ---------------------------------------------------------------------------
  const termOut = $("#terminalOutput");
  const termForm = $("#terminalForm");
  const termInput = $("#terminalInput");
  const termCountEl = $("#termCmdCount");
  const cmdHistory = [];
  let historyIndex = -1;
  let executedCount = 0;

  function appendLine(html, cls = "") {
    if (!termOut) return;
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.innerHTML = html;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function appendEcho(cmd) {
    appendLine(`<span class="p">visitor</span>@<span class="h">hari.sh</span>:~$ ${escapeHtml(cmd)}`, "term-cmd-echo");
  }

  const FILES = {
    "summary.txt":
      "Motivated & detail-oriented CS engineer skilled in web development (React.js, JS, HTML, CSS, Python) and cloud/Linux engineering (AWS, Azure, GCP, shell scripting, networking, server automation).",
    "education.txt":
      "Degree   : Bachelor of Computer Science and Engineering\nCollege  : Jayalakshmi Institute of Technology\nDuration : 2022 – 2026",
    "contact.txt":
      `Email    : ${PROFILE.email}\nPhone    : ${PROFILE.phone}\nLocation : ${PROFILE.location}\nGitHub   : ${PROFILE.github}\nLinkedIn : ${PROFILE.linkedin}`,
    "languages.txt": "English  : Fluent\nHindi    : Intermediate",
  };

  const COMMAND_NAMES = [
    "help", "whoami", "ls", "cat", "skills", "experience", "projects",
    "certs", "edu", "contact", "neofetch", "theme", "open", "history",
    "sudo hire-me", "clear",
  ];

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;

    cmdHistory.unshift(cmd);
    historyIndex = -1;
    executedCount += 1;
    if (termCountEl) termCountEl.textContent = `${executedCount} cmd${executedCount === 1 ? "" : "s"}`;

    appendEcho(cmd);
    const parts = cmd.split(/\s+/);
    const base = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").trim();
    const argLow = arg.toLowerCase();

    if (base === "clear") {
      if (termOut) termOut.innerHTML = "";
      appendLine("Terminal cleared. Type 'help' to see available commands.", "dim");
      return;
    }

    if (base === "help") {
      appendLine("Available commands:", "amber");
      appendLine("  whoami            Profile overview", "bright");
      appendLine("  ls [projects]     List portfolio files or projects", "bright");
      appendLine("  cat <file>        Read summary.txt, education.txt, contact.txt, languages.txt", "bright");
      appendLine("  skills            Technical capabilities tree", "bright");
      appendLine("  experience        Internship log (vSphere & Livewire)", "bright");
      appendLine("  projects          Featured engineering builds", "bright");
      appendLine("  certs             Verified certifications", "bright");
      appendLine("  edu               Academic background", "bright");
      appendLine("  neofetch          ASCII badge + system spec", "bright");
      appendLine("  theme dark|light  Switch console theme", "bright");
      appendLine("  open <target>     Jump to section, github, or linkedin", "bright");
      appendLine("  sudo hire-me      Initiate hiring handshake", "bright");
      appendLine("  clear             Clear terminal buffer", "bright");
      return;
    }

    if (base === "whoami") {
      appendLine(`${PROFILE.name} — Cloud Engineer | Linux Admin | Full Stack Developer`, "ok");
      appendLine(`Location : ${PROFILE.location}`, "dim");
      appendLine(`Education: ${PROFILE.degree} (${PROFILE.cohort})`, "dim");
      appendLine(`Stack    : Linux · AWS · GCP · Azure · React.js · Python · JS`, "bright");
      return;
    }

    if (base === "ls") {
      if (argLow === "projects" || argLow === "projects/") {
        appendLine("PRJ-01  python-fullstack-web/", "amber");
        appendLine("PRJ-02  big-data-fake-product-ml/", "amber");
        appendLine("PRJ-03  ai-medical-chatbot/", "amber");
      } else {
        appendLine("summary.txt  education.txt  contact.txt  languages.txt  projects/", "bright");
        appendLine("Tip: try 'cat summary.txt' or 'ls projects'", "dim");
      }
      return;
    }

    if (base === "cat") {
      if (!argLow) {
        appendLine("Usage: cat <filename>  (summary.txt, education.txt, contact.txt, languages.txt)", "amber");
      } else if (FILES[argLow]) {
        appendLine(escapeHtml(FILES[argLow]), "bright");
      } else {
        appendLine(`cat: ${escapeHtml(arg)}: No such file`, "err");
      }
      return;
    }

    if (base === "skills") {
      appendLine("├── Cloud & Linux : Linux Admin, AWS, GCP, Azure, Shell Scripting, Networking", "bright");
      appendLine("├── Web & Stack   : React.js, JavaScript, HTML, CSS, Python, Full Stack", "bright");
      appendLine("└── Extra         : Coding Competitions, UI/UX Design, Oracle BI", "bright");
      return;
    }

    if (base === "experience" || base === "exp") {
      appendLine("[1] Linux Administrator & Cloud Computing Intern", "amber");
      appendLine("    vSphere Technologies, Bangalore · Jan 2026 – Mar 2026", "dim");
      appendLine("[2] Web Development Intern", "amber");
      appendLine("    Livewire Hope College, Coimbatore · Aug 2024 – Sep 2024", "dim");
      return;
    }

    if (base === "projects") {
      PROJECTS.forEach((p) => {
        appendLine(`${p.code}  ${escapeHtml(p.title)}`, "amber");
        appendLine(`        ${escapeHtml(p.catLabel)} — ${escapeHtml(p.tags.join(", "))}`, "dim");
      });
      appendLine(`Browse code: <a class="term-link" href="${PROFILE.github}" target="_blank" rel="noreferrer">${PROFILE.github}</a>`, "bright");
      return;
    }

    if (base === "certs" || base === "certifications") {
      appendLine("✓ Web Development using Python (Aug 2024)", "ok");
      appendLine("✓ Oracle Business Intelligence Foundation", "ok");
      appendLine("✓ Google Cloud Engineering", "ok");
      appendLine("✓ Linux Administration", "ok");
      return;
    }

    if (base === "edu" || base === "education") {
      appendLine(escapeHtml(FILES["education.txt"]), "bright");
      return;
    }

    if (base === "contact") {
      appendLine(`Email   : <a class="term-link" href="mailto:${PROFILE.email}">${PROFILE.email}</a>`, "bright");
      appendLine(`Phone   : ${PROFILE.phone}`, "bright");
      appendLine(`GitHub  : <a class="term-link" href="${PROFILE.github}" target="_blank" rel="noreferrer">${PROFILE.github}</a>`, "bright");
      appendLine(`LinkedIn: <a class="term-link" href="${PROFILE.linkedin}" target="_blank" rel="noreferrer">${PROFILE.linkedin}</a>`, "bright");
      return;
    }

    if (base === "neofetch") {
      appendLine(
        [
          "  ██╗  ██╗███████╗   hariharan@cloud",
          "  ██║  ██║██╔════╝   -------------------------",
          "  ███████║███████╗   Role     : Cloud / Linux / Web",
          "  ██╔══██║╚════██║   Location : Dharmapuri, India",
          "  ██║  ██║███████║   College  : Jayalakshmi Inst. Tech",
          "  ╚═╝  ╚═╝╚══════╝   Cohort   : 2022 – 2026 (B.E. CSE)",
        ].join("\n"),
        "ascii"
      );
      appendLine("  Cloud    : AWS · Google Cloud · Azure", "bright");
      appendLine("  Certs    : 4 verified | Projects: 3 featured", "ok");
      return;
    }

    if (base === "theme") {
      if (argLow === "light" || argLow === "paper" || argLow === "sage") {
        setTheme("light");
        appendLine("Theme switched to Sage Parchment (light).", "ok");
      } else if (argLow === "dark" || argLow === "pine" || argLow === "forest") {
        setTheme("dark");
        appendLine("Theme switched to Abyssal Pine (dark).", "ok");
      } else {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
        appendLine(`Theme toggled -> ${next}.`, "ok");
      }
      return;
    }

    if (base === "open") {
      if (argLow === "github") {
        window.open(PROFILE.github, "_blank", "noopener");
        appendLine("Opening GitHub profile...", "ok");
      } else if (argLow === "linkedin") {
        window.open(PROFILE.linkedin, "_blank", "noopener");
        appendLine("Opening LinkedIn profile...", "ok");
      } else {
        const valid = ["profile", "stack", "experience", "projects", "credentials", "contact"];
        if (valid.includes(argLow)) {
          $(`#${argLow}`)?.scrollIntoView({ behavior: "smooth" });
          appendLine(`Navigating to #${argLow}...`, "ok");
        } else {
          appendLine("Targets: profile, stack, experience, projects, credentials, contact, github, linkedin", "amber");
        }
      }
      return;
    }

    if (base === "history") {
      cmdHistory.slice().reverse().forEach((c, i) => {
        appendLine(`  ${i + 1}  ${escapeHtml(c)}`, "dim");
      });
      return;
    }

    if (cmd.toLowerCase() === "sudo hire-me" || base === "hire-me") {
      appendLine("[sudo] permission granted: Hariharan is ready to join your team.", "ok");
      appendLine(`Reach out directly -> <a class="term-link" href="mailto:${PROFILE.email}">${PROFILE.email}</a>`, "amber");
      appendLine(`Phone: ${PROFILE.phone} · Dharmapuri, India`, "bright");
      $("#contact")?.scrollIntoView({ behavior: "smooth" });
      showToast("Handshake initiated — scrolled to Contact!");
      return;
    }

    appendLine(`bash: ${escapeHtml(base)}: command not found. Try 'help'.`, "err");
  }

  // Initial terminal boot sequence
  const bootLines = [
    { text: "hariharan.sh v2.6.0 — interactive portfolio shell", cls: "amber" },
    { text: "[ OK ] Loaded profile: Hariharan S (Dharmapuri, IN)", cls: "ok" },
    { text: "[ OK ] Mounted internships: vSphere Technologies · Livewire", cls: "ok" },
    { text: "[ OK ] Indexed 3 projects · 4 certifications · 12 skills", cls: "ok" },
    { text: "Type 'help' for commands or click a quick chip below.", cls: "dim" },
  ];
  bootLines.forEach((line, idx) => {
    setTimeout(() => appendLine(line.text, line.cls), idx * 170);
  });

  termForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!termInput) return;
    runCommand(termInput.value);
    termInput.value = "";
  });

  termInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        historyIndex += 1;
        termInput.value = cmdHistory[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        termInput.value = cmdHistory[historyIndex];
      } else {
        historyIndex = -1;
        termInput.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = termInput.value.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_NAMES.find((c) => c.startsWith(val));
      if (match) termInput.value = match;
    }
  });

  $("#termClearBtn")?.addEventListener("click", () => {
    if (termOut) termOut.innerHTML = "";
    appendLine("Terminal cleared. Type 'help' to see available commands.", "dim");
    termInput?.focus();
  });

  $$(".quick-cmds .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      termInput?.focus();
    });
  });

  // ---------------------------------------------------------------------------
  // Ctrl+K Command Palette
  // ---------------------------------------------------------------------------
  const cmdModal = $("#cmdModal");
  const cmdSearch = $("#cmdSearch");
  const cmdList = $("#cmdList");
  let selectedIdx = 0;

  const PALETTE_ACTIONS = [
    { label: "Go to Profile", hint: "#profile", run: () => $("#profile")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Go to Stack Matrix", hint: "#stack", run: () => $("#stack")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Go to Internship Experience", hint: "#experience", run: () => $("#experience")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Go to Projects", hint: "#projects", run: () => $("#projects")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Go to Credentials & Education", hint: "#credentials", run: () => $("#credentials")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Go to Contact", hint: "#contact", run: () => $("#contact")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Focus Interactive Terminal", hint: "shell", run: () => { window.scrollTo({ top: 0, behavior: "smooth" }); setTimeout(() => termInput?.focus(), 350); } },
    { label: "Copy Email Address", hint: PROFILE.email, run: () => copyText(PROFILE.email, "Email") },
    { label: "Copy Phone Number", hint: PROFILE.phone, run: () => copyText(PROFILE.phone, "Phone") },
    {
      label: "Toggle Dark / Light Theme",
      hint: "appearance",
      run: () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
        showToast(`Switched to ${next === "dark" ? "Abyssal Pine" : "Sage Parchment"} theme`);
      },
    },
    { label: "Open GitHub Profile", hint: "external", run: () => window.open(PROFILE.github, "_blank", "noopener") },
    { label: "Open LinkedIn Profile", hint: "external", run: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
  ];

  function getFilteredActions() {
    const q = (cmdSearch?.value || "").trim().toLowerCase();
    return q
      ? PALETTE_ACTIONS.filter((a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q))
      : PALETTE_ACTIONS;
  }

  function renderPalette() {
    if (!cmdList) return;
    const items = getFilteredActions();
    if (selectedIdx >= items.length) selectedIdx = 0;
    if (!items.length) {
      cmdList.innerHTML = `<li class="cmd-empty">No matching actions found.</li>`;
      return;
    }
    cmdList.innerHTML = items
      .map(
        (a, i) => `
      <li class="cmd-item ${i === selectedIdx ? "selected" : ""}" role="option" aria-selected="${i === selectedIdx}" data-idx="${i}">
        <span>${escapeHtml(a.label)}</span>
        <span>${escapeHtml(a.hint)}</span>
      </li>`
      )
      .join("");

    $$(".cmd-item", cmdList).forEach((el) => {
      el.addEventListener("click", () => {
        const item = items[Number(el.dataset.idx)];
        closeCmd();
        item?.run();
      });
    });
  }

  function openCmd() {
    if (!cmdModal) return;
    setDrawer(false);
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    if (cmdSearch) cmdSearch.value = "";
    selectedIdx = 0;
    renderPalette();
    setTimeout(() => cmdSearch?.focus(), 40);
  }

  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.classList.remove("open");
    cmdModal.setAttribute("aria-hidden", "true");
  }

  $("#cmdTrigger")?.addEventListener("click", openCmd);
  $("#mobileCmdBtn")?.addEventListener("click", openCmd);
  $("#footerCmdBtn")?.addEventListener("click", openCmd);
  cmdModal?.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmd();
  });
  cmdSearch?.addEventListener("input", () => {
    selectedIdx = 0;
    renderPalette();
  });
  cmdSearch?.addEventListener("keydown", (e) => {
    const items = getFilteredActions();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(1, items.length);
      renderPalette();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
      renderPalette();
    } else if (e.key === "Enter" && items[selectedIdx]) {
      e.preventDefault();
      const item = items[selectedIdx];
      closeCmd();
      item.run();
    }
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal?.classList.contains("open")) closeCmd();
      else openCmd();
    } else if (e.key === "Escape") {
      closeCmd();
      closeProjectModal();
      setDrawer(false);
    } else if (
      e.key === "/" &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      openCmd();
    }
  });

  // ---------------------------------------------------------------------------
  // Contact Form (Mailto + Copy Payload)
  // ---------------------------------------------------------------------------
  const contactForm = $("#contactForm");
  function buildMessagePayload() {
    const name = ($("#senderName")?.value || "").trim() || "Visitor";
    const email = ($("#senderEmail")?.value || "").trim() || "N/A";
    const topic = $("#senderTopic")?.value || "Portfolio Inquiry";
    const msg = ($("#senderMessage")?.value || "").trim();
    const subject = `[Portfolio] ${topic} — ${name}`;
    const body = `Hi Hariharan,\n\n${msg}\n\n---\nFrom: ${name}\nEmail: ${email}\nTopic: ${topic}`;
    return { subject, body, msg };
  }

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, body } = buildMessagePayload();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast("Opening email draft...");
  });

  $("#copyPayloadBtn")?.addEventListener("click", () => {
    const { subject, body, msg } = buildMessagePayload();
    if (!msg) {
      showToast("Write a short message first");
      $("#senderMessage")?.focus();
      return;
    }
    copyText(`Subject: ${subject}\n\n${body}`, "formatted message");
  });

  // ---------------------------------------------------------------------------
  // Pointer FX (Normal OS Cursor Kept Visible):
  // Orbiting Halo Ring, Constellation Web, Spark Trail, Dual Click Ripples,
  // Aurora Parallax, 3D Tilt & Magnetic Buttons
  // ---------------------------------------------------------------------------
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cursorToggleBtn = $("#cursorToggle");
  const cursorRing = $("#cursorRing");
  const cursorGlow = $("#cursorGlow");
  const cursorLabel = $("#cursorLabel");
  const auroraBg = $(".bg-aurora");
  const canvas = $("#cursorCanvas");

  let cursorFxEnabled = (() => {
    try { return localStorage.getItem("hs-cursor-fx") !== "off"; } catch { return true; }
  })();

  function applyCursorMode() {
    const active = isFinePointer && !reducedMotion && cursorFxEnabled;
    document.body.classList.toggle("custom-cursor-on", active);
    cursorToggleBtn?.setAttribute("aria-pressed", String(active));
    if (!active) {
      cursorRing?.classList.remove("visible");
      cursorGlow?.classList.remove("visible");
      auroraBg?.style.setProperty("--px", "0px");
      auroraBg?.style.setProperty("--py", "0px");
    }
  }
  applyCursorMode();

  cursorToggleBtn?.addEventListener("click", () => {
    cursorFxEnabled = !cursorFxEnabled;
    try { localStorage.setItem("hs-cursor-fx", cursorFxEnabled ? "on" : "off"); } catch {}
    applyCursorMode();
    showToast(`Pointer effects ${cursorFxEnabled ? "enabled" : "disabled"}`);
  });

  // Card spotlight tracking (--mx, --my)
  const SPOTLIGHT_SEL =
    ".pillar, .spec-sheet, .skill-tile, .exp-body, .project-card, .edu-card, .cert-card, .channel-card, .social-link";
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(SPOTLIGHT_SEL);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, { passive: true });

  if (isFinePointer && !reducedMotion && canvas) {
    const ctx = canvas.getContext("2d");
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let mx = -400, my = -400;
    let rx = -400, ry = -400;
    let gx = -400, gy = -400;
    let lastX = -400, lastY = -400;
    let hasMoved = false;
    let pointerInside = false;

    const particles = [];
    const ripples = [];
    const DARK_COLORS = ["#ff7a59", "#4fd1b5", "#e9c46a"];
    const LIGHT_COLORS = ["#c84b31", "#177260", "#b8860b"];

    function getPalette() {
      return root.getAttribute("data-theme") === "light" ? LIGHT_COLORS : DARK_COLORS;
    }

    // Ambient floating constellation stars
    const stars = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * vw,
      y: Math.random() * vh,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      size: 1.2 + Math.random() * 1.8,
      colorIdx: i % 3,
      alpha: 0.28 + Math.random() * 0.32,
    }));

    function spawnParticles(x, y, count, speedScale = 1) {
      const palette = getPalette();
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.45 + Math.random() * 2.15) * speedScale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.02 + Math.random() * 0.024,
          size: 1.5 + Math.random() * 2.6,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      if (particles.length > 105) particles.splice(0, particles.length - 105);
    }

    window.addEventListener("pointermove", (e) => {
      if (!cursorFxEnabled) return;
      mx = e.clientX;
      my = e.clientY;
      pointerInside = true;
      if (!hasMoved) {
        rx = mx; ry = my; gx = mx; gy = my;
        lastX = mx; lastY = my;
        hasMoved = true;
      }

      cursorRing?.classList.add("visible");
      cursorGlow?.classList.add("visible");
      cursorRing?.classList.remove("hidden");
      cursorGlow?.classList.remove("hidden");

      // Subtle aurora parallax tracking
      if (auroraBg) {
        const px = ((mx / vw) - 0.5) * -28;
        const py = ((my / vh) - 0.5) * -22;
        auroraBg.style.setProperty("--px", `${px.toFixed(1)}px`);
        auroraBg.style.setProperty("--py", `${py.toFixed(1)}px`);
      }

      const dist = Math.hypot(mx - lastX, my - lastY);
      if (dist > 7) {
        spawnParticles(mx, my, dist > 26 ? 3 : 1, 0.85);
        lastX = mx;
        lastY = my;
      }

      // Context-aware halo states around normal cursor
      const target = e.target;
      const isTextInput = target?.matches?.("input, textarea");
      const projectCard = target?.closest?.(".project-card");
      const isInteractive = target?.closest?.("a, button, .skill-tile, .chip, .tab, .cmd-item");

      cursorRing?.classList.toggle("typing", Boolean(isTextInput));

      if (!isTextInput && projectCard && !target?.closest?.("a")) {
        cursorRing?.classList.add("labeled");
        cursorRing?.classList.remove("hover");
        if (cursorLabel) cursorLabel.textContent = "OPEN";
      } else if (!isTextInput && isInteractive) {
        cursorRing?.classList.add("hover");
        cursorRing?.classList.remove("labeled");
        if (cursorLabel) cursorLabel.textContent = "";
      } else {
        cursorRing?.classList.remove("hover", "labeled");
        if (cursorLabel) cursorLabel.textContent = "";
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      pointerInside = false;
      cursorRing?.classList.add("hidden");
      cursorGlow?.classList.add("hidden");
    });

    window.addEventListener("pointerdown", (e) => {
      if (!cursorFxEnabled) return;
      cursorRing?.classList.add("pressed");
      const palette = getPalette();
      // Dual harmonic shockwave ripples + spark burst
      ripples.push({ x: e.clientX, y: e.clientY, r: 5, speed: 3.1, life: 1, color: palette[0] });
      ripples.push({ x: e.clientX, y: e.clientY, r: 2, speed: 1.9, life: 0.9, color: palette[1] });
      spawnParticles(e.clientX, e.clientY, 16, 1.95);
    });

    window.addEventListener("pointerup", () => {
      cursorRing?.classList.remove("pressed");
    });

    // Subtle 3D tilt on project cards
    let activeTiltCard = null;
    document.addEventListener("pointermove", (e) => {
      if (!cursorFxEnabled) return;
      const card = e.target.closest?.(".project-card");
      if (activeTiltCard && activeTiltCard !== card) {
        activeTiltCard.style.transform = "";
      }
      if (!card) {
        activeTiltCard = null;
        return;
      }
      activeTiltCard = card;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-6px)`;
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      if (activeTiltCard) {
        activeTiltCard.style.transform = "";
        activeTiltCard = null;
      }
    });

    // Gentle magnetic pull on buttons, chips & brand mark
    $$(".btn-primary, .btn-secondary, .chip, .brand-mark").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (!cursorFxEnabled) return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });

    // Main 60fps animation loop
    function tick() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      gx += (mx - gx) * 0.07;
      gy += (my - gy) * 0.07;

      if (cursorRing) cursorRing.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (cursorGlow) cursorGlow.style.transform = `translate3d(${gx - 210}px, ${gy - 210}px, 0)`;

      if (ctx) {
        ctx.clearRect(0, 0, vw, vh);
        const palette = getPalette();

        if (cursorFxEnabled) {
          // Drift ambient micro-stars & link nearby ones to the pointer
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            s.x += s.vx;
            s.y += s.vy;
            if (s.x < -10) s.x = vw + 10;
            if (s.x > vw + 10) s.x = -10;
            if (s.y < -10) s.y = vh + 10;
            if (s.y > vh + 10) s.y = -10;

            // Gentle pointer magnetic pull
            if (pointerInside) {
              const dx = mx - s.x;
              const dy = my - s.y;
              const d = Math.hypot(dx, dy);
              if (d < 135 && d > 1) {
                s.x += (dx / d) * 0.22;
                s.y += (dy / d) * 0.22;
                ctx.beginPath();
                ctx.moveTo(s.x, s.y);
                ctx.lineTo(mx, my);
                ctx.strokeStyle = palette[s.colorIdx];
                ctx.globalAlpha = (1 - d / 135) * 0.28;
                ctx.lineWidth = 0.9;
                ctx.stroke();
              }
            }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = palette[s.colorIdx];
            ctx.globalAlpha = s.alpha;
            ctx.fill();
          }

          // Connect nearby trail particles into a delicate glowing constellation
          for (let i = 0; i < particles.length; i++) {
            const a = particles[i];
            for (let j = i + 1; j < Math.min(particles.length, i + 7); j++) {
              const b = particles[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < 78) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = a.color;
                ctx.globalAlpha = (1 - d / 78) * Math.min(a.life, b.life) * 0.24;
                ctx.lineWidth = 0.85;
                ctx.stroke();
              }
            }
          }
        }

        // Draw dual click shockwave ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += rp.speed;
          rp.life -= 0.032;
          if (rp.life <= 0) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.strokeStyle = rp.color;
          ctx.globalAlpha = rp.life * 0.72;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Draw ember trail particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.955;
          p.vy *= 0.955;
          p.life -= p.decay;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.life * 0.82;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
