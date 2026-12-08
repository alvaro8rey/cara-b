// Menú móvil: botón de hamburguesa que abre/cierra el panel de enlaces.
(function () {
  const top = document.querySelector(".top");
  const btn = top && top.querySelector(".menu-btn");
  if (!btn) return;
  const set = open => { top.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú"); };
  btn.addEventListener("click", () => set(!top.classList.contains("open")));
  top.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  document.addEventListener("click", e => { if (!top.contains(e.target)) set(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 820) set(false); });
})();
