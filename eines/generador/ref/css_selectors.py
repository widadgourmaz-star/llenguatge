import re
TITOL = "Selectors CSS"
DESCRIPCIO = "Llista de tots els selectors CSS: bàsics, combinadors, pseudoclasses i pseudoelements, amb què fa cadascun."
INTRO = "Un selector diu **a quins elements** s'aplica una regla CSS. Aquí tens els selectors bàsics, els combinadors (que relacionen elements), les **pseudoclasses** (`:`, segons l'estat o la posició de l'element) i els **pseudoelements** (`::`, una part de l'element)."
PLACEHOLDER = "Escriu un selector o una paraula (p. ex. hover, ::before, formulari)"
UNITATS = "selectors"
COLUMNA = "Selector"
DATA = "desembre del 2026"
CURS = "css"
def TERME(n): return n.replace('()', '')
def PATRO(t):
    if not t.startswith(':'):
        return r'(?!x)x'
    return r'<code>[^<]*?%s(?![\w-])' % re.escape(t)
S = 'Web/CSS/Reference/Selectors/'
def MDN(n): return S + n.replace('()', '')
ALTRES = [("css-propietats.html", "Propietats CSS"), ("css-funcions.html", "Funcions i regles @ de CSS"), ("html-etiquetes.html", "Etiquetes HTML"), ("index.html", "Totes les referències")]

def s(nom, est, desc, lliço=None): return (nom, est, desc, None, lliço)
def x(nom, est, desc, mdn, lliço=None): return (nom, est, desc, mdn, lliço)

SECCIONS = [
("Selectors bàsics", "basics", None, [
 x("*", "h", "El selector universal: tots els elements.", S + "Universal_selectors", "css-01-06"),
 x("element", "h", "Tots els elements d'aquest tipus, com `p` o `h1`.", S + "Type_selectors", "css-01-06"),
 x(".classe", "h", "Els elements que tenen aquesta classe (`class=\"classe\"`).", S + "Class_selectors", "css-01-06"),
 x("#id", "h", "L'element que té aquest `id`.", S + "ID_selectors", "css-01-06"),
 x("[atribut]", "h", "Els elements que tenen un atribut. També `[a=\"v\"]` (igual), `[a^=\"v\"]` (comença), `[a$=\"v\"]` (acaba), `[a*=\"v\"]` (conté), `[a~=\"v\"]` (paraula) i `[a|=\"v\"]` (prefix amb guionet).", S + "Attribute_selectors", "css-01-08"),
 x("A, B", "h", "Llista de selectors: la regla s'aplica als elements que compleixen qualsevol dels dos.", S + "Selector_list", "css-01-06"),
 x("&", "h", "El selector d'imbricació (*nesting*): dins d'una regla, representa el selector de la regla pare.", S + "Nesting_selector"),
 x("ns|element", "h", "Selector amb espai de noms (*namespace*), declarat amb `@namespace`. Útil per a SVG i XML.", "Web/CSS/Reference/Selectors/Namespace_separator"),
]),
("Combinadors", "combinadors", "Relacionen dos selectors segons on és un element respecte de l'altre.", [
 x("A B", "h", "Descendent: els B que són a dins d'A, a qualsevol nivell.", S + "Descendant_combinator", "css-01-07"),
 x("A > B", "h", "Fill directe: els B que són fills immediats d'A.", S + "Child_combinator", "css-01-07"),
 x("A + B", "h", "Germà següent: el B que va just després d'A, amb el mateix pare.", S + "Next-sibling_combinator", "css-01-07"),
 x("A ~ B", "h", "Germans posteriors: tots els B que van després d'A, amb el mateix pare.", S + "Subsequent-sibling_combinator", "css-01-07"),
]),
("Pseudoclasses d'acció de l'usuari", "accio", "Depenen del que fa l'usuari amb el ratolí, el teclat o el dit.", [
 s(":hover", "h", "Quan el punter és a sobre de l'element."),
 s(":active", "h", "Mentre l'element s'està prement (per exemple, un botó mentre hi fas clic)."),
 s(":focus", "h", "Quan l'element té el focus (està seleccionat per escriure-hi o activar-lo)."),
 s(":focus-visible", "h", "Quan l'element té el focus i el navegador creu que s'ha de veure (sobretot amb el teclat). Millor que `:focus` per marcar el focus."),
 s(":focus-within", "h", "Quan l'element o algun dels seus fills té el focus."),
]),
("Pseudoclasses d'enllaços i ubicació", "enllacos", "Per a enllaços i per a la part de la pàgina on apunta l'adreça.", [
 s(":link", "h", "Els enllaços que encara no s'han visitat."),
 s(":visited", "h", "Els enllaços ja visitats. Per privadesa, només s'hi poden canviar alguns colors."),
 s(":any-link", "h", "Qualsevol enllaç amb `href`, visitat o no."),
 s(":target", "h", "L'element amb l'`id` que coincideix amb el `#` de l'adreça."),
 s(":scope", "h", "L'element de referència: dins de `@scope`, l'arrel de l'àmbit; a `querySelector()`, l'element des d'on es busca."),
]),
("Pseudoclasses de formularis", "formularis", "Segons l'estat dels camps i botons d'un formulari.", [
 s(":checked", "h", "Les caselles, botons d'opció i `<option>` seleccionats."),
 s(":indeterminate", "h", "Les caselles en estat indeterminat i els grups d'opció sense res marcat."),
 s(":default", "h", "L'opció o el botó que és el valor per defecte del formulari."),
 s(":disabled", "h", "Els controls desactivats."),
 s(":enabled", "h", "Els controls activats."),
 s(":required", "h", "Els camps amb `required`."),
 s(":optional", "h", "Els camps sense `required`."),
 s(":valid", "h", "Els camps amb un valor vàlid."),
 s(":invalid", "h", "Els camps amb un valor no vàlid (ja abans que l'usuari hi escrigui)."),
 s(":user-valid", "h", "Els camps vàlids, però només després que l'usuari hi hagi interactuat."),
 s(":user-invalid", "h", "Els camps no vàlids, però només després que l'usuari hi hagi interactuat. Millor que `:invalid` per mostrar errors."),
 s(":in-range", "h", "Els camps amb `min` i `max` que tenen un valor dins del rang."),
 s(":out-of-range", "h", "Els camps amb `min` i `max` que tenen un valor fora del rang."),
 s(":placeholder-shown", "h", "Els camps que estan mostrant el text de `placeholder` (perquè són buits)."),
 s(":read-only", "h", "Els elements que l'usuari no pot editar."),
 s(":read-write", "h", "Els elements que l'usuari pot editar (camps i `contenteditable`)."),
 s(":autofill", "n", "Els camps que el navegador ha omplert automàticament."),
 s(":open", "l", "Els elements oberts: `<details>`, `<dialog>`, `<select>` i els `<input>` amb selector (data, color...)."),
]),
("Pseudoclasses estructurals", "estructurals", "Segons la posició de l'element dins del seu pare.", [
 s(":root", "h", "L'element arrel del document (`<html>`). Es fa servir per definir variables globals."),
 s(":empty", "h", "Els elements que no tenen cap fill ni text (ni tan sols espais)."),
 s(":first-child", "h", "L'element que és el primer fill del seu pare."),
 s(":last-child", "h", "L'element que és l'últim fill del seu pare."),
 s(":only-child", "h", "L'element que és l'únic fill del seu pare."),
 s(":nth-child()", "h", "Els fills que ocupen certes posicions: `:nth-child(2)`, `:nth-child(odd)`, `:nth-child(3n+1)`..."),
 s(":nth-last-child()", "h", "Com `:nth-child()`, però comptant des del final."),
 s(":first-of-type", "h", "El primer germà d'aquest tipus d'element."),
 s(":last-of-type", "h", "L'últim germà d'aquest tipus d'element."),
 s(":only-of-type", "h", "L'únic germà d'aquest tipus d'element."),
 s(":nth-of-type()", "h", "Els germans d'aquest tipus que ocupen certes posicions."),
 s(":nth-last-of-type()", "h", "Com `:nth-of-type()`, però comptant des del final."),
 s(":heading", "n", "Tots els encapçalaments (`<h1>` a `<h6>`). Amb parèntesis, només els d'uns nivells concrets."),
]),
("Pseudoclasses lògiques", "logiques", "Combinen o neguen altres selectors.", [
 s(":is()", "h", "Els elements que compleixen algun dels selectors de la llista: `:is(h1, h2) a`."),
 s(":where()", "h", "Com `:is()`, però amb especificitat zero (fàcil de sobreescriure)."),
 s(":not()", "h", "Els elements que **no** compleixen els selectors."),
 s(":has()", "h", "Els elements que contenen alguna cosa que compleix el selector: `article:has(img)`. És un selector \"pare\"."),
]),
("Pseudoclasses d'idioma i direcció", "idioma", None, [
 s(":lang()", "h", "Els elements en un idioma concret, segons l'atribut `lang`."),
 s(":dir()", "h", "Els elements amb una direcció de text concreta (`ltr` o `rtl`)."),
]),
("Pseudoclasses d'elements i estats de la pàgina", "estats", "Per a diàlegs, finestres emergents, pantalla completa i elements personalitzats.", [
 s(":modal", "h", "L'element que està en mode modal (un `<dialog>` obert amb `showModal()`) i bloqueja la resta."),
 s(":popover-open", "h", "Els elements amb `popover` que estan oberts."),
 s(":fullscreen", "n", "L'element que està en pantalla completa."),
 s(":picture-in-picture", "n", "El vídeo que s'està reproduint en una finestra flotant (*picture-in-picture*)."),
 s(":defined", "h", "Els elements definits: tots els estàndard i els personalitzats ja registrats."),
 s(":state()", "h", "Els elements personalitzats que tenen un estat propi concret (`CustomStateSet`)."),
 s(":active-view-transition", "l", "L'arrel del document mentre es fa una transició de vista."),
 s(":active-view-transition-type()", "l", "L'arrel del document mentre es fa una transició de vista d'un tipus concret."),
]),
("Pseudoclasses de multimèdia", "multimedia", "Segons l'estat d'un `<audio>` o un `<video>`.", [
 s(":playing", "l", "L'àudio o vídeo que s'està reproduint."),
 s(":paused", "l", "L'àudio o vídeo aturat."),
 s(":seeking", "l", "L'àudio o vídeo que està saltant a un altre moment."),
 s(":buffering", "l", "L'àudio o vídeo que s'ha aturat per carregar dades."),
 s(":stalled", "l", "L'àudio o vídeo que no rep dades i s'ha encallat."),
 s(":muted", "l", "L'àudio o vídeo silenciat."),
 s(":volume-locked", "l", "L'àudio o vídeo amb el volum bloquejat pel sistema."),
]),
("Pseudoclasses de components web", "components", "Per estilitzar l'Shadow DOM dels components web.", [
 s(":host", "h", "Des de dins d'un component, l'element que el conté (l'amfitrió)."),
 x(":host()", "h", "L'amfitrió, només si compleix el selector.", S + ":host_function"),
 s(":host-context()", "d", "L'amfitrió, si ell o algun avantpassat compleix el selector. No el facis servir: no funcionarà a tots els navegadors."),
 s(":has-slotted", "n", "Un `<slot>` que té contingut col·locat a dins."),
]),
("Pseudoclasses de pàgina i temps", "pagina", "Les de `@page` només serveixen per a la impressió; les de temps, per als subtítols de vídeo.", [
 s(":first", "h", "Dins de `@page`, la primera pàgina impresa."),
 s(":left", "n", "Dins de `@page`, les pàgines de l'esquerra en impressió a doble cara."),
 s(":right", "n", "Dins de `@page`, les pàgines de la dreta en impressió a doble cara."),
 s(":past", "n", "En subtítols (WebVTT), el text que ja s'ha dit."),
 s(":future", "n", "En subtítols (WebVTT), el text que encara no s'ha dit."),
]),
("Pseudoelements", "pseudoelements", "Seleccionen una part d'un element, o creen contingut nou. S'escriuen amb `::`.", [
 s("::before", "h", "Crea un element just al principi del contingut. Necessita `content`."),
 s("::after", "h", "Crea un element just al final del contingut. Necessita `content`."),
 s("::first-letter", "h", "La primera lletra d'un bloc de text."),
 s("::first-line", "h", "La primera línia d'un bloc de text."),
 s("::marker", "n", "La vinyeta o el número d'un element de llista."),
 s("::placeholder", "h", "El text de `placeholder` d'un camp."),
 s("::selection", "n", "El tros de text que l'usuari ha seleccionat."),
 s("::backdrop", "h", "El fons que hi ha darrere d'un diàleg modal, un *popover* o un element en pantalla completa."),
 s("::file-selector-button", "h", "El botó d'un `<input type=\"file\">`."),
 s("::details-content", "l", "La part que s'obre i es tanca d'un `<details>`."),
 s("::target-text", "l", "El text ressaltat quan s'arriba a la pàgina amb un enllaç de fragment de text (`#:~:text=`)."),
 s("::highlight()", "l", "Els trossos de text marcats amb l'API Custom Highlight des de JavaScript."),
 s("::spelling-error", "n", "El text que el navegador marca com a falta d'ortografia."),
 s("::grammar-error", "n", "El text que el navegador marca com a error gramatical."),
 s("::cue", "h", "Els subtítols (WebVTT) d'un vídeo."),
 s("::picker()", "n", "El desplegable d'un `<select>` personalitzable (amb `appearance: base-select`)."),
 s("::picker-icon", "n", "La fletxa d'un `<select>` personalitzable."),
 s("::checkmark", "n", "La marca de l'opció triada en un `<select>` personalitzable."),
 s("::part()", "h", "Una part d'un component web exposada amb l'atribut `part`."),
 s("::slotted()", "h", "Des de dins d'un component, el contingut col·locat en un `<slot>`."),
 s("::view-transition", "l", "L'arrel de la capa on es dibuixen les transicions de vista."),
 s("::view-transition-group()", "l", "El grup d'una transició de vista amb nom."),
 s("::view-transition-image-pair()", "l", "El contenidor de la imatge vella i la nova d'una transició de vista."),
 s("::view-transition-old()", "l", "La imatge de l'estat antic en una transició de vista."),
 s("::view-transition-new()", "l", "La imatge de l'estat nou en una transició de vista."),
]),
]
