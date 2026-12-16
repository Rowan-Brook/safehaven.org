async function loadComponent(mountId, filePath) {
  const target = document.getElementById(mountId);
  if (!target) return;
  const response = await fetch(filePath);
  if (response.ok) {
    target.innerHTML = await response.text();
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadComponent("header-mount", "./header/header.html"),
    loadComponent("body-mount", "./body/hero.html")
  ]);

  if (typeof initHeader === "function") initHeader();
  if (typeof initThemeToggle === "function") initThemeToggle();
  if (typeof initLanguageToggle === "function") initLanguageToggle();
});
