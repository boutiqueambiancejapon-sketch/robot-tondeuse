#!/usr/bin/env python3
"""Catalogue et offres du site Quelle TV choisir (niche tv-be) depuis le flux Awin Coolblue BE + Vanden Borre BE.

Usage : python3 -I scripts/tv-be/flux-awin.py <flux.csv.gz> [AAAA-MM-JJ]
Écrit niches/tv-be/catalogue.json (un produit = une série dans une taille) et niches/tv-be/offres.json (prix du jour par
marchand). Règles (liste de contrôle de lancement, 13/12/2026) :
- packs « TV + barre de son » écartés (un « + » dans le nom), cadres, écrans pro et moins de 24 pouces aussi ;
- Coolblue n'a ni EAN ni référence : rapprochement Coolblue / Vanden Borre par marque + série + taille, codes identiques
  seulement (Samsung M73H chez l'un et M72H chez l'autre restent deux produits) ;
- années retirées des noms affichés ; la date du relevé est celle du téléchargement (last_updated est vide) ;
- photo : adresse de l'image du marchand, jamais téléchargée ; aucun prix ni contenu Amazon.
"""
import csv, gzip, json, math, re, sys, unicodedata
from pathlib import Path

MARQUES = {'SAMSUNG': 'Samsung', 'LG': 'LG', 'SONY': 'Sony', 'TCL': 'TCL', 'PHILIPS': 'Philips', 'HISENSE': 'Hisense', 'JVC': 'JVC', 'PANASONIC': 'Panasonic'}
TECH = {'OLED', 'EVO', 'QLED', 'NEO', 'MINI-LED', 'MINI', 'QD', 'SQD', 'RGB', 'MICRO', 'LED', 'AMBILIGHT', 'ULED', 'QD-OLED', 'TRUE',
        'FULL', 'HD', 'FHD', '4K', '8K', 'SMART', 'TV', 'DIRECT', 'CRYSTAL', 'UHD', 'POUCES', 'MICRO-RGB', 'MINI-RGB', 'WALLPAPER', 'GALLERY'}
CODES = {'coolblue': 'Coolblue', 'vandenborre': 'Vanden Borre'}


def slug(t):
    t = unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')


def techno(nom):
    n = nom.upper()
    if 'OLED' in n and 'QNED' not in n:
        return 'qd-oled' if 'QD-OLED' in n else 'oled'
    if re.search(r'MINI.?LED|MICRO.?RGB|MINI.?RGB|TRUE RGB|QNED|SQD|NEO QLED', n):
        return 'mini-led'
    if 'QLED' in n:
        return 'qled'
    return 'led'


def definition(nom):
    n = nom.upper()
    if '8K' in n:
        return '8K'
    if re.search(r'FULL HD|\bFHD\b', n):
        return 'Full HD'
    if re.search(r'\bPHS\d', n):
        return 'HD'
    return '4K'


def serie_vb(marque, nom, ref):
    """Série d'une ligne Vanden Borre : nom commercial (Sony, Frame) ou code de la référence sans la taille."""
    n = nom.upper()
    if marque == 'Sony':
        m = re.search(r'BRAVIA (\d)( II)?', n)
        return f"Bravia {m.group(1)}{' II' if m.group(2) else ''}" if m else None
    if 'THE FRAME PRO' in n:
        return 'The Frame Pro'
    if 'THE FRAME' in n:
        return 'The Frame'
    r = ref.upper()
    pro = ' Pro' if re.search(r'\bPRO\b', n.split('POUCES')[-1]) else ''
    if marque == 'LG':
        r = re.sub(r'^(OLED)?\d{2,3}', '', r)
        m = re.match(r'[A-Z]\d(?=\d?[A-Z])', r) if nom.upper().find('OLED') >= 0 else None
        m = m or re.match(r'[A-Z]+\d+', r)
        return m.group(0) if m else None
    if marque == 'Samsung':
        r = re.sub(r'^(F-)?(UE|QE|MRE)\d{2,3}', '', r)
        m = re.match(r'[A-Z]+\d+[A-Z]', r)
        return m.group(0) if m else None
    if marque in ('Philips',):
        r = re.sub(r'^\d{2,3}', '', r.split('/')[0])
        return r or None
    if marque in ('Hisense', 'TCL'):
        r = re.sub(r'^\d{2,3}', '', r)
        return (r + pro) if r else None
    if marque == 'JVC':
        m = re.search(r'LT-\d{2}([A-Z]+\d+)', r)
        return m.group(1) if m else None
    return None


def lire(chemin):
    with gzip.open(chemin, 'rt', encoding='utf-8') as f:
        yield from csv.DictReader(f)


def page_nl(page):
    """Page néerlandaise du même produit (vérifiée le 13/12/2026 : hreflang nl-be de Vanden Borre, 308 de Coolblue)."""
    m = re.match(r'https://www\.coolblue\.be/fr/produit/(\d+)/(.+)$', page)
    if m:
        return f'https://www.coolblue.be/nl/product/{m.group(1)}/{m.group(2)}'
    m = re.match(r'https://www\.vandenborre\.be/fr/tv-lcd-led-oled/(.+)$', page)
    return f'https://www.vandenborre.be/lcd-led-oled-tv/{m.group(1)}' if m else None


def lien_nl(aw, page):
    """Lien partenaire vers la page NL : lien profond Awin (cread.php) avec l'annonceur et l'éditeur du lien du flux."""
    nl = page_nl(page)
    q = dict(re.findall(r'[?&](\w+)=([^&]+)', aw))
    if not nl or 'm' not in q or 'a' not in q:
        return None
    from urllib.parse import quote
    return f"https://www.awin1.com/cread.php?awinmid={q['m']}&awinaffid={q['a']}&ued={quote(nl, safe='')}"


NOMBRES = {'un': 1, 'une': 1, 'deux': 2, 'trois': 3, 'quatre': 4, 'twee': 2, 'drie': 3, 'vier': 4}


def specs(r):
    """Fréquence (Hz), prises HDMI 2.1 et luminosité (nits) écrites par le marchand dans sa description (recette 13/12/2026).
    Rien d'écrit : None, et la ligne de la fiche est masquée. Prises HDMI 2.1 citées sans nombre : 'oui'."""
    t = ' '.join(r.get(k) or '' for k in ('product_name', 'description', 'product_short_description', 'promotional_text', 'specifications'))
    hz = [int(h) for h in re.findall(r'\b(\d{2,3}) ?Hz\b', t) if int(h) in (50, 60, 100, 120, 144, 165)]  # 240 Hz et plus = mode DLG en définition réduite, pas la dalle
    nits = [int(n.replace(' ', '').replace('.', '')) for n in re.findall(r'(\d[\d .]{1,6}\d|\d{3,4}) ?(?:nits|cd/m)', t, re.I)]
    nits = [n for n in nits if 100 <= n <= 10000]
    ports = re.findall(r'(?i)\b(\d|un|une|deux|trois|quatre|twee|drie|vier)\s+(?:ports?|prises?|entrées?|poorten|aansluitingen)\s+HDMI\s*2\.1', t)
    nb = [int(p) if p.isdigit() else NOMBRES[p.lower()] for p in ports]
    hdmi = max(nb) if nb else ('oui' if re.search(r'HDMI\s*2\.1', t) else None)
    return {'frequence_hz': max(hz) if hz else None, 'hdmi21': hdmi, 'luminosite_nits': max(nits) if nits else None}


def offre(r, marchand, jour):
    prix = float(r['search_price'] or 0)
    return {'prix': prix, 'url': r['aw_deep_link'], 'url_nl': lien_nl(r['aw_deep_link'], r['merchant_deep_link']), 'page': r['merchant_deep_link'], 'nom': re.sub(r'\s*\((19|20)\d\d\)', '', r['product_name']).strip(),
            'image': r['merchant_image_url'] or None, 'ean': r.get('ean') or None, 'date': jour,
            'livraison': float(r['delivery_cost']) if r['delivery_cost'] not in ('', None) else None, 'stock': r['in_stock'] == '1', 'specs': specs(r)}


def analyser(rows, jour):
    lignes = []
    for r in rows:
        nom = r['product_name'].strip()
        if '+' in nom or re.search(r'(?i)cadre|business', nom):
            continue
        if r['merchant_name'] == 'Coolblue BE':
            m = re.match(r'^(\w+)\b(.*?)\b(\d{2,3})"(.*)$', nom)
            if not m or m.group(1).upper() not in MARQUES:
                continue
            marque, taille = MARQUES[m.group(1).upper()], int(m.group(3))
            reste = re.sub(r'\((19|20)\d\d\)', '', f"{m.group(2)} {m.group(4)}")
            mots = [w for w in reste.split() if w.upper() not in TECH]
            serie = ' '.join(mots).replace('PRO', 'Pro').strip()
            if marque == 'Sony':
                s = re.search(r'Bravia (\d)( II)?', reste, re.I)
                serie = f"Bravia {s.group(1)}{' II' if s.group(2) else ''}" if s else serie
            code, ref = 'coolblue', None
        elif r['merchant_category'] == 'TV LCD/LED/OLEDs':
            m = re.match(r'^(\w+)\b', nom)
            t = re.search(r'(\d{2,3})[ -](?:pouces|inch)', nom, re.I)
            if not m or m.group(1).upper() not in MARQUES or not t:
                continue
            marque, taille = MARQUES[m.group(1).upper()], int(t.group(1))
            avant = nom.split('(')[0].split()
            ref = avant[-1] if avant[-1].upper() != 'PRO' else avant[-2]
            serie = serie_vb(marque, nom, ref)
            code = 'vandenborre'
        else:
            continue
        if taille < 24 or not serie or not float(r['search_price'] or 0):
            continue
        an = re.search(r'\((20\d\d)\)', nom)
        lignes.append({'marque': marque, 'taille': taille, 'serie': serie, 'techno': techno(nom), 'definition': definition(nom),
                       'annee': int(an.group(1)) if an else None, 'ambilight': 'AMBILIGHT' in nom.upper(), 'ref': ref,
                       'code': code, 'offre': offre(r, CODES[code], jour)})
    return lignes


def produits(lignes):
    # L'année fait partie du modèle (LG QNED86 2025 chez Coolblue ≠ QNED86 2026 chez Vanden Borre) ; une ligne sans
    # année rejoint le seul modèle de même série et taille, s'il n'y en a qu'un.
    base = lambda l: (l['marque'], re.sub(r'\s+', '', l['serie'].upper()), l['taille'])
    annees = {}
    for l in lignes:
        if l['annee']:
            annees.setdefault(base(l), set()).add(l['annee'])
    par = {}
    for l in lignes:
        an = l['annee'] or (next(iter(annees[base(l)])) if len(annees.get(base(l), ())) == 1 else None)
        cle = (*base(l), an)
        p = par.setdefault(cle, {'l': l, 'offres': {}})
        o = p['offres'].get(l['code'])
        if not o or l['offre']['prix'] < o['prix']:  # deux lignes d'un même marchand : la moins chère
            p['offres'][l['code']] = l['offre']
        if l['code'] == 'vandenborre':
            p['l'] = {**p['l'], 'ref': l['ref'], 'techno': p['l']['techno'] if p['l']['code'] == 'coolblue' else l['techno']}
    return par


def main():
    flux = sys.argv[1]
    jour = sys.argv[2] if len(sys.argv) > 2 else __import__('datetime').date.today().isoformat()
    par = produits(analyser(lire(flux), jour))
    dossier = Path('niches/tv-be')
    catalogue, offres = [], {}
    doubles = {}
    for k in par:
        doubles[k[:3]] = doubles.get(k[:3], 0) + 1
    for (marque, s, taille, an), v in sorted(par.items(), key=lambda kv: (kv[0][0], kv[0][1], kv[0][2], kv[0][3] or 0)):
        l = v['l']
        pid = slug(f"{marque} {l['serie']} {taille}" + (f" {an}" if doubles[(marque, s, taille)] > 1 and an else ''))
        diag = taille * 2.54
        larg, haut = diag * 16 / math.sqrt(337), diag * 9 / math.sqrt(337)
        sources = [{'label': f"Fiche {CODES[c]}", 'url': o['page'], 'lu_le': o['date']} for c, o in sorted(v['offres'].items())]
        # Chiffres écrits par les marchands : le plus haut des deux fiches (une fiche muette n'efface pas l'autre).
        sp = {}
        for k in ('frequence_hz', 'luminosite_nits'):
            vals = [o['specs'][k] for o in v['offres'].values() if o['specs'][k]]
            sp[k] = max(vals) if vals else None
        h = [o['specs']['hdmi21'] for o in v['offres'].values() if o['specs']['hdmi21']]
        sp['hdmi21'] = max((x for x in h if isinstance(x, int)), default=None) or ('oui' if h else None)
        catalogue.append({
            'id': pid, 'marque': marque, 'modele': f"{l['serie']} {taille} pouces", 'categorie': 'tv',
            'caracteristiques': {'serie': l['serie'], 'taille_po': taille, 'diagonale_cm': round(diag, 1), 'largeur_ecran_cm': round(larg, 1),
                                 'hauteur_ecran_cm': round(haut, 1), 'techno': l['techno'], 'definition': l['definition'], 'annee': l['annee'],
                                 'ambilight': 'oui' if l['ambilight'] else None, 'reference': l['ref'], **sp},
            'prix_eur': None, 'prix_lu_le': None, 'prix_source': None, 'asin': None, 'sources': sources,
        })
        offres[pid] = {c: {k: o[k] for k in ('prix', 'url', 'url_nl', 'nom', 'image', 'ean', 'date', 'livraison', 'stock')} for c, o in v['offres'].items()}
    (dossier / 'catalogue.json').write_text(json.dumps(catalogue, ensure_ascii=False, indent=1) + '\n')
    # Heure réelle du relevé = date du fichier du flux téléchargé (last_updated est vide dans le flux).
    import datetime
    releve_iso = datetime.datetime.fromtimestamp(Path(sys.argv[1]).stat().st_mtime, datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ')
    (dossier / 'offres.json').write_text(json.dumps({'releve': releve_iso, 'produits': offres}, ensure_ascii=False, indent=1) + '\n')
    deux = sum(1 for o in offres.values() if len(o) == 2)
    print(f"{len(catalogue)} produits, {deux} vendus chez les deux marchands")


if __name__ == '__main__':
    main()
