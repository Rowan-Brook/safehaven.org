(function () {
  function getBasePath() {
    return document.body.getAttribute("data-base") || "./";
  }

  function applyTheme(theme) {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    try {
      localStorage.setItem("sh-theme", normalized);
    } catch (_) {
      // Storage may be disabled in strict privacy contexts
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", normalized === "dark" ? "#181E26" : "#FAFAF8");
    }

    const label = document.getElementById("theme-label");
    const toggle = document.getElementById("theme-toggle");
    if (label) {
      label.textContent = normalized === "dark" ? "Light" : "Dark";
    }
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(normalized === "dark"));
      toggle.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function initTheme() {
    let saved = "light";
    try {
      const stored = localStorage.getItem("sh-theme");
      if (stored === "light" || stored === "dark") {
        saved = stored;
      }
    } catch (_) {
      saved = "light";
    }
    applyTheme(saved);

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (!menuToggle || !mainNav) return;

    function closeMenu() {
      mainNav.classList.remove("open");
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mainNav.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        mainNav.classList.contains("open") &&
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && mainNav.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  function markActiveNav() {
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll("#main-nav a");
    links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("#")) return;
      const targetName = href.split("/").pop();
      if (targetName && currentPath.endsWith("/" + targetName)) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initYear() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  async function loadPartial(mountId, relativePath, base) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    try {
      const response = await fetch(base + relativePath);
      if (!response.ok) return;
      const html = await response.text();
      mount.innerHTML = html.replaceAll("{{BASE}}", base);
    } catch (_) {
      // Fail gracefully if viewed outside an HTTP context
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const base = getBasePath();
    await Promise.all([
      loadPartial("header-mount", "header/header.html", base),
      loadPartial("footer-mount", "body/footer.html", base)
    ]);
    initTheme();
    initMobileMenu();
    markActiveNav();
    initYear();
  });
})();
