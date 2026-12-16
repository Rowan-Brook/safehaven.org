const translations = {
  en: {
    "nav.mission": "Mission",
    "nav.program": "6 + 2 Model",
    "nav.isa": "ISA & Clusters",
    "nav.contact": "Partner",
    "hero.badge": "Conceptual & Institutional Initiative - EU Framework",
    "hero.title": "Systemic Social Mobility Through Applied Education & Ethical ISA",
    "hero.subtitle": "Safe Haven combines intensive 6 + 2 training in IT, financial literacy, and languages with holistic support and a recyclable Income Share Agreement model to eliminate poverty sustainably.",
    "hero.ctaPrimary": "Explore Partnership",
    "hero.ctaSecondary": "View 6 + 2 Curriculum",
    "metrics.duration": "Months Intensive & Career Track",
    "metrics.cohort": "Students per Mini-Cohort",
    "metrics.isa": "Recyclable ISA Above $450/mo",
    "metrics.placement": "Target Placement Benchmark"
  },
  ru: {
    "nav.mission": "Миссия",
    "nav.program": "Модель 6 + 2",
    "nav.isa": "ISA и кластеры ЕС",
    "nav.contact": "Партнерство",
    "hero.badge": "Концептуальная и институциональная инициатива - Стандарт ЕС",
    "hero.title": "Системный социальный лифт через прикладное обучение и модель ISA",
    "hero.subtitle": "Safe Haven объединяет интенсивную программу 6 + 2 по IT, финансовой грамотности и языкам с комплексной поддержкой и возвратным финансированием ISA для устойчивого выхода из бедности.",
    "hero.ctaPrimary": "Стать партнером",
    "hero.ctaSecondary": "Программа 6 + 2",
    "metrics.duration": "Месяцев обучения и стажировки",
    "metrics.cohort": "Студентов в мини-группе",
    "metrics.isa": "Возврат ISA при доходе от $450/мес",
    "metrics.placement": "Целевой показатель трудоустройства"
  }
};

let currentLang = localStorage.getItem("sh-lang") || "en";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("sh-lang", lang);
  document.documentElement.lang = lang;

  const dict = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const langLabel = document.getElementById("lang-label");
  if (langLabel) {
    langLabel.textContent = lang === "en" ? "RU" : "EN";
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sh-theme", theme);
  const icon = document.getElementById("theme-icon");
  if (icon) {
    icon.textContent = theme === "light" ? "Dark" : "Light";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const savedTheme = localStorage.getItem("sh-theme") || "light";
  applyTheme(savedTheme);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ru" : "en";
      applyLanguage(nextLang);
    });
  }
  applyLanguage(currentLang);
});
