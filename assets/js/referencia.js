/* CodiClar · Cerca a les pàgines de referència
   Filtra les files de les taules segons el text escrit i amaga les seccions que queden buides. */
(function () {
  "use strict";
  const camp = document.getElementById("cerca");
  if (!camp) return;
  const resultat = document.getElementById("resultat-cerca");
  const cap = document.getElementById("cap-resultat");
  const seccions = Array.from(document.querySelectorAll(".ref-seccio"));
  const unitats = resultat.textContent.replace(/^\d+\s*/, "");
  const normalitza = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const files = seccions.flatMap((s) => Array.from(s.querySelectorAll("tbody tr")).map((tr) => ({ tr, s, text: normalitza(tr.textContent) })));

  function filtra() {
    const paraules = normalitza(camp.value).trim().split(/\s+/).filter(Boolean);
    let total = 0;
    for (const f of files) {
      const ok = paraules.every((p) => f.text.includes(p));
      f.tr.hidden = !ok;
      if (ok) total++;
    }
    for (const s of seccions) {
      s.hidden = !s.querySelector("tbody tr:not([hidden])");
    }
    resultat.textContent = total + " " + unitats;
    cap.hidden = total > 0;
  }

  camp.addEventListener("input", filtra);
  const inicial = new URLSearchParams(location.search).get("q");
  if (inicial) { camp.value = inicial; filtra(); }
})();
