(function () {
  function getBasePath() {
    return document.body.getAttribute("data-base") || "./";
  }

  function initDesktopDropdown() {
    const dropdown = document.getElementById("legal-dropdown");
    const trigger = document.getElementById("legal-dropdown-btn");
    const menu = document.getElementById("legal-dropdown-menu");
    if (!dropdown || !trigger || !menu) return;

    function closeDropdown() {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    }

    function openDropdown() {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (menu.hidden) {
        openDropdown();
      } else {
        closeDropdown();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDropdown);
    });

    document.addEventListener("click", (event) => {
      if (!menu.hidden && !dropdown.contains(event.target)) {
        closeDropdown();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeDropdown();
        trigger.focus();
      }
    });

    dropdown.addEventListener("focusout", (event) => {
      if (!menu.hidden && event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
        closeDropdown();
      }
    });
  }

  function initDrawer() {
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("nav-drawer");
    const drawerClose = document.getElementById("drawer-close");
    const backdrop = document.getElementById("nav-backdrop");
    if (!menuToggle || !drawer || !backdrop) return;

    let closeTimer = null;

    function getFocusable() {
      return Array.from(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden && el.offsetParent !== null);
    }

    function openDrawer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.classList.add("menu-open");
      menuToggle.setAttribute("aria-expanded", "true");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawer.classList.add("is-open");
          backdrop.classList.add("is-open");
          if (drawerClose) {
            drawerClose.focus();
          }
        });
      });
    }

    function closeDrawer(restoreFocus) {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const delay = reduceMotion ? 0 : 260;

      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        if (!drawer.classList.contains("is-open")) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
        closeTimer = null;
      }, delay);

      if (restoreFocus) {
        menuToggle.focus();
      }
    }

    menuToggle.addEventListener("click", () => {
      if (drawer.classList.contains("is-open")) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (drawerClose) {
      drawerClose.addEventListener("click", () => closeDrawer(true));
    }

    backdrop.addEventListener("click", () => closeDrawer(true));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!drawer.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && drawer.classList.contains("is-open")) {
        closeDrawer(false);
      }
    });
  }

  function markActiveNav() {
    const currentPath = window.location.pathname;
    const isLegalPage = currentPath.includes("/legal/");

    document.querySelectorAll(".desktop-nav a, .nav-drawer a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("#") || href.startsWith("mailto:")) return;
      const targetName = href.split("/").pop();
      if (targetName && targetName !== "index.html" && currentPath.endsWith("/" + targetName)) {
        link.setAttribute("aria-current", "page");
      }
    });

    if (isLegalPage) {
      const legalTrigger = document.getElementById("legal-dropdown-btn");
      if (legalTrigger) {
        legalTrigger.classList.add("is-current");
      }
    }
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
    initDesktopDropdown();
    initDrawer();
    markActiveNav();
    initYear();
  });
})();
