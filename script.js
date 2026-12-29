/* ==========================================================================
   SUNNY KUMAR — Portfolio Configuration & Interactions
   Edit PORTFOLIO_CONFIG below to update your email, socials, projects, and tools.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  name: "Sunny Kumar",
  tagline: "Code. Design. Create.",
  email: "sunnykumarspns@gmail.com",
  resumePdfUrl: "assets/resume.pdf",

  socials: [
    { label: "Instagram", url: "https://www.instagram.com/sksunny_official1?jplx=MWwxZGN3eXdjanpxdg==" },
    { label: "YouTube", url: "https://youtube.com/" },
    { label: "GitHub", url: "https://github.com/sunnykumar-boop" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
    { label: "Behance", url: "https://behance.net/" }
  ],

  projects: [
    {
      id: "pulse-commerce",
      category: "web",
      categoryLabel: "Web Dev",
      title: "Pulse Dashboard & Store",
      year: "2026",
      role: "Web Developer · Full-Stack UI",
      image: "assets/work-web-2.svg",
      summary: "Dark-mode analytics dashboard and e-commerce interface focused on clarity, speed, and conversion.",
      description: "Structured to turn complex revenue, traffic, and order data into clean visual modules with instant filtering, strong contrast, and a cohesive component system.",
      deliverables: "Web App UI, Component Library, Data Visuals",
      tools: ["React", "TypeScript", "Tailwind CSS", "Vite"]
    },
    {
      id: "neon-dusk-posters",
      category: "design",
      categoryLabel: "Graphic Design",
      title: "Swiss Geometric Poster Series",
      year: "2026",
      role: "Graphic Designer · Art Direction",
      image: "assets/work-design-1.jpg",
      summary: "Triptych geometric poster campaign balancing warm bone paper, obsidian ink, and vermilion accents.",
      description: "An editorial print and digital poster series exploring rhythmic geometry, modular Swiss grids, and sharp spot-color contrast built for both gallery frames and social feeds.",
      deliverables: "Poster Series, Social Cuts, Visual Guidelines",
      tools: ["Illustrator", "Photoshop", "Grid Systems"]
    },
    {
      id: "aether-coffee-brand",
      category: "design",
      categoryLabel: "Graphic Design",
      title: "Aether Brand & Packaging",
      year: "2025",
      role: "Graphic Designer · Brand Identity",
      image: "assets/work-design-2.jpg",
      summary: "Minimalist luxury packaging system, embossed stationery, and tactile print direction.",
      description: "Crafted a quiet, confident brand identity pairing matte black finishes with warm cream stock and restrained blind-emboss marks across boxes, envelopes, and cards.",
      deliverables: "Logo Mark, Packaging Mockups, Stationery Suite",
      tools: ["Illustrator", "Photoshop", "Figma"]
    },
    {
      id: "midnight-run-film",
      category: "video",
      categoryLabel: "Video Editing",
      title: "Midnight Run — Visual Cut",
      year: "2026",
      role: "Video Editor · Pacing & Color",
      image: "assets/work-video-1.jpg",
      summary: "High-energy night automotive edit with beat-synced cuts, speed ramps, and amber-teal grading.",
      description: "Edited for atmosphere and pacing: layered sound design, rain ambience, dynamic speed ramps, and a custom filmic grade that brings wet street reflections to life.",
      deliverables: "60s Hero Cut, Vertical Reel, Sound Mix",
      tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"]
    },
    {
      id: "creator-docu-reel",
      category: "video",
      categoryLabel: "Video Editing",
      title: "Creator Studio Docu-Reel",
      year: "2025",
      role: "Video Editor · Narrative & Motion",
      image: "assets/work-video-2.jpg",
      summary: "Moody behind-the-scenes studio edit blending warm film emulation, tight cuts, and clean titles.",
      description: "Shaped raw studio footage into a focused story supported by subtle transitions, crisp lower-thirds, and warm cinema color grading balanced for YouTube and Reels.",
      deliverables: "Full YouTube Cut, Hook Teaser, Thumbnail",
      tools: ["Premiere Pro", "After Effects", "Photoshop"]
    }
  ],

  toolkit: {
    code: [
      { name: "HTML5 & Semantics", level: "Core" },
      { name: "CSS3 / Grid / Motion", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "React & Next.js", level: "Frontend" },
      { name: "Tailwind CSS", level: "Styling" },
      { name: "Git & Deployment", level: "Workflow" }
    ],
    design: [
      { name: "Adobe Photoshop", level: "Imaging" },
      { name: "Adobe Illustrator", level: "Vector" },
      { name: "Figma", level: "UI / UX" },
      { name: "Typography & Grids", level: "System" },
      { name: "Posters & Thumbnails", level: "Social" },
      { name: "Brand Identity", level: "Print / Web" }
    ],
    video: [
      { name: "Premiere Pro", level: "Editing" },
      { name: "After Effects", level: "Motion" },
      { name: "DaVinci Resolve", level: "Color" },
      { name: "Sound Design & Mix", level: "Audio" },
      { name: "Speed Ramps", level: "Pacing" },
      { name: "Reels / YouTube", level: "Formats" }
    ]
  }
};

// State
let activeFilter = "all";
let modalIndex = -1;
let lastFocused = null;
let toastTimer;

// DOM cache
const $ = (id) => document.getElementById(id);
const siteHeader = $("siteHeader");
const scrollProgress = $("scrollProgress");
const themeToggle = $("themeToggle");
const menuToggle = $("menuToggle");
const mobileMenu = $("mobileMenu");
const projectsGrid = $("projectsGrid");
const toolkitGrid = $("toolkitGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const tabBtns = document.querySelectorAll(".tab-btn");
const toast = $("toast");

// Modal DOM
const projectModal = $("projectModal");
const modalClose = $("modalClose");
const modalImage = $("modalImage");
const modalCategory = $("modalCategory");
const modalRole = $("modalRole");
const modalTitle = $("modalTitle");
const modalYear = $("modalYear");
const modalDescription = $("modalDescription");
const modalDeliverables = $("modalDeliverables");
const modalTools = $("modalTools");
const modalPrev = $("modalPrev");
const modalNext = $("modalNext");
const modalLiveLink = $("modalLiveLink");
const modalRepoLink = $("modalRepoLink");
const modalInquire = $("modalInquire");

/* Helpers */
function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function getFilteredProjects() {
  return activeFilter === "all"
    ? PORTFOLIO_CONFIG.projects
    : PORTFOLIO_CONFIG.projects.filter((p) => p.category === activeFilter);
}

/* Theme (default dark obsidian) */
function initTheme() {
  const saved = localStorage.getItem("sk-editorial-theme");
  document.documentElement.setAttribute("data-theme", saved === "light" ? "light" : "dark");

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sk-editorial-theme", next);
    showToast(next === "dark" ? "Obsidian dark mode" : "Gallery light mode");
  });
}

/* Header, Scroll Progress & Active Nav */
function initScrollUI() {
  const navLinks = document.querySelectorAll(".nav-link");
  const dockLinks = document.querySelectorAll(".dock-link[data-dock]");
  const sections = [...document.querySelectorAll("main section[id]")];

  const onScroll = () => {
    const y = window.scrollY;
    siteHeader.classList.toggle("scrolled", y > 24);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;

    let activeId = "top";
    for (const sec of sections) {
      if (y >= sec.offsetTop - 160) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href")?.slice(1) === activeId);
    });
    dockLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.dock === activeId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Mobile Menu */
function initMobileMenu() {
  const setOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuToggle.addEventListener("click", () => setOpen(!mobileMenu.classList.contains("open")));
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) setOpen(false);
  });
}

/* Live 24fps Cinema Timecode */
function initTimecode() {
  const el = $("liveTimecode");
  if (!el) return;
  const start = Date.now();
  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    const ms = Date.now() - start;
    const total = Math.floor(ms / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const f = Math.floor(((ms % 1000) / 1000) * 24);
    el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  };
  tick();
  setInterval(tick, 1000 / 12);
}

/* Subtle Pointer Effects (Card Spotlight + Hero Frame Tilt) */
function initPointerEffects() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(pointer: fine)").matches
  ) return;

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  const frame = $("heroFrame");
  if (frame) {
    frame.addEventListener("mousemove", (e) => {
      const r = frame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    frame.addEventListener("mouseleave", () => {
      frame.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    });
  }
}

/* Projects & Filters */
function updateFilterCounts() {
  const counts = {
    all: PORTFOLIO_CONFIG.projects.length,
    web: PORTFOLIO_CONFIG.projects.filter((p) => p.category === "web").length,
    design: PORTFOLIO_CONFIG.projects.filter((p) => p.category === "design").length,
    video: PORTFOLIO_CONFIG.projects.filter((p) => p.category === "video").length
  };
  Object.entries(counts).forEach(([k, v]) => {
    const el = document.querySelector(`[data-count="${k}"]`);
    if (el) el.textContent = String(v);
  });
}

function renderProjects() {
  const items = getFilteredProjects();
  projectsGrid.innerHTML = "";

  items.forEach((project, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "project-card";
    card.setAttribute("aria-label", `Open case study for ${project.title}`);
    card.innerHTML = `
      <div class="project-media">
        <img src="${project.image}" alt="${project.title} — ${project.categoryLabel}" loading="lazy" />
        <span class="project-cat${project.liveUrl ? " is-live" : ""}">${project.liveUrl ? '<i class="live-dot"></i>' : ""}${project.categoryLabel}</span>
        <span class="project-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17 17 7"></path>
            <path d="M7 7h10v10"></path>
          </svg>
        </span>
      </div>
      <div class="project-body">
        <div class="project-head">
          <h3>${project.title}</h3>
          <span class="project-year">${project.year}</span>
        </div>
        <p class="project-summary">${project.summary}</p>
        <div class="project-tags">
          ${project.tools.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    `;
    card.addEventListener("click", () => openModal(idx));
    projectsGrid.appendChild(card);
  });
}

function applyFilter(key) {
  activeFilter = key;
  filterBtns.forEach((btn) => {
    const active = btn.dataset.filter === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderProjects();
}

function initFilters() {
  updateFilterCounts();
  renderProjects();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  document.querySelectorAll("[data-jump-filter]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.dataset.jumpFilter;
      if (!target) return;
      applyFilter(target);
      $("work")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* Case Study Modal */
function populateModal(idx) {
  const list = getFilteredProjects();
  if (!list.length) return;
  modalIndex = (idx + list.length) % list.length;
  const p = list[modalIndex];

  modalImage.src = p.image;
  modalImage.alt = `${p.title} preview`;
  modalCategory.textContent = p.categoryLabel;
  modalRole.textContent = p.role;
  modalTitle.textContent = p.title;
  modalYear.textContent = p.year;
  modalDescription.textContent = p.description;
  modalDeliverables.textContent = p.deliverables;
  modalTools.innerHTML = p.tools.map((t) => `<span class="tag">${t}</span>`).join("");

  if (p.liveUrl) {
    modalLiveLink.href = p.liveUrl;
    modalLiveLink.hidden = false;
  } else {
    modalLiveLink.hidden = true;
  }
  if (p.repoUrl) {
    modalRepoLink.href = p.repoUrl;
    modalRepoLink.hidden = false;
  } else {
    modalRepoLink.hidden = true;
  }

  modalInquire.dataset.serviceKey = p.category;
  const multi = list.length > 1;
  modalPrev.hidden = !multi;
  modalNext.hidden = !multi;
}

function openModal(idx) {
  lastFocused = document.activeElement;
  populateModal(idx);
  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  projectModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function initModal() {
  modalClose.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", () => populateModal(modalIndex - 1));
  modalNext.addEventListener("click", () => populateModal(modalIndex + 1));

  modalInquire.addEventListener("click", () => {
    const key = modalInquire.dataset.serviceKey;
    if (key) {
      document.querySelectorAll('input[name="service"]').forEach((box) => {
        box.checked = box.dataset.serviceKey === key;
      });
    }
    closeModal();
  });

  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (projectModal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") populateModal(modalIndex - 1);
    if (e.key === "ArrowRight") populateModal(modalIndex + 1);
  });
}

/* Toolkit Tabs */
function renderToolkit(category) {
  const list = PORTFOLIO_CONFIG.toolkit[category] || [];
  toolkitGrid.innerHTML = list
    .map(
      (item) => `
      <div class="tool-item">
        <strong>${item.name}</strong>
        <span>${item.level}</span>
      </div>
    `
    )
    .join("");
}

function initToolkit() {
  renderToolkit("code");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderToolkit(btn.dataset.toolTab);
    });
  });
}

/* Contact & Socials */
function initContact() {
  const emailLink = $("emailLink");
  const copyBtn = $("copyEmailBtn");
  const socialLinks = $("socialLinks");
  const form = $("contactForm");
  const formError = $("formError");
  const formSuccess = $("formSuccess");
  const formSuccessText = $("formSuccessText");
  const mailtoBtn = $("mailtoLaunchBtn");
  const resetBtn = $("resetFormBtn");

  emailLink.textContent = PORTFOLIO_CONFIG.email;
  emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;

  socialLinks.innerHTML = PORTFOLIO_CONFIG.socials
    .map(
      (s) => `
      <a class="social-link" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <span>${s.label}</span>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 17 17 7"></path>
          <path d="M7 7h10v10"></path>
        </svg>
      </a>
    `
    )
    .join("");

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(PORTFOLIO_CONFIG.email);
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formError.textContent = "";

    const name = $("senderName").value.trim();
    const email = $("senderEmail").value.trim();
    const message = $("senderMessage").value.trim();
    const services = [...form.querySelectorAll('input[name="service"]:checked')].map((i) => i.value);

    if (!name) {
      formError.textContent = "Please enter your name.";
      $("senderName").focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = "Please enter a valid email address.";
      $("senderEmail").focus();
      return;
    }
    if (!message) {
      formError.textContent = "Please share a quick summary of your project.";
      $("senderMessage").focus();
      return;
    }

    const serviceText = services.length ? services.join(", ") : "General Inquiry";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name} (${serviceText})`);
    const body = encodeURIComponent(
      `Hi Sunny,\n\nName: ${name}\nEmail: ${email}\nServices: ${serviceText}\n\nProject Brief:\n${message}\n`
    );
    mailtoBtn.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;

    const submitBtn = form.querySelector(".form-submit");
    const originalLabel = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    let savedToDb = false;
    if (window.PortfolioSupabase?.enabled) {
      try {
        await window.PortfolioSupabase.insert("sk_contact_messages", {
          name,
          email,
          services,
          message
        });
        savedToDb = true;
      } catch (err) {
        console.warn("Supabase contact save fallback:", err);
      }
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }

    if (savedToDb) {
      formSuccessText.textContent = `Thanks, ${name}! Your message has been saved directly to Sunny's inbox. You can also open your email app below if you'd like to send a copy.`;
      showToast("Message sent successfully!");
    } else {
      formSuccessText.textContent = `Thanks, ${name}. Your brief for ${serviceText} is ready — click below to open your email app.`;
      showToast("Brief ready to send");
    }

    form.hidden = true;
    formSuccess.hidden = false;
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    formSuccess.hidden = true;
    form.hidden = false;
  });
}

/* Scroll Reveal */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* Resume PDF Viewer Modal */
function initResumeModal() {
  const openBtn = $("openResumeBtn");
  const modal = $("resumeModal");
  const closeBtn = $("resumeClose");
  const openTab = $("resumeOpenTab");
  const dlLink = $("resumePdfDownload");
  if (!openBtn || !modal || !closeBtn) return;

  const pdfUrl = PORTFOLIO_CONFIG.resumePdfUrl || "assets/resume.pdf";
  if (openTab) openTab.href = pdfUrl;
  if (dlLink) dlLink.href = pdfUrl;

  let prevFocus = null;
  const open = () => {
    prevFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
  };

  openBtn.addEventListener("click", open);
  const dockResumeBtn = $("dockResumeBtn");
  if (dockResumeBtn) dockResumeBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}

/* Sync Portfolio Content from Supabase Backend */
function renderSocialLinks() {
  const container = $("socialLinks");
  if (!container) return;
  container.innerHTML = PORTFOLIO_CONFIG.socials
    .map(
      (s) => `
      <a class="social-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
        <span>${escapeHtml(s.label)}</span>
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 17 17 7"></path>
          <path d="M7 7h10v10"></path>
        </svg>
      </a>
    `
    )
    .join("");
}

function renderExperiences(rows) {
  const timeline = $("expTimeline");
  if (!timeline || !Array.isArray(rows) || !rows.length) return;
  timeline.innerHTML = rows
    .map((item) => {
      const side = item.side === "left" ? "left" : "right";
      return `
        <article class="exp-item ${side} reveal is-visible">
          <span class="exp-dot" aria-hidden="true"></span>
          <div class="card exp-card">
            <h4>${escapeHtml(item.title)}</h4>
            <p class="exp-meta">${escapeHtml(item.company)} &bull; ${escapeHtml(item.period)}</p>
            <p>${escapeHtml(item.description)}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function applyProfileFromDb(row) {
  if (!row) return;
  if (row.name) PORTFOLIO_CONFIG.name = row.name;
  if (row.tagline) PORTFOLIO_CONFIG.tagline = row.tagline;
  if (row.email) PORTFOLIO_CONFIG.email = row.email;
  if (row.resume_url) PORTFOLIO_CONFIG.resumePdfUrl = row.resume_url;
  if (Array.isArray(row.socials) && row.socials.length) {
    PORTFOLIO_CONFIG.socials = row.socials;
    renderSocialLinks();
  }

  const emailLink = $("emailLink");
  if (emailLink && row.email) {
    emailLink.textContent = row.email;
    emailLink.href = `mailto:${row.email}`;
  }
  const aboutBio = $("aboutBio");
  if (aboutBio && row.bio) aboutBio.textContent = row.bio;
  const aboutName = $("aboutName");
  if (aboutName && row.name) aboutName.textContent = row.name;
  const aboutAge = $("aboutAge");
  if (aboutAge && row.age) aboutAge.textContent = row.age;
  const aboutEmail = $("aboutEmail");
  if (aboutEmail && row.email) {
    aboutEmail.textContent = row.email;
    aboutEmail.href = `mailto:${row.email}`;
  }
  const aboutExperience = $("aboutExperience");
  if (aboutExperience && row.experience_label) aboutExperience.textContent = row.experience_label;
  const aboutPhone = $("aboutPhone");
  if (aboutPhone && row.phone) {
    aboutPhone.textContent = row.phone;
    aboutPhone.href = `tel:${row.phone.replace(/\s+/g, "")}`;
  }
  const aboutLocation = $("aboutLocation");
  if (aboutLocation && row.location) aboutLocation.textContent = row.location;
  const aboutDownloadCv = $("aboutDownloadCv");
  if (aboutDownloadCv && row.resume_url) aboutDownloadCv.href = row.resume_url;
  const openTab = $("resumeOpenTab");
  if (openTab && row.resume_url) openTab.href = row.resume_url;
  const dlLink = $("resumePdfDownload");
  if (dlLink && row.resume_url) dlLink.href = row.resume_url;
}

async function syncFromSupabase() {
  const sb = window.PortfolioSupabase;
  if (!sb?.enabled) return;

  const [profileRes, projectsRes, expRes, toolkitRes] = await Promise.allSettled([
    sb.select("sk_portfolio_profile", "id=eq.1&select=*"),
    sb.select("sk_portfolio_projects", "is_published=eq.true&order=sort_order.asc&select=*"),
    sb.select("sk_portfolio_experiences", "order=sort_order.asc&select=*"),
    sb.select("sk_portfolio_toolkit", "order=sort_order.asc&select=*")
  ]);

  if (profileRes.status === "fulfilled" && profileRes.value?.[0]) {
    applyProfileFromDb(profileRes.value[0]);
  }

  if (projectsRes.status === "fulfilled" && Array.isArray(projectsRes.value) && projectsRes.value.length) {
    PORTFOLIO_CONFIG.projects = projectsRes.value.map((p) => ({
      id: p.id,
      category: p.category,
      categoryLabel: p.category_label,
      title: p.title,
      year: p.year,
      role: p.role,
      image: p.image_url,
      liveUrl: p.live_url || "",
      repoUrl: p.repo_url || "",
      summary: p.summary,
      description: p.description,
      deliverables: p.deliverables,
      tools: Array.isArray(p.tools) ? p.tools : []
    }));
    updateFilterCounts();
    renderProjects();
  }

  if (expRes.status === "fulfilled" && Array.isArray(expRes.value) && expRes.value.length) {
    renderExperiences(expRes.value);
  }

  if (toolkitRes.status === "fulfilled" && Array.isArray(toolkitRes.value) && toolkitRes.value.length) {
    const grouped = { code: [], design: [], video: [] };
    toolkitRes.value.forEach((item) => {
      if (grouped[item.category]) {
        grouped[item.category].push({ name: item.name, level: item.level });
      }
    });
    PORTFOLIO_CONFIG.toolkit = grouped;
    const activeTab = document.querySelector(".tab-btn.active")?.dataset.toolTab || "code";
    renderToolkit(activeTab);
  }
}

/* Admin Login & Studio Dashboard (Supabase Auth + RLS) */
function initAdminPanel() {
  const openBtn = $("openAdminBtn");
  const modal = $("adminModal");
  const closeBtn = $("adminClose");
  const logoutBtn = $("adminLogoutBtn");
  const loginView = $("adminLoginView");
  const dashView = $("adminDashboardView");
  const loginForm = $("adminLoginForm");
  const loginError = $("adminLoginError");
  const refreshBtn = $("adminRefreshBtn");
  const msgCount = $("adminMsgCount");
  const msgList = $("adminMessagesList");
  const projList = $("adminProjectsList");
  const toggleNewProj = $("adminToggleNewProj");
  const cancelNewProj = $("adminCancelNewProj");
  const newProjForm = $("adminNewProjForm");
  const profileForm = $("adminProfileForm");
  const tabs = document.querySelectorAll(".admin-tab");
  const panes = document.querySelectorAll(".admin-pane");
  if (!openBtn || !modal || !closeBtn) return;

  const sb = window.PortfolioSupabase;
  let prevFocus = null;

  const showView = (loggedIn) => {
    loginView.hidden = loggedIn;
    dashView.hidden = !loggedIn;
    logoutBtn.hidden = !loggedIn;
  };

  const renderMessages = (rows) => {
    const list = Array.isArray(rows) ? rows : [];
    msgCount.textContent = String(list.filter((m) => m.status === "new").length);
    if (!list.length) {
      msgList.innerHTML = `<div class="admin-empty">No messages yet. New contact form briefs will appear here.</div>`;
      return;
    }
    msgList.innerHTML = list
      .map((m) => {
        const dateStr = m.created_at ? new Date(m.created_at).toLocaleString() : "";
        const services = Array.isArray(m.services) && m.services.length ? m.services.join(", ") : "General";
        const subj = encodeURIComponent(`Re: Portfolio Inquiry (${services})`);
        return `
          <div class="admin-item">
            <div class="admin-item-top">
              <div>
                <strong>${escapeHtml(m.name)}</strong>
                <div class="mono">${escapeHtml(m.email)} · ${escapeHtml(services)}</div>
              </div>
              <span class="admin-badge ${m.status === "new" ? "is-new" : ""}">${escapeHtml(m.status)}</span>
            </div>
            <p>${escapeHtml(m.message)}</p>
            <div class="mono">${escapeHtml(dateStr)}</div>
            <div class="admin-item-actions">
              ${m.status === "new" ? `<button type="button" class="btn btn-ghost btn-sm" data-msg-read="${m.id}">Mark Read</button>` : ""}
              <a href="mailto:${escapeHtml(m.email)}?subject=${subj}" class="btn btn-ghost btn-sm">Reply ↗</a>
              <button type="button" class="btn btn-ghost btn-sm" data-msg-del="${m.id}">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");
  };

  const renderAdminProjects = (rows) => {
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) {
      projList.innerHTML = `<div class="admin-empty">No projects in database yet.</div>`;
      return;
    }
    projList.innerHTML = list
      .map(
        (p) => `
        <div class="admin-item">
          <div class="admin-item-top">
            <div>
              <strong>${escapeHtml(p.title)}</strong>
              <div class="mono">${escapeHtml(p.category_label)} · ${escapeHtml(p.year)}</div>
            </div>
            <span class="admin-badge ${p.is_published ? "is-pub" : ""}">${p.is_published ? "Published" : "Hidden"}</span>
          </div>
          <p>${escapeHtml(p.summary)}</p>
          <div class="admin-item-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-proj-toggle="${escapeHtml(p.id)}" data-proj-pub="${p.is_published ? "1" : "0"}">${p.is_published ? "Hide" : "Publish"}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-proj-del="${escapeHtml(p.id)}">Delete</button>
          </div>
        </div>
      `
      )
      .join("");
  };

  const loadDashboard = async () => {
    const session = sb?.getSession();
    if (!session?.access_token) {
      showView(false);
      return;
    }
    const token = session.access_token;
    try {
      const [msgs, projs, profs] = await Promise.all([
        sb.select("sk_contact_messages", "order=created_at.desc&select=*", token),
        sb.select("sk_portfolio_projects", "order=sort_order.asc&select=*", token),
        sb.select("sk_portfolio_profile", "id=eq.1&select=*", token)
      ]);
      renderMessages(msgs);
      renderAdminProjects(projs);
      const p = profs?.[0];
      if (p) {
        $("apName").value = p.name || "";
        $("apAge").value = p.age || "";
        $("apEmail").value = p.email || "";
        $("apPhone").value = p.phone || "";
        $("apExp").value = p.experience_label || "";
        $("apLocation").value = p.location || "";
        $("apBio").value = p.bio || "";
      }
      showView(true);
    } catch (err) {
      sb.clearSession();
      showView(false);
      loginError.textContent = "Session expired or access denied. Please sign in again.";
      console.warn(err);
    }
  };

  const open = () => {
    prevFocus = document.activeElement;
    loginError.textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (sb?.getSession()) {
      loadDashboard();
    } else {
      showView(false);
      $("adminEmail")?.focus();
    }
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
  };

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.adminTab;
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      panes.forEach((p) => {
        p.hidden = p.dataset.adminPane !== target;
      });
    });
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    const email = $("adminEmail").value.trim();
    const password = $("adminPassword").value;
    if (!email || !password) {
      loginError.textContent = "Please enter both email and password.";
      return;
    }
    const submitBtn = $("adminLoginSubmit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in…";
    try {
      await sb.signIn(email, password);
      $("adminPassword").value = "";
      showToast("Welcome back, Sunny!");
      await loadDashboard();
    } catch (err) {
      loginError.textContent = err.message || "Sign in failed.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign In to Portal";
    }
  });

  logoutBtn.addEventListener("click", async () => {
    await sb.signOut();
    showView(false);
    showToast("Logged out");
  });

  refreshBtn.addEventListener("click", async () => {
    await loadDashboard();
    showToast("Refreshed");
  });

  msgList.addEventListener("click", async (e) => {
    const token = sb?.getSession()?.access_token;
    if (!token) return;
    const readId = e.target.closest("[data-msg-read]")?.dataset.msgRead;
    const delId = e.target.closest("[data-msg-del]")?.dataset.msgDel;
    try {
      if (readId) {
        await sb.update("sk_contact_messages", `id=eq.${encodeURIComponent(readId)}`, { status: "read" }, token);
        showToast("Marked as read");
        loadDashboard();
      } else if (delId) {
        await sb.remove("sk_contact_messages", `id=eq.${encodeURIComponent(delId)}`, token);
        showToast("Message deleted");
        loadDashboard();
      }
    } catch (err) {
      showToast(err.message || "Action failed");
    }
  });

  projList.addEventListener("click", async (e) => {
    const token = sb?.getSession()?.access_token;
    if (!token) return;
    const toggleBtn = e.target.closest("[data-proj-toggle]");
    const delId = e.target.closest("[data-proj-del]")?.dataset.projDel;
    try {
      if (toggleBtn) {
        const id = toggleBtn.dataset.projToggle;
        const nextPub = toggleBtn.dataset.projPub !== "1";
        await sb.update("sk_portfolio_projects", `id=eq.${encodeURIComponent(id)}`, { is_published: nextPub }, token);
        showToast(nextPub ? "Project published" : "Project hidden");
        await loadDashboard();
        await syncFromSupabase();
      } else if (delId) {
        await sb.remove("sk_portfolio_projects", `id=eq.${encodeURIComponent(delId)}`, token);
        showToast("Project deleted");
        await loadDashboard();
        await syncFromSupabase();
      }
    } catch (err) {
      showToast(err.message || "Action failed");
    }
  });

  toggleNewProj.addEventListener("click", () => {
    newProjForm.hidden = !newProjForm.hidden;
  });
  cancelNewProj.addEventListener("click", () => {
    newProjForm.reset();
    newProjForm.hidden = true;
  });

  newProjForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = sb?.getSession()?.access_token;
    if (!token) return;
    const title = $("npTitle").value.trim();
    const category = $("npCategory").value;
    const labelMap = { web: "Web Dev", design: "Graphic Design", video: "Video Editing" };
    const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project"}-${Date.now().toString().slice(-4)}`;
    const tools = $("npTools").value.split(",").map((s) => s.trim()).filter(Boolean);
    const summary = $("npSummary").value.trim();
    const liveUrl = $("npLive").value.trim() || null;

    try {
      await sb.insert(
        "sk_portfolio_projects",
        {
          id: slug,
          category,
          category_label: liveUrl ? `${labelMap[category]} · Live` : labelMap[category],
          title,
          year: $("npYear").value.trim() || "2026",
          role: labelMap[category],
          image_url: $("npImage").value.trim(),
          live_url: liveUrl,
          summary,
          description: summary,
          deliverables: labelMap[category],
          tools: tools.length ? tools : [labelMap[category]],
          sort_order: 10,
          is_published: true
        },
        token
      );
      newProjForm.reset();
      newProjForm.hidden = true;
      showToast("Project added!");
      await loadDashboard();
      await syncFromSupabase();
    } catch (err) {
      showToast(err.message || "Failed to add project");
    }
  });

  profileForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = sb?.getSession()?.access_token;
    if (!token) return;
    try {
      await sb.update(
        "sk_portfolio_profile",
        "id=eq.1",
        {
          name: $("apName").value.trim(),
          age: $("apAge").value.trim(),
          email: $("apEmail").value.trim(),
          phone: $("apPhone").value.trim(),
          experience_label: $("apExp").value.trim(),
          location: $("apLocation").value.trim(),
          bio: $("apBio").value.trim(),
          updated_at: new Date().toISOString()
        },
        token
      );
      showToast("Profile updated!");
      await syncFromSupabase();
    } catch (err) {
      showToast(err.message || "Profile update failed");
    }
  });
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScrollUI();
  initMobileMenu();
  initTimecode();
  initPointerEffects();
  initFilters();
  initModal();
  initResumeModal();
  initAdminPanel();
  initToolkit();
  initContact();
  initReveal();
  syncFromSupabase();
  const yearEl = $("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
