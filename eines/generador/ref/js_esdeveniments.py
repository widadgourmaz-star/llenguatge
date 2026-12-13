import re
TITOL = "Esdeveniments"
DESCRIPCIO = "Llista dels esdeveniments del navegador (click, input, submit, keydown, load...) per fer servir amb addEventListener, i les propietats més útils de l'objecte event."
INTRO = "Un esdeveniment és una cosa que passa a la pàgina: un clic, una tecla, el final de la càrrega... Per reaccionar-hi: `element.addEventListener(\"click\", funcio)`. El nom s'escriu **sense** el prefix `on`. Si vols fer-ho amb un atribut HTML, llavors sí que el porta: `onclick`."
PLACEHOLDER = "Escriu un esdeveniment o una paraula (p. ex. click, tecla, formulari, vídeo)"
UNITATS = "entrades"
COLUMNA = "Esdeveniment"
DATA = "desembre del 2026"
CURS = "js"
def PATRO(t):
    b = re.escape(t.lstrip('.').rstrip('()'))
    return r'<code>[^<]*?(?<![\w$])%s(?![\w$])' % b
API = 'Web/API/'
def MDN(n): return API + n
ALTRES = [("js-dom.html", "DOM i navegador"), ("js-objectes.html", "Objectes de JavaScript"), ("html-atributs.html", "Atributs HTML"), ("index.html", "Totes les referències")]
def e(iface, nom, est, desc): return (nom, est, desc, API + iface + '/' + nom + '_event')
def p(iface, nom, est, desc): return ('event.' + nom, est, desc, API + iface + '/' + nom)
_L = ['js-09-05', 'js-09-06', 'js-11-01', 'js-11-04', 'js-10-01']
SECCIO_LLICONS = dict((k, _L) for k in ['ratoli', 'punter', 'teclat', 'formularis', 'focus', 'pagina', 'porta-retalls', 'arrossegar', 'multimedia', 'animacions', 'altres', 'propietats'])

SECCIONS = [
("Ratolí", "ratoli", None, [
 e("Element", "click", "h", "Clic (o toc a la pantalla, o Enter en un botó)."),
 e("Element", "dblclick", "h", "Doble clic."),
 e("Element", "contextmenu", "n", "Clic amb el botó dret (abans d'obrir el menú contextual)."),
 e("Element", "mousedown", "h", "Es prem un botó del ratolí."),
 e("Element", "mouseup", "h", "Es deixa anar un botó del ratolí."),
 e("Element", "mousemove", "h", "El ratolí es mou a sobre de l'element."),
 e("Element", "mouseenter", "h", "El ratolí entra a l'element (no es propaga als pares)."),
 e("Element", "mouseleave", "h", "El ratolí surt de l'element (no es propaga als pares)."),
 e("Element", "mouseover", "h", "El ratolí entra a l'element o a un dels seus fills."),
 e("Element", "mouseout", "h", "El ratolí surt de l'element o d'un dels seus fills."),
 e("Element", "wheel", "n", "Es fa girar la roda del ratolí."),
]),
("Punter i tàctil", "punter", "Els esdeveniments `pointer` funcionen igual amb ratolí, dit o llapis. Són millor opció que els `touch`.", [
 e("Element", "pointerdown", "h", "Es prem (botó del ratolí, dit o llapis)."),
 e("Element", "pointerup", "h", "Es deixa anar."),
 e("Element", "pointermove", "h", "El punter es mou."),
 e("Element", "pointerenter", "h", "El punter entra a l'element."),
 e("Element", "pointerleave", "h", "El punter surt de l'element."),
 e("Element", "pointerover", "h", "El punter entra a l'element o a un fill."),
 e("Element", "pointerout", "h", "El punter surt de l'element o d'un fill."),
 e("Element", "pointercancel", "h", "El navegador cancel·la el punter (per exemple, perquè comença a desplaçar la pàgina)."),
 e("Element", "touchstart", "n", "Un dit toca la pantalla."),
 e("Element", "touchmove", "n", "Un dit es mou per la pantalla."),
 e("Element", "touchend", "n", "Un dit deixa de tocar la pantalla."),
 e("Element", "touchcancel", "n", "El toc s'interromp."),
]),
("Teclat", "teclat", "Per saber quina tecla és, fes servir `event.key`.", [
 e("Element", "keydown", "h", "Es prem una tecla (es repeteix si la mantens premuda)."),
 e("Element", "keyup", "h", "Es deixa anar una tecla."),
 e("Element", "keypress", "d", "Obsolet: fes servir `keydown`."),
]),
("Formularis", "formularis", None, [
 e("Element", "input", "h", "El valor d'un camp canvia, a cada tecla o canvi."),
 e("HTMLElement", "change", "h", "El valor d'un camp ha canviat i s'ha confirmat (en sortir del camp, en triar una opció, en marcar una casella...)."),
 e("Element", "beforeinput", "h", "Just abans que canviï el contingut d'un camp editable."),
 e("HTMLFormElement", "submit", "h", "S'envia el formulari. Amb `event.preventDefault()` evites que la pàgina es recarregui."),
 e("HTMLFormElement", "reset", "h", "Es restableix el formulari."),
 e("HTMLInputElement", "invalid", "h", "Un camp no passa la validació en enviar el formulari."),
 e("HTMLInputElement", "select", "h", "Se selecciona text dins d'un camp."),
]),
("Focus", "focus", None, [
 e("Element", "focus", "h", "L'element rep el focus (no es propaga)."),
 e("Element", "blur", "h", "L'element perd el focus (no es propaga)."),
 e("Element", "focusin", "h", "L'element o un fill rep el focus (es propaga)."),
 e("Element", "focusout", "h", "L'element o un fill perd el focus (es propaga)."),
]),
("Pàgina i finestra", "pagina", None, [
 e("Document", "DOMContentLoaded", "h", "L'HTML s'ha carregat i el DOM és a punt (sense esperar imatges ni fulls d'estil)."),
 e("Window", "load", "h", "La pàgina s'ha carregat del tot, imatges incloses. També existeix en imatges, scripts i `<iframe>`."),
 e("Window", "resize", "h", "La finestra canvia de mida."),
 e("Element", "scroll", "h", "Es desplaça la pàgina o un element. A la pàgina, escolta'l a `window` o `document`."),
 e("Element", "scrollend", "l", "S'acaba un desplaçament."),
 e("Document", "visibilitychange", "h", "La pestanya passa a veure's o a amagar-se."),
 e("Window", "pageshow", "h", "Es mostra la pàgina (també quan es torna enrere amb la memòria cau)."),
 e("Window", "pagehide", "h", "L'usuari surt de la pàgina."),
 e("Window", "beforeunload", "n", "L'usuari està a punt de sortir: es pot demanar confirmació si hi ha canvis sense desar."),
 e("Window", "unload", "d", "Obsolet: fes servir `pagehide` o `visibilitychange`."),
 e("Window", "hashchange", "h", "Canvia la part `#` de la URL."),
 e("Window", "popstate", "h", "L'usuari es mou per l'historial (enrere o endavant)."),
 e("Window", "online", "h", "El navegador recupera la connexió."),
 e("Window", "offline", "h", "El navegador perd la connexió."),
 e("Window", "storage", "h", "Una **altra** pestanya canvia el `localStorage`."),
 e("Window", "message", "h", "Arriba un missatge d'una altra finestra amb `postMessage()`."),
 e("Window", "beforeprint", "h", "Està a punt d'imprimir-se."),
 e("Window", "afterprint", "h", "S'ha imprès o s'ha tancat el diàleg d'imprimir."),
 e("HTMLElement", "error", "h", "Un recurs (com una imatge o un script) no s'ha pogut carregar."),
 e("Element", "fullscreenchange", "n", "L'element entra o surt de pantalla completa."),
 e("Element", "fullscreenerror", "n", "No s'ha pogut posar en pantalla completa."),
]),
("Porta-retalls", "porta-retalls", None, [
 e("Element", "copy", "h", "L'usuari copia."),
 e("Element", "cut", "h", "L'usuari retalla."),
 e("Element", "paste", "h", "L'usuari enganxa."),
 e("Document", "selectionchange", "h", "Canvia el text seleccionat."),
]),
("Arrossegar i deixar anar", "arrossegar", "Per a elements amb `draggable=\"true\"`. Perquè un element accepti `drop`, cal fer `event.preventDefault()` a `dragover`.", [
 e("HTMLElement", "dragstart", "h", "Es comença a arrossegar un element."),
 e("HTMLElement", "drag", "h", "L'element s'està arrossegant."),
 e("HTMLElement", "dragend", "h", "S'acaba d'arrossegar (s'hagi deixat anar o no)."),
 e("HTMLElement", "dragenter", "h", "L'element arrossegat entra en una zona."),
 e("HTMLElement", "dragover", "h", "L'element arrossegat és a sobre d'una zona."),
 e("HTMLElement", "dragleave", "h", "L'element arrossegat surt d'una zona."),
 e("HTMLElement", "drop", "h", "Es deixa anar l'element en una zona."),
]),
("Àudio i vídeo", "multimedia", "Esdeveniments de `<audio>` i `<video>`.", [
 e("HTMLMediaElement", "play", "h", "Comença o es reprèn la reproducció."),
 e("HTMLMediaElement", "playing", "h", "La reproducció ja està en marxa (després d'una pausa o d'esperar dades)."),
 e("HTMLMediaElement", "pause", "h", "Es posa en pausa."),
 e("HTMLMediaElement", "ended", "h", "S'acaba."),
 e("HTMLMediaElement", "timeupdate", "h", "Canvia el moment actual (`currentTime`)."),
 e("HTMLMediaElement", "volumechange", "h", "Canvia el volum o se silencia."),
 e("HTMLMediaElement", "ratechange", "h", "Canvia la velocitat de reproducció."),
 e("HTMLMediaElement", "seeking", "h", "Es comença a saltar a un altre moment."),
 e("HTMLMediaElement", "seeked", "h", "S'ha acabat de saltar."),
 e("HTMLMediaElement", "loadstart", "h", "Comença a carregar."),
 e("HTMLMediaElement", "loadedmetadata", "h", "Ja se sap la durada i la mida."),
 e("HTMLMediaElement", "loadeddata", "h", "Ja hi ha dades per mostrar el moment actual."),
 e("HTMLMediaElement", "canplay", "h", "Ja es pot començar a reproduir."),
 e("HTMLMediaElement", "canplaythrough", "h", "Es pot reproduir fins al final sense aturar-se a carregar."),
 e("HTMLMediaElement", "durationchange", "h", "Canvia la durada."),
 e("HTMLMediaElement", "progress", "h", "S'estan descarregant dades."),
 e("HTMLMediaElement", "waiting", "h", "S'atura perquè falten dades."),
 e("HTMLMediaElement", "stalled", "h", "No arriben dades."),
 e("HTMLMediaElement", "suspend", "h", "S'ha aturat la descàrrega."),
 e("HTMLMediaElement", "abort", "h", "S'ha cancel·lat la càrrega."),
]),
("Animacions i transicions CSS", "animacions", None, [
 e("Element", "transitionrun", "h", "Es crea una transició CSS (abans del retard)."),
 e("Element", "transitionstart", "h", "Comença una transició CSS."),
 e("Element", "transitionend", "h", "Acaba una transició CSS."),
 e("Element", "transitioncancel", "h", "Es cancel·la una transició CSS."),
 e("Element", "animationstart", "h", "Comença una animació CSS."),
 e("Element", "animationiteration", "h", "Acaba una volta d'una animació CSS i en comença una altra."),
 e("Element", "animationend", "h", "Acaba una animació CSS."),
 e("Element", "animationcancel", "l", "Es cancel·la una animació CSS."),
]),
("Altres elements", "altres", None, [
 e("HTMLElement", "toggle", "h", "S'obre o es tanca un `<details>` o un *popover*."),
 e("HTMLElement", "beforetoggle", "h", "Just abans d'obrir o tancar un *popover* (o un `<details>`)."),
 e("HTMLDialogElement", "close", "h", "Es tanca un `<dialog>`."),
 e("HTMLDialogElement", "cancel", "h", "L'usuari tanca un `<dialog>` amb la tecla Esc."),
]),
("Propietats de l'objecte event", "propietats", "La funció que escolta un esdeveniment rep un objecte amb informació: `element.addEventListener(\"click\", (event) => { ... })`.", [
 p("Event", "target", "h", "L'element on ha passat."),
 p("Event", "currentTarget", "h", "L'element que té l'oient."),
 p("Event", "type", "h", "El nom de l'esdeveniment."),
 p("Event", "preventDefault()", "h", "Evita l'acció per defecte."),
 p("Event", "stopPropagation()", "h", "Evita que arribi als pares."),
 p("KeyboardEvent", "key", "h", "La tecla, com `\"a\"`, `\"Enter\"` o `\"ArrowUp\"`."),
 p("KeyboardEvent", "code", "h", "La tecla física, sense importar l'idioma del teclat, com `\"KeyA\"`."),
 p("KeyboardEvent", "repeat", "h", "Si la tecla es manté premuda."),
 p("KeyboardEvent", "ctrlKey", "h", "Si la tecla Ctrl estava premuda. També `shiftKey`, `altKey` i `metaKey`."),
 p("MouseEvent", "clientX", "h", "La posició horitzontal del punter dins de la finestra. També `clientY`."),
 p("MouseEvent", "pageX", "h", "La posició horitzontal dins de tota la pàgina. També `pageY`."),
 p("MouseEvent", "offsetX", "h", "La posició horitzontal dins de l'element. També `offsetY`."),
 p("MouseEvent", "button", "h", "Quin botó: `0` esquerre, `1` del mig, `2` dret."),
 p("PointerEvent", "pointerType", "h", "Amb què: `\"mouse\"`, `\"pen\"` o `\"touch\"`."),
 p("WheelEvent", "deltaY", "h", "Quant s'ha girat la roda en vertical."),
 p("DragEvent", "dataTransfer", "h", "Les dades que s'arrosseguen."),
 p("InputEvent", "data", "h", "El text que s'ha escrit (a `input` i `beforeinput`)."),
 p("SubmitEvent", "submitter", "h", "El botó que ha enviat el formulari."),
]),
]
FORCA = {}
