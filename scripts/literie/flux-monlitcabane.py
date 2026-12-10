"""Relevé du flux produits Mon Lit Cabane (programme partenaire, flux FR fourni par Affilae, 10/12/2026).

Met à jour les lits Mon Lit Cabane du catalogue literie : prix par taille, adresse exacte de la fiche (sans paramètre :
lienMarchand ajoute ae=447), photo officielle du flux, caractéristiques lues dans la description de la fiche. Ajoute les
lits nouveaux (lits seulement : pas de décoration, linge, meuble ni panier pour animaux).

Règles : rien d'inventé. Une valeur que la description ne donne pas reste null (« non publié » sur la fiche). Les nombres
du flux perdent leur virgule (« 64,7 » devient « 647 ») : une valeur incohérente est ignorée, jamais corrigée à la main.
Un modèle absent du flux garde ses données et leur date d'origine.

Usage : python3 -I scripts/literie/flux-monlitcabane.py <flux.csv> [--date AAAA-MM-JJ] [--photos <dossier cache>]
Sortie : niches/literie/catalogue.json et niches/literie/photos-produits.json réécrits ; liste des photos à convertir
dans <dossier cache>/a-convertir.json (scripts/literie/flux-monlitcabane-photos.cjs les convertit en webp).
"""
import csv, datetime, html, json, os, re, sys, unicodedata, urllib.request

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CAT = os.path.join(RACINE, 'niches/literie/catalogue.json')
PHOTOS = os.path.join(RACINE, 'niches/literie/photos-produits.json')
MARQUE = 'Mon Lit Cabane'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'


def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def est_lit(r):
    c = r['Catégorie']
    if 'Animaux' in c:
        return False
    return c.startswith('Accueil > Lits') or 'Lits Bébé > Berceaux & Lits' in c


def modele_de(titre):
    """Même découpage que scripts/literie/import-monlitcabane.py : modèle, taille, couleur."""
    t = re.sub(r'\s+', ' ', titre).strip()
    t = re.sub(r'\s*-\s*Lit (Enfant|Bébé) Mon Lit Cabane$', '', t)
    base, _, couleur = t.rpartition(' - ') if ' - ' in t else (t, '', '')
    m = re.search(r'(\d{2,3})\s*x\s*(\d{2,3})', base)
    taille = f'{m.group(1)}x{m.group(2)}' if m else None
    modele = re.sub(r'\s*\d{2,3}\s*x\s*\d{2,3}\s*(cm)?', '', base).strip()
    modele = re.sub(r'(\d+)\s*cm\b', r'\1 cm', modele).replace('Au Sol', 'au sol').strip()
    return modele, taille, couleur.strip()


COURT = {'Berceau Évolutif 7 en 1 Ovale avec Matelas': 'Berceau 7 en 1 ovale et matelas',
         'Berceau Évolutif 7 en 1 Rectangulaire avec Matelas': 'Berceau 7 en 1 droit et matelas'}


def classer(modele, cat):
    n = modele.lower()
    if re.search(r'b[ée]b[ée]|berceau|cododo', n): public = 'bebe'
    elif 'Lit Double' in cat and 'cabane' not in n and 'ado' not in n and 'au sol' not in n: public = 'adulte'
    else: public = 'enfant'
    if 'cododo' in n: t = 'cododo'
    elif 'berceau' in n: t = 'berceau'
    elif 'superpos' in n: t = 'superpose'
    elif 'mezzanine' in n: t = 'mezzanine'
    elif 'cabane' in n or 'tipi' in n: t = 'cabane'
    elif 'évolutif' in n or 'evolutif' in n: t = 'evolutif'
    elif 'au sol' in n: t = 'sol'
    else: t = 'lit'
    return public, t


def propre(d):
    d = html.unescape(d).replace('\xa0', ' ')
    d = re.sub(r'\t+', ' ; ', d)
    return re.sub(r'\s+', ' ', d).strip()


def cm(v):
    return f'{v} cm'


def hauteurs_sommier(d):
    """Hauteurs de sommier chiffrées : « 3 hauteurs (14-30-46 cm) », « 5 niveaux : 12 24 35 47 et 55 cm »…"""
    for m in re.finditer(r'(?:(?:sommier|matelas|couchage|lit|hauteur)[^.;]{0,90}?)?(?:(?:\d|deux|trois|quatre|cinq)\s*(?:niveaux|hauteurs|positions|options de hauteur)|hauteurs (?:diff[ée]rentes|possibles|r[ée]glables))([^.]{0,140})', d, re.I):
        # Le flux colle les phrases (« 45 cmPoids maximal… ») : la liste s'arrête au premier « cm » suivi d'une majuscule.
        zone = re.split(r'(?<=cm)(?=[A-ZÉ])', m.group(1))[0]
        par = re.search(r'\(([\d\s,;et-]+)\s*cm\)', zone)
        liste = par.group(1) if par else zone
        nums = [int(x) for x in re.findall(r'(?<![\d×x])\d{1,2}(?![\d×x])', liste)]
        # Croissantes, entre 5 et 70 cm : sinon le texte est abîmé (virgules perdues) et on ne publie rien.
        if len(nums) >= 2 and nums == sorted(nums) and len(set(nums)) == len(nums) and nums[0] >= 5 and nums[-1] <= 70:
            return nums
    return None


def extraire(d, modele, type_lit):
    """Caractéristiques que le barème des lits lit, telles que la description les écrit. None = non publié."""
    h, mat, cert, opt = [], [], [], []
    age = None
    # Hauteur des barrières.
    b = re.search(r'barri[eè]res?\s*:?\s*(?:la hauteur des barri[eè]res est de\s*)?(\d{2})\s*cm', d, re.I) or re.search(r'barri[eè]re de (\d{2})\s*cm', d, re.I)
    if b:
        h.append(f'barrières de {cm(b.group(1))}')
    # Superposé : couchage du bas et cadre du haut.
    bas = re.search(r'lit du bas est à (\d{1,2})\s*cm du sol', d, re.I)
    haut = re.search(r'lit du haut est à (\d{2,3})\s*cm du sol', d, re.I)
    if bas:
        h.append(f'couchage du bas à {cm(bas.group(1))} du sol')
    if haut:
        h.append(f'cadre du haut à {cm(haut.group(1))} du sol')
    # Espace sous le lit.
    if not bas:
        e = re.search(r'espace sous le lit\s*:\s*(?:à\s*|a\s*)?(\d{1,2})(?:\s*-\s*(\d{1,2}))?\s*cm', d, re.I)
        e2 = re.search(r'(\d{1,2})\s*cm d.espace sous le lit', d, re.I)
        e3 = re.search(r'espace sous le lit\s*:\s*au sol', d, re.I)
        e4 = re.search(r'(?:livré|lit sans tiroir) à (\d{2})\s*cm du sol', d, re.I)
        if e:
            h.append(f"espace sous le lit : {e.group(1)}{'-' + e.group(2) if e.group(2) else ''} cm")
        elif e2:
            h.append(f'espace sous le lit : {cm(e2.group(1))}')
        elif e3:
            h.append('couchage au sol')
        elif e4:
            h.append(f'couchage à {cm(e4.group(1))} du sol')
    hs = hauteurs_sommier(d)
    if hs:
        h.append(f"sommier réglable sur {len(hs)} hauteurs ({', '.join(map(str, hs))} cm)")
    # Âge conseillé.
    a_haut = re.search(r'lit du haut est recommandé pour les enfants à partir de (\d{1,2}) ans', d, re.I)
    a_bas = re.search(r'lit du bas est recommandé pour les enfants à partir de (\d{1,2}) ans', d, re.I)
    a_seul = re.search(r'(?:le lit est recommandé pour les enfants|convient aux enfants) à partir de (\d{1,2}) ans', d, re.I)
    if a_haut:
        age = f'lit du haut dès {a_haut.group(1)} ans' + (f', lit du bas dès {a_bas.group(1)} ans' if a_bas else '')
    elif a_seul:
        age = f'dès {a_seul.group(1)} ans'
    elif re.search(r'd[èe]s (?:leur |sa |la )?naissance|de la naissance|depuis sa naissance', d, re.I):
        fin = re.search(r"jusqu.(?:à|a) (?:l.âge de |environ )*(\d(?:-\d)?) ans", d, re.I)
        age = 'dès la naissance' + (f", jusqu'à {fin.group(1)} ans environ" if fin else '')
    poids = re.findall(r'poids maxim\w+ (?:support[ée]|recommand[ée])\s*:?\s*(\d{2,3})\s*kg', d, re.I)
    if poids and len(set(poids)) == 1:
        h.append(f'charge maximale {poids[0]} kg')
    # Matériaux et essence (le mot « massif » n'est écrit que si la fiche l'écrit).
    if re.search(r'pin massif', d, re.I): mat.append('pin massif')
    elif re.search(r'contreplaqu[ée] de bouleau', d, re.I): mat.append('contreplaqué de bouleau')
    elif re.search(r'\bpin\b', d, re.I): mat.append('pin')
    if re.search(r'h[êe]tre massif', d, re.I): mat.append('hêtre massif')
    elif re.search(r'h[êe]tre', d, re.I): mat.append('hêtre')
    if re.search(r'contrecoll[ée]', d, re.I): mat.append('têtes de lit en bois contrecollé')
    if re.search(r'\bMDF\b', d): mat.append('MDF')
    if re.search(r'bois premium FSC', d, re.I) and not mat: mat.append('bois certifié FSC')
    if re.search(r'tissu boucl[ée]', d, re.I): mat.append('côtés ouatés en tissu bouclé')
    if re.search(r'non trait[ée]', d, re.I): mat.append('bois non traité')
    if re.search(r'peinture (?:blanche )?(?:à base d.eau|à l.eau)', d, re.I): mat.append('peinture à l’eau')
    elif re.search(r'vernis', d, re.I): mat.append('finition vernie')
    if re.search(r'sommiers? (?:à lattes |en bois )?inclus|livr[ée] avec son sommier|2 sommiers inclus|sommier .?(?:plein|à lattes)', d, re.I): mat.append('sommier inclus')
    if re.search(r'tiroir inclus', d, re.I): mat.append('tiroir inclus')
    # Normes et labels nommés.
    if re.search(r'FSC', d): cert.append('FSC')
    if re.search(r'EN\s*716', d): cert.append('EN 716')
    if re.search(r'EN\s*747', d): cert.append('EN 747')
    if re.search(r'EN\s*1130', d): cert.append('EN 1130')
    if re.search(r'EN\s*71-3', d): cert.append('EN 71-3 (peinture)')
    if re.search(r'Oeko-?Tex', d, re.I): cert.append('Oeko-Tex (tissu)')
    # Options et matelas.
    mi = re.search(r'matelas inclus|livré avec (?:un|le) matelas', d, re.I)
    if mi: opt.append('matelas inclus')
    mo = re.search(r'ajouter (?:notre|nos) matelas ([A-ZÉ][\wé]+(?: et [A-ZÉ][\wé]+)?)', d)
    if mo: opt.append(f'matelas {mo.group(1)} en option')
    if re.search(r'matelas vendu séparément', d, re.I) and not mi: opt.append('matelas vendu séparément')
    ep = re.search(r'paisseur (?:conseillée|recommandée) (?:du |de )?matelas\s*:\s*(\d{1,2})\s*cm minimum\s*/\s*(\d{1,2})\s*cm maximum', d, re.I)
    ep2 = re.search(r'paisseur de matelas recommandée\s*:\s*jusqu.à (\d{1,2})\s*cm', d, re.I)
    if ep: opt.append(f'matelas de {ep.group(1)} à {cm(ep.group(2))} d’épaisseur')
    elif ep2: opt.append(f'matelas de {cm(ep2.group(1))} d’épaisseur au plus')
    if re.search(r'tiroir en option', d, re.I): opt.append('tiroir de rangement ou tiroir-lit en option')
    if re.search(r'lit gigogne', d, re.I): opt.append('lit gigogne inclus')
    if re.search(r'barri[eè]re de s[ée]curit[ée] (?:est )?disponible en option', d, re.I): opt.append('barrière en option')
    fab = None
    f = re.search(r'fabriqu[ée] en (Pologne|Europe|France)', d, re.I)
    if f: fab = f.group(1).capitalize()
    cap = lambda xs: (xs[0][0].upper() + xs[0][1:] + ''.join(' ; ' + x for x in xs[1:])) if xs else None
    return dict(hauteur=cap(h), materiaux=cap(mat), certifications=', '.join(cert) or None, age=age,
                options_lit=cap(opt), fabrication=fab)


def prix_de(s):
    try:
        return float(s.replace(',', '.'))
    except ValueError:
        return None


def adresse(u):
    """Adresse exacte de la fiche, sans paramètre (lienMarchand ajoute ae=447) ; la variante (#/…) est gardée."""
    base, _, frag = u.partition('#')
    return base.split('?')[0] + ('#' + frag if frag else '')


def main():
    args = sys.argv[1:]
    flux = args[0]
    date = args[args.index('--date') + 1] if '--date' in args else datetime.date.today().isoformat()
    cache = args[args.index('--photos') + 1] if '--photos' in args else os.path.expanduser('~/.cache/literie-mlc/photos')
    os.makedirs(cache, exist_ok=True)
    rows = [r for r in csv.DictReader(open(flux, encoding='utf-8')) if est_lit(r)]
    if len(rows) < 10:
        sys.exit(f'Flux suspect : {len(rows)} lits seulement, catalogue inchangé.')
    groupes = {}
    for r in rows:
        modele, taille, couleur = modele_de(r['Titre'])
        prix = prix_de(r['Prix'])
        if not prix:
            continue
        taille = taille or 'unique'
        g = groupes.setdefault(modele, dict(tailles={}, cats=set(), desc=[]))
        g['cats'].add(r['Catégorie'])
        d = propre(r['Description'])
        if d and d not in g['desc']:
            g['desc'].append(d)
        if taille not in g['tailles'] or prix < g['tailles'][taille]['prix']:
            g['tailles'][taille] = dict(prix=prix, url=adresse(r['Landing page']), couleur=couleur, image=r['Image'].strip())

    cat = json.load(open(CAT))
    photos = json.load(open(PHOTOS))
    cles = sorted({k for p in cat for k in p['caracteristiques']} | {'options_lit'})
    index = {p['id']: p for p in cat}
    maj, nouveaux, a_convertir = [], [], {}
    for modele, g in sorted(groupes.items()):
        pid = 'mlc-' + slug(modele)
        public, t = classer(modele, ' '.join(g['cats']))
        # Description la plus complète d'abord ; une valeur vient de la première description qui la donne.
        car = {}
        for d in sorted(g['desc'], key=len, reverse=True):
            for k, v in extraire(d, modele, t).items():
                if v and not car.get(k):
                    car[k] = v
        # Matériaux et labels : toutes les variantes ensemble (une variante écrit « pin massif », l'autre « pin »).
        tout = extraire(' '.join(g['desc']), modele, t)
        for k in ('materiaux', 'certifications'):
            car[k] = tout[k]
        choix_t, choix = min(g['tailles'].items(), key=lambda kv: kv[1]['prix'])
        tailles = dict(sorted(((k, v) for k, v in g['tailles'].items() if k != 'unique'), key=lambda kv: tuple(map(int, kv[0].split('x')))))
        det = lambda k, v: ' · '.join(x for x in (k.replace('x', ' × ') if k != 'unique' else '', v['couleur']) if x)
        pt = {k: dict(prix=v['prix'], detail=det(k, v)) for k, v in tailles.items()}
        offre = dict(marchand=MARQUE, prix=choix['prix'], url=choix['url'], date=date, detail=det(choix_t, choix), image=None, stock=None)
        source = dict(label='fiche produit Mon Lit Cabane', url=choix['url'].split('#')[0], lu_le=date)
        p = index.get(pid)
        if p is None:
            c = {k: None for k in cles}
            c.update(famille='lit', public=public, type_lit=t, lit_haut=('oui' if t in ('superpose', 'mezzanine') else None))
            p = dict(id=pid, marque=MARQUE, modele=COURT.get(modele, re.sub(r'^Lit Cabane\s+', '', modele)), categorie='lits',
                     caracteristiques=c, prix_eur=None, prix_lu_le=None, prix_source=None, asin=None, sources=[],
                     image=None, imageSource=MARQUE, prix_tailles=None, offres=[])
            cat.append(p); index[pid] = p; nouveaux.append(pid)
        else:
            maj.append(pid)
        c = p['caracteristiques']
        for k in ('hauteur', 'materiaux', 'certifications', 'age', 'options_lit', 'fabrication'):
            c[k] = car.get(k)
        # Tailles : celles du flux ont un prix daté du jour ; les autres tailles connues restent « vendues » sans prix.
        for k in tailles:
            c['t_' + k] = 'oui'
        connues = [k[2:] for k, v in c.items() if k.startswith('t_') and v == 'oui']
        c['dimensions'] = ', '.join(x.replace('x', '×') for x in sorted(connues, key=lambda s: tuple(map(int, s.split('x')))))
        c['dimensions'] = c['dimensions'] or None
        c['taille_prix'] = choix_t.replace('x', ' × ') if choix_t != 'unique' else None
        p['prix_tailles'] = pt or None
        p['offres'] = [offre]
        p['sources'] = [source]
        # Photo officielle du flux (celle de la variante du bouton) ; téléchargée seulement si elle change.
        ph = photos.get(pid)
        img = choix['image']
        if img and (not ph or ph.get('origine_flux') != img):
            dest = os.path.join(cache, pid + os.path.splitext(img)[1])
            try:
                with urllib.request.urlopen(urllib.request.Request(img, headers={'User-Agent': UA}), timeout=30) as r:
                    open(dest, 'wb').write(r.read())
                a_convertir[pid] = dict(fichier=dest, origine=img)
            except Exception as e:
                print('Photo en échec', pid, e, file=sys.stderr)
    for p in cat:
        for k in cles:
            p['caracteristiques'].setdefault(k, None)
        p.setdefault('prix_tailles', None)
    # Champs des sous-hubs (au sol, tiroir, gigogne, évolutif) recalculés après chaque relevé (lits-derives.py).
    import importlib.util
    spec = importlib.util.spec_from_file_location('lits_derives', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lits-derives.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.appliquer(cat)
    json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=1)
    json.dump(dict(date=date, photos=a_convertir), open(os.path.join(cache, 'a-convertir.json'), 'w'), ensure_ascii=False, indent=1)
    absents = [p['id'] for p in cat if p['id'].startswith('mlc-') and p['id'] not in groupes and p['id'] not in maj and p['id'] not in nouveaux]
    print(f'{len(rows)} lits dans le flux, {len(groupes)} modèles : {len(maj)} mis à jour, {len(nouveaux)} nouveaux, '
          f'{len(a_convertir)} photos à convertir, {len(absents)} modèles du catalogue absents du flux (inchangés).')
    for n in nouveaux:
        print('  nouveau :', n)


if __name__ == '__main__':
    main()
