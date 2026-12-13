# Genera les pàgines de referència de CodiClar a partir de ref/<nom>.py
# Ús: python3 ref.py <nom> <destí.html>
import sys, os, re, html, importlib.util

ARREL = os.path.expanduser('~/mnt/Codiclar')
GEN = os.path.dirname(os.path.abspath(__file__))
MDN = 'https://developer.mozilla.org/ca/docs/'
MDN = 'https://developer.mozilla.org/en-US/docs/'

ESTAT = {
    'h': ('ampli', 'Tots els navegadors', 'Baseline: disponible àmpliament (fa més de 30 mesos que funciona a tots els navegadors principals)'),
    'l': ('recent', 'Recent', 'Baseline: disponible de fa poc (ja funciona a l’última versió de tots els navegadors principals)'),
    'n': ('limitat', 'Limitat', 'Encara no funciona a tots els navegadors principals'),
    'd': ('obsolet', 'Obsolet', 'Obsolet: no l’has de fer servir'),
    '-': ('', '', ''),
}

def carrega(nom):
    spec = importlib.util.spec_from_file_location(nom, os.path.join(GEN, 'ref', nom + '.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)
    return t

def urls_lliçons():
    t = open(os.path.join(ARREL, 'assets/js/temari.js'), encoding='utf-8').read()
    return dict(re.findall(r'id: "([a-z]+-\d\d-\d\d)", titol: "[^"]*", url: "([^"]+)"', t)), dict(re.findall(r'id: "([a-z]+-\d\d-\d\d)", titol: "([^"]*)"', t))

def index_lliçons(curs, patro):
    """Per a cada terme, la lliçó on surt més vegades (fora dels blocs de codi). patro(terme) -> regex sobre l'HTML."""
    urls, titols = urls_lliçons()
    textos = {}
    for k, u in urls.items():
        if not k.startswith(curs + '-'): continue
        try:
            t = open(os.path.join(ARREL, u), encoding='utf-8').read()
        except OSError:
            continue
        t = re.sub(r'<textarea.*?</textarea>', '', t, flags=re.S)
        t = re.sub(r'<pre.*?</pre>', '', t, flags=re.S)
        t = re.sub(r'<section[^>]*class="[^"]*(questionari|activitat)[^"]*".*?</section>', '', t, flags=re.S)
        textos[k] = t
    def busca(terme, minim=2, candidats=None):
        rx = re.compile(patro(terme))
        millor, n = None, 0
        if candidats:
            minim = 1
        for k, t in sorted(textos.items()):
            if candidats and k not in candidats: continue
            c = len(rx.findall(t))
            if c > n: millor, n = k, c
        if not millor or n < minim: return None
        return urls[millor], titols[millor]
    return busca

def genera(nom, desti):
    R = carrega(nom)
    busca = index_lliçons(R.CURS, R.PATRO) if getattr(R, 'CURS', None) else None
    URLS, TITOLS = urls_lliçons()
    files_total = 0
    seccions = []
    index = []
    for sec in R.SECCIONS:
        titol, ident, intro, entrades = sec
        files = []
        for e in entrades:
            nomt, est, desc = e[0], e[1], e[2]
            mdn = e[3] if len(e) > 3 and e[3] else R.MDN(nomt)
            ambit = ''
            if '  (' in nomt:
                nomt, ambit = nomt.split('  (', 1); ambit = ambit.rstrip(')')
            mostra = R.MOSTRA(nomt) if hasattr(R, 'MOSTRA') else nomt
            cl, txt, tit = ESTAT[est]
            forca = getattr(R, 'FORCA', {}).get(nomt)
            if forca is not None:
                ll = (URLS[forca], TITOLS[forca]) if forca else None
            elif len(e) > 4 and e[4]:
                ll = (URLS[e[4]], TITOLS[e[4]])
            else:
                ll = busca(R.TERME(nomt) if hasattr(R, 'TERME') else nomt, candidats=getattr(R, 'SECCIO_LLICONS', {}).get(ident)) if busca else None
            enl_ll = '<a href="../%s">%s</a>' % (ll[0], html.escape(ll[1])) if ll else ''
            files.append('        <tr>\n          <th scope="row"><a href="%s%s" lang="en"><code>%s</code></a></th>\n          <td>%s</td>\n          <td>%s</td>\n          <td>%s</td>\n        </tr>' % (
                '' if mdn.startswith('http') else MDN, mdn, html.escape(mostra), inline(desc) + ('<br><span class="ref-ambit">%s: %s</span>' % (R.AMBIT, html.escape(ambit)) if ambit else ''),
                '<span class="estat %s" title="%s">%s</span>' % (cl, html.escape(tit), txt) if cl else '',
                enl_ll))
        files_total += len(files)
        index.append('<li><a href="#%s">%s</a> (%d)</li>' % (ident, html.escape(titol), len(files)))
        seccions.append('''    <section class="ref-seccio" aria-labelledby="%s">
      <h2 id="%s">%s</h2>
%s      <div class="taula-contenidor">
      <table class="taula taula-ref">
        <thead><tr><th scope="col">%s</th><th scope="col">Què fa</th><th scope="col">Disponibilitat</th><th scope="col">Lliçó</th></tr></thead>
        <tbody>
%s
        </tbody>
      </table>
      </div>
    </section>''' % (ident, ident, html.escape(titol), ('      <p>%s</p>\n' % inline(intro)) if intro else '', R.COLUMNA, '\n'.join(files)))
    altres = '\n'.join('      <li><a href="%s">%s</a></li>' % (u, html.escape(t)) for u, t in R.ALTRES)
    pagina = '''<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>%(titol)s · Referència · CodiClar</title>
  <meta name="description" content="%(desc)s">
  <link rel="stylesheet" href="../assets/css/estil.css">
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <script src="../assets/js/temari.js" defer></script>
  <script src="../assets/js/main.js" defer></script>
  <script src="../assets/js/referencia.js" defer></script>
</head>
<body data-arrel="../" data-pagina="referencia">
  <a class="salt-contingut" href="#contingut">Salta al contingut</a>
  <header data-component="capcalera"></header>

  <main id="contingut" class="contenidor referencia">
    <nav class="engrunes" aria-label="Ruta"><a href="index.html">Referència</a> › <span aria-current="page">%(titol)s</span></nav>
    <h1>%(titol)s</h1>
    <p class="entradeta">%(intro)s</p>

    <div class="ref-cerca">
      <label for="cerca">Cerca</label>
      <input type="search" id="cerca" placeholder="%(placeholder)s" autocomplete="off">
      <p class="ref-resultat" id="resultat-cerca" role="status">%(total)d %(unitats)s</p>
    </div>

    <details class="ref-llegenda">
      <summary>Com es llegeix aquesta taula</summary>
      <ul>
        <li>El nom enllaça a la pàgina de <strong>MDN</strong> (en anglès), amb tots els detalls.</li>
        <li><strong>Disponibilitat</strong> segueix l'indicador <strong>Baseline</strong>: <span class="estat ampli">Tots els navegadors</span> vol dir que fa més de 30 mesos que funciona a Chrome, Edge, Firefox i Safari; <span class="estat recent">Recent</span>, que ja funciona a l'última versió de tots quatre; <span class="estat limitat">Limitat</span>, que encara no funciona a tots; <span class="estat obsolet">Obsolet</span>, que no l'has de fer servir.</li>
        <li><strong>Lliçó</strong> és la lliçó de CodiClar on s'explica.</li>
      </ul>
      <p>Les dades de disponibilitat són de <a href="https://github.com/web-platform-dx/web-features">web-features</a> i <a href="https://github.com/mdn/browser-compat-data">MDN browser-compat-data</a> (%(data)s).</p>
    </details>

    <nav class="ref-index" aria-label="Seccions">
      <ul>
        %(index)s
      </ul>
    </nav>

%(seccions)s

    <p class="ref-cap" id="cap-resultat" hidden>No hi ha cap resultat per a aquesta cerca.</p>

    <h2 id="altres">Altres referències</h2>
    <ul>
%(altres)s
    </ul>
  </main>

  <footer data-component="peu"></footer>
</body>
</html>
''' % dict(titol=html.escape(R.TITOL), desc=html.escape(R.DESCRIPCIO), intro=inline(R.INTRO), placeholder=html.escape(R.PLACEHOLDER),
           total=files_total, unitats=html.escape(R.UNITATS), index='\n        '.join(index), seccions='\n\n'.join(seccions), altres=altres, data=R.DATA)
    os.makedirs(os.path.dirname(desti), exist_ok=True)
    open(desti, 'w', encoding='utf-8').write(pagina)
    print(desti, files_total)

if __name__ == '__main__':
    genera(sys.argv[1], sys.argv[2])
