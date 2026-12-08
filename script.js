(() => {
  document.documentElement.classList.add("js-ready");

  // Dark / Light Theme Toggle
  const themeToggle = document.querySelector("#theme-toggle");
  const themeLabel = themeToggle?.querySelector(".theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }
    if (themeLabel) {
      themeLabel.textContent = isLight ? "Dark" : "Light";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f5f7fc" : "#06080c");
    }
    try {
      localStorage.setItem("iyyappan-theme", isLight ? "light" : "dark");
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  const initialTheme =
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "light" ? "dark" : "light");
    });
  }

  // Mobile navigation drawer
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setNavOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setNavOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setNavOpen(false);
      }
    });
  }

  // Active navigation link highlighting on scroll
  const sections = document.querySelectorAll("main section[id]");
  if (sections.length > 0 && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // Subtle reveal on scroll
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // Copy-to-clipboard buttons for email and phone
  const copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      if (!value) return;

      const originalText = button.textContent;
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = "Copied";
        button.classList.add("is-copied");
      } catch {
        button.textContent = "Select & Copy";
      }

      window.setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("is-copied");
      }, 1800);
    });
  });

  // WhatsApp contact form submission handler
  const WHATSAPP_NUMBER = "916379216605";
  window.handleFormSubmit = function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.querySelector("#clientName")?.value.trim() || "";
    const email = document.querySelector("#clientEmail")?.value.trim() || "";
    const phone = document.querySelector("#clientPhone")?.value.trim() || "";
    const message = document.querySelector("#clientMessage")?.value.trim() || "";

    if (!name || !email || !phone || !message) return;

    const formattedText = [
      "Hello Iyyappan V,",
      "",
      `Name / Business: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Project Scope / Details: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedText)}`;

    const fallbackLink = document.querySelector("#waFallbackLink");
    const successAlert = document.querySelector("#formSuccessAlert");

    if (fallbackLink) {
      fallbackLink.href = whatsappUrl;
      fallbackLink.rel = "noopener noreferrer";
    }
    if (successAlert) {
      successAlert.style.display = "block";
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Top scroll progress bar & back-to-top button
  const scrollProgress = document.querySelector("#scroll-progress");
  const backToTop = document.querySelector("#back-to-top");

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress.toFixed(2)}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollTop > 420);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Floating Chat on WhatsApp bottom popup widget
  const waWidget = document.querySelector("#wa-widget");
  const waFloatBtn = document.querySelector("#wa-float-btn");
  const waPopupCard = document.querySelector("#wa-popup-card");
  const waPopupClose = document.querySelector("#wa-popup-close");
  const waQuickMessage = document.querySelector("#waQuickMessage");
  const waQuickSend = document.querySelector("#waQuickSend");

  function setWaPopupOpen(isOpen) {
    if (!waPopupCard || !waFloatBtn) return;
    waPopupCard.classList.toggle("is-open", isOpen);
    waPopupCard.setAttribute("aria-hidden", String(!isOpen));
    waFloatBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen && waQuickMessage) {
      window.setTimeout(() => waQuickMessage.focus(), 120);
    }
  }

  if (waFloatBtn && waPopupCard) {
    waFloatBtn.addEventListener("click", () => {
      const currentlyOpen = waPopupCard.classList.contains("is-open");
      setWaPopupOpen(!currentlyOpen);
    });

    if (waPopupClose) {
      waPopupClose.addEventListener("click", () => setWaPopupOpen(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && waPopupCard.classList.contains("is-open")) {
        setWaPopupOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (
        waWidget &&
        waPopupCard.classList.contains("is-open") &&
        !waWidget.contains(event.target)
      ) {
        setWaPopupOpen(false);
      }
    });
  }

  if (waQuickSend) {
    waQuickSend.addEventListener("click", () => {
      const customMsg = waQuickMessage?.value.trim();
      const text =
        customMsg || "Hello Iyyappan V, I visited your portfolio and would like to connect.";
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();
