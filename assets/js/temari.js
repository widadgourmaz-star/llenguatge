/*
  TEMARI DE CODICLAR
  ------------------
  Aquest fitxer és l'índex de tota la web. El menú lateral, les pàgines de curs,
  els botons "Anterior" i "Següent" i el progrés es generen a partir d'aquí.

  Per publicar una lliçó nova:
    1. Crea el fitxer .html copiant la plantilla (plantilles/leccio.html).
    2. Busca la lliçó aquí sota i afegeix-li "url" amb la ruta del fitxer
       des de l'arrel de la web. Exemple:
         { id: "html-01-02", titol: "Editors de codi", url: "cursos/html/01-introduccio/02-editors.html" }
  Les lliçons sense "url" surten com a "Properament".
*/

window.CODICLAR_TEMARI = {
  cursos: [
    {
      id: "html",
      nom: "HTML",
      descripcio: "L'estructura i el significat del contingut: text, enllaços, imatges, taules, formularis, semàntica, accessibilitat i APIs del navegador.",
      url: "cursos/html/index.html",
      moduls: [
        { id: "html-01", titol: "Introducció", leccions: [
          { id: "html-01-01", titol: "Què és HTML", url: "cursos/html/01-introduccio/01-que-es-html.html" },
          { id: "html-01-02", titol: "Editors de codi", url: "cursos/html/01-introduccio/02-editors.html" },
          { id: "html-01-03", titol: "El primer document HTML", url: "cursos/html/01-introduccio/03-primer-document.html" },
          { id: "html-01-04", titol: "Elements", url: "cursos/html/01-introduccio/04-elements.html" },
          { id: "html-01-05", titol: "Atributs", url: "cursos/html/01-introduccio/05-atributs.html" },
          { id: "html-01-06", titol: "Atributs globals", url: "cursos/html/01-introduccio/06-atributs-globals.html" },
          { id: "html-01-07", titol: "Comentaris", url: "cursos/html/01-introduccio/07-comentaris.html" },
          { id: "html-01-08", titol: "Guia d'estil", url: "cursos/html/01-introduccio/08-guia-estil.html" }
        ]},
        { id: "html-02", titol: "Text", leccions: [
          { id: "html-02-01", titol: "Títols", url: "cursos/html/02-text/01-titols.html" },
          { id: "html-02-02", titol: "Paràgrafs", url: "cursos/html/02-text/02-paragrafs.html" },
          { id: "html-02-03", titol: "Format del text", url: "cursos/html/02-text/03-format.html" },
          { id: "html-02-04", titol: "Cites", url: "cursos/html/02-text/04-cites.html" },
          { id: "html-02-05", titol: "Codi d'ordinador", url: "cursos/html/02-text/05-codi.html" },
          { id: "html-02-06", titol: "Entitats", url: "cursos/html/02-text/06-entitats.html" },
          { id: "html-02-07", titol: "Símbols", url: "cursos/html/02-text/07-simbols.html" },
          { id: "html-02-08", titol: "Emojis", url: "cursos/html/02-text/08-emojis.html" }
        ]},
        { id: "html-03", titol: "Estils i colors", leccions: [
          { id: "html-03-01", titol: "L'atribut style", url: "cursos/html/03-estils/01-style.html" },
          { id: "html-03-02", titol: "Colors", url: "cursos/html/03-estils/02-colors.html" },
          { id: "html-03-03", titol: "Com connectar CSS", url: "cursos/html/03-estils/03-connectar-css.html" },
          { id: "html-03-04", titol: "Classes", url: "cursos/html/03-estils/04-classes.html" },
          { id: "html-03-05", titol: "L'atribut id", url: "cursos/html/03-estils/05-id.html" }
        ]},
        { id: "html-04", titol: "Enllaços i imatges", leccions: [
          { id: "html-04-01", titol: "Enllaços", url: "cursos/html/04-enllacos-imatges/01-enllacos.html" },
          { id: "html-04-02", titol: "Rutes de fitxers", url: "cursos/html/04-enllacos-imatges/02-rutes.html" },
          { id: "html-04-03", titol: "Imatges", url: "cursos/html/04-enllacos-imatges/03-imatges.html" },
          { id: "html-04-04", titol: "Mapes d'imatge", url: "cursos/html/04-enllacos-imatges/04-mapes-imatge.html" },
          { id: "html-04-05", titol: "Imatges de fons", url: "cursos/html/04-enllacos-imatges/05-imatges-fons.html" },
          { id: "html-04-06", titol: "L'element picture", url: "cursos/html/04-enllacos-imatges/06-picture.html" },
          { id: "html-04-07", titol: "Favicon", url: "cursos/html/04-enllacos-imatges/07-favicon.html" },
          { id: "html-04-08", titol: "El títol de la pàgina", url: "cursos/html/04-enllacos-imatges/08-titol-pagina.html" }
        ]},
        { id: "html-05", titol: "Taules i llistes", leccions: [
          { id: "html-05-01", titol: "Taules", url: "cursos/html/05-taules-llistes/01-taules.html" },
          { id: "html-05-02", titol: "Estil de les taules", url: "cursos/html/05-taules-llistes/02-estil-taules.html" },
          { id: "html-05-03", titol: "Combinar cel·les", url: "cursos/html/05-taules-llistes/03-combinar-celles.html" },
          { id: "html-05-04", titol: "Taules accessibles", url: "cursos/html/05-taules-llistes/04-taules-accessibles.html" },
          { id: "html-05-05", titol: "Llistes no ordenades", url: "cursos/html/05-taules-llistes/05-llistes-no-ordenades.html" },
          { id: "html-05-06", titol: "Llistes ordenades", url: "cursos/html/05-taules-llistes/06-llistes-ordenades.html" },
          { id: "html-05-07", titol: "Llistes de descripció", url: "cursos/html/05-taules-llistes/07-llistes-descripcio.html" }
        ]},
        { id: "html-06", titol: "Estructura i maquetació", leccions: [
          { id: "html-06-01", titol: "Elements de bloc i en línia", url: "cursos/html/06-estructura/01-bloc-linia.html" },
          { id: "html-06-02", titol: "L'element div", url: "cursos/html/06-estructura/02-div.html" },
          { id: "html-06-03", titol: "Elements semàntics", url: "cursos/html/06-estructura/03-semantica.html" },
          { id: "html-06-04", titol: "Maquetació (layout)", url: "cursos/html/06-estructura/04-maquetacio.html" },
          { id: "html-06-05", titol: "Disseny adaptable", url: "cursos/html/06-estructura/05-disseny-adaptable.html" },
          { id: "html-06-06", titol: "L'element head", url: "cursos/html/06-estructura/06-head.html" }
        ]},
        { id: "html-07", titol: "Elements interactius", leccions: [
          { id: "html-07-01", titol: "Botons", url: "cursos/html/07-interactius/01-botons.html" },
          { id: "html-07-02", titol: "Iframes", url: "cursos/html/07-interactius/02-iframes.html" },
          { id: "html-07-03", titol: "L'element dialog", url: "cursos/html/07-interactius/03-dialog.html" },
          { id: "html-07-04", titol: "L'element details", url: "cursos/html/07-interactius/04-details.html" },
          { id: "html-07-05", titol: "Popover", url: "cursos/html/07-interactius/05-popover.html" },
          { id: "html-07-06", titol: "HTML i JavaScript", url: "cursos/html/07-interactius/06-html-javascript.html" }
        ]},
        { id: "html-08", titol: "Formularis", leccions: [
          { id: "html-08-01", titol: "Formularis", url: "cursos/html/08-formularis/01-formularis.html" },
          { id: "html-08-02", titol: "Atributs del formulari", url: "cursos/html/08-formularis/02-atributs-formulari.html" },
          { id: "html-08-03", titol: "Elements de formulari", url: "cursos/html/08-formularis/03-elements-formulari.html" },
          { id: "html-08-04", titol: "Tipus d'input", url: "cursos/html/08-formularis/04-tipus-input.html" },
          { id: "html-08-05", titol: "Atributs d'input", url: "cursos/html/08-formularis/05-atributs-input.html" },
          { id: "html-08-06", titol: "Validació", url: "cursos/html/08-formularis/06-validacio.html" },
          { id: "html-08-07", titol: "Progress i meter", url: "cursos/html/08-formularis/07-progress-meter.html" },
          { id: "html-08-08", titol: "Formularis avançats", url: "cursos/html/08-formularis/08-formularis-avancats.html" }
        ]},
        { id: "html-09", titol: "Gràfics i multimèdia", leccions: [
          { id: "html-09-01", titol: "Canvas", url: "cursos/html/09-multimedia/01-canvas.html" },
          { id: "html-09-02", titol: "SVG", url: "cursos/html/09-multimedia/02-svg.html" },
          { id: "html-09-03", titol: "Vídeo", url: "cursos/html/09-multimedia/03-video.html" },
          { id: "html-09-04", titol: "Àudio", url: "cursos/html/09-multimedia/04-audio.html" },
          { id: "html-09-05", titol: "Vídeos de YouTube", url: "cursos/html/09-multimedia/05-youtube.html" }
        ]},
        { id: "html-10", titol: "Accessibilitat", leccions: [
          { id: "html-10-01", titol: "Principis d'accessibilitat", url: "cursos/html/10-accessibilitat/01-principis.html" },
          { id: "html-10-02", titol: "Atributs ARIA", url: "cursos/html/10-accessibilitat/02-aria.html" },
          { id: "html-10-03", titol: "Focus i tabindex", url: "cursos/html/10-accessibilitat/03-focus-tabindex.html" },
          { id: "html-10-04", titol: "Landmarks", url: "cursos/html/10-accessibilitat/04-landmarks.html" },
          { id: "html-10-05", titol: "Skip links", url: "cursos/html/10-accessibilitat/05-skip-links.html" },
          { id: "html-10-06", titol: "Contrast de color", url: "cursos/html/10-accessibilitat/06-contrast.html" }
        ]},
        { id: "html-11", titol: "APIs del navegador", leccions: [
          { id: "html-11-01", titol: "Geolocalització", url: "cursos/html/11-apis/01-geolocalitzacio.html" },
          { id: "html-11-02", titol: "Arrossegar i deixar anar", url: "cursos/html/11-apis/02-arrossegar.html" },
          { id: "html-11-03", titol: "Web Storage", url: "cursos/html/11-apis/03-web-storage.html" },
          { id: "html-11-04", titol: "Web Workers", url: "cursos/html/11-apis/04-web-workers.html" },
          { id: "html-11-05", titol: "Server-Sent Events", url: "cursos/html/11-apis/05-server-sent-events.html" }
        ]},
        { id: "html-12", titol: "Avançat", leccions: [
          { id: "html-12-01", titol: "Jocs de caràcters", url: "cursos/html/12-avancat/01-jocs-caracters.html" },
          { id: "html-12-02", titol: "Idiomes", url: "cursos/html/12-avancat/02-idiomes.html" },
          { id: "html-12-03", titol: "Codificació d'URL", url: "cursos/html/12-avancat/03-codificacio-url.html" },
          { id: "html-12-04", titol: "Rendiment", url: "cursos/html/12-avancat/04-rendiment.html" },
          { id: "html-12-05", titol: "SEO", url: "cursos/html/12-avancat/05-seo.html" },
          { id: "html-12-06", titol: "HTML i el DOM", url: "cursos/html/12-avancat/06-html-dom.html" },
          { id: "html-12-07", titol: "Web Components", url: "cursos/html/12-avancat/07-web-components.html" },
          { id: "html-12-08", titol: "Seguretat", url: "cursos/html/12-avancat/08-seguretat.html" }
        ]}
      ]
    },
    {
      id: "css",
      nom: "CSS",
      descripcio: "La presentació: colors, tipografia, model de caixa, posicionament, Flexbox, Grid, disseny adaptable, transicions i animacions.",
      url: "cursos/css/index.html",
      moduls: [
        { id: "css-01", titol: "Introducció", leccions: [
          { id: "css-01-01", titol: "Què és CSS", url: "cursos/css/01-introduccio/01-que-es-css.html" },
          { id: "css-01-02", titol: "Sintaxi", url: "cursos/css/01-introduccio/02-sintaxi.html" },
          { id: "css-01-03", titol: "Com afegir CSS", url: "cursos/css/01-introduccio/03-com-afegir-css.html" },
          { id: "css-01-04", titol: "Comentaris", url: "cursos/css/01-introduccio/04-comentaris.html" },
          { id: "css-01-05", titol: "Errors comuns", url: "cursos/css/01-introduccio/05-errors-comuns.html" },
          { id: "css-01-06", titol: "Selectors", url: "cursos/css/01-introduccio/06-selectors.html" },
          { id: "css-01-07", titol: "Combinadors", url: "cursos/css/01-introduccio/07-combinadors.html" },
          { id: "css-01-08", titol: "Selectors d'atribut", url: "cursos/css/01-introduccio/08-selectors-atribut.html" }
        ]},
        { id: "css-02", titol: "Colors i fons", leccions: [
          { id: "css-02-01", titol: "Colors", url: "cursos/css/02-colors-fons/01-colors.html" },
          { id: "css-02-02", titol: "Valors de color", url: "cursos/css/02-colors-fons/02-valors-color.html" },
          { id: "css-02-03", titol: "Fons", url: "cursos/css/02-colors-fons/03-fons.html" },
          { id: "css-02-04", titol: "Degradats", url: "cursos/css/02-colors-fons/04-degradats.html" },
          { id: "css-02-05", titol: "Opacitat", url: "cursos/css/02-colors-fons/05-opacitat.html" }
        ]},
        { id: "css-03", titol: "Model de caixa", leccions: [
          { id: "css-03-01", titol: "El model de caixa", url: "cursos/css/03-model-caixa/01-model-caixa.html" },
          { id: "css-03-02", titol: "Vores", url: "cursos/css/03-model-caixa/02-vores.html" },
          { id: "css-03-03", titol: "Marges", url: "cursos/css/03-model-caixa/03-marges.html" },
          { id: "css-03-04", titol: "Padding", url: "cursos/css/03-model-caixa/04-padding.html" },
          { id: "css-03-05", titol: "Amplada i alçada", url: "cursos/css/03-model-caixa/05-amplada-alcada.html" },
          { id: "css-03-06", titol: "max-width", url: "cursos/css/03-model-caixa/06-max-width.html" },
          { id: "css-03-07", titol: "box-sizing", url: "cursos/css/03-model-caixa/07-box-sizing.html" },
          { id: "css-03-08", titol: "Outline", url: "cursos/css/03-model-caixa/08-outline.html" },
          { id: "css-03-09", titol: "Cantonades arrodonides", url: "cursos/css/03-model-caixa/09-cantonades-arrodonides.html" },
          { id: "css-03-10", titol: "Imatges a la vora", url: "cursos/css/03-model-caixa/10-imatges-vora.html" }
        ]},
        { id: "css-04", titol: "Text i fonts", leccions: [
          { id: "css-04-01", titol: "Text", url: "cursos/css/04-text-fonts/01-text.html" },
          { id: "css-04-02", titol: "Fonts", url: "cursos/css/04-text-fonts/02-fonts.html" },
          { id: "css-04-03", titol: "Fonts personalitzades", url: "cursos/css/04-text-fonts/03-fonts-personalitzades.html" },
          { id: "css-04-04", titol: "Efectes de text", url: "cursos/css/04-text-fonts/04-efectes-text.html" },
          { id: "css-04-05", titol: "Ombres", url: "cursos/css/04-text-fonts/05-ombres.html" },
          { id: "css-04-06", titol: "Icones", url: "cursos/css/04-text-fonts/06-icones.html" }
        ]},
        { id: "css-05", titol: "Elements comuns", leccions: [
          { id: "css-05-01", titol: "Enllaços", url: "cursos/css/05-elements-comuns/01-enllacos.html" },
          { id: "css-05-02", titol: "Llistes", url: "cursos/css/05-elements-comuns/02-llistes.html" },
          { id: "css-05-03", titol: "Taules", url: "cursos/css/05-elements-comuns/03-taules.html" },
          { id: "css-05-04", titol: "Formularis", url: "cursos/css/05-elements-comuns/04-formularis.html" },
          { id: "css-05-05", titol: "Botons", url: "cursos/css/05-elements-comuns/05-botons.html" },
          { id: "css-05-06", titol: "Interfície d'usuari", url: "cursos/css/05-elements-comuns/06-interficie-usuari.html" }
        ]},
        { id: "css-06", titol: "Display i posicionament", leccions: [
          { id: "css-06-01", titol: "display", url: "cursos/css/06-display-posicionament/01-display.html" },
          { id: "css-06-02", titol: "position", url: "cursos/css/06-display-posicionament/02-position.html" },
          { id: "css-06-03", titol: "Desplaçaments (top, right, bottom, left)", url: "cursos/css/06-display-posicionament/03-desplacaments.html" },
          { id: "css-06-04", titol: "z-index", url: "cursos/css/06-display-posicionament/04-z-index.html" },
          { id: "css-06-05", titol: "overflow", url: "cursos/css/06-display-posicionament/05-overflow.html" },
          { id: "css-06-06", titol: "float", url: "cursos/css/06-display-posicionament/06-float.html" },
          { id: "css-06-07", titol: "inline-block", url: "cursos/css/06-display-posicionament/07-inline-block.html" },
          { id: "css-06-08", titol: "Alineació i centrat", url: "cursos/css/06-display-posicionament/08-alineacio-centrat.html" }
        ]},
        { id: "css-07", titol: "Cascada i valors", leccions: [
          { id: "css-07-01", titol: "Herència", url: "cursos/css/07-cascada-valors/01-herencia.html" },
          { id: "css-07-02", titol: "Especificitat", url: "cursos/css/07-cascada-valors/02-especificitat.html" },
          { id: "css-07-03", titol: "!important i @layer", url: "cursos/css/07-cascada-valors/03-important-layer.html" },
          { id: "css-07-04", titol: "Unitats", url: "cursos/css/07-cascada-valors/04-unitats.html" },
          { id: "css-07-05", titol: "Funcions matemàtiques", url: "cursos/css/07-cascada-valors/05-funcions-matematiques.html" },
          { id: "css-07-06", titol: "Variables (custom properties)", url: "cursos/css/07-cascada-valors/06-variables.html" },
          { id: "css-07-07", titol: "@property", url: "cursos/css/07-cascada-valors/07-property.html" },
          { id: "css-07-08", titol: "Funcions CSS", url: "cursos/css/07-cascada-valors/08-funcions.html" }
        ]},
        { id: "css-08", titol: "Pseudoclasses i pseudoelements", leccions: [
          { id: "css-08-01", titol: "Pseudoclasses", url: "cursos/css/08-pseudoclasses-pseudoelements/01-pseudoclasses.html" },
          { id: "css-08-02", titol: "Pseudoelements", url: "cursos/css/08-pseudoclasses-pseudoelements/02-pseudoelements.html" },
          { id: "css-08-03", titol: "Comptadors", url: "cursos/css/08-pseudoclasses-pseudoelements/03-comptadors.html" }
        ]},
        { id: "css-09", titol: "Components", leccions: [
          { id: "css-09-01", titol: "Barres de navegació", url: "cursos/css/09-components/01-barres-navegacio.html" },
          { id: "css-09-02", titol: "Menús desplegables", url: "cursos/css/09-components/02-menus-desplegables.html" },
          { id: "css-09-03", titol: "Tooltips", url: "cursos/css/09-components/03-tooltips.html" },
          { id: "css-09-04", titol: "Paginació", url: "cursos/css/09-components/04-paginacio.html" },
          { id: "css-09-05", titol: "Galeria d'imatges", url: "cursos/css/09-components/05-galeria-imatges.html" },
          { id: "css-09-06", titol: "Sprites d'imatges", url: "cursos/css/09-components/06-sprites.html" },
          { id: "css-09-07", titol: "Modal d'imatge", url: "cursos/css/09-components/07-modal-imatge.html" }
        ]},
        { id: "css-10", titol: "Imatges", leccions: [
          { id: "css-10-01", titol: "Estil d'imatges", url: "cursos/css/10-imatges/01-estil-imatges.html" },
          { id: "css-10-02", titol: "Centrar imatges", url: "cursos/css/10-imatges/02-centrar-imatges.html" },
          { id: "css-10-03", titol: "Filtres", url: "cursos/css/10-imatges/03-filtres.html" },
          { id: "css-10-04", titol: "Formes", url: "cursos/css/10-imatges/04-formes.html" },
          { id: "css-10-05", titol: "object-fit", url: "cursos/css/10-imatges/05-object-fit.html" },
          { id: "css-10-06", titol: "object-position", url: "cursos/css/10-imatges/06-object-position.html" },
          { id: "css-10-07", titol: "Màscares", url: "cursos/css/10-imatges/07-mascares.html" }
        ]},
        { id: "css-11", titol: "Efectes i moviment", leccions: [
          { id: "css-11-01", titol: "Transformacions 2D", url: "cursos/css/11-efectes-moviment/01-transformacions-2d.html" },
          { id: "css-11-02", titol: "Transformacions 3D", url: "cursos/css/11-efectes-moviment/02-transformacions-3d.html" },
          { id: "css-11-03", titol: "Transicions", url: "cursos/css/11-efectes-moviment/03-transicions.html" },
          { id: "css-11-04", titol: "Animacions", url: "cursos/css/11-efectes-moviment/04-animacions.html" }
        ]},
        { id: "css-12", titol: "Flexbox", leccions: [
          { id: "css-12-01", titol: "Introducció a Flexbox", url: "cursos/css/12-flexbox/01-introduccio.html" },
          { id: "css-12-02", titol: "El contenidor flex", url: "cursos/css/12-flexbox/02-contenidor.html" },
          { id: "css-12-03", titol: "Els elements flex", url: "cursos/css/12-flexbox/03-elements.html" },
          { id: "css-12-04", titol: "Flexbox adaptable", url: "cursos/css/12-flexbox/04-flexbox-adaptable.html" }
        ]},
        { id: "css-13", titol: "Grid", leccions: [
          { id: "css-13-01", titol: "Introducció a Grid", url: "cursos/css/13-grid/01-introduccio.html" },
          { id: "css-13-02", titol: "El contenidor grid", url: "cursos/css/13-grid/02-contenidor.html" },
          { id: "css-13-03", titol: "Els elements grid", url: "cursos/css/13-grid/03-elements.html" },
          { id: "css-13-04", titol: "Maquetació de 12 columnes", url: "cursos/css/13-grid/04-dotze-columnes.html" },
          { id: "css-13-05", titol: "@supports", url: "cursos/css/13-grid/05-supports.html" }
        ]},
        { id: "css-14", titol: "Disseny adaptable", leccions: [
          { id: "css-14-01", titol: "Què és el disseny adaptable", url: "cursos/css/14-disseny-adaptable/01-que-es.html" },
          { id: "css-14-02", titol: "El viewport", url: "cursos/css/14-disseny-adaptable/02-viewport.html" },
          { id: "css-14-03", titol: "Vista en graella", url: "cursos/css/14-disseny-adaptable/03-vista-graella.html" },
          { id: "css-14-04", titol: "Media queries", url: "cursos/css/14-disseny-adaptable/04-media-queries.html" },
          { id: "css-14-05", titol: "Imatges adaptables", url: "cursos/css/14-disseny-adaptable/05-imatges.html" },
          { id: "css-14-06", titol: "Vídeos adaptables", url: "cursos/css/14-disseny-adaptable/06-videos.html" },
          { id: "css-14-07", titol: "Frameworks", url: "cursos/css/14-disseny-adaptable/07-frameworks.html" },
          { id: "css-14-08", titol: "Plantilles", url: "cursos/css/14-disseny-adaptable/08-plantilles.html" },
          { id: "css-14-09", titol: "Columnes múltiples", url: "cursos/css/14-disseny-adaptable/09-columnes-multiples.html" }
        ]},
        { id: "css-15", titol: "Qualitat i extres", leccions: [
          { id: "css-15-01", titol: "Optimització", url: "cursos/css/15-qualitat-extres/01-optimitzacio.html" },
          { id: "css-15-02", titol: "Accessibilitat", url: "cursos/css/15-qualitat-extres/02-accessibilitat.html" },
          { id: "css-15-03", titol: "Maquetació d'una web completa", url: "cursos/css/15-qualitat-extres/03-web-completa.html" },
          { id: "css-15-04", titol: "Introducció a Sass", url: "cursos/css/15-qualitat-extres/04-sass.html" }
        ]}
      ]
    },
    {
      id: "js",
      nom: "JavaScript",
      descripcio: "El comportament: variables, funcions, arrays, objectes, classes, DOM, esdeveniments, fetch, asincronia i mòduls.",
      url: "cursos/js/index.html",
      moduls: [
        { id: "js-01", titol: "Introducció", leccions: [
          { id: "js-01-01", titol: "Què és JavaScript", url: "cursos/js/01-introduccio/01-que-es-javascript.html" },
          { id: "js-01-02", titol: "On posar JavaScript", url: "cursos/js/01-introduccio/02-on-posar-javascript.html" },
          { id: "js-01-03", titol: "Mostrar resultats", url: "cursos/js/01-introduccio/03-mostrar-resultats.html" },
          { id: "js-01-04", titol: "Sintaxi", url: "cursos/js/01-introduccio/04-sintaxi.html" },
          { id: "js-01-05", titol: "Sentències", url: "cursos/js/01-introduccio/05-sentencies.html" },
          { id: "js-01-06", titol: "Comentaris", url: "cursos/js/01-introduccio/06-comentaris.html" },
          { id: "js-01-07", titol: "Guia d'estil", url: "cursos/js/01-introduccio/07-guia-estil.html" }
        ]},
        { id: "js-02", titol: "Variables i tipus", leccions: [
          { id: "js-02-01", titol: "Variables", url: "cursos/js/02-variables-tipus/01-variables.html" },
          { id: "js-02-02", titol: "let", url: "cursos/js/02-variables-tipus/02-let.html" },
          { id: "js-02-03", titol: "const", url: "cursos/js/02-variables-tipus/03-const.html" },
          { id: "js-02-04", titol: "Tipus de dades", url: "cursos/js/02-variables-tipus/04-tipus-dades.html" },
          { id: "js-02-05", titol: "Operadors", url: "cursos/js/02-variables-tipus/05-operadors.html" }
        ]},
        { id: "js-03", titol: "Control de flux", leccions: [
          { id: "js-03-01", titol: "if i else", url: "cursos/js/03-control-flux/01-if-else.html" },
          { id: "js-03-02", titol: "switch", url: "cursos/js/03-control-flux/02-switch.html" },
          { id: "js-03-03", titol: "Bucles for", url: "cursos/js/03-control-flux/03-bucles-for.html" },
          { id: "js-03-04", titol: "Bucles while", url: "cursos/js/03-control-flux/04-bucles-while.html" },
          { id: "js-03-05", titol: "Iteracions", url: "cursos/js/03-control-flux/05-iteracions.html" }
        ]},
        { id: "js-04", titol: "Dades bàsiques", leccions: [
          { id: "js-04-01", titol: "Strings", url: "cursos/js/04-dades-basiques/01-strings.html" },
          { id: "js-04-02", titol: "Números", url: "cursos/js/04-dades-basiques/02-numeros.html" },
          { id: "js-04-03", titol: "Math", url: "cursos/js/04-dades-basiques/03-math.html" },
          { id: "js-04-04", titol: "Dates", url: "cursos/js/04-dades-basiques/04-dates.html" },
          { id: "js-04-05", titol: "Temporal", url: "cursos/js/04-dades-basiques/05-temporal.html" },
          { id: "js-04-06", titol: "Expressions regulars", url: "cursos/js/04-dades-basiques/06-expressions-regulars.html" }
        ]},
        { id: "js-05", titol: "Funcions", leccions: [
          { id: "js-05-01", titol: "Funcions", url: "cursos/js/05-funcions/01-funcions.html" },
          { id: "js-05-02", titol: "Funcions fletxa", url: "cursos/js/05-funcions/02-funcions-fletxa.html" },
          { id: "js-05-03", titol: "Àmbit (scope)", url: "cursos/js/05-funcions/03-ambit.html" },
          { id: "js-05-04", titol: "Temporitzadors", url: "cursos/js/05-funcions/04-temporitzadors.html" },
          { id: "js-05-05", titol: "Funcions avançades", url: "cursos/js/05-funcions/05-funcions-avancades.html" }
        ]},
        { id: "js-06", titol: "Col·leccions", leccions: [
          { id: "js-06-01", titol: "Arrays", url: "cursos/js/06-colleccions/01-arrays.html" },
          { id: "js-06-02", titol: "Mètodes d'array", url: "cursos/js/06-colleccions/02-metodes-array.html" },
          { id: "js-06-03", titol: "Iterar arrays", url: "cursos/js/06-colleccions/03-iterar-arrays.html" },
          { id: "js-06-04", titol: "Sets", url: "cursos/js/06-colleccions/04-sets.html" },
          { id: "js-06-05", titol: "Maps", url: "cursos/js/06-colleccions/05-maps.html" },
          { id: "js-06-06", titol: "Arrays tipats", url: "cursos/js/06-colleccions/06-arrays-tipats.html" }
        ]},
        { id: "js-07", titol: "Objectes i classes", leccions: [
          { id: "js-07-01", titol: "Objectes", url: "cursos/js/07-objectes-classes/01-objectes.html" },
          { id: "js-07-02", titol: "Objectes avançats", url: "cursos/js/07-objectes-classes/02-objectes-avancats.html" },
          { id: "js-07-03", titol: "Classes", url: "cursos/js/07-objectes-classes/03-classes.html" },
          { id: "js-07-04", titol: "Meta i Proxy", url: "cursos/js/07-objectes-classes/04-meta-proxy.html" }
        ]},
        { id: "js-08", titol: "Errors i depuració", leccions: [
          { id: "js-08-01", titol: "Errors", url: "cursos/js/08-errors-depuracio/01-errors.html" },
          { id: "js-08-02", titol: "try i catch", url: "cursos/js/08-errors-depuracio/02-try-catch.html" },
          { id: "js-08-03", titol: "Depuració", url: "cursos/js/08-errors-depuracio/03-depuracio.html" }
        ]},
        { id: "js-09", titol: "DOM i esdeveniments", leccions: [
          { id: "js-09-01", titol: "Què és el DOM", url: "cursos/js/09-dom/01-que-es-el-dom.html" },
          { id: "js-09-02", titol: "Seleccionar elements", url: "cursos/js/09-dom/02-seleccionar-elements.html" },
          { id: "js-09-03", titol: "Modificar elements", url: "cursos/js/09-dom/03-modificar-elements.html" },
          { id: "js-09-04", titol: "Navegació pel DOM", url: "cursos/js/09-dom/04-navegacio-dom.html" },
          { id: "js-09-05", titol: "Esdeveniments", url: "cursos/js/09-dom/05-esdeveniments.html" },
          { id: "js-09-06", titol: "Formularis i inputs", url: "cursos/js/09-dom/06-formularis.html" }
        ]},
        { id: "js-10", titol: "Asincronia i mòduls", leccions: [
          { id: "js-10-01", titol: "Callbacks", url: "cursos/js/10-asincronia-moduls/01-callbacks.html" },
          { id: "js-10-02", titol: "Promeses", url: "cursos/js/10-asincronia-moduls/02-promeses.html" },
          { id: "js-10-03", titol: "async i await", url: "cursos/js/10-asincronia-moduls/03-async-await.html" },
          { id: "js-10-04", titol: "Mòduls", url: "cursos/js/10-asincronia-moduls/04-moduls.html" }
        ]},
        { id: "js-11", titol: "APIs web", leccions: [
          { id: "js-11-01", titol: "Window API", url: "cursos/js/11-apis-web/01-window-api.html" },
          { id: "js-11-02", titol: "JSON", url: "cursos/js/11-apis-web/02-json.html" },
          { id: "js-11-03", titol: "Fetch API", url: "cursos/js/11-apis-web/03-fetch-api.html" },
          { id: "js-11-04", titol: "Altres Web APIs", url: "cursos/js/11-apis-web/04-altres-web-apis.html" },
          { id: "js-11-05", titol: "Gràfics", url: "cursos/js/11-apis-web/05-grafics.html" }
        ]},
        { id: "js-12", titol: "Versions", leccions: [
          { id: "js-12-01", titol: "Història de JavaScript", url: "cursos/js/12-versions/01-historia.html" },
          { id: "js-12-02", titol: "ES5", url: "cursos/js/12-versions/02-es5.html" },
          { id: "js-12-03", titol: "ES6 (2015)", url: "cursos/js/12-versions/03-es6.html" },
          { id: "js-12-04", titol: "Versions posteriors (ES2016 a ES2026)", url: "cursos/js/12-versions/04-versions-posteriors.html" }
        ]},
        { id: "js-13", titol: "Tecnologies antigues", leccions: [
          { id: "js-13-01", titol: "AJAX", url: "cursos/js/13-tecnologies-antigues/01-ajax.html" },
          { id: "js-13-02", titol: "jQuery", url: "cursos/js/13-tecnologies-antigues/02-jquery.html" },
          { id: "js-13-03", titol: "JSONP", url: "cursos/js/13-tecnologies-antigues/03-jsonp.html" }
        ]}
      ]
    }
  ]
};
