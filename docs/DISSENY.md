# CodiClar · Sistema de disseny

Document de referència del redisseny (branca `rediseno`). Explica les decisions perquè qualsevol canvi futur mantingui la coherència.

## 1. Direcció: «Construeix un element»

Editorial suís amb ànima de programador. Retícula tècnica de 12 columnes trencada a propòsit, titulars enormes, molt d'espai en blanc i la lletra monoespaiada com a segona veu (etiquetes, números, metadades), com si la web fos el seu propi codi font.

- **Adjectius:** precisa, tècnica, viva.
- **Per què encaixa:** el temari explica com es construeix una web per capes (estructura → presentació → comportament). La portada fa exactament això amb un element: primer HTML nu, després estilat amb CSS i finalment interactiu amb JS.
- **Element firma:** l'«espècimen», un element que es construeix mentre fas scroll pels tres cursos, i les **cotes d'especificació** del titular de portada: la pàgina anota el seu propi CSS com un plànol tècnic.

Direccions descartades: *Quadern de pràctiques* (paper i tinta de correcció, massa escolar per al to «professional» que es busca) i *Manual tècnic dels 70* (molta personalitat, però la nostàlgia competeix amb el contingut).

### Tipografia

| Paper | Família | Per què |
|---|---|---|
| Display | **Archivo** (variable, amplada 62–125 %, pes 100–900) | Grotesca amb eix d'amplada: condensada per a titulars gegants i expandida per al logotip, sempre amb la mateixa família. |
| Text | **IBM Plex Sans** (variable) | Feta per a interfícies tècniques, molt llegible en lliçons llargues, amb tots els caràcters del català (`l·l`, accents). |
| Codi i etiquetes | **JetBrains Mono** | Monoespaiada pensada per llegir codi; aquí també fa d'etiqueta. |

Totes tres són Google Fonts (llicència SIL OFL 1.1) i se serveixen des de `assets/fonts/` (subconjunt llatí, 190 KB en total). Així la web continua funcionant sense connexió i oberta amb doble clic.

**Escala modular 1,333 (quarta justa)**, fluida amb `clamp()`:

| Token | Mín. → màx. | Ús |
|---|---|---|
| `--t--1` | 13 → 14 px | etiquetes mono, metadades |
| `--t-0` | 16 → 17 px | text |
| `--t-1` | 20 → 22,7 px | entradetes, h3 |
| `--t-2` | 24 → 30 px | h2 de lliçó |
| `--t-3` | 30 → 40 px | h1 de lliçó |
| `--t-4` | 36 → 54 px | titulars de secció |
| `--t-5` | 44 → 72 px | números d'escena |
| `--t-6` | 52 → 184 px | titular de portada |

Els titulars porten `letter-spacing` negatiu (−0,02 a −0,045 em). El text de les lliçons s'atura a uns 68 caràcters per línia.

**Espaiat:** sistema de 8 px (`--s-1` = 8 px, `--s-2` = 16 px … `--s-16` = 128 px).

## 2. Paleta

Un sol dominant (tinta sobre os), un sol accent (taronja senyal) i el blau ultramar com a secundari. Res de degradats.

| Rol | Clar | Fosc |
|---|---|---|
| Fons | `#EEEBE4` os | `#121211` |
| Superfície | `#F7F5F0` | `#1B1B19` |
| Vora fina (decorativa) | `#D3CDC1` | `#302E2A` |
| Vora forta (controls, 3:1) | `#8C867A` | `#6E6A61` |
| Text | `#121212` | `#ECE8DF` |
| Text suau | `#55514A` | `#A8A397` |
| Primari (tinta) | `#121212` | `#ECE8DF` |
| Secundari (ultramar) | `#2337C6` | `#8E9BFF` |
| Accent (fons i decoració) | `#E8470E` | `#FF6A2B` |
| Accent per a text | `#B3330A` | `#FF7A42` |
| Èxit | `#17703A` | `#4CC27A` |
| Error | `#B4231A` | `#FF7A6E` |
| Avís | `#8A5300` | `#E9A83A` |
| Curs HTML / CSS / JS | `#B3330A` / `#2337C6` / `#7A5A00` | `#FF7A42` / `#8E9BFF` / `#E9C23A` |

### Contrast WCAG (verificat amb fórmula de luminància relativa)

| Parella | Clar | Fosc | Requisit |
|---|---|---|---|
| Text / fons | 15,7 : 1 | 15,3 : 1 | AA 4,5 ✔ |
| Text suau / fons | 6,6 : 1 | 7,5 : 1 | AA 4,5 ✔ |
| Accent text / fons | 5,2 : 1 | 7,2 : 1 | AA 4,5 ✔ |
| Secundari / fons | 7,3 : 1 | 7,4 : 1 | AA 4,5 ✔ |
| Èxit · Error · Avís / fons | 5,2 · 5,5 · 5,3 | 8,3 · 7,4 · 9,0 | AA 4,5 ✔ |
| Text sobre accent (botó actiu) | 4,8 : 1 | — | AA 4,5 ✔ |
| Vora forta / fons | 3,0 : 1 | 3,5 : 1 | Components 3:1 ✔ |
| Contorn de focus (accent) / fons | 3,3 : 1 | 6,6 : 1 | 3:1 ✔ |
| Codi / fons de codi | 15,3 : 1 | 16,4 : 1 | AA 4,5 ✔ |

L'accent `#E8470E` **no** es fa servir mai com a color de text petit sobre el fons clar (només 3,3 : 1); per a text hi ha `--accent-text`.

## 3. Narrativa del scroll (portada)

| Moment | Què hi ha | Què sent l'usuari | Animació que ho reforça |
|---|---|---|---|
| **Loader** | `<CodiClar/>` s'obre com una etiqueta | «Això és codi i està viu» | Els claudàtors se separen i el nom puja (≈1 s, una vegada per sessió) |
| **Inici: ganxo** | Titular gegant asimètric, en tres línies desplaçades, acotat amb el seu CSS | Impacte i claredat: sé de què va en 2 s | Les línies entren escalonades; en sortir es desplacen en direccions oposades. Tres capes (calderó ¶ gegant, retícula, cotes) a velocitats diferents |
| **Escena 1: Els cursos** | HTML → CSS → JS com a files tipogràfiques, amb l'espècimen fixat al costat | «Entenc l'ordre: cada capa construeix sobre l'anterior» | L'espècimen es construeix: HTML nu → estilat → interactiu. Cada nom de curs s'omple de tinta en entrar |
| **Escena 2: Com funciona cada lliçó** | Els 4 passos en una pista horitzontal fixada | Ritme i previsibilitat: «sempre sabré on és cada cosa» | Secció fixada (*pin*) amb desplaçament horitzontal lligat al scroll i una barra de progrés |
| **Escena 3: Informació verificada** | Declaració tipogràfica gran amb «MDN» gegant al fons | Confiança | Les paraules s'encenen una a una amb el scroll; «MDN» gegant que deriva en sentit contrari |
| **Final: crida a l'acció** | «Comença per HTML» a tota amplada | Ganes de començar ara | L'enllaç creix fins a escala 1; en passar-hi el ratolí la tinta l'omple i la fletxa avança |

Les lliçons no tenen efectes de scroll: s'hi ve a llegir i a programar. Hi canvien la tipografia, el color i els detalls (numeració de seccions, caixes, editor).

## 4. Moviment

- Corbes: `--ease-sortida` `cubic-bezier(.16, 1, .3, 1)` (entrades), `--ease-precisa` `cubic-bezier(.65, 0, .35, 1)` (canvis d'estat), `--ease-molla` `cubic-bezier(.34, 1.4, .64, 1)` (microinteraccions).
- Durades: 180 ms (microinteraccions), 900 ms (entrades), 600 ms (canvis d'escena).
- Només s'animen `transform` i `opacity`.
- `prefers-reduced-motion: reduce` desactiva el loader, el parallax, la pista horitzontal (passa a llista vertical), el cursor i les transicions entre pàgines.

## 5. Tecnologia

Cap dependència nova. Animacions lligades al scroll amb **CSS scroll-driven animations** (`animation-timeline: view()`), amb una alternativa sense efectes per als navegadors que encara no les suporten. Una mica de JS propi (`assets/js/efectes.js`, menys de 4 KB) per al cursor, l'espècimen i l'alternativa d'aparició amb `IntersectionObserver`. Transicions entre pàgines amb la View Transitions API entre documents (només CSS; si el navegador no la suporta, la navegació és normal).

## 6. Autocrítica (fase 5)

| Criteri | Abans de corregir | Després |
|---|---|---|
| Disseny | 8 | 8,5 |
| Originalitat | 7 | 8 |
| Usabilitat | 8 | 8,5 |
| Rendiment | 9 | 9 |

Coses que semblaven genèriques i com s'han corregit:

1. **Fitxetes de codi flotants i girades** al hero (decorat típic de portfoli) → cotes d'especificació alineades a la retícula que descriuen el titular real.
2. **Claudàtors `</>` gegants** (la icona més tòpica de la programació) → calderó `¶`.
3. **Menú numerat 01–07** (tic d'Awwwards, soroll en una web d'estudi) → menú net.
4. **Segell circular «verificat»** (badge de plantilla) → eliminat.
5. **Quadrat taronja arbitrari** a l'espècimen → l'espècimen mostra només el que el seu CSS declara.

Pendent per a una iteració futura: precarregar les tipografies també a les 235 lliçons (ara només ho fa la portada) per baixar el LCP de les lliçons de 3,2 s a uns 2,5 s en mòbil lent.
