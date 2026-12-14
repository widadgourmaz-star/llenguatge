/*
  CODICLAR · main.js
  ------------------
  Funcions comunes a totes les pàgines:
    - Capçalera i peu de pàgina (iguals a tota la web)
    - Menú lateral del curs, molla de pa i botons Anterior/Següent
    - Progrés de l'alumne (es guarda al navegador amb localStorage)
    - Llista de mòduls a les pàgines de curs
    - Botó "Copia" als blocs de codi
    - Comprovació automàtica d'activitats i correcció de qüestionaris

  Cada pàgina indica al <body>:
    data-arrel   → ruta fins a l'arrel de la web (ex: "../../../")
    data-pagina  → "inici", "curs", "leccio", "prova", "referencia" o "glossari"
    data-curs    → id del curs (només a pàgines de curs i lliçons)
    data-leccio  → id de la lliçó (només a lliçons)
*/

(function () {
  "use strict";

  const temari = window.CODICLAR_TEMARI;
  const body = document.body;
  const arrel = body.dataset.arrel || "";
  const pagina = body.dataset.pagina || "";
  const idCurs = body.dataset.curs || "";
  const idLeccio = body.dataset.leccio || "";

  /* ---------- Utilitats ---------- */

  function crea(etiqueta, atributs, fills) {
    const el = document.createElement(etiqueta);
    for (const [clau, valor] of Object.entries(atributs || {})) {
      if (valor === null || valor === undefined || valor === false) continue;
      if (clau === "text") el.textContent = valor;
      else if (clau === "classe") el.className = valor;
      else el.setAttribute(clau, valor === true ? "" : valor);
    }
    for (const fill of [].concat(fills || [])) {
      if (fill) el.append(fill);
    }
    return el;
  }

  function cursPerId(id) {
    return temari.cursos.find((c) => c.id === id);
  }

  function leccionsDelCurs(curs) {
    const llista = [];
    curs.moduls.forEach((modul, iModul) => {
      modul.leccions.forEach((leccio, iLeccio) => {
        llista.push({ ...leccio, modul, numModul: iModul + 1, numLeccio: iLeccio + 1 });
      });
    });
    return llista;
  }

  /* ---------- Progrés (localStorage) ---------- */

  const CLAU_PROGRES = "codiclar-progres";

  function llegeixProgres() {
    try {
      return JSON.parse(localStorage.getItem(CLAU_PROGRES)) || {};
    } catch (e) {
      return {};
    }
  }

  function desaProgres(progres) {
    try {
      localStorage.setItem(CLAU_PROGRES, JSON.stringify(progres));
    } catch (e) {
      /* Si el navegador no deixa desar, la web continua funcionant igual. */
    }
  }

  function estaCompletada(id) {
    return Boolean(llegeixProgres()[id]);
  }

  /* ---------- Capçalera i peu ---------- */

  function pintaCapcalera() {
    const lloc = document.querySelector("[data-component='capcalera']");
    if (!lloc) return;

    const enllacos = [
      { text: "Inici", url: "index.html", actiu: pagina === "inici" },
      { text: "HTML", url: "cursos/html/index.html", actiu: idCurs === "html" },
      { text: "CSS", url: "cursos/css/index.html", actiu: idCurs === "css" },
      { text: "JavaScript", url: "cursos/js/index.html", actiu: idCurs === "js" },
      { text: "Prova el codi", url: "prova.html", actiu: pagina === "prova" },
      { text: "Referència", url: "referencia/index.html", actiu: pagina === "referencia" },
      { text: "Glossari", url: "glossari.html", actiu: pagina === "glossari" }
    ];

    const llista = crea("ul", {}, enllacos.map((e) =>
      crea("li", {}, crea("a", { href: arrel + e.url, text: e.text, "aria-current": e.actiu ? "page" : null }))
    ));
    const menu = crea("nav", { classe: "menu-principal", id: "menu-principal", "aria-label": "Menú principal" }, llista);
    const boto = crea("button", { classe: "boto-menu", type: "button", "aria-expanded": "false", "aria-controls": "menu-principal", text: "Menú" });
    boto.addEventListener("click", () => {
      const obert = menu.classList.toggle("obert");
      boto.setAttribute("aria-expanded", String(obert));
    });

    const logo = crea("a", { classe: "logo", href: arrel + "index.html" });
    logo.append("Codi", crea("span", { text: "Clar" }));

    lloc.classList.add("capcalera");
    lloc.append(crea("div", { classe: "capcalera-interior" }, [logo, boto, menu]));
  }

  function pintaPeu() {
    const lloc = document.querySelector("[data-component='peu']");
    if (!lloc) return;
    lloc.classList.add("peu");
    lloc.append(crea("div", { classe: "peu-interior" }, [
      crea("p", { text: "CodiClar · Aprèn desenvolupament web, ben explicat." }),
      crea("p", { text: "Projecte creat per Widad Gourmaz. Continguts verificats amb MDN Web Docs." })
    ]));
  }

  /* ---------- Pàgina de curs: llista de mòduls ---------- */

  function pintaCurs() {
    const curs = cursPerId(idCurs);
    const lloc = document.getElementById("llista-moduls");
    if (!curs || !lloc) return;

    curs.moduls.forEach((modul, i) => {
      const items = modul.leccions.map((leccio) => {
        if (leccio.url) {
          const fet = estaCompletada(leccio.id);
          return crea("li", {}, crea("a", { href: arrel + leccio.url }, [
            crea("span", { classe: "marca", "aria-hidden": "true", text: fet ? "✓" : "" }),
            crea("span", { text: leccio.titol }),
            fet ? crea("span", { classe: "visualment-amagat", text: "(completada)" }) : null
          ]));
        }
        return crea("li", {}, crea("span", { classe: "properament" }, [
          crea("span", { classe: "marca", "aria-hidden": "true" }),
          crea("span", { text: leccio.titol }),
          crea("small", { text: "properament" })
        ]));
      });

      lloc.append(crea("section", { classe: "targeta modul", "aria-labelledby": modul.id }, [
        crea("h2", { id: modul.id }, [crea("span", { classe: "num", text: "Mòdul " + (i + 1) + "." }), modul.titol]),
        crea("ol", {}, items)
      ]));
    });

    pintaProgresCurs(curs);
  }

  function pintaProgresCurs(curs) {
    const barra = document.getElementById("progres-curs");
    const text = document.getElementById("text-progres-curs");
    if (!barra || !text) return;
    const totes = leccionsDelCurs(curs);
    const fetes = totes.filter((l) => estaCompletada(l.id)).length;
    const publicades = totes.filter((l) => l.url).length;
    barra.style.width = (totes.length ? (fetes / totes.length) * 100 : 0) + "%";
    text.textContent = "Has completat " + fetes + " de " + totes.length + " lliçons (" + publicades + " publicades fins ara).";
  }

  /* ---------- Pàgina d'inici: xifres de cada curs ---------- */

  function pintaXifresInici() {
    document.querySelectorAll("[data-xifres-curs]").forEach((el) => {
      const curs = cursPerId(el.dataset.xifresCurs);
      if (!curs) return;
      const leccions = leccionsDelCurs(curs).length;
      el.textContent = curs.moduls.length + " mòduls · " + leccions + " lliçons";
    });
  }

  /* ---------- Lliçó: menú lateral, molla de pa, anterior/següent ---------- */

  function pintaLeccio() {
    const curs = cursPerId(idCurs);
    if (!curs) return;
    const totes = leccionsDelCurs(curs);
    const actual = totes.find((l) => l.id === idLeccio);

    // Menú lateral
    const lateral = document.getElementById("barra-lateral");
    if (lateral) {
      lateral.append(crea("p", { classe: "titol-curs" }, crea("a", { href: arrel + curs.url, text: "Curs de " + curs.nom })));
      curs.moduls.forEach((modul, i) => {
        const obert = actual && actual.modul.id === modul.id;
        const items = modul.leccions.map((l) => {
          if (l.url) {
            const fet = estaCompletada(l.id);
            return crea("li", {}, crea("a", { href: arrel + l.url, "aria-current": l.id === idLeccio ? "page" : null }, [
              crea("span", { classe: "marca", "aria-hidden": "true", text: fet ? "✓" : "" }),
              crea("span", { text: l.titol })
            ]));
          }
          return crea("li", {}, crea("span", { classe: "properament", title: "Properament" }, [
            crea("span", { classe: "marca", "aria-hidden": "true" }),
            crea("span", { text: l.titol })
          ]));
        });
        lateral.append(crea("details", { open: obert }, [
          crea("summary", { text: (i + 1) + ". " + modul.titol }),
          crea("ol", {}, items)
        ]));
      });

      const botoTemari = document.getElementById("boto-temari");
      if (botoTemari) {
        botoTemari.addEventListener("click", () => {
          const oberta = lateral.classList.toggle("oberta");
          botoTemari.setAttribute("aria-expanded", String(oberta));
        });
      }
    }

    if (!actual) return;

    // Molla de pa i informació
    const molla = document.getElementById("molla");
    if (molla) {
      molla.append(crea("ol", {}, [
        crea("li", {}, crea("a", { href: arrel + "index.html", text: "Inici" })),
        crea("li", {}, crea("a", { href: arrel + curs.url, text: curs.nom })),
        crea("li", { text: "Mòdul " + actual.numModul + ": " + actual.modul.titol })
      ]));
    }
    const info = document.getElementById("info-leccio");
    if (info) {
      const minuts = info.dataset.minuts;
      info.textContent = "Mòdul " + actual.numModul + " · Lliçó " + actual.numLeccio + (minuts ? " · " + minuts + " minuts aprox." : "");
    }

    // Anterior i següent (només lliçons publicades)
    const publicades = totes.filter((l) => l.url);
    const pos = publicades.findIndex((l) => l.id === idLeccio);
    const nav = document.getElementById("navegacio-leccions");
    if (nav) {
      const anterior = publicades[pos - 1];
      const seguent = publicades[pos + 1];
      if (anterior) {
        nav.append(crea("a", { href: arrel + anterior.url, classe: "anterior", rel: "prev" }, [
          crea("small", { text: "← Anterior" }), crea("span", { text: anterior.titol })
        ]));
      }
      if (seguent) {
        nav.append(crea("a", { href: arrel + seguent.url, classe: "seguent", rel: "next" }, [
          crea("small", { text: "Següent →" }), crea("span", { text: seguent.titol })
        ]));
      } else {
        nav.append(crea("a", { href: arrel + curs.url, classe: "seguent" }, [
          crea("small", { text: "Has arribat a l'última lliçó publicada" }), crea("span", { text: "Torna al curs" })
        ]));
      }
    }

    // Botó de lliçó completada
    const boto = document.getElementById("boto-completada");
    if (boto) {
      const actualitza = () => {
        const fet = estaCompletada(idLeccio);
        boto.setAttribute("aria-pressed", String(fet));
        boto.textContent = fet ? "✓ Lliçó completada" : "Marca la lliçó com a completada";
      };
      boto.addEventListener("click", () => {
        const progres = llegeixProgres();
        if (progres[idLeccio]) delete progres[idLeccio];
        else progres[idLeccio] = new Date().toISOString();
        desaProgres(progres);
        actualitza();
      });
      actualitza();
    }
  }

  /* ---------- Botó "Copia" als blocs de codi ---------- */

  function afegeixBotonsCopia() {
    document.querySelectorAll("pre > code").forEach((codi) => {
      const pre = codi.parentElement;
      if (pre.parentElement.classList.contains("bloc-codi")) return;
      const embolcall = crea("div", { classe: "bloc-codi" });
      pre.replaceWith(embolcall);
      embolcall.append(pre);
      if (!navigator.clipboard) return;
      const boto = crea("button", { type: "button", classe: "boto-copia", text: "Copia" });
      boto.addEventListener("click", () => {
        navigator.clipboard.writeText(codi.textContent).then(() => {
          boto.textContent = "Copiat!";
          setTimeout(() => { boto.textContent = "Copia"; }, 1500);
        }).catch(() => {
          boto.textContent = "No s'ha pogut copiar";
        });
      });
      embolcall.append(boto);
    });
  }

  /* ---------- Comprovació d'activitats ----------
     Cada activitat té un atribut data-comprova amb una llista de regles en JSON.
     Tipus de regla:
       { "selector": "h1", "noBuit": true, "missatge": "..." }
           → hi ha d'haver un element que compleixi el selector CSS (i amb text, si noBuit)
       { "selector": "p", "minim": 2, "missatge": "..." }
           → hi ha d'haver almenys N elements
       { "selector": "p", "maxim": 2, "missatge": "..." }
           → hi pot haver com a màxim N elements (es pot combinar amb minim)
       { "patro": "<!doctype html>", "missatge": "..." }
           → el codi ha de contenir aquest text (sense distingir majúscules ni espais al voltant de : ; , ( ) { } =)
       { "noConte": "<P", "missatge": "..." }
           → el codi NO pot contenir aquest text (distingint majúscules)
       { "css": "h1", "propietat": "color", "valor": "darkblue", "missatge": "..." }
           → als <style> del codi hi ha d'haver una regla amb aquest selector i aquesta propietat.
             "css" pot ser una llista de selectors alternatius, i "propietat" també.
             Opcions: "valor" o "valors" (llista): el valor ha de ser equivalent (#f00 = red = rgb(255,0,0));
             "conte": el valor ha de contenir aquest text; "important": true;
             "media": true (dins d'una @media) o un text que ha de contenir la condició, com "min-width".
             "tots": true: tots els selectors de "css" han de ser a la mateixa regla (h1, h2 { ... }).
             "capa": "base": la regla ha de ser dins de @layer base { ... }.
             "exacte": true: el valor s'ha d'escriure igual (sense convertir 2rem en 32px).
             "suports": true (dins d'una @supports) o un text que ha de contenir la condició, com "not (display".
       { "keyframes": "apareix", "missatge": "..." }
           → hi ha d'haver una regla @keyframes amb aquest nom (o qualsevol, si és true)
       Per als passos d'un @keyframes, "css": "@keyframes nom 50%" (from i 0%, to i 100% compten igual).
       Per a les regles @font-face, "css": "@font-face" (es comproven igual que un selector).
       Per a @property, "css": "@property --nom" i propietats syntax (sense cometes), inherits, initial-value.
       Amb "cap": true, les regles "css" i "keyframes" s'inverteixen: NO hi ha d'haver aquella regla.

     Regles de JavaScript (el codi s'executa en un iframe ocult, amb prova.js):
       { "consola": "Hola", "missatge": "..." }
           → alguna línia de la consola conté aquest text (distingint majúscules).
             Amb una llista ["a", "b"], les línies han d'aparèixer en aquest ordre.
             Opcions: "exacte": true (la línia ha de ser exactament el text);
             "nivell": "log" | "info" | "warn" | "error" | "alert" (només aquest tipus de missatge;
             "alert" són els textos d'alert, confirm i prompt); "cap": true (NO hi ha de ser).
       { "js": "typeof suma === 'function' && suma(2, 3) === 5", "missatge": "..." }
           → després d'executar el codi, aquesta expressió (o sentències: compta l'última)
             ha de ser certa. Si torna una promesa, s'espera. Opció "espera": mil·lisegons abans d'avaluar.
             Les consultes s'avaluen en ordre a la mateixa pàgina (els canvis d'una es veuen a la següent).
       { "senseErrors": true, "missatge": "..." }
           → el codi no ha de llançar cap error no capturat.
       { "respostes": ["Marta", "17"] }
           → no és una comprovació: és el que respondrà prompt() durant la comprovació.
  */

  // Per comparar patrons: minúscules, espais repetits com un de sol
  // i cap espai al voltant de : ; , ( ) { } = (així "display:grid" i "display: grid" compten igual).
  function normalitza(text) {
    return text.toLowerCase().replace(/\s+/g, " ").replace(/\s*([:;,(){}=])\s*/g, "$1");
  }

  /* ---- Regles CSS: es llegeixen els <style> del codi amb el CSSOM del navegador ---- */

  // Totes les regles (també les de dins de @media, @supports, @layer, @container i el CSS niat),
  // cadascuna amb els seus selectors complets i la llista de condicions @media que la contenen.
  function reglesCss(doc) {
    const totes = [];
    function recorre(llista, medias, pares, capes, suports) {
      Array.from(llista || []).forEach((r) => {
        if (r.type === CSSRule.MEDIA_RULE) {
          recorre(r.cssRules, medias.concat(r.conditionText || r.media.mediaText), pares, capes, suports);
          return;
        }
        if (r.type === CSSRule.SUPPORTS_RULE) {
          // @supports (display: grid) { ... }: es recorda la condició
          recorre(r.cssRules, medias, pares, capes, suports.concat(r.conditionText));
          return;
        }
        if (r.constructor && r.constructor.name === "CSSLayerBlockRule") {
          // @layer base { ... }: es recorda el nom de la capa
          recorre(r.cssRules, medias, pares, capes.concat(r.name), suports);
          return;
        }
        if (r.type === CSSRule.KEYFRAMES_RULE) {
          totes.push({ keyframes: r.name, medias });
          // Cada pas és una regla més: "@keyframes batec 50%" (from = 0%, to = 100%)
          // { "css": "@keyframes batec 100%", "propietat": "transform", "valor": "scale(1.1)" }
          Array.from(r.cssRules || []).forEach((pas) => {
            const sels = pas.keyText.split(",").flatMap((k) => {
              const nom = "@keyframes " + r.name.toLowerCase() + " ";
              k = k.trim().toLowerCase();
              const altres = k === "0%" ? ["from"] : k === "100%" ? ["to"] : k === "from" ? ["0%"] : k === "to" ? ["100%"] : [];
              return [k].concat(altres).map((x) => nom + x);
            });
            totes.push({ regla: pas, medias, selectors: sels, capes, suports });
          });
          return;
        }
        if (r.constructor && r.constructor.name === "CSSPropertyRule") {
          // @property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
          // { "css": "@property --angle", "propietat": "syntax", "valor": "<angle>" } (sense cometes)
          const valors = { syntax: String(r.syntax || "").replace(/^["']|["']$/g, ""),
                           inherits: String(r.inherits), "initial-value": r.initialValue || "" };
          const style = { getPropertyValue: (p) => valors[p] || "", getPropertyPriority: () => "" };
          totes.push({ regla: { style }, medias, selectors: ["@property " + r.name.toLowerCase()], capes, suports });
          return;
        }
        if (r.type === CSSRule.FONT_FACE_RULE) {
          // { "css": "@font-face", "propietat": "src", "conte": "lletra.woff2" }
          totes.push({ regla: r, medias, selectors: ["@font-face"], capes, suports });
          return;
        }
        if (r.selectorText !== undefined && r.style) {
          // CSS niat: "& .titol" dins de ".card" és ".card .titol"
          let sels = selectorsNormalitzats(r.selectorText);
          if (pares) {
            sels = pares.flatMap((pare) => sels.map((sel) =>
              sel.includes("&") ? sel.replace(/&/g, pare) : pare + " " + sel));
          }
          totes.push({ regla: r, medias, selectors: sels, capes, suports });
          if (r.cssRules) recorre(r.cssRules, medias, sels, capes, suports);
          return;
        }
        if (r.cssRules) recorre(r.cssRules, medias, pares, capes, suports);
      });
    }
    doc.querySelectorAll("style").forEach((estil) => {
      try {
        const full = new CSSStyleSheet();
        full.replaceSync(estil.textContent);
        recorre(full.cssRules, [], null, [], []);
      } catch (e) { /* CSS que no es pot llegir: no hi ha regles */ }
    });
    return totes;
  }

  // "nav>a, H1" → ["nav > a", "h1"]: per comparar selectors escrits de maneres diferents
  function selectorsNormalitzats(text) {
    return text.toLowerCase().split(",").map((sel) =>
      // El navegador escriu :nth-child(even) com :nth-child(2n) i odd com 2n+1
      sel.replace(/\(\s*even\s*\)/g, "(2n)").replace(/\(\s*odd\s*\)/g, "(2n+1)")
        .replace(/\s*([>+~])\s*/g, " $1 ").replace(/\s+/g, " ").replace(/"/g, "'").trim()
        // El navegador escriu *::before com ::before i *.avis com .avis
        .replace(/(^| )\*(?=[:.[#])/g, "$1"));
  }

  // Dues maneres d'escriure el mateix valor (red, #f00, rgb(255 0 0)) han de comptar igual:
  // es comparen tal com les escriu el navegador i, si no coincideixen, ja calculades.
  const provaValors = document.createElement("div");
  provaValors.hidden = true;
  function valorsIguals(propietat, a, b, exacte) {
    const especificat = (v) => {
      provaValors.style.cssText = "";
      provaValors.style.setProperty(propietat, v);
      return (provaValors.style.getPropertyValue(propietat) || String(v)).toLowerCase().replace(/\s+/g, " ").trim();
    };
    const ea = especificat(a), eb = especificat(b);
    if (ea === eb) return true;
    // "exacte": la unitat importa (2rem i 32px calculen igual, però no són el mateix)
    if (exacte) return false;
    // inherit, initial... dependrien de la pàgina de CodiClar, no del codi de l'alumne
    const globals = /^(inherit|initial|unset|revert|revert-layer)$/;
    if (globals.test(ea) || globals.test(eb)) return false;
    // line-height: 1.6 i 1.6em calculen igual, però s'hereten diferent
    const numero = /^-?[\d.]+$/;
    if (propietat === "line-height" && numero.test(ea) !== numero.test(eb)) return false;
    if (!provaValors.isConnected) document.body.append(provaValors);
    const calculat = (v) => {
      provaValors.style.cssText = "";
      provaValors.style.setProperty(propietat, v);
      return provaValors.style.getPropertyValue(propietat) ? getComputedStyle(provaValors).getPropertyValue(propietat) : null;
    };
    const ca = calculat(a);
    return ca !== null && ca === calculat(b);
  }

  function compleixCss(regla, totes) {
    const volguts = [].concat(regla.css).flatMap(selectorsNormalitzats);
    const propietats = [].concat(regla.propietat || []);
    return totes.some((r) => {
      if (!r.regla) return false;
      const encaixa = regla.tots
        ? volguts.every((sel) => r.selectors.includes(sel))
        : r.selectors.some((sel) => volguts.includes(sel));
      if (!encaixa) return false;
      if (regla.capa && !r.capes.includes(regla.capa)) return false;
      if (regla.suports) {
        if (!r.suports.length) return false;
        if (typeof regla.suports === "string" &&
            !r.suports.some((c) => normalitza(c).includes(normalitza(regla.suports)))) return false;
      }
      if (regla.media) {
        if (!r.medias.length) return false;
        if (typeof regla.media === "string" &&
            !r.medias.some((m) => normalitza(m).includes(normalitza(regla.media)))) return false;
      }
      if (!propietats.length) return true;
      return propietats.some((prop) => {
        const valor = r.regla.style.getPropertyValue(prop).trim();
        if (!valor) return false;
        if (regla.important && r.regla.style.getPropertyPriority(prop) !== "important") return false;
        if (regla.conte && !normalitza(valor).includes(normalitza(regla.conte))) return false;
        const valors = [].concat(regla.valors || regla.valor || []);
        if (!valors.length) return true;
        return valors.some((v) => valorsIguals(prop, v, valor, regla.exacte));
      });
    });
  }

  const esReglaJs = (r) => r.consola !== undefined || r.js !== undefined || r.senseErrors;

  // Línies de la consola que compten per a una regla "consola"
  function compleixConsola(regla, execucio) {
    const linies = execucio.consola
      .filter((m) => !regla.nivell || m.nivell === regla.nivell || (regla.nivell === "log" && (m.nivell === "grup" || m.nivell === "taula")))
      .map((m) => String(m.text === undefined ? "" : m.text));
    const encaixa = (linia, text) => regla.exacte ? linia.trim() === text.trim() : linia.includes(text);
    const textos = Array.isArray(regla.consola) ? regla.consola : [regla.consola];
    let pos = 0;
    const ok = textos.every((t) => {
      while (pos < linies.length && !encaixa(linies[pos], String(t))) pos++;
      if (pos >= linies.length) return false;
      pos++;
      return true;
    });
    return regla.cap ? !ok : ok;
  }

  async function comprovaActivitat(activitat) {
    const area = activitat.querySelector(".editor-codi");
    const sortida = activitat.querySelector(".resultat-comprovacio");
    if (!area || !sortida) return;

    let regles;
    try {
      regles = JSON.parse(activitat.dataset.comprova);
    } catch (e) {
      sortida.textContent = "Error intern: les regles de comprovació no són vàlides.";
      return;
    }

    const codi = area.value;
    const doc = new DOMParser().parseFromString(codi, "text/html");

    // Si hi ha regles de JavaScript, primer s'executa el codi
    const respostes = (regles.find((r) => Array.isArray(r.respostes)) || {}).respostes;
    regles = regles.filter((r) => !Array.isArray(r.respostes));
    let execucio = null;
    const reglesJs = regles.filter((r) => r.js !== undefined);
    if (regles.some(esReglaJs)) {
      if (!window.CODICLAR_PROVA) {
        sortida.textContent = "Error intern: no s'ha pogut carregar l'executor de codi.";
        return;
      }
      const boto = activitat.querySelector(".boto-comprova");
      if (boto) boto.disabled = true;
      sortida.replaceChildren(crea("p", { text: "Comprovant el codi…" }));
      try {
        execucio = await window.CODICLAR_PROVA.executa(codi, {
          respostes,
          consultes: reglesJs.map((r) => ({ codi: r.js, espera: r.espera || 0 }))
        });
      } finally {
        if (boto) boto.disabled = false;
      }
    }

    let css = null;
    const resultats = regles.map((regla) => {
      let ok = false;
      let detall = "";
      if (regla.js !== undefined) {
        const r = execucio.resultats[reglesJs.indexOf(regla)] || { ok: false };
        ok = r.ok && r.valor === true;
        if (r.error) detall = "En provar-ho ha sortit aquest error: " + r.error;
      } else if (regla.consola !== undefined) {
        ok = compleixConsola(regla, execucio);
      } else if (regla.senseErrors) {
        ok = execucio.acabat && execucio.errors.length === 0;
        if (execucio.errors.length) detall = "Error: " + execucio.errors[0].text;
        else if (!execucio.acabat) detall = "El codi no ha acabat d'executar-se (potser hi ha un bucle infinit). Corregeix-lo i recarrega la pàgina (F5).";
      } else if (regla.css || regla.keyframes) {
        css = css || reglesCss(doc);
        ok = regla.css
          ? compleixCss(regla, css)
          : css.some((r) => r.keyframes && (regla.keyframes === true || r.keyframes === regla.keyframes));
        if (regla.cap) ok = !ok;
      } else if (regla.patro) {
        ok = normalitza(codi).includes(normalitza(regla.patro));
      } else if (regla.noConte) {
        ok = !codi.includes(regla.noConte);
      } else if (regla.selector) {
        const trobats = Array.from(doc.querySelectorAll(regla.selector));
        const valids = regla.noBuit ? trobats.filter((el) => el.textContent.trim() !== "") : trobats;
        const minim = regla.minim === undefined ? 1 : regla.minim;
        ok = valids.length >= minim && (regla.maxim === undefined || valids.length <= regla.maxim);
      }
      return { ok, missatge: regla.missatge, detall: ok ? "" : detall };
    });

    const totOk = resultats.every((r) => r.ok);
    sortida.replaceChildren(
      crea("p", { classe: "missatge-final " + (totOk ? "ok" : "ko"), text: totOk
        ? "Molt bé! L'activitat compleix tots els requisits."
        : "Encara falta alguna cosa. Revisa els punts marcats amb ✗." }),
      crea("ul", {}, resultats.map((r) => crea("li", {}, [
        crea("span", { classe: r.ok ? "ok" : "ko", "aria-hidden": "true", text: r.ok ? "✓" : "✗" }),
        crea("span", { text: (r.ok ? "" : "Falta: ") + r.missatge }),
        ...(r.detall ? [crea("span", { classe: "detall-comprovacio", text: r.detall })] : [])
      ])))
    );
  }

  function preparaActivitats() {
    document.querySelectorAll(".activitat[data-comprova]").forEach((activitat) => {
      const boto = activitat.querySelector(".boto-comprova");
      if (boto) boto.addEventListener("click", () => comprovaActivitat(activitat));
    });
  }

  /* ---------- Qüestionaris ----------
     Cada <fieldset class="pregunta" data-correcta="b"> té opcions de ràdio amb value="a", "b"...
     i un <p class="explicacio"> que es mostra en corregir.
  */

  function preparaQuestionaris() {
    document.querySelectorAll(".questionari").forEach((q) => {
      const boto = q.querySelector(".boto-corregeix");
      const puntuacio = q.querySelector(".puntuacio");
      if (!boto) return;
      boto.addEventListener("click", () => {
        const preguntes = q.querySelectorAll(".pregunta");
        let encerts = 0;
        preguntes.forEach((p) => {
          const triada = p.querySelector("input:checked");
          const correcta = triada && triada.value === p.dataset.correcta;
          p.classList.toggle("correcte", Boolean(correcta));
          p.classList.toggle("incorrecte", !correcta);
          const exp = p.querySelector(".explicacio");
          if (exp) {
            const prefix = exp.querySelector(".prefix") || exp.insertBefore(crea("strong", { classe: "prefix" }), exp.firstChild);
            prefix.textContent = correcta ? "Correcte. " : (triada ? "Incorrecte. " : "No has respost. ");
          }
          if (correcta) encerts++;
        });
        if (puntuacio) puntuacio.textContent = "Resultat: " + encerts + " de " + preguntes.length + " encerts.";
      });
    });
  }

  /* ---------- Inici ---------- */

  pintaCapcalera();
  pintaPeu();
  if (pagina === "curs") pintaCurs();
  if (pagina === "inici") pintaXifresInici();
  if (pagina === "leccio") pintaLeccio();
  afegeixBotonsCopia();
  preparaActivitats();
  preparaQuestionaris();

  // Efectes visuals (cursor, aparicions...). Opcionals: si no es carreguen, la web funciona igual.
  if (!document.querySelector("script[src$='efectes.js']")) {
    document.body.append(crea("script", { src: arrel + "assets/js/efectes.js", defer: true }));
  }
})();
