/*
  CODICLAR · prova.js
  -------------------
  1) Editors "Prova-ho" dins de les lliçons.
     A l'HTML només cal escriure:
       <div class="editor" data-titol="Prova-ho">
         <textarea class="editor-codi" aria-label="Codi HTML" spellcheck="false">...codi...</textarea>
       </div>
     Aquest fitxer hi afegeix la barra de botons i el requadre amb el resultat.

  2) La pàgina "Prova el codi" (prova.html), amb pestanyes HTML, CSS i JS.

  El resultat es mostra en un <iframe sandbox>, que executa el codi aïllat de la web.
*/

(function () {
  "use strict";

  /* Converteix el codi en un document complet per a l'iframe */
  /* En un iframe amb srcdoc, els enllaços "#id" es resolen respecte a la pàgina de
     CodiClar i no funcionen. Aquest petit script els fa saltar a l'element dins del resultat. */
  const SCRIPT_FRAGMENTS = "<script>document.addEventListener(\"click\",function(e){" +
    "var a=e.target.closest&&e.target.closest(\"a[href^='#'],area[href^='#']\");if(!a)return;e.preventDefault();" +
    "var id=decodeURIComponent(a.getAttribute(\"href\").slice(1));" +
    "var el=id?document.getElementById(id):null;if(el){el.scrollIntoView();" +
    /* com fa el navegador: el focus passa a l'element de destinació (útil per als enllaços de salt) */
    "if(!el.hasAttribute(\"tabindex\")&&el.tabIndex<0){var o=el.style.outline;el.setAttribute(\"tabindex\",\"-1\");el.style.outline=\"none\";" +
    "el.addEventListener(\"blur\",function f(){el.removeAttribute(\"tabindex\");el.style.outline=o;el.removeEventListener(\"blur\",f);});}" +
    "el.focus({preventScroll:true});}else if(!id||id.toLowerCase()===\"top\"){window.scrollTo(0,0);}" +
    "});" +
    /* Chrome no sempre torna a triar la imatge d'un <picture> quan l'iframe canvia d'amplada */
    "var w=innerWidth;addEventListener(\"resize\",function(){if(innerWidth===w)return;w=innerWidth;" +
    "document.querySelectorAll(\"picture\").forEach(function(p){p.replaceWith(p.cloneNode(true));});});" +
    /* Els formularis no s'envien enlloc: es mostra quines dades s'enviarien (method="dialog" funciona normal) */
    "addEventListener(\"submit\",function(e){if(e.defaultPrevented)return;var f=e.target,b=e.submitter;" +
    "var m=((b&&b.getAttribute(\"formmethod\"))||f.getAttribute(\"method\")||\"get\").toLowerCase();if(m===\"dialog\")return;" +
    "e.preventDefault();var a=(b&&b.getAttribute(\"formaction\"))||f.getAttribute(\"action\")||\"(la mateixa pàgina)\";" +
    "var d;try{d=new FormData(f,b);}catch(x){d=new FormData(f);}" +
    "var c=document.getElementById(\"codiclar-enviament\");if(c)c.remove();c=document.createElement(\"div\");c.id=\"codiclar-enviament\";" +
    "c.setAttribute(\"style\",\"position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;background:#fff;color:#111;border:2px solid #1d4ed8;border-radius:8px;padding:10px 12px;font:14px/1.4 sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.25);max-height:60%;overflow:auto\");" +
    "var t=document.createElement(\"p\");t.style.margin=\"0 0 6px\";t.textContent=\"Simulació d'enviament (\"+m.toUpperCase()+\" a \"+a+\"). Dades que s'enviarien:\";c.append(t);" +
    "var u=document.createElement(\"ul\");u.style.margin=\"0 0 8px\";var n=0;d.forEach(function(v,k){var li=document.createElement(\"li\");" +
    "var code=document.createElement(\"code\");code.textContent=k+\" = \"+(typeof v===\"string\"?v:(v.name||\"(cap fitxer)\"));li.append(code);u.append(li);n++;});" +
    "if(!n){var li=document.createElement(\"li\");li.textContent=\"Cap dada: recorda que només s'envien els camps amb atribut name.\";u.append(li);}c.append(u);" +
    "if(m===\"get\"&&n){var q=[];d.forEach(function(v,k){q.push([k,typeof v===\"string\"?v:v.name]);});" +
    "var g=document.createElement(\"p\");g.style.margin=\"0 0 8px\";g.textContent=\"Amb GET, les dades van a l'adreça: \";" +
    "var gc=document.createElement(\"code\");gc.textContent=((b&&b.getAttribute(\"formaction\"))||f.getAttribute(\"action\")||\"\").split(\"?\")[0]+\"?\"+new URLSearchParams(q).toString();g.append(gc);c.append(g);}" +
    "var x=document.createElement(\"button\");x.type=\"button\";x.textContent=\"Tanca\";x.onclick=function(){c.remove();};c.append(x);document.body.append(c);});" +
    "<\/script>\n";

  /* Consola: dins l'iframe, console.log, console.error... i els errors no capturats
     s'envien a la pàgina de CodiClar, que els mostra sota el resultat.
     Els valors es mostren amb un format semblant al de la consola de Chrome.
     També es crida la consola original, per si s'obren les eines de desenvolupador (F12).
     Aquesta funció s'executa dins l'iframe: ha de ser autònoma. */
  function consolaSimulada(cfg) {
    var envia = function (dades) {
      dades.codiclar = "consola";
      dades.torn = cfg.torn;
      try { parent.postMessage(dades, "*"); } catch (e) { /* res */ }
    };
    var MAX_TEXT = 5000;
    var talla = function (t) { return t.length > MAX_TEXT ? t.slice(0, MAX_TEXT) + " …" : t; };

    var nomClau = function (k) {
      return /^[A-Za-z_$][\w$]*$/.test(k) ? k : "'" + k.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
    };
    var cadena = function (s) { return "'" + s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n") + "'"; };
    var nomConstructor = function (v) {
      try {
        var p = Object.getPrototypeOf(v);
        if (p === null) return "[Object: null prototype]";
        var c = p.constructor;
        return c && typeof c.name === "string" ? c.name : "";
      } catch (e) { return ""; }
    };
    var descriuElement = function (el) {
      var t = el.localName || el.nodeName.toLowerCase();
      if (el.id) t += "#" + el.id;
      if (typeof el.className === "string" && el.className.trim()) t += "." + el.className.trim().split(/\s+/).join(".");
      return t;
    };
    var esNode = function (v) { return typeof Node === "function" && v instanceof Node; };

    function formata(v, nivell, vistos) {
      var tipus = typeof v;
      if (v === null) return "null";
      if (tipus === "undefined") return "undefined";
      if (tipus === "string") return nivell === 0 ? v : cadena(v);
      if (tipus === "number") return Object.is(v, -0) ? "-0" : String(v);
      if (tipus === "bigint") return String(v) + "n";
      if (tipus === "boolean") return String(v);
      if (tipus === "symbol") return v.toString();
      if (tipus === "function") {
        var font = Function.prototype.toString.call(v);
        if (nivell > 0) return /^class[\s{]/.test(font) ? "class " + (v.name || "(anònima)") : "ƒ " + (v.name || "(anònima)") + "()";
        return font.length > 600 ? font.slice(0, 600) + " …" : font;
      }
      if (v === window) return "Window";
      if (vistos.indexOf(v) !== -1) return "[Circular]";
      if (v instanceof Date) return isNaN(v) ? "Invalid Date" : String(v);
      if (v instanceof RegExp) return String(v);
      if (v instanceof Error) {
        var e = (v.name || "Error") + ": " + v.message;
        return nivell === 0 ? e : "[" + e + "]";
      }
      if (esNode(v)) {
        if (v.nodeType === 3) return nivell === 0 ? v.textContent : cadena(v.textContent);
        if (v.nodeType === 9) return "#document";
        if (v.nodeType === 1 && nivell === 0) {
          var html = v.outerHTML;
          return html.length > 600 ? html.slice(0, 600) + " …" : html;
        }
        if (v.nodeType === 1) return descriuElement(v);
        return v.nodeName;
      }
      if (typeof Promise === "function" && v instanceof Promise) return "Promise {…}";
      if (typeof WeakMap === "function" && (v instanceof WeakMap || v instanceof WeakSet)) return nomConstructor(v) + " {…}";
      var obert = nivell >= 3;
      var nous = vistos.concat([v]);
      var limit = 100;
      if (v instanceof Map) {
        if (obert) return "Map(" + v.size + ") {…}";
        var pm = [];
        v.forEach(function (val, k) { if (pm.length < limit) pm.push(formata(k, nivell + 1, nous) + " => " + formata(val, nivell + 1, nous)); });
        if (v.size > limit) pm.push("… " + (v.size - limit) + " més");
        return "Map(" + v.size + ") {" + pm.join(", ") + "}";
      }
      if (v instanceof Set) {
        if (obert) return "Set(" + v.size + ") {…}";
        var ps = [];
        v.forEach(function (val) { if (ps.length < limit) ps.push(formata(val, nivell + 1, nous)); });
        if (v.size > limit) ps.push("… " + (v.size - limit) + " més");
        return "Set(" + v.size + ") {" + ps.join(", ") + "}";
      }
      if (ArrayBuffer.isView(v) && !(v instanceof DataView)) {
        var nomT = nomConstructor(v);
        if (obert) return nomT + "(" + v.length + ") […]";
        var pt = [];
        for (var t = 0; t < v.length && t < limit; t++) pt.push(formata(v[t], nivell + 1, nous));
        if (v.length > limit) pt.push("… " + (v.length - limit) + " més");
        return nomT + "(" + v.length + ") [" + pt.join(", ") + "]";
      }
      var esLlista = Array.isArray(v) ||
        (typeof NodeList === "function" && v instanceof NodeList) ||
        (typeof HTMLCollection === "function" && v instanceof HTMLCollection);
      if (esLlista) {
        var prefix = Array.isArray(v) ? "" : nomConstructor(v) + "(" + v.length + ") ";
        if (obert) return prefix + "[…]";
        var pa = [], buits = 0;
        var tancaBuits = function () {
          if (buits) { pa.push(buits === 1 ? "empty" : "empty × " + buits); buits = 0; }
        };
        for (var i = 0; i < v.length && i < limit; i++) {
          if (Array.isArray(v) && !(i in v)) { buits++; continue; }
          tancaBuits();
          pa.push(formata(v[i], nivell + 1, nous));
        }
        tancaBuits();
        if (v.length > limit) pa.push("… " + (v.length - limit) + " més");
        if (Array.isArray(v)) {
          Object.keys(v).forEach(function (k) { if (!/^\d+$/.test(k)) pa.push(nomClau(k) + ": " + formata(v[k], nivell + 1, nous)); });
        }
        return prefix + "[" + pa.join(", ") + "]";
      }
      var nom = nomConstructor(v);
      var cap = nom && nom !== "Object" ? nom + " " : "";
      if (obert) return cap + "{…}";
      var po = [];
      var claus;
      try { claus = Object.keys(v); } catch (e) { claus = []; }
      claus.slice(0, limit).forEach(function (k) {
        var val;
        try { val = v[k]; } catch (e) { val = "(error en llegir)"; }
        po.push(nomClau(k) + ": " + formata(val, nivell + 1, nous));
      });
      if (claus.length > limit) po.push("… " + (claus.length - limit) + " més");
      try {
        Object.getOwnPropertySymbols(v).forEach(function (s) {
          if (Object.prototype.propertyIsEnumerable.call(v, s)) po.push("[" + s.toString() + "]: " + formata(v[s], nivell + 1, nous));
        });
      } catch (e) { /* res */ }
      return cap + "{" + po.join(", ") + "}";
    }

    /* Format de console.log("Hola %s", nom): %s %d %i %f %o %O %c i %% */
    function text(args) {
      args = Array.prototype.slice.call(args);
      var parts = [];
      if (typeof args[0] === "string" && args.length > 1 && /%[sdifoOc%]/.test(args[0])) {
        var plantilla = args.shift();
        plantilla = plantilla.replace(/%([sdifoOc%])/g, function (tot, c) {
          if (c === "%") return "%";
          if (!args.length) return tot;
          var a = args.shift();
          if (c === "s") return typeof a === "string" ? a : formata(a, 1, []);
          if (c === "d" || c === "i") return typeof a === "symbol" ? "NaN" : String(parseInt(a, 10));
          if (c === "f") return typeof a === "symbol" ? "NaN" : String(parseFloat(a));
          if (c === "c") return "";
          return formata(a, 1, []);
        });
        parts.push(plantilla);
      }
      args.forEach(function (a) { parts.push(formata(a, 0, [])); });
      return talla(parts.join(" "));
    }

    var original = window.console;
    var grup = 0;
    var comptadors = {};
    var temps = {};
    var ara = function () { return (typeof performance === "object" && performance.now) ? performance.now() : Date.now(); };
    var escriu = function (nivell, contingut) { envia({ nivell: nivell, text: contingut, grup: grup }); };
    var crida = function (nom, args) { try { if (original && original[nom]) original[nom].apply(original, args); } catch (e) { /* res */ } };

    var nova = Object.create(original || null);
    ["log", "info", "debug", "warn", "error", "dir"].forEach(function (nom) {
      nova[nom] = function () {
        crida(nom, arguments);
        var nivell = nom === "dir" || nom === "debug" ? "log" : nom;
        escriu(nivell, nom === "dir" && arguments.length ? formata(arguments[0], 1, []) : text(arguments));
      };
    });
    nova.trace = function () {
      crida("trace", arguments);
      escriu("log", "console.trace" + (arguments.length ? " " + text(arguments) : ""));
    };
    nova.assert = function (condicio) {
      crida("assert", arguments);
      if (condicio) return;
      var resta = Array.prototype.slice.call(arguments, 1);
      escriu("error", "Assertion failed" + (resta.length ? ": " + text(resta) : ""));
    };
    nova.clear = function () {
      crida("clear", arguments);
      grup = 0;
      envia({ nivell: "neteja" });
    };
    nova.count = function (etiqueta) {
      crida("count", arguments);
      etiqueta = etiqueta === undefined ? "default" : String(etiqueta);
      comptadors[etiqueta] = (comptadors[etiqueta] || 0) + 1;
      escriu("log", etiqueta + ": " + comptadors[etiqueta]);
    };
    nova.countReset = function (etiqueta) {
      crida("countReset", arguments);
      comptadors[etiqueta === undefined ? "default" : String(etiqueta)] = 0;
    };
    nova.time = function (etiqueta) {
      crida("time", arguments);
      temps[etiqueta === undefined ? "default" : String(etiqueta)] = ara();
    };
    var mostraTemps = function (nom, etiqueta, final, resta) {
      crida(nom, [etiqueta].concat(resta));
      etiqueta = etiqueta === undefined ? "default" : String(etiqueta);
      if (!(etiqueta in temps)) { escriu("warn", "Timer '" + etiqueta + "' does not exist"); return; }
      var ms = ara() - temps[etiqueta];
      escriu("log", etiqueta + ": " + ms.toFixed(3) + " ms" + (resta.length ? " " + text(resta) : ""));
      if (final) delete temps[etiqueta];
    };
    nova.timeLog = function (etiqueta) { mostraTemps("timeLog", etiqueta, false, Array.prototype.slice.call(arguments, 1)); };
    nova.timeEnd = function (etiqueta) { mostraTemps("timeEnd", etiqueta, true, []); };
    nova.group = nova.groupCollapsed = function () {
      crida("group", arguments);
      if (arguments.length) escriu("grup", text(arguments));
      grup++;
    };
    nova.groupEnd = function () { crida("groupEnd", arguments); if (grup > 0) grup--; };
    nova.table = function (dades, columnes) {
      crida("table", arguments);
      if (dades === null || typeof dades !== "object") { escriu("log", text(arguments)); return; }
      var files = [];
      var cols = [];
      var teValor = false;
      var afegeixCol = function (c) { if (cols.indexOf(c) === -1) cols.push(c); };
      var entrades = dades instanceof Map ? Array.from(dades.entries()) :
        dades instanceof Set ? Array.from(dades).map(function (v, i) { return [i, v]; }) :
        Object.keys(dades).map(function (k) { return [k, dades[k]]; });
      entrades.forEach(function (par) {
        var fila = { index: String(par[0]), cel: {} };
        var val = par[1];
        if (val !== null && typeof val === "object" && !(val instanceof Date)) {
          Object.keys(val).forEach(function (k) {
            if (Array.isArray(columnes) && columnes.indexOf(k) === -1) return;
            afegeixCol(k);
            fila.cel[k] = formata(val[k], 1, []);
          });
        } else {
          teValor = true;
          fila.valor = formata(val, 1, []);
        }
        files.push(fila);
      });
      if (Array.isArray(columnes)) cols = columnes.filter(function (c) { return cols.indexOf(c) !== -1; });
      var capcalera = ["(index)"].concat(cols).concat(teValor ? ["Value"] : []);
      var cos = files.map(function (f) {
        return [f.index].concat(cols.map(function (c) { return c in f.cel ? f.cel[c] : ""; }))
          .concat(teValor ? [f.valor === undefined ? "" : f.valor] : []);
      });
      envia({ nivell: "taula", capcalera: capcalera, files: cos, grup: grup,
        text: capcalera.join(" | ") + "\n" + cos.map(function (f) { return f.join(" | "); }).join("\n") });
    };
    try {
      Object.defineProperty(window, "console", { value: nova, writable: true, configurable: true });
    } catch (e) { window.console = nova; }

    /* Errors no capturats: es mostren amb la línia del codi on han passat */
    window.addEventListener("error", function (e) {
      if (e.target && e.target !== window) {
        var origen = e.target.src || e.target.href;
        if (origen) escriu("error", "No s'ha pogut carregar: " + origen);
        return;
      }
      var err = e.error;
      var missatge = err && typeof err === "object" && "message" in err
        ? "Uncaught " + (err.name || "Error") + ": " + err.message
        : (e.message || "Uncaught " + formata(err, 1, []));
      envia({ nivell: "error", text: talla(missatge), linia: e.lineno || 0, grup: grup, noCapturat: true });
    }, true);
    window.addEventListener("unhandledrejection", function (e) {
      var r = e.reason;
      var desc = r instanceof Error ? (r.name || "Error") + ": " + r.message : formata(r, 1, []);
      envia({ nivell: "error", text: talla("Uncaught (in promise) " + desc), grup: grup, noCapturat: true });
    });

    /* Mode comprovació (activitats): alert, confirm i prompt no obren finestres.
       alert queda escrit a la consola i prompt torna les respostes preparades per l'activitat. */
    if (cfg.comprova) {
      var respostes = (cfg.respostes || []).slice();
      window.alert = function (m) { envia({ nivell: "alert", text: talla(m === undefined ? "" : String(m)), grup: grup }); };
      window.confirm = function (m) { envia({ nivell: "alert", text: talla(m === undefined ? "" : String(m)), grup: grup }); return true; };
      window.prompt = function (m, defecte) {
        envia({ nivell: "alert", text: talla(m === undefined ? "" : String(m)), grup: grup });
        if (respostes.length) return String(respostes.shift());
        return defecte === undefined ? "" : String(defecte);
      };
      window.addEventListener("message", function (e) {
        var d = e.data;
        if (e.source !== parent || !d || d.codiclar !== "avalua" || d.torn !== cfg.torn) return;
        var respon = function (ok, valor, error) {
          parent.postMessage({ codiclar: "avaluat", torn: cfg.torn, id: d.id, ok: ok, valor: valor, error: error }, "*");
        };
        var falla = function (err) {
          respon(false, null, err && typeof err === "object" && "message" in err ? (err.name || "Error") + ": " + err.message : String(err));
        };
        setTimeout(function () {
          try {
            var r = (0, eval)(d.codi);
            Promise.resolve(r).then(function (v) { respon(true, !!v, null); }, falla);
          } catch (err) { falla(err); }
        }, d.espera || 0);
      });
      window.addEventListener("load", function () {
        setTimeout(function () { parent.postMessage({ codiclar: "llest", torn: cfg.torn }, "*"); }, 50);
      });
    }
  }

  /* Dins l'iframe (origen opac) localStorage i sessionStorage no estan disponibles.
     Aquest script els substitueix per una versió equivalent que guarda les dades a la
     pàgina de CodiClar (claus separades de les de la web), perquè les lliçons de
     Web Storage es puguin provar i les dades es mantinguin entre execucions. */
  function emmagatzematgeSimulat(dades) {
    function crea(tipus, inicial) {
      var mapa = new Map(Object.entries(inicial || {}));
      function avisa() {
        try { parent.postMessage({ codiclar: "emmagatzematge", tipus: tipus, dades: Object.fromEntries(mapa) }, "*"); } catch (e) { /* res */ }
      }
      var metodes = {
        getItem: function (k) { k = String(k); return mapa.has(k) ? mapa.get(k) : null; },
        setItem: function (k, v) { mapa.set(String(k), String(v)); avisa(); },
        removeItem: function (k) { mapa.delete(String(k)); avisa(); },
        clear: function () { mapa.clear(); avisa(); },
        key: function (i) { var c = Array.from(mapa.keys()); i = Number(i); return i >= 0 && i < c.length ? c[i] : null; }
      };
      return new Proxy({}, {
        get: function (t, p) {
          if (p === "length") return mapa.size;
          if (typeof p !== "string") return p === Symbol.toStringTag ? "Storage" : undefined;
          if (Object.prototype.hasOwnProperty.call(metodes, p)) return metodes[p];
          if (mapa.has(p)) return mapa.get(p);
          return Object.prototype[p];
        },
        set: function (t, p, v) { metodes.setItem(p, v); return true; },
        deleteProperty: function (t, p) { metodes.removeItem(p); return true; },
        has: function (t, p) { return mapa.has(p) || p === "length" || Object.prototype.hasOwnProperty.call(metodes, p); },
        ownKeys: function () { return Array.from(mapa.keys()); },
        getOwnPropertyDescriptor: function (t, p) {
          if (mapa.has(p)) return { value: mapa.get(p), writable: true, enumerable: true, configurable: true };
          return undefined;
        }
      });
    }
    ["localStorage", "sessionStorage"].forEach(function (nom) {
      try { Object.defineProperty(window, nom, { value: crea(nom, dades[nom]), configurable: true, enumerable: true }); } catch (e) { /* res */ }
    });
  }

  const CLAU_EDITOR = { localStorage: "codiclar-editor-local", sessionStorage: "codiclar-editor-sessio" };

  function llegeixDadesEditor(nom) {
    try {
      const magatzem = nom === "localStorage" ? window.localStorage : window.sessionStorage;
      return JSON.parse(magatzem.getItem(CLAU_EDITOR[nom])) || {};
    } catch (e) { return {}; }
  }

  function scriptsEntorn(opcions) {
    const dades = { localStorage: llegeixDadesEditor("localStorage"), sessionStorage: llegeixDadesEditor("sessionStorage") };
    const json = JSON.stringify(dades).replace(/</g, "\\u003c");
    const cfg = JSON.stringify({
      torn: (opcions && opcions.torn) || "",
      comprova: !!(opcions && opcions.comprova),
      respostes: (opcions && opcions.respostes) || []
    }).replace(/</g, "\\u003c");
    return "<script>(" + consolaSimulada.toString() + ")(" + cfg + ");<\/script>\n" +
      "<script>(" + emmagatzematgeSimulat.toString() + ")(" + json + ");<\/script>\n" + SCRIPT_FRAGMENTS;
  }

  /* Rep els canvis de les dades des dels iframes dels editors */
  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || d.codiclar !== "emmagatzematge" || !CLAU_EDITOR[d.tipus]) return;
    const esNostre = Array.from(document.querySelectorAll("iframe")).some((f) => f.contentWindow === e.source);
    if (!esNostre) return;
    try {
      const text = JSON.stringify(d.dades || {});
      if (text.length > 1000000) return;
      const magatzem = d.tipus === "localStorage" ? window.localStorage : window.sessionStorage;
      magatzem.setItem(CLAU_EDITOR[d.tipus], text);
    } catch (err) { /* no es pot desar */ }
  });

  /* Substitueix "exemple/nom.svg" per les imatges de prova d'imatges.js i
     "exemple/video.mp4", "exemple/melodia.mp3"... pels fitxers de multimedia.js (si s'han carregat) */
  function ambImatges(text) {
    const imatges = window.CODICLAR_IMATGES || {};
    const multimedia = window.CODICLAR_MULTIMEDIA || {};
    if (!text) return text;
    return text.replace(/exemple\/([a-z0-9-]+\.[a-z0-9]+)/g, (tot, nom) => {
      if (multimedia[nom]) return multimedia[nom];
      if (imatges[nom]) return "data:image/svg+xml," + encodeURIComponent(imatges[nom])
        .replace(/[()']/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
      return tot;
    });
  }

  /* Construeix el document de l'iframe. A més del text, retorna quantes línies s'han afegit
     abans del codi de l'alumne (despl) i on comença el JS de la pàgina "Prova el codi" (jsInici),
     per poder dir a quina línia del seu codi hi ha un error. */
  function construeix(html, css, js, opcions) {
    html = ambImatges(html || "");
    css = ambImatges(css || "");
    js = js || "";
    const linies = (t) => (t.match(/\n/g) || []).length;
    const entorn = scriptsEntorn(opcions);
    const teEstructura = /<html[\s>]|<!doctype/i.test(html);
    if (teEstructura && !css && !js) {
      /* El script va just després de <head>, de <html> o del doctype (mai abans del doctype) */
      const llocs = [/<head(\s[^>]*)?>/i, /<html(\s[^>]*)?>/i, /<!doctype[^>]*>/i];
      const lloc = llocs.find((r) => r.test(html));
      const afegit = "\n" + entorn;
      return { doc: html.replace(lloc, (m) => m + afegit), despl: linies(afegit), jsInici: 0 };
    }
    const abans = "<!DOCTYPE html>\n<html lang=\"ca\">\n<head>\n<meta charset=\"utf-8\">\n" + entorn +
      (css ? "<style>\n" + css + "\n</style>\n" : "") +
      "</head>\n<body>\n";
    const mig = abans + html + "\n" + (js ? "<script>\n" : "");
    return {
      doc: mig + (js ? js.replace(/<\/script/gi, "<\\/script") + "\n<\/script>\n" : "") + "</body>\n</html>",
      despl: linies(abans),
      jsInici: js ? linies(mig) : 0
    };
  }

  function documentComplet(html, css, js, opcions) {
    return construeix(html, css, js, opcions).doc;
  }

  /* ---------- Consola sota el resultat ---------- */

  /* Cada iframe que mostra codi té un "torn": els missatges d'execucions anteriors s'ignoren. */
  const oients = new Map();
  let comptadorTorns = 0;
  const nouTorn = () => "t" + (++comptadorTorns) + "-" + Math.random().toString(36).slice(2, 8);

  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || typeof d.codiclar !== "string" || !d.torn) return;
    const oient = oients.get(e.source);
    if (oient && oient.torn === d.torn) oient.rep(d);
  });

  const MAX_LINIES_CONSOLA = 500;

  function creaConsola(sempreVisible) {
    const caixa = document.createElement("div");
    caixa.className = "editor-consola";
    const cap = document.createElement("div");
    cap.className = "consola-cap";
    const titol = document.createElement("span");
    titol.className = "consola-titol";
    titol.textContent = "Consola";
    const neteja = boto("Neteja", "boto-secundari");
    cap.append(titol, neteja);
    const llista = document.createElement("ol");
    llista.className = "consola-linies";
    llista.setAttribute("role", "log");
    llista.setAttribute("aria-label", "Sortida de la consola");
    const buida = document.createElement("p");
    buida.className = "consola-buida";
    buida.textContent = "La consola és buida. Aquí apareix el que escriu console.log() i els errors.";
    caixa.append(cap, llista, buida);
    caixa.hidden = !sempreVisible;
    let total = 0;

    function buidaTot() {
      llista.replaceChildren();
      total = 0;
      buida.hidden = false;
    }
    neteja.addEventListener("click", buidaTot);

    const ETIQUETES = { error: "Error: ", warn: "Avís: ", info: "Informació: ", alert: "Missatge de finestra: " };
    const ICONES = { error: "✗", warn: "⚠", info: "ℹ" };

    function afegeix(d, textLinia) {
      if (d.nivell === "neteja") {
        buidaTot();
        const li = document.createElement("li");
        li.className = "consola-sistema";
        li.textContent = "S'ha netejat la consola (console.clear)";
        llista.append(li);
        buida.hidden = true;
        return;
      }
      if (total > MAX_LINIES_CONSOLA) return;
      caixa.hidden = false;
      buida.hidden = true;
      total++;
      const li = document.createElement("li");
      if (total > MAX_LINIES_CONSOLA) {
        li.className = "consola-sistema";
        li.textContent = "Hi ha massa missatges: només es mostren els " + MAX_LINIES_CONSOLA + " primers.";
        llista.append(li);
        return;
      }
      li.className = "consola-" + (["error", "warn", "info", "grup", "taula"].includes(d.nivell) ? d.nivell : "log");
      if (d.grup) li.style.setProperty("--grup", String(Math.min(d.grup, 8)));
      if (ICONES[d.nivell]) {
        const icona = document.createElement("span");
        icona.className = "consola-icona";
        icona.setAttribute("aria-hidden", "true");
        icona.textContent = ICONES[d.nivell];
        li.append(icona);
      }
      if (ETIQUETES[d.nivell]) {
        const sr = document.createElement("span");
        sr.className = "visualment-amagat";
        sr.textContent = ETIQUETES[d.nivell];
        li.append(sr);
      }
      if (d.nivell === "taula" && Array.isArray(d.capcalera) && Array.isArray(d.files)) {
        const taula = document.createElement("table");
        const thead = document.createElement("thead");
        const fila = document.createElement("tr");
        d.capcalera.forEach((c) => { const th = document.createElement("th"); th.scope = "col"; th.textContent = c; fila.append(th); });
        thead.append(fila);
        const tbody = document.createElement("tbody");
        d.files.forEach((f) => {
          const tr = document.createElement("tr");
          f.forEach((c, i) => { const td = document.createElement(i === 0 ? "th" : "td"); if (i === 0) td.scope = "row"; td.textContent = c; tr.append(td); });
          tbody.append(tr);
        });
        taula.append(thead, tbody);
        li.append(taula);
      } else {
        const text = document.createElement("span");
        text.className = "consola-text";
        text.textContent = String(d.text === undefined ? "" : d.text);
        li.append(text);
      }
      if (textLinia) {
        const lin = document.createElement("span");
        lin.className = "consola-linia";
        lin.textContent = textLinia;
        li.append(lin);
      }
      llista.append(li);
      llista.scrollTop = llista.scrollHeight;
    }
    return { element: caixa, afegeix, buida: buidaTot };
  }

  /* Mostra el codi a l'iframe i connecta els missatges de la consola */
  function mostraAmbConsola(iframe, consola, html, css, js, descriuLinia) {
    const torn = nouTorn();
    const info = construeix(html, css, js, { torn });
    consola.buida();
    oients.set(iframe.contentWindow, {
      torn,
      rep: (d) => {
        if (d.codiclar !== "consola") return;
        consola.afegeix(d, d.linia ? descriuLinia(d.linia, info) : "");
      }
    });
    iframe.srcdoc = info.doc;
  }

  /* ---------- Execució per comprovar activitats de JavaScript ----------
     CODICLAR_PROVA.executa(codi, { respostes, consultes: [{ codi, espera }] })
     executa el codi en un iframe ocult i, quan s'ha carregat, avalua cada consulta
     (una expressió JS) dins de la pàgina. Torna una promesa amb
     { consola: [missatges], errors: [missatges], resultats: [{ ok, valor, error }], acabat }. */
  function executaPerComprovar(codi, opcions) {
    opcions = opcions || {};
    const consultes = opcions.consultes || [];
    return new Promise((resol) => {
      const torn = nouTorn();
      const marc = document.createElement("iframe");
      marc.setAttribute("sandbox", "allow-scripts allow-forms");
      marc.setAttribute("aria-hidden", "true");
      marc.tabIndex = -1;
      marc.title = "Comprovació";
      marc.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;visibility:hidden;";
      document.body.append(marc);
      const consola = [];
      const resultats = [];
      let pendent = null;
      let acabat = false;
      const fi = (haCarregat) => {
        if (acabat) return;
        acabat = true;
        oients.delete(marc.contentWindow);
        marc.remove();
        resol({
          consola: consola.filter((m) => m.nivell !== "error" || !m.noCapturat),
          errors: consola.filter((m) => m.nivell === "error" && m.noCapturat),
          tota: consola,
          resultats,
          acabat: haCarregat
        });
      };
      let index = 0;
      const seguent = () => {
        if (index >= consultes.length) { fi(true); return; }
        const q = consultes[index];
        const id = index;
        const limit = setTimeout(() => {
          resultats[id] = { ok: false, valor: false, error: "temps esgotat" };
          pendent = null;
          index++;
          seguent();
        }, 3000 + (q.espera || 0));
        pendent = { id, limit };
        marc.contentWindow.postMessage({ codiclar: "avalua", torn, id, codi: q.codi, espera: q.espera || 0 }, "*");
      };
      let carregat = false;
      const tempsCarrega = setTimeout(() => {
        if (carregat) return;
        consultes.forEach((q, i) => { resultats[i] = { ok: false, valor: false, error: "el codi no ha acabat d'executar-se (potser hi ha un bucle infinit). Corregeix-lo i recarrega la pàgina (F5)" }; });
        fi(false);
      }, 5000);
      oients.set(marc.contentWindow, {
        torn,
        rep: (d) => {
          if (d.codiclar === "consola") { if (d.nivell === "neteja") consola.length = 0; else consola.push(d); }
          else if (d.codiclar === "llest" && !carregat) { carregat = true; clearTimeout(tempsCarrega); seguent(); }
          else if (d.codiclar === "avaluat" && pendent && d.id === pendent.id) {
            clearTimeout(pendent.limit);
            resultats[d.id] = { ok: d.ok, valor: d.valor, error: d.error };
            pendent = null;
            index++;
            seguent();
          }
        }
      });
      marc.srcdoc = construeix(codi, "", "", { torn, comprova: true, respostes: opcions.respostes }).doc;
    });
  }

  window.CODICLAR_PROVA = { executa: executaPerComprovar, documentComplet };

  /* La tecla Tab escriu dos espais. Per sortir de l'editor amb el teclat: Esc i després Tab. */
  function activaTabulador(area) {
    let sortir = false;
    area.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { sortir = true; return; }
      if (e.key === "Tab" && !sortir && !e.shiftKey) {
        e.preventDefault();
        const inici = area.selectionStart;
        const fi = area.selectionEnd;
        area.setRangeText("  ", inici, fi, "end");
        area.dispatchEvent(new Event("input"));
        return;
      }
      sortir = false;
    });
  }

  function retard(funcio, ms) {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(funcio, ms);
    };
  }

  function boto(text, classe) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "boto boto-petit " + (classe || "");
    b.textContent = text;
    return b;
  }

  /* ---------- 1) Editors de les lliçons ---------- */

  function preparaEditor(editor, index) {
    const area = editor.querySelector(".editor-codi");
    if (!area) return;
    const original = area.value;

    const barra = document.createElement("div");
    barra.className = "editor-barra";
    const titol = document.createElement("span");
    titol.className = "titol-editor";
    titol.textContent = editor.dataset.titol || "Prova-ho";
    const executa = boto("▶ Executa");
    const restaura = boto("Restaura", "boto-secundari");
    barra.append(titol, executa, restaura);

    const resultat = document.createElement("iframe");
    resultat.className = "editor-resultat";
    resultat.title = "Resultat del codi " + (index + 1);
    resultat.setAttribute("sandbox", "allow-scripts allow-modals allow-forms");
    resultat.setAttribute("allow", "geolocation");

    const cos = document.createElement("div");
    cos.className = "editor-cos";
    area.replaceWith(cos);
    cos.append(area, resultat);

    /* Editors de JavaScript (data-consola): la consola sempre es veu i el codi només
       s'executa amb el botó, perquè un bucle a mig escriure no bloquegi la pàgina. */
    const modeJs = editor.hasAttribute("data-consola");
    const consola = creaConsola(modeJs);

    const ajuda = document.createElement("p");
    ajuda.className = "editor-ajuda";
    ajuda.textContent = modeJs
      ? "Prem ▶ Executa per tornar a executar el codi. Tab escriu espais; per sortir de l'editor amb el teclat, prem Esc i després Tab."
      : "El resultat s'actualitza mentre escrius. Tab escriu espais; per sortir de l'editor amb el teclat, prem Esc i després Tab.";

    editor.prepend(barra);
    editor.append(consola.element, ajuda);

    const descriuLinia = (n, info) => {
      const l = n - info.despl;
      return l > 0 ? "línia " + l : "";
    };
    const mostra = () => mostraAmbConsola(resultat, consola, area.value, "", "", descriuLinia);
    executa.addEventListener("click", mostra);
    restaura.addEventListener("click", () => { area.value = original; mostra(); });
    if (!modeJs) area.addEventListener("input", retard(mostra, 400));
    activaTabulador(area);
    /* Esperem que la pàgina tingui la mida definitiva perquè el resultat es calculi amb l'amplada real */
    requestAnimationFrame(() => requestAnimationFrame(mostra));
  }

  document.querySelectorAll(".editor").forEach(preparaEditor);

  /* ---------- 2) Pàgina "Prova el codi" ---------- */

  const taller = document.getElementById("prova-taller");
  if (!taller) return;

  const CLAU = "codiclar-prova";
  const arees = {
    html: document.getElementById("codi-html"),
    css: document.getElementById("codi-css"),
    js: document.getElementById("codi-js")
  };
  const resultat = document.getElementById("prova-resultat");
  const pestanyes = taller.querySelectorAll("[role='tab']");
  const exemple = {
    html: arees.html.value,
    css: arees.css.value,
    js: arees.js.value
  };

  try {
    const desat = JSON.parse(localStorage.getItem(CLAU));
    if (desat) {
      arees.html.value = desat.html || "";
      arees.css.value = desat.css || "";
      arees.js.value = desat.js || "";
    }
  } catch (e) { /* sense dades desades */ }

  const consolaProva = creaConsola(true);
  resultat.after(consolaProva.element);
  const descriuLiniaProva = (n, info) => {
    if (info.jsInici && n > info.jsInici) return "línia " + (n - info.jsInici) + " del JS";
    const l = n - info.despl;
    return l > 0 ? "línia " + l + " de l'HTML" : "";
  };

  function executa() {
    mostraAmbConsola(resultat, consolaProva, arees.html.value, arees.css.value, arees.js.value, descriuLiniaProva);
    try {
      localStorage.setItem(CLAU, JSON.stringify({
        html: arees.html.value, css: arees.css.value, js: arees.js.value
      }));
    } catch (e) { /* no es pot desar */ }
  }

  function triaPestanya(tipus) {
    pestanyes.forEach((p) => {
      const actiu = p.dataset.tipus === tipus;
      p.setAttribute("aria-selected", String(actiu));
      p.tabIndex = actiu ? 0 : -1;
    });
    Object.entries(arees).forEach(([clau, area]) => { area.hidden = clau !== tipus; });
  }

  pestanyes.forEach((p) => {
    p.addEventListener("click", () => triaPestanya(p.dataset.tipus));
    p.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const llista = Array.from(pestanyes);
      const i = llista.indexOf(p);
      const seguent = llista[(i + (e.key === "ArrowRight" ? 1 : llista.length - 1)) % llista.length];
      triaPestanya(seguent.dataset.tipus);
      seguent.focus();
    });
  });

  const automatic = retard(executa, 500);
  /* L'HTML i el CSS s'actualitzen mentre escrius; el JavaScript només amb el botó,
     perquè un bucle a mig escriure no bloquegi la pàgina */
  Object.entries(arees).forEach(([tipus, area]) => {
    if (tipus !== "js") area.addEventListener("input", automatic);
    activaTabulador(area);
  });

  document.getElementById("prova-executa").addEventListener("click", executa);
  document.getElementById("prova-exemple").addEventListener("click", () => {
    arees.html.value = exemple.html;
    arees.css.value = exemple.css;
    arees.js.value = exemple.js;
    executa();
  });
  document.getElementById("prova-buida").addEventListener("click", () => {
    arees.html.value = "";
    arees.css.value = "";
    arees.js.value = "";
    executa();
  });

  triaPestanya("html");
  executa();
})();
