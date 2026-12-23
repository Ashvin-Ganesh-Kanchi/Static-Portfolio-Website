/* =========================================================================
   Ashvin Ganesh — Editorial Portfolio Interactive Script
   Theme default: warm light paper (dark toggle supported), project filter,
   alternating showcase rows, overview modal, copy buttons & mailto form.
   ========================================================================= */

(function () {
  "use strict";

  const PROJECTS = [
    {
      id: "human-action",
      index: "01",
      title: "Human Action Detection and Visualization",
      fullTitle: "Human Action Detection and Visualization using Python and Machine Learning",
      categories: ["ml", "viz"],
      categoryLabel: "ML · VISUALIZATION",
      wash: "teal-wash",
      summary:
        "Built a Python and Machine Learning workflow to classify human actions and present predictions through clear analytical visualizations.",
      highlights: [
        "End-to-end preprocessing, feature preparation, and ML classification pipeline in Python.",
        "Visualized class distributions and detection outcomes to make model behavior easy to interpret.",
        "Focused on translating raw prediction outputs into readable insights."
      ],
      tags: ["Python", "Machine Learning", "Data Visualization"],
      art: `
        <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="20" y="14" width="96" height="92" rx="6" stroke="#0f766e" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="4 4"/>
          <circle cx="68" cy="37" r="9" fill="#0f766e" fill-opacity="0.2" stroke="#0f766e" stroke-width="2"/>
          <path d="M68 46 L68 74 M68 55 L50 47 M68 55 L86 63 M68 74 L54 94 M68 74 L84 94" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="144" y="24" width="152" height="14" rx="2" fill="#0f766e" fill-opacity="0.16"/>
          <rect x="144" y="24" width="126" height="14" rx="2" fill="#0f766e"/>
          <rect x="144" y="52" width="152" height="14" rx="2" fill="#c2410c" fill-opacity="0.15"/>
          <rect x="144" y="52" width="96" height="14" rx="2" fill="#c2410c"/>
          <rect x="144" y="80" width="152" height="14" rx="2" fill="#0f766e" fill-opacity="0.16"/>
          <rect x="144" y="80" width="66" height="14" rx="2" fill="#0f766e" fill-opacity="0.65"/>
        </svg>`
    },
    {
      id: "order-prediction",
      index: "02",
      title: "Order Prediction and Visualization",
      fullTitle: "Order Prediction and Visualization using Python and Machine Learning",
      categories: ["ml", "viz"],
      categoryLabel: "FORECASTING · VIZ",
      wash: "terra-wash",
      summary:
        "Analyzed historical order patterns using Python and Machine Learning models paired with trend visualizations to support demand planning.",
      highlights: [
        "Exploratory data analysis and trend inspection across order-related features.",
        "Supervised ML model development for predicting expected order volume.",
        "Clear chart-based visualization of patterns, comparisons, and model predictions."
      ],
      tags: ["Python", "Machine Learning", "Pandas", "Visualization"],
      art: `
        <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g stroke="currentColor" stroke-opacity="0.16">
            <line x1="24" y1="96" x2="296" y2="96"/><line x1="24" y1="68" x2="296" y2="68"/><line x1="24" y1="40" x2="296" y2="40"/>
          </g>
          <rect x="34" y="64" width="24" height="32" fill="#0f766e" fill-opacity="0.55"/>
          <rect x="74" y="48" width="24" height="48" fill="#0f766e" fill-opacity="0.72"/>
          <rect x="114" y="54" width="24" height="42" fill="#0f766e" fill-opacity="0.62"/>
          <rect x="154" y="34" width="24" height="62" fill="#0f766e"/>
          <rect x="194" y="40" width="24" height="56" fill="#c2410c" fill-opacity="0.8"/>
          <rect x="234" y="24" width="24" height="72" fill="#c2410c"/>
          <path d="M46 58 L86 43 L126 49 L166 29 L206 35 L246 19 L282 15" stroke="#c2410c" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>
          <circle cx="246" cy="19" r="4.5" fill="#c2410c"/>
        </svg>`
    },
    {
      id: "bike-sharing",
      index: "03",
      title: "Bike Sharing Demand Prediction",
      fullTitle: "Bike Sharing Demand Prediction and Visualization using Python and Machine Learning",
      categories: ["ml", "viz"],
      categoryLabel: "ML · ANALYTICS",
      wash: "teal-wash",
      summary:
        "Modeled bike-sharing demand using Python and Machine Learning, uncovering time and usage trends through rich visual analytics.",
      highlights: [
        "Examined temporal and contextual drivers influencing bike rental demand.",
        "Trained regression-focused ML models to estimate demand levels.",
        "Created visual breakdowns comparing actual vs. predicted demand patterns."
      ],
      tags: ["Python", "Machine Learning", "Data Visualization"],
      art: `
        <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M20 92 Q72 26 118 68 T214 36 T300 54" stroke="#0f766e" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M20 84 Q72 44 118 76 T214 50 T300 64" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/>
          <circle cx="118" cy="68" r="4.5" fill="#0f766e"/>
          <circle cx="214" cy="36" r="4.5" fill="#0f766e"/>
          <circle cx="214" cy="50" r="4" fill="#c2410c"/>
        </svg>`
    },
    {
      id: "pneumonia-dl",
      index: "04",
      title: "Pneumonia Classification & Model Training",
      fullTitle: "Pneumonia Classification and Model Training using Python, Machine Learning and Deep Learning",
      categories: ["ml", "dl"],
      categoryLabel: "DEEP LEARNING",
      wash: "terra-wash",
      summary:
        "Developed and trained machine learning and deep learning models in Python for pneumonia classification workflows.",
      highlights: [
        "Structured image/data preparation pipeline for binary classification tasks.",
        "Trained and evaluated deep learning and ML models using Python.",
        "Emphasized disciplined model training workflows and classification interpretation."
      ],
      tags: ["Python", "Machine Learning", "Deep Learning"],
      art: `
        <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g stroke="#0f766e" stroke-opacity="0.35" stroke-width="1.3">
            <line x1="64" y1="28" x2="152" y2="24"/><line x1="64" y1="28" x2="152" y2="60"/><line x1="64" y1="28" x2="152" y2="96"/>
            <line x1="64" y1="60" x2="152" y2="24"/><line x1="64" y1="60" x2="152" y2="60"/><line x1="64" y1="60" x2="152" y2="96"/>
            <line x1="64" y1="92" x2="152" y2="60"/><line x1="64" y1="92" x2="152" y2="96"/>
            <line x1="168" y1="24" x2="248" y2="44"/><line x1="168" y1="60" x2="248" y2="44"/><line x1="168" y1="60" x2="248" y2="76"/><line x1="168" y1="96" x2="248" y2="76"/>
          </g>
          <circle cx="58" cy="28" r="7.5" fill="#0f766e" fill-opacity="0.65"/><circle cx="58" cy="60" r="7.5" fill="#0f766e"/><circle cx="58" cy="92" r="7.5" fill="#0f766e" fill-opacity="0.65"/>
          <circle cx="160" cy="24" r="8.5" fill="#c2410c" fill-opacity="0.72"/><circle cx="160" cy="60" r="8.5" fill="#c2410c"/><circle cx="160" cy="96" r="8.5" fill="#c2410c" fill-opacity="0.72"/>
          <circle cx="256" cy="44" r="9.5" fill="#0f766e"/><circle cx="256" cy="76" r="9.5" fill="#0f766e" fill-opacity="0.45"/>
        </svg>`
    }
  ];

  // Theme toggle (new default: light warm ivory editorial theme)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ashvin_editorial_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ashvin_editorial_theme", next);
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      })
    );
  }

  // Scroll progress & active nav
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && h > 0) progressBar.style.width = `${Math.min(100, (y / h) * 100)}%`;
    if (header) header.classList.toggle("scrolled", y > 10);
    let active = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 160) active = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${active}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Alternating Horizontal Project Rows
  const grid = document.getElementById("projectsGrid");
  function renderProjects(filter = "all") {
    if (!grid) return;
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));
    grid.innerHTML = list
      .map(
        (p, i) => `
        <article class="project-row ${i % 2 === 1 ? "reverse" : ""}" tabindex="0" role="button" data-project-id="${p.id}">
          <div class="project-visual ${p.wash}">
            <div class="pv-meta mono">
              <span>CASE ${p.index}</span>
              <span>${p.categoryLabel}</span>
            </div>
            ${p.art}
          </div>
          <div class="project-info">
            <span class="project-num mono">PROJECT ${p.index}</span>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="tag-row">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
            <span class="project-cta mono">Read Overview <span class="arr">→</span></span>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".project-row").forEach((row) => {
      const open = () => openModal(row.dataset.projectId);
      row.addEventListener("click", open);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }
  renderProjects("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Modal
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !modal || !modalBody) return;
    modalBody.innerHTML = `
      <div class="modal-eyebrow mono">PROJECT ${p.index} · ${p.categoryLabel}</div>
      <h3 class="modal-title" id="modalTitle">${p.fullTitle}</h3>
      <p class="modal-desc">${p.summary}</p>
      <div class="modal-section-label mono">Key Focus Areas</div>
      <ul class="modal-list">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      <div class="modal-section-label mono">Technologies</div>
      <div class="tag-row">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Toast & Copy
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
  }
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try { await navigator.clipboard.writeText(val); } catch {
        const ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`COPIED · ${val}`);
    });
  });

  // Mailto form
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const href =
        `mailto:ashvingnsh@gmail.com?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(`Hi Ashvin,\n\n${message}\n\n— ${name}`)}`;
      showToast("OPENING EMAIL CLIENT...");
      window.location.href = href;
      form.reset();
    });
  }

  const yr = document.getElementById("yearNow");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
