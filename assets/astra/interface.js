(() => {
  "use strict";
  const root = document.documentElement;
  const spanish = root.lang === "es";
  const theme = document.getElementById("appearance");

  function setMode(night) {
    root.dataset.mode = night ? "dark" : "light";
    theme.setAttribute("aria-pressed", String(night));
    theme.title = spanish
      ? (night ? "Cambiar a modo claro" : "Cambiar a modo oscuro")
      : (night ? "Switch to light mode" : "Switch to dark mode");
    document.querySelector('meta[name="theme-color"]').content = night ? "#091a2d" : "#fffaf1";
    document.dispatchEvent(new Event("beadlight-theme"));
  }
  setMode(root.dataset.mode === "dark");
  theme.addEventListener("click", () => {
    setMode(root.dataset.mode !== "dark");
    try { localStorage.setItem("beadlight-theme", root.dataset.mode); } catch { /* Optional. */ }
  });

  const here = location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".main-nav a, .footer-links a:not(.wordmark)").forEach(a => {
    if (a.hash || a.origin !== location.origin) return;
    if (a.pathname === here) a.setAttribute("aria-current", "page");
    else if (here.startsWith(a.pathname) && a.pathname !== "/" && a.pathname !== "/es/") {
      a.setAttribute("aria-current", "location");
    }
  });
  const input = document.getElementById("journal-search");
  if (!input) return;
  const buttons = [...document.querySelectorAll("[data-topic]")];
  const entries = [...document.querySelectorAll(".entry")];
  const normalise = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "");
  const texts = entries.map(entry => normalise(entry.textContent + " " + entry.dataset.tags));
  let topic = "";
  function filter() {
    const words = normalise(input.value).trim().split(/\s+/);
    let count = 0;
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
    entries.forEach((entry, i) => {
      entry.hidden = Boolean(topic && entry.dataset.category !== topic) || !words.every(w => texts[i].includes(w));
      entry.classList.toggle("lead-entry", !entry.hidden && count === 0);
      if (!entry.hidden) count++;
    });
    document.querySelector(".journal-empty").hidden = count !== 0;
    document.getElementById("journal-count").textContent = count + (count === 1 ? " article" : " articles");
  }
  buttons.forEach(button => button.addEventListener("click", () => {
    topic = button.dataset.topic;
    filter();
  }));
  input.addEventListener("input", filter);
  document.getElementById("reset-search").addEventListener("click", () => {
    input.value = topic = "";
    filter();
    input.focus();
  });
  document.querySelector(".journal-tools").hidden = false;
  filter();
})();
