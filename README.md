# CodiClar

Web en català per aprendre HTML, CSS i JavaScript, pensada per a alumnat de cicles formatius d'informàtica.
Està feta només amb HTML, CSS i JavaScript, sense cap programa extra ni base de dades.

## Com veure la web

Obre el fitxer `index.html` amb el navegador (doble clic). No cal cap servidor.

## Com està organitzada

```
Codiclar/
├── index.html              Pàgina d'inici
├── prova.html              Editor "Prova el codi" (HTML, CSS i JS)
├── glossari.html           Termes tècnics explicats
├── cursos/
│   ├── html/index.html     Pàgina del curs (la llista de mòduls es genera sola)
│   ├── html/01-introduccio/01-que-es-html.html   Una lliçó
│   ├── css/index.html
│   └── js/index.html
├── assets/
│   ├── css/estil.css       L'únic full d'estils de tota la web
│   └── js/
│       ├── temari.js       L'índex de tots els cursos, mòduls i lliçons
│       ├── main.js         Menú, progrés, activitats i qüestionaris
│       └── prova.js        Els editors de codi
└── plantilles/leccio.html  Plantilla per crear lliçons noves
```

## Com afegir una lliçó nova

1. Copia `plantilles/leccio.html` dins la carpeta del mòdul. Nom del fitxer: número i títol curt, en minúscules i sense accents, per exemple `cursos/html/01-introduccio/02-editors.html`.
2. Omple tot el que està entre `[ ]`. Al principi de la plantilla hi ha les instruccions.
3. Obre `assets/js/temari.js`, busca la lliçó i afegeix-li `url` amb la ruta del fitxer:
   ```js
   { id: "html-01-02", titol: "Editors de codi", url: "cursos/html/01-introduccio/02-editors.html" },
   ```
4. Obre la lliçó al navegador i comprova-ho tot: l'editor, el botó Comprova, el qüestionari i els botons Anterior i Següent.

El menú lateral, la pàgina del curs i els botons Anterior/Següent s'actualitzen sols a partir de `temari.js`.

## Regles de contingut

- Tot el text és propi. W3Schools només es fa servir com a referència de quins temes cal cobrir.
- Cada afirmació tècnica es verifica amb [MDN Web Docs](https://developer.mozilla.org/en-US/) abans de publicar.
- Cada lliçó segueix el mateix ordre: Què aprendràs, Explicació, Prova-ho, Errors típics, Resum, Activitat, Qüestionari i Per saber-ne més.
- Etiquetes i codi sempre en minúscules, i exemples curts i realistes.

## Progrés dels alumnes

El progrés (lliçons completades) i el codi de "Prova el codi" es guarden al navegador de cada alumne amb `localStorage`. No hi ha comptes ni contrasenyes, i no s'envia cap dada a cap servidor.

## Publicar-la

Quan estigui a punt, es pot publicar gratis amb GitHub Pages (repositori públic). Es farà a la fase 5 del pla.
