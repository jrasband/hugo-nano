// Run in the head before paint. Storage may be blocked by browser settings.
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  let preference = "system";
  try {
    const saved = localStorage.getItem("theme");
    if (["light", "dark"].includes(saved)) preference = saved;
  } catch {}

  function applyTheme() {
    root.classList.toggle("dark", preference === "dark" ||
      (preference === "system" && system.matches));
    document.querySelectorAll(".theme-toggle-btn").forEach(button => {
      button.setAttribute("aria-pressed", button.id === preference + "-theme-button");
    });
  }

  applyTheme();
  system.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".theme-toggle-btn").forEach(button => {
      button.addEventListener("click", () => {
        preference = button.id.replace("-theme-button", "");
        applyTheme();
        try { localStorage.setItem("theme", preference); } catch {}
      });
    });
    applyTheme();
    root.classList.add("theme-ready");
  });
})();
