"""Choisit une photo produit par modèle du catalogue literie et la télécharge une fois (08/12/2026).
Sources : CSV du propriétaire (Mon Lit Cabane, Doolit), products.json Tediber, pages lematelas.fr déjà lues."""
import csv, json, os, re, sys, time, urllib.request
CAT = os.path.expanduser('~/.cache/qrt-wt/literie-20261208/niches/literie/catalogue.json')
B = os.path.expanduser('~/tmp/literie/brut'); D = os.path.expanduser('~/docs/etudes/literie-catalogues')
OUT = os.path.expanduser('~/tmp/literie/photos-src')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
FORCE = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}
cat = json.load(open(CAT))
tdb = {p['handle']: p for p in json.load(open(f'{B}/tediber_products.json')).get('products', [])}
mlc = {}
for f in ('monlitcabane.csv', 'monlitcabane_1.csv'):
    for r in csv.DictReader(open(f'{D}/{f}', encoding='utf-8')):
        if r.get('thumbnail href') and r.get('lazyload src'): mlc[r['thumbnail href'].split('?')[0]] = r['lazyload src'].replace('home_default', 'large_default')
dool = {r['woocommerce-LoopProduct-link href']: re.sub(r'-\d+x\d+(?=\.)', '', r['attachment-woocommerce_thumbnail src']) for r in csv.DictReader(open(f'{D}/doolit.csv', encoding='utf-8'))}
dool['https://doolit.fr/product/tiny/'] = 'https://doolit.fr/wp-content/uploads/2022/02/main-1.jpg'  # pas « Élu N°1 »

def tediber(h):
    ims = [i['src'].split('?')[0] for i in tdb[h]['images']] if h in tdb else []
    for test in (lambda s: 'packshot' in s, lambda s: '/main' in s, lambda s: 'Slide' not in s and 'slide' not in s and 'lifestyle' not in s):
        for s in ims:
            if test(s): return s
    return None

def lematelas(url):
    f = f"{B}/lm/p/{url.rsplit('/', 1)[1]}"
    if not os.path.exists(f): return None
    h = open(f, errors='ignore').read()
    full = [u.replace('\\/', '/') for u in re.findall(r'"full":"([^"]+)"', h)]
    for u in full:
        if 'fond_blanc' in u: return u
    m = re.search(r'property="og:image"\s+content="([^"]+)"', h)
    return m.group(1) if m else (full[0] if full else None)

choix = {}
for x in cat:
    o = x['offres'][0]; u = o['url']; m = o['marchand']
    src = FORCE.get(x['id']) or (tediber(u.rsplit('/', 1)[1]) if m == 'Tediber' else lematelas(u) if m == 'lematelas.fr'
           else dool.get(u) if m == 'Doolit' else mlc.get(u.split('?')[0]) if m == 'Mon Lit Cabane' else None)
    if not src: print('SANS PHOTO', x['id']); continue
    if src.startswith('//'): src = 'https:' + src
    dest = f"{OUT}/{x['id']}{os.path.splitext(src)[1].split('?')[0] or '.jpg'}"
    choix[x['id']] = {'src': src, 'marchand': m, 'fichier': dest}
    if not os.path.exists(dest) or x['id'] in FORCE:
        try:
            with urllib.request.urlopen(urllib.request.Request(src, headers={'User-Agent': UA}), timeout=30) as r: open(dest, 'wb').write(r.read())
            time.sleep(0.5)
        except Exception as e: print('ÉCHEC', x['id'], src, e); del choix[x['id']]
json.dump(choix, open(f'{OUT}/choix.json', 'w'), ensure_ascii=False, indent=1)
print(len(choix), 'photos sur', len(cat))
