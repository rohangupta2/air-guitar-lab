(function () {
  "use strict";

  const root = document.documentElement;
  const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
  const key = "airGuitarLab.theme";
  const modes = ["system", "light", "dark"];
  let preference = "system";
  let toggle;
  let setting;
  let browserColor;

  try {
    const saved = localStorage.getItem(key);
    if (modes.includes(saved)) preference = saved;
  } catch {
    // The theme still works for this page when storage is unavailable.
  }

  function render() {
    const systemTheme = deviceTheme.matches ? "dark" : "light";
    const theme = preference === "system" ? systemTheme : preference;
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    if (toggle) {
      for (const icon of toggle.querySelectorAll("[data-theme-icon]")) {
        icon.hidden = icon.dataset.themeIcon === theme;
      }
    }
    if (setting) setting.value = preference;
    if (browserColor) {
      const chrome = getComputedStyle(root).getPropertyValue("--chrome").trim();
      if (chrome) browserColor.content = chrome;
    }
  }

  function selectTheme(mode) {
    if (!modes.includes(mode)) return;
    preference = mode;
    render();
    try {
      localStorage.setItem(key, mode);
    } catch {
      // Keep the current page's selection.
    }
  }

  render();
  const deviceThemeChanged = () => {
    if (preference === "system") render();
  };
  if (deviceTheme.addEventListener) deviceTheme.addEventListener("change", deviceThemeChanged);
  else deviceTheme.addListener(deviceThemeChanged);
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    preference = modes.includes(event.newValue) ? event.newValue : "system";
    render();
  });
  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.getElementById("theme-toggle");
    setting = document.getElementById("theme-setting");
    browserColor = document.querySelector('meta[name="theme-color"]');
    toggle?.addEventListener("click", () => selectTheme(root.dataset.theme === "dark" ? "light" : "dark"));
    setting?.addEventListener("change", () => selectTheme(setting.value));
    render();
  }, { once: true });
}());
