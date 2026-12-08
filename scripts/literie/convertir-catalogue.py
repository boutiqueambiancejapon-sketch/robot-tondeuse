#!/usr/bin/env python3
"""
Convertit le relevé brut des fiches marchands (~/tmp/literie/catalogue-brut.json, 08/12/2026) en catalogue du moteur
(niches/literie/catalogue.json). Rien d'inventé : une valeur absente reste null. Le prix gardé est celui de la taille de
référence (140 × 190 en adulte, 60 × 120 en bébé, 90 × 190 en enfant), sinon la plus proche ; jamais de prix barré.
La place sur l'échelle de fermeté suit la table publique de niches/literie/fermete.ts (recopiée ici, test de parité).
Photos : aucune tant qu'un programme partenaire ne nous donne pas le droit de les montrer (tasks/usine-produits.md, photos) ;
la carte affiche alors l'initiale de la marque.
Usage : python3 -I scripts/literie/convertir-catalogue.py <catalogue-brut.json> <marchands.json> > niches/literie/catalogue.json
"""
import json, re, sys

brut = json.load(open(sys.argv[1]))
marchands = {m['marchand']: m for m in json.load(open(sys.argv[2]))}

NOM_MARCHAND = {'tediber': 'Tediber', 'lematelas.fr': 'lematelas.fr', 'doolit': 'Doolit', 'monlitcabane': 'Mon Lit Cabane'}
# Marque fabricant des modèles vendus par lematelas.fr (revendeur multimarque), lue dans le titre ou les notes de la fiche.
MARQUES_LM = {'simmons': 'Simmons', 'someo': 'Someo', 'epeda': 'Epeda', 'dunlopillo': 'Dunlopillo', 'tempur': 'Tempur', 'merinos': 'Merinos', 'bultex': 'Bultex', 'kanso': 'Karup Design'}

MOTS = [('extra ferme', 9), ('très ferme', 8), ('ferme +', 8), ('mi-ferme', 6), ('semi-ferme', 6), ('medium ferme', 6), ('médium ferme', 6),
        ('ferme', 7), ('équilibré', 5), ('équilibrée', 5), ('medium', 5), ('médium', 5), ('intermédiaire', 5), ('très moelleux', 2), ('souple', 4), ('moelleux', 3)]

def placer(mot):
    if not mot: return None, None
    t = mot.lower()
    # Matelas réversible à deux faces : pas une seule place, la fiche le dit.
    if 'réversible' in t or 'deux options' in t or 'face' in t: return None, None
    for m, n in sorted(MOTS, key=lambda x: -len(x[0])):
        if m in t: return n, mot.split('(')[0].split(';')[0].strip()
    return None, None

def taille_ref(public, famille):
    if public == 'bebe': return ['60 x 120', '60x120', '70 x 140', '70x140']
    if public == 'enfant': return ['90 x 190', '90x190', '90 x 200', '90x200', '90x140', '90 x 140', '70 x 140']
    return ['140 x 190', '140x190', '140 x 200', '140x200', '160 x 200', '160x200', '90 x 190', '90x190']

def norm(t): return re.sub(r'\s+', ' ', t.replace('×', 'x')).strip()

def fois(t):
    return re.sub(r'(\d)\s*x\s*(\d)', r'\1 × \2', t)

def choisir_prix(x):
    tailles = [t for t in (x.get('tailles') or []) if t.get('prix_eur')]
    if not tailles: return None, None, []
    # Version de base d'abord (« Hybride » avant « Air+ », « Monobloc », « Plus ») : la première version citée.
    v0 = tailles[0].get('version')
    base = [t for t in tailles if t.get('version') == v0] or tailles
    for ref in taille_ref(x['public'], x['type']):
        for t in base:
            if norm(t['taille']).lower().startswith(ref.replace(' ', '')) or ref in norm(t['taille']).lower():
                return t['prix_eur'], fois(norm(t['taille']).split(' - ')[0].replace(' cm', '')) + (f" · {t['version']}" if t.get('version') and len({u.get('version') for u in tailles}) > 1 else ''), tailles
    t = base[0]
    return t['prix_eur'], fois(norm(t['taille']).split(' - ')[0].replace(' cm', '')), tailles

def dims(tailles):
    vus = []
    for t in tailles:
        d = re.sub(r'\s*cm', '', norm(t['taille']).split(' - ')[0]).replace(' x ', '×').replace('x', '×')
        if d not in vus: vus.append(d)
    return ', '.join(vus) if vus else None

def nb(s):
    if s is None: return None
    m = re.search(r'(\d+)', str(s))
    return int(m.group(1)) if m else None

# Noms courts lisibles (le titre marchand mélange marque, technologie et taille) ; le titre complet reste dans la source.
NOMS = {
    'tediber-matelas-enfant-ado': 'Matelas enfant et ado', 'tediber-matelas-bebe-tedi': 'Matelas bébé Tedi',
    'lm-simmons-sw1': 'SW1', 'lm-simmons-sw2': 'SW2', 'lm-someo-aurore-300': 'Aurore 300', 'lm-epeda-dormeur': 'Dormeur',
    'lm-dunlopillo-lavande': 'Lavande', 'lm-merinos-sweety': 'Sweety', 'lm-bultex-tichou': 'Tichou', 'lm-tempur-pro-smartcool': 'Pro SmartCool',
    'lm-bebe-indispensable': 'Matelas bébé L’Indispensable', 'lm-bebe-bamboo': 'Matelas bébé Bamboo', 'lm-tdn-tranquillite-2': 'Matelas enfant Tranquillité 2.0',
    'lm-someo-aurore-100-evolutif': 'Aurore 100 évolutif', 'lm-lit-bebe-senja': 'Lit bébé Senja', 'lm-lit-cabane-lt2020': 'Lit cabane LT2020',
    'lm-lit-kanso': 'Lit enfant Kanso', 'doolit-mae': 'Maé', 'doolit-dual': 'Dual', 'tediber-matelas-hybride-infinite': 'Hybride Infinite',
}
# Éditions spéciales dont la fiche ne publie pas les caractéristiques (doublons du modèle de base) : écartées.
ECARTES = {'doolit-tiny-sourire', 'doolit-luny-sourire'}
out = []
for x in brut:
    if not x.get('tailles') and not x.get('nom'): continue
    m = marchands.get(x['marchand'], {})
    marchand = NOM_MARCHAND.get(x['marchand'], x['marchand'])
    famille = 'lit' if x['type'].startswith('lit') else 'matelas'
    if 'pack' in x['type'] or x['id'] in ECARTES: continue  # pack matelas + plan incliné + sticker : pas un produit comparable
    if x['marchand'] == 'lematelas.fr':
        t = (x['nom'] + ' ' + (x.get('notes') or '')).lower()
        marque = next((v for k, v in MARQUES_LM.items() if k in t), None)
    else:
        marque = marchand
    if not marque: marque = marchand
    modele = x['nom']
    # Nom court : on retire la marque et les mentions répétées du titre marchand.
    modele = re.sub(r'(?i)\b(matelas|lit)\b\s*', lambda mm: mm.group(0) if famille == 'lit' and mm.group(0).lower().startswith('lit') else '', modele).strip(' -')
    if marque.lower() in modele.lower(): modele = re.sub(re.escape(marque), '', modele, flags=re.I).strip(' -')
    modele = re.sub(r'\s{2,}', ' ', modele).strip(' -') or x['nom']
    modele = NOMS.get(x['id'], modele)
    n, mot = placer(x.get('fermete_annoncee'))
    prix, detail, tailles = choisir_prix(x)
    couches = x.get('couches') or []
    dens = [c['densite_kg_m3'] for c in couches if c.get('densite_kg_m3')]
    certifs = x.get('certifications') or []
    certif_noms = []
    for c in certifs:
        cl = c.lower()
        for k, v in [('oeko', 'Oeko-Tex Standard 100'), ('certipur', 'CertiPUR'), ('16890', 'NF EN 16890'), ('en 716', 'EN 716'), ('747', 'EN 747'), ('fsc', 'FSC'), ('pefc', 'PEFC')]:
            if k in cl and v not in certif_noms: certif_noms.append(v)
    essai = (m.get('essai') or {}).get('nuits')
    retour = (m.get('retours') or {}).get('gratuit')
    gar = nb(x.get('garantie_produit')) or (m.get('garantie') or {}).get('annees')
    fab = x.get('fabrication_pays')
    deh = x.get('dehoussable')
    car = {
        'famille': famille,
        'public': x['public'],
        'type_lit': ('cabane' if 'cabane' in x['type'] else 'lit') if famille == 'lit' else None,
        'technologie': x.get('technologie'),
        'fermete_mot': x.get('fermete_annoncee'),
        'fermete_echelle': n,
        'fermete_detail': x.get('fermete_indice_marque'),
        'epaisseur_cm': x.get('epaisseur_cm'),
        'densite_max_kg_m3': max(dens) if dens else None,
        'couches': ' ; '.join(f"{c['nom']}{' ' + str(c['epaisseur_cm']).replace('.', ',') + ' cm' if c.get('epaisseur_cm') else ''}{' · ' + str(c['densite_kg_m3']) + ' kg/m³' if c.get('densite_kg_m3') else ''}" for c in couches) or None,
        'zones': x.get('zones_confort'),
        'dimensions': dims(tailles),
        'taille_prix': detail,
        'essai_nuits': essai,
        'essai_detail': (m.get('essai') or {}).get('detail'),
        'retour_gratuit': 1 if retour is True else 0 if retour is False else None,
        'garantie_ans': gar,
        'certifications': ', '.join(certif_noms) or None,
        'certifications_n': len(certif_noms) if famille == 'matelas' else None,
        'densites_publiees': (1 if dens else 0) if famille == 'matelas' else None,
        'fabrication': fab,
        'fabrication_fr': (1 if fab and 'france' in fab.lower() else 0) if fab else None,
        'dehoussable': ('oui' if deh is True else str(deh) if deh else None),
        'age': x.get('age_conseille'),
        'hauteur': x.get('hauteur_couchage_ou_barrieres'),
        'materiaux': x.get('materiaux_lit'),
        'citation_fermete': x.get('citation_fermete'),
    }
    t = (x.get('technologie') or '').lower()
    car['ressorts'] = 'oui' if 'ressort' in t else None
    car['mousse_seule'] = 'oui' if famille == 'matelas' and t and 'ressort' not in t and 'latex' not in t else None
    for d in ['90×190', '140×190', '160×200', '60×120', '70×140']:
        car['t_' + d.replace('×', 'x')] = 'oui' if car['dimensions'] and d in car['dimensions'].split(', ') else None
    sources = [{'label': f'fiche {marchand}', 'url': x['url'], 'lu_le': x.get('releve_le', '2026-12-08')}]
    pid = x['id']
    out.append({
        'id': pid,
        'marque': marque,
        'modele': modele,
        'categorie': 'matelas' if famille == 'matelas' else 'lits',
        'caracteristiques': car,
        'prix_eur': None, 'prix_lu_le': None, 'prix_source': None, 'asin': None,
        'sources': sources,
        'image': None,
        'imageSource': marchand,
        'offres': ([{'marchand': marchand, 'prix': prix, 'url': x['url'], 'date': x.get('releve_le', '2026-12-08'), 'detail': detail, 'image': None, 'stock': None}] if prix else []),
    })
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
