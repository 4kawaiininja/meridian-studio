/* ==========================================================================
   Meridian Studio — Progressive Interactive Logic
   Zero external runtime dependencies.
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.MERIDIAN_DATA;
  const THEME_KEY = "meridian-theme";
  const STUDIO_EMAIL = "hello@meridian-studio.example";

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Paper Light / Obsidian Dark)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggles = $$("[data-theme-toggle]");
    const root = document.documentElement;

    const getPreferredTheme = () => {
      try {
        const stored = localStorage.getItem(THEME_KEY);
        if (stored === "dark" || stored === "light") return stored;
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    };

    const applyTheme = (theme, announce = false) => {
      root.setAttribute("data-theme", theme);
      const label =
        theme === "dark" ? "Switch to light paper theme" : "Switch to dark obsidian theme";
      toggles.forEach((btn) => {
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
      });
      if (announce) {
        showToast(theme === "dark" ? "Obsidian theme enabled" : "Paper theme enabled");
      }
    };

    applyTheme(getPreferredTheme());

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {
          // Ignore storage errors
        }
        applyTheme(next, true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Active Navigation Spy
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = $("#site-header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const navLinks = $$(".nav-desktop .nav-link[href^='#']");
    const sections = navLinks
      .map((link) => $(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === id;
              link.classList.toggle("is-active", isMatch);
              if (isMatch) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((section) => spy.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const drawer = $("#mobile-drawer");
    const openBtn = $("#menu-toggle-btn");
    const closeBtn = $("#menu-close-btn");
    const backdrop = $("#mobile-drawer-backdrop");
    if (!drawer || !openBtn || !closeBtn) return;

    const setOpen = (isOpen) => {
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
      if (isOpen) {
        closeBtn.focus();
      } else {
        openBtn.focus();
      }
    };

    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    backdrop?.addEventListener("click", () => setOpen(false));

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Choreography
     ------------------------------------------------------------------------ */
  function initReveal() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Selected Work Grid, Filtering & Case Study Modal
     ------------------------------------------------------------------------ */
  function initWorkArchive() {
    const grid = $("#work-grid");
    const filterButtons = $$(".filter-tab");
    const countEl = $("#filter-count");
    const modal = $("#project-modal");
    if (!grid || !DATA?.projects) return;

    // Render cards from centralized data
    grid.innerHTML = DATA.projects
      .map(
        (project) => `
        <article class="project-card reveal" data-category="${project.category}" data-project-id="${project.id}">
          <button
            type="button"
            class="project-media-btn"
            data-open-project="${project.id}"
            aria-label="Inspect case study: ${project.title}"
          >
            <img
              src="${project.image}"
              alt="${project.imageAlt}"
              width="1152"
              height="864"
              decoding="async"
            />
            <span class="project-view-cue" aria-hidden="true">
              View study
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </span>
          </button>
          <div>
            <div class="project-meta-row">
              <span>${project.index} / ${project.categoryLabel}</span>
              <span>${project.year}</span>
            </div>
            <h3 class="project-title">
              <button type="button" data-open-project="${project.id}">${project.title}</button>
            </h3>
            <p class="project-excerpt">${project.excerpt}</p>
          </div>
        </article>
      `
      )
      .join("");

    // Observe newly added reveal cards
    initReveal();

    const cards = $$(".project-card", grid);

    // Filter interactions
    const updateFilter = (category) => {
      let visible = 0;
      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
          visible += 1;
        }
      });

      filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} studies`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => updateFilter(btn.dataset.filter));
    });

    // Modal rendering
    if (!modal) return;
    const modalBackdrop = $("#modal-backdrop");
    const modalClose = $("#modal-close-btn");
    const modalContent = $("#modal-content");
    const modalKicker = $("#modal-kicker");
    const modalPrev = $("#modal-prev-btn");
    const modalNext = $("#modal-next-btn");

    let activeProjectIndex = 0;
    let lastTriggerEl = null;

    const renderModalProject = (index) => {
      const total = DATA.projects.length;
      activeProjectIndex = (index + total) % total;
      const project = DATA.projects[activeProjectIndex];

      modalKicker.textContent = `Case Study ${project.index} / ${project.categoryLabel}`;
      modalContent.innerHTML = `
        <img
          src="${project.image}"
          alt="${project.imageAlt}"
          class="modal__hero-img"
          width="1152"
          height="864"
        />
        <div>
          <h2 class="modal__title" id="modal-project-title">${project.title}</h2>
          <p class="modal__summary">${project.summary}</p>
        </div>
        <dl class="modal__facts">
          <div>
            <dt class="modal__fact-label">Client</dt>
            <dd class="modal__fact-value">${project.client}</dd>
          </div>
          <div>
            <dt class="modal__fact-label">Role</dt>
            <dd class="modal__fact-value">${project.role}</dd>
          </div>
          <div>
            <dt class="modal__fact-label">Timeline</dt>
            <dd class="modal__fact-value">${project.timeline}</dd>
          </div>
          <div>
            <dt class="modal__fact-label">Year</dt>
            <dd class="modal__fact-value">${project.year}</dd>
          </div>
        </dl>
        <div class="modal__narrative">
          <div>
            <h3>The Challenge</h3>
            <p>${project.challenge}</p>
          </div>
          <div>
            <h3>The Approach</h3>
            <p>${project.approach}</p>
          </div>
        </div>
        <div>
          <h3 class="modal__fact-label" style="margin-bottom: 0.75rem;">Deliverables</h3>
          <ul class="modal__deliverables">
            ${project.deliverables.map((item) => `<li class="modal__tag">${item}</li>`).join("")}
          </ul>
        </div>
        <div class="modal__outcomes">
          ${project.outcomes
            .map(
              (metric) => `
              <div>
                <div class="modal__outcome-value">${metric.value}</div>
                <div class="modal__outcome-label">${metric.label}</div>
              </div>
            `
            )
            .join("")}
        </div>
      `;

      const dialog = $(".modal__dialog", modal);
      if (dialog) dialog.scrollTop = 0;
    };

    const openModal = (projectId, trigger) => {
      const idx = DATA.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) return;
      lastTriggerEl = trigger || document.activeElement;
      renderModalProject(idx);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      modalClose?.focus();
    };

    const closeModal = () => {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      lastTriggerEl?.focus();
    };

    grid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-project]");
      if (!trigger) return;
      openModal(trigger.dataset.openProject, trigger);
    });

    modalClose?.addEventListener("click", closeModal);
    modalBackdrop?.addEventListener("click", closeModal);
    modalPrev?.addEventListener("click", () => renderModalProject(activeProjectIndex - 1));
    modalNext?.addEventListener("click", () => renderModalProject(activeProjectIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") renderModalProject(activeProjectIndex - 1);
      if (event.key === "ArrowRight") renderModalProject(activeProjectIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Capabilities Tab Panel (Keyboard Accessible)
     ------------------------------------------------------------------------ */
  function initCapabilities() {
    const tablist = $("#cap-tablist");
    const panel = $("#cap-panel");
    if (!tablist || !panel || !DATA?.capabilities) return;

    const tabs = DATA.capabilities;

    const renderPanel = (index) => {
      const cap = tabs[index];
      panel.setAttribute("aria-labelledby", `cap-tab-${cap.id}`);
      panel.innerHTML = `
        <div>
          <div class="cap-panel-head">
            <h3 class="cap-panel-title">${cap.title}</h3>
            <span class="cap-duration">Typical pace · ${cap.duration}</span>
          </div>
          <p class="cap-panel-desc">${cap.description}</p>
        </div>
        <div>
          <h4 class="contact-label" style="margin-bottom: 1rem;">Core Deliverables</h4>
          <ul class="cap-deliverables">
            ${cap.deliverables
              .map((item) => `<li class="cap-deliverable">${item}</li>`)
              .join("")}
          </ul>
        </div>
      `;
    };

    tablist.innerHTML = tabs
      .map(
        (cap, idx) => `
        <button
          type="button"
          role="tab"
          id="cap-tab-${cap.id}"
          class="cap-tab ${idx === 0 ? "is-active" : ""}"
          aria-selected="${idx === 0}"
          aria-controls="cap-panel"
          tabindex="${idx === 0 ? "0" : "-1"}"
          data-cap-index="${idx}"
        >
          <span class="cap-tab-label">${cap.title}</span>
          <span class="cap-tab-index">${cap.index}</span>
        </button>
      `
      )
      .join("");

    renderPanel(0);

    const buttons = $$("[role='tab']", tablist);

    const activateTab = (index, moveFocus = false) => {
      const safeIndex = (index + buttons.length) % buttons.length;
      buttons.forEach((btn, idx) => {
        const active = idx === safeIndex;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.tabIndex = active ? 0 : -1;
      });
      renderPanel(safeIndex);
      if (moveFocus) buttons[safeIndex].focus();
    };

    tablist.addEventListener("click", (event) => {
      const btn = event.target.closest("[role='tab']");
      if (!btn) return;
      activateTab(Number(btn.dataset.capIndex));
    });

    tablist.addEventListener("keydown", (event) => {
      const current = buttons.indexOf(document.activeElement);
      if (current === -1) return;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        activateTab(current + 1, true);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        activateTab(current - 1, true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Client Testimonials Switcher
     ------------------------------------------------------------------------ */
  function initTestimonials() {
    const textEl = $("#quote-text");
    const authorEl = $("#quote-author");
    const roleEl = $("#quote-role");
    const prevBtn = $("#quote-prev-btn");
    const nextBtn = $("#quote-next-btn");
    const dotsWrap = $("#quote-dots");
    if (!textEl || !DATA?.testimonials?.length) return;

    const items = DATA.testimonials;
    let index = 0;

    dotsWrap.innerHTML = items
      .map(
        (_, idx) => `
        <button
          type="button"
          class="quote-dot ${idx === 0 ? "is-active" : ""}"
          aria-label="Show testimonial ${idx + 1} of ${items.length}"
          data-quote-index="${idx}"
        ></button>
      `
      )
      .join("");

    const dots = $$(".quote-dot", dotsWrap);

    const renderQuote = (nextIndex) => {
      index = (nextIndex + items.length) % items.length;
      const item = items[index];
      textEl.style.opacity = "0";
      setTimeout(() => {
        textEl.textContent = `“${item.quote}”`;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        textEl.style.opacity = "1";
      }, 150);
      dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === index));
    };

    prevBtn?.addEventListener("click", () => renderQuote(index - 1));
    nextBtn?.addEventListener("click", () => renderQuote(index + 1));
    dotsWrap.addEventListener("click", (event) => {
      const dot = event.target.closest(".quote-dot");
      if (!dot) return;
      renderQuote(Number(dot.dataset.quoteIndex));
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email & Live Studio Clock
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const copyBtn = $("#copy-email-btn");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        showToast("Email address copied to clipboard");
      } catch {
        showToast(`Email: ${STUDIO_EMAIL}`);
      }
    });

    const clockEl = $("#studio-clock");
    if (clockEl) {
      const updateClock = () => {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "UTC",
        }).format(now);
        clockEl.textContent = `${formatted} UTC`;
      };
      updateClock();
      setInterval(updateClock, 30000);
    }

    const yearEl = $("#current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Inquiry Form with Client-Side Validation (Static Demo)
     ------------------------------------------------------------------------ */
  function initInquiryForm() {
    const form = $("#inquiry-form");
    const successBox = $("#form-success");
    const messageInput = $("#inquiry-message");
    const counter = $("#message-counter");
    const resetBtn = $("#form-reset-btn");
    const mailtoBtn = $("#form-mailto-btn");
    if (!form) return;

    const maxChars = 600;

    messageInput?.addEventListener("input", () => {
      const length = messageInput.value.length;
      if (counter) counter.textContent = `${length} / ${maxChars}`;
    });

    const setError = (inputId, errorId, message) => {
      const input = $(`#${inputId}`);
      const errorEl = $(`#${errorId}`);
      if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
      if (errorEl) errorEl.textContent = message;
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = $("#inquiry-name").value.trim();
      const email = $("#inquiry-email").value.trim();
      const message = messageInput.value.trim();
      const topics = $$("input[name='topic']:checked", form).map((el) => el.value);

      let valid = true;

      if (name.length < 2) {
        setError("inquiry-name", "error-name", "Please enter your name.");
        valid = false;
      } else {
        setError("inquiry-name", "error-name", "");
      }

      if (!emailRegex.test(email)) {
        setError("inquiry-email", "error-email", "Please provide a valid email address.");
        valid = false;
      } else {
        setError("inquiry-email", "error-email", "");
      }

      if (message.length < 15) {
        setError(
          "inquiry-message",
          "error-message",
          "Share a brief note (at least 15 characters) so we can respond thoughtfully."
        );
        valid = false;
      } else {
        setError("inquiry-message", "error-message", "");
      }

      if (!valid) return;

      const subject = encodeURIComponent(
        `Project Inquiry — ${topics.length ? topics.join(", ") : "General"}`
      );
      const body = encodeURIComponent(
        `Hi Meridian Studio,\n\nName: ${name}\nEmail: ${email}\nFocus: ${
          topics.join(", ") || "General"
        }\n\n${message}\n`
      );

      if (mailtoBtn) {
        mailtoBtn.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
      }

      form.hidden = true;
      successBox.hidden = false;
      successBox.focus();
      showToast("Inquiry prepared (static demo)");
    });

    resetBtn?.addEventListener("click", () => {
      form.reset();
      if (counter) counter.textContent = `0 / ${maxChars}`;
      ["inquiry-name", "inquiry-email", "inquiry-message"].forEach((id) => {
        $(`#${id}`)?.removeAttribute("aria-invalid");
      });
      ["error-name", "error-email", "error-message"].forEach((id) => {
        const el = $(`#${id}`);
        if (el) el.textContent = "";
      });
      successBox.hidden = true;
      form.hidden = false;
      $("#inquiry-name")?.focus();
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initHeader();
    initMobileMenu();
    initWorkArchive();
    initCapabilities();
    initTestimonials();
    initUtilities();
    initInquiryForm();
    initReveal();
  });
})();
