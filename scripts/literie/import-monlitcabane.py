"""Import Mon Lit Cabane (copies de pages fournies par le propriétaire le 08/12/2026) : une fiche par modèle, prix par taille."""
import csv, json, re, sys, unicodedata
SRC = '/home/administrator/docs/etudes/literie-catalogues/'
CAT = sys.argv[1]
def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')
rows = {}
for f, fl in [('monlitcabane.csv', 'product-flag'), ('monlitcabane_1.csv', None)]:
    for r in csv.DictReader(open(SRC + f, encoding='utf-8')):
        u = r['thumbnail href'].split('?')[0]
        if not u or u in rows: continue
        rows[u] = dict(nom=re.sub(r'\s+', ' ', r['product-title']).strip(), prix=r['price 2'], flag=(r.get(fl) or '') if fl else '', cat=u.split('/fr/')[1].split('/')[0])
groupes = {}
for u, r in rows.items():
    nom = r['nom']
    if re.search(r'pieds|matelas seul|tiroir seul|barri[eè]re|toit|guirlande|accessoire|drap|tour de lit|kit|rideau|pack', nom, re.I) and not nom.lower().startswith('lit') and not nom.lower().startswith('berceau'):
        continue
    m = re.search(r'(\d{2,3})\s*x\s*(\d{2,3})', nom)
    taille = f'{m.group(1)}x{m.group(2)}' if m else None
    base, _, couleur = nom.rpartition(' - ') if ' - ' in nom else (nom, '', '')
    modele = re.sub(r'\s*\d{2,3}\s*x\s*\d{2,3}\s*(cm)?', '', base).strip()
    modele = re.sub(r'(\d+)\s*cm\b', r'\1 cm', modele).replace('Au Sol', 'au sol').strip()
    try: prix = float(r['prix'].replace(' ', '').replace(' ', '').replace('€', '').replace(',', '.'))
    except ValueError: continue
    g = groupes.setdefault(modele, dict(tailles={}, cats=set(), flags=set()))
    g['cats'].add(r['cat']); r['flag'] and g['flags'].add(r['flag'].strip())
    k = taille or 'unique'
    if k not in g['tailles'] or prix < g['tailles'][k]['prix']:
        g['tailles'][k] = dict(prix=prix, url=u, couleur=couleur.strip())
COURT = {'Berceau Évolutif 7 en 1 Ovale avec Matelas': 'Berceau 7 en 1 ovale et matelas', 'Berceau Évolutif 7 en 1 Rectangulaire avec Matelas': 'Berceau 7 en 1 droit et matelas'}
out = []
for modele, g in sorted(groupes.items()):
    # « Mon Lit Cabane Lit Cabane Léna » : la fin de la marque n'est pas répétée au début du modèle.
    modele_aff = COURT.get(modele, re.sub(r'^Lit Cabane\s+', '', modele))
    n = modele.lower()
    if re.search(r'b[ée]b[ée]|berceau|cododo', n): public = 'bebe'
    elif 'lit-double' in g['cats'] and 'cabane' not in n and 'ado' not in n and 'au sol' not in n: public = 'adulte'
    else: public = 'enfant'
    if 'cododo' in n: t = 'cododo'
    elif 'berceau' in n: t = 'berceau'
    elif 'superpos' in n: t = 'superpose'
    elif 'mezzanine' in n: t = 'mezzanine'
    elif 'cabane' in n or 'tipi' in n: t = 'cabane'
    elif 'évolutif' in n or 'evolutif' in n: t = 'evolutif'
    elif 'au sol' in n: t = 'sol'
    else: t = 'lit'
    tailles = {k: v for k, v in g['tailles'].items() if k != 'unique'}
    pt = {k: dict(prix=v['prix'], detail=k.replace('x', ' × ') + (f" · {v['couleur']}" if v['couleur'] else '')) for k, v in tailles.items()}
    choix = min(g['tailles'].items(), key=lambda kv: kv[1]['prix'])
    dims = ', '.join(k.replace('x', '×') for k in sorted(tailles, key=lambda s: tuple(map(int, s.split('x')))))
    car = dict(famille='lit', public=public, type_lit=t, technologie=None, fermete_mot=None, fermete_echelle=None, fermete_detail=None,
               epaisseur_cm=None, densite_max_kg_m3=None, couches=None, zones=None, dimensions=dims or None,
               taille_prix=choix[0].replace('x', ' × ') if choix[0] != 'unique' else None,
               essai_nuits=None, essai_detail=None, retour_gratuit=None, garantie_ans=None, certifications=None, certifications_n=None,
               densites_publiees=None, fabrication=None, fabrication_fr=None, dehoussable=None, age=None, hauteur=None, materiaux=None,
               citation_fermete=None, ressorts=None, mousse_seule=None, badge_marchand=('Nouveauté' if 'Nouveau' in g['flags'] else None), lit_haut=('oui' if t in ('superpose', 'mezzanine') else None))
    for k in tailles: car['t_' + k] = 'oui'
    out.append(dict(id='mlc-' + slug(modele), marque='Mon Lit Cabane', modele=modele_aff, categorie='lits', caracteristiques=car,
        prix_eur=None, prix_lu_le=None, prix_source=None, asin=None,
        sources=[dict(label='catalogue Mon Lit Cabane (pages fournies par le propriétaire)', url=choix[1]['url'], lu_le='2026-12-08')],
        image=None, imageSource='Mon Lit Cabane', prix_tailles=pt or None,
        offres=[dict(marchand='Mon Lit Cabane', prix=choix[1]['prix'], url=choix[1]['url'], date='2026-12-08',
                     detail=(choix[0].replace('x', ' × ') if choix[0] != 'unique' else '') + (f" · {choix[1]['couleur']}" if choix[1]['couleur'] else ''), image=None, stock=None)]))
cat = json.load(open(CAT))
cat = [p for p in cat if not p['id'].startswith('mlc-')] + out
json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(out), Counter((p['caracteristiques']['public'], p['caracteristiques']['type_lit']) for p in out))
for p in out: print(p['id'], p['caracteristiques']['public'], p['caracteristiques']['type_lit'], p['offres'][0]['prix'], p['caracteristiques']['dimensions'])
# Mêmes champs partout (le type JSON de TypeScript l'exige) : valeur absente = null, jamais 0.
cat = json.load(open(CAT))
cles = sorted({k for p in cat for k in p['caracteristiques']})
for p in cat:
    for k in cles: p['caracteristiques'].setdefault(k, None)
    p.setdefault('prix_tailles', None)
json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=1)
