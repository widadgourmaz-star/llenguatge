/*
  CODICLAR · efectes.js
  ---------------------
  Detalls de moviment que el CSS no pot fer sol. No cal per fer servir la web:
  si no es carrega, tot el contingut continua visible i funcional.
    - Espècimen de la portada: canvia de fase (html → css → js) segons el curs que tens davant
    - Paraules que s'encenen a «Informació verificada» (només si hi ha scroll-driven animations)
    - Alternativa amb IntersectionObserver per als elements [data-revela]
    - Cursor propi que reacciona a enllaços i botons
  Es carrega des de main.js. Respecta prefers-reduced-motion.
*/
(function () {
  "use strict";

  const arrel = document.documentElement;
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timelineCss = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  arrel.classList.add("js-efectes");

  /* ---------- Espècimen: fase segons el curs visible ---------- */
  const especimen = document.querySelector(".especimen");
  if (especimen && "IntersectionObserver" in window) {
    const etiqueta = especimen.querySelector(".fase-actual");
    const noms = { html: "estructura", css: "presentació", js: "comportament" };
    const posa = (fase) => {
      especimen.dataset.fase = fase;
      if (etiqueta) etiqueta.textContent = "fase: " + noms[fase];
    };
    posa(especimen.dataset.fase || "html");
    const io = new IntersectionObserver((entrades) => {
      entrades.forEach((e) => { if (e.isIntersecting) posa(e.target.dataset.fase); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll(".curs[data-fase]").forEach((el) => io.observe(el));
  }

  /* ---------- Paraules que s'encenen amb el scroll ---------- */
  if (timelineCss && !reduit) {
    document.querySelectorAll("[data-paraules]").forEach((bloc) => {
      let i = 0;
      const recorre = (node) => {
        [...node.childNodes].forEach((fill) => {
          if (fill.nodeType === Node.TEXT_NODE) {
            const trossos = fill.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            trossos.forEach((t) => {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.append(t); return; }
              const s = document.createElement("span");
              s.className = "paraula";
              s.style.setProperty("--i", i++);
              s.textContent = t;
              frag.append(s);
            });
            fill.replaceWith(frag);
          } else if (fill.nodeType === Node.ELEMENT_NODE) {
            recorre(fill);
          }
        });
      };
      recorre(bloc);
      bloc.style.setProperty("--pas-paraula", (45 / Math.max(i, 1)).toFixed(3) + "%");
    });
  }

  /* ---------- Alternativa d'aparició sense scroll-driven animations ---------- */
  if (!timelineCss && !reduit && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entrades, obs) => {
      entrades.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("[data-revela]").forEach((el) => io.observe(el));
  }

  /* ---------- Cursor propi ---------- */
  const pagina = document.body.dataset.pagina;
  const ambCursor = ["inici", "curs", "glossari", "referencia", "404"].includes(pagina);
  if (ambCursor && !reduit && matchMedia("(pointer: fine)").matches) {
    const cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.append(cursor);

    const clicable = "a, button, summary, label, [role='tab'], input[type='submit']";
    const ignora = "input, textarea, select, iframe";
    let x = -100, y = -100, cx = -100, cy = -100, actiu = false;

    const mou = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) requestAnimationFrame(mou);
      else actiu = false;
    };

    addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || e.pointerType === "pen") return;
      x = e.clientX; y = e.clientY;
      const objectiu = e.target instanceof Element ? e.target : null;
      const amaga = objectiu && objectiu.closest(ignora);
      cursor.classList.toggle("visible", !amaga);
      cursor.classList.toggle("sobre-enllac", Boolean(objectiu && objectiu.closest(clicable)));
      if (!actiu) { actiu = true; requestAnimationFrame(mou); }
    }, { passive: true });
    addEventListener("pointerdown", () => cursor.classList.add("premut"));
    addEventListener("pointerup", () => cursor.classList.remove("premut"));
    // Només s'amaga quan el ratolí surt de la finestra
    document.addEventListener("mouseout", (e) => {
      const fora = e.clientX <= 0 || e.clientY <= 0 || e.clientX >= innerWidth - 1 || e.clientY >= innerHeight - 1;
      if (!e.relatedTarget && fora) cursor.classList.remove("visible");
    });
  }
})();
