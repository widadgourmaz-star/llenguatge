/*
  CODICLAR · imatges.js
  ---------------------
  Imatges de prova per als editors. Són dibuixos SVG originals fets per a CodiClar.
  sprite.svg: 3 icones de 32x32 (casa, estrella, sobre) en dues files: gris (y=0) i verda (y=32).

  Dins d'un editor, escriu per exemple:  <img src="exemple/portatil.svg" alt="...">
  prova.js substitueix "exemple/portatil.svg" per la imatge d'aquest fitxer quan mostra
  el resultat. Així els exemples funcionen fins i tot obrint la web sense servidor.

  En una web real, les rutes apunten als teus propis fitxers (img/foto.jpg, etc.).
*/
window.CODICLAR_IMATGES = {
  "portatil.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
    '<rect width="400" height="260" fill="#e8eefc"/>' +
    '<rect x="80" y="40" width="240" height="150" rx="10" fill="#1c2230"/>' +
    '<rect x="92" y="52" width="216" height="126" fill="#1d4ed8"/>' +
    '<text x="200" y="122" font-family="monospace" font-size="22" fill="#fff" text-anchor="middle">&lt;html&gt;</text>' +
    '<path d="M50 200 H350 L370 220 H30 Z" fill="#4f5869"/></svg>',

  "servidor.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300">' +
    '<rect width="200" height="300" fill="#f7f8fa"/>' +
    '<rect x="40" y="20" width="120" height="260" rx="8" fill="#1c2230"/>' +
    '<rect x="52" y="40" width="96" height="40" rx="4" fill="#4f5869"/>' +
    '<rect x="52" y="95" width="96" height="40" rx="4" fill="#4f5869"/>' +
    '<rect x="52" y="150" width="96" height="40" rx="4" fill="#4f5869"/>' +
    '<circle cx="134" cy="60" r="5" fill="#4ade80"/><circle cx="134" cy="115" r="5" fill="#4ade80"/>' +
    '<circle cx="134" cy="170" r="5" fill="#facc15"/></svg>',

  "paisatge.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">' +
    '<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa2ff"/><stop offset="1" stop-color="#e8eefc"/></linearGradient></defs>' +
    '<rect width="800" height="400" fill="url(#c)"/>' +
    '<circle cx="640" cy="100" r="50" fill="#facc15"/>' +
    '<path d="M0 400 L180 180 L330 330 L470 150 L800 400 Z" fill="#15803d"/>' +
    '<path d="M0 400 L260 290 L520 360 L800 280 L800 400 Z" fill="#166534"/></svg>',

  "paisatge-quadrat.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
    '<rect width="400" height="400" fill="#7aa2ff"/>' +
    '<circle cx="300" cy="90" r="45" fill="#facc15"/>' +
    '<path d="M0 400 L130 200 L230 320 L400 160 L400 400 Z" fill="#15803d"/></svg>',

  "planta.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300">' +
    '<rect x="0" y="0" width="200" height="300" fill="#e8eefc" stroke="#1c2230" stroke-width="4"/>' +
    '<rect x="200" y="0" width="200" height="300" fill="#e7f6ec" stroke="#1c2230" stroke-width="4"/>' +
    '<rect x="400" y="0" width="200" height="300" fill="#fdf6e3" stroke="#1c2230" stroke-width="4"/>' +
    '<g font-family="sans-serif" font-size="24" text-anchor="middle" fill="#1c2230">' +
    '<text x="100" y="155">Aula 1</text><text x="300" y="155">Aula 2</text><text x="500" y="155">Biblioteca</text></g></svg>',

  "patro.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">' +
    '<rect width="40" height="40" fill="#f7f8fa"/><circle cx="20" cy="20" r="4" fill="#7aa2ff"/></svg>',

  "marc.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">' +
    '<rect width="60" height="60" fill="#f59e0b"/><rect x="20" y="20" width="20" height="20" fill="#fffbeb"/>' +
    '<g fill="#1d4ed8"><circle cx="10" cy="10" r="6"/><circle cx="50" cy="10" r="6"/><circle cx="10" cy="50" r="6"/><circle cx="50" cy="50" r="6"/></g>' +
    '<g fill="#92400e"><path d="M30 4l6 6-6 6-6-6z"/><path d="M30 44l6 6-6 6-6-6z"/><path d="M10 24l6 6-6 6-6-6z"/><path d="M50 24l6 6-6 6-6-6z"/></g></svg>',

  "sprite.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64" viewBox="0 0 96 64">' +
    '<g transform="translate(0,0)" fill="#64748b"><polygon points="16,5 4,15 7,15 7,27 13,27 13,20 19,20 19,27 25,27 25,15 28,15"/></g>' +
    '<g transform="translate(32,0)" fill="#64748b"><polygon points="16,4 19.5,12 28,12.5 21.5,18 23.5,27 16,22 8.5,27 10.5,18 4,12.5 12.5,12"/></g>' +
    '<g transform="translate(64,0)" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"><rect x="4" y="8" width="24" height="16" rx="2"/><polyline points="4,9 16,18 28,9"/></g>' +
    '<g transform="translate(0,32)" fill="#0f766e"><polygon points="16,5 4,15 7,15 7,27 13,27 13,20 19,20 19,27 25,27 25,15 28,15"/></g>' +
    '<g transform="translate(32,32)" fill="#0f766e"><polygon points="16,4 19.5,12 28,12.5 21.5,18 23.5,27 16,22 8.5,27 10.5,18 4,12.5 12.5,12"/></g>' +
    '<g transform="translate(64,32)" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"><rect x="4" y="8" width="24" height="16" rx="2"/><polyline points="4,9 16,18 28,9"/></g>' +
    '</svg>',

  "logo.svg":
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="12" fill="#1d4ed8"/>' +
    '<text x="32" y="42" font-family="monospace" font-size="26" font-weight="bold" fill="#fff" text-anchor="middle">&lt;/&gt;</text></svg>'
};
