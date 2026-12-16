"""Relevé du flux produits Epeda FR (Awin, flux 113557, branché le 16/12/2026 à la demande du propriétaire).

Met à jour les matelas et sommiers Epeda vendus en direct par epeda.fr : prix par taille (prix du jour du flux, jamais le
« prix normal » barré), adresse exacte de la fiche (lienMarchand la passe en lien partenaire Awin), photo officielle.
Le flux ne donne ni épaisseur, ni fermeté, ni ressorts : ces caractéristiques sont relevées à la main sur les fiches
officielles epeda.fr (lues le 16/12/2026) et écrites dans FICHES ci-dessous. Un modèle du flux absent de FICHES n'entre
pas au catalogue (petits lots : on l'ajoute ici après lecture de sa fiche). Têtes de lit, couettes, ensembles : ignorés.

Usage : python3 -I scripts/literie/flux-epeda.py <flux.csv> [--date AAAA-MM-JJ] [--photos <dossier cache>]
Sortie : niches/literie/catalogue.json réécrit ; photos à convertir dans <dossier cache>/a-convertir.json
(node scripts/literie/flux-monlitcabane-photos.cjs <dossier cache> <sharp> Epeda).
"""
import csv, datetime, json, os, re, sys, urllib.request

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CAT = os.path.join(RACINE, 'niches/literie/catalogue.json')
PHOTOS = os.path.join(RACINE, 'niches/literie/photos-produits.json')
MARQUE = 'Epeda'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
LU = '2026-12-16'
ESSAI = '101 nuits d’essai à domicile ; en cas de doute, Epeda organise le retour et récupère le matelas sans frais supplémentaires'
COMMUN = dict(essai_nuits=101, essai_detail=ESSAI, retour_gratuit=1, garantie_ans=5,
              fabrication='France (usine de Criquebeuf-sur-Seine)', fabrication_fr=1)

# Caractéristiques lues sur epeda.fr le 16/12/2026 (onglet « Caractéristiques » de chaque fiche).
FICHES = {
    'matelas-gemme': dict(id='epeda-gemme', modele='Gemme', categorie='matelas', car=dict(
        famille='matelas', public='adulte', technologie='ressorts ensachés', fermete_mot='Très ferme', epaisseur_cm=26,
        zones='Monozone', ressorts='oui', couches='Face hiver : fibres polyester 150 g/m², mousse de confort 18 kg/m³ 25 mm, fibres Energic ; face été : fibres polyester 150 g/m², mousse de confort 18 kg/m³ 8 mm, lin et chanvre ; 620 ressorts ensachés en 140 × 190',
        citation_fermete='Pour les amateurs de grande fermeté. Accueil tonique, soutien très ferme')),
    'matelas-nacree': dict(id='epeda-nacree', modele='Nacrée', categorie='matelas', car=dict(
        famille='matelas', public='adulte', technologie='ressorts ensachés', fermete_mot='Ferme', epaisseur_cm=24,
        zones='Monozone', ressorts='oui', couches='Face hiver : fibres polyester 150 g/m², mousse de confort 18 kg/m³ 36 mm, lin et chanvre ; face été : fibres polyester 150 g/m², mousse de confort 18 kg/m³ 8 mm, lin et chanvre ; 580 ressorts ensachés en 140 × 190',
        citation_fermete='Accueil équilibré, soutien ferme')),
    'matelas-orfevre': dict(id='epeda-orfevre', modele='Orfèvre', categorie='matelas', car=dict(
        famille='matelas', public='adulte', technologie='ressorts ensachés', fermete_mot='Ferme', epaisseur_cm=27,
        zones='3 zones', ressorts='oui', couches='Face hiver : fibres polyester 150 g/m², Plumil 23 kg/m³ 25 mm, laines du Limousin et Mérinos d’Arles 100 g/m² ; face été : fibres polyester 150 g/m², mousse de confort 18 kg/m³ 18 mm, lin et chanvre ; 680 ressorts ensachés en 140 × 190',
        citation_fermete='Accueil équilibré, soutien ferme, 3 zones de confort')),
    'sommier-aulne': dict(id='epeda-aulne', modele='Aulne', categorie='sommiers', car=dict(
        famille='sommier', public='adulte', type_lit='sommier', technologie='tapissier à lattes, caisse en épicéa massif',
        hauteur='15 cm', fermete_detail='Soutien ferme ; 12 lattes en 140 × 190')),
}
ECHELLE = {'Très ferme': 8, 'Ferme': 7}


def prix_de(v):
    try:
        return round(float(v.replace(',', '.')), 2)
    except ValueError:
        return None


def taille_de(nom):
    m = re.search(r'(\d{2,3})\s*x\s*(\d{2,3})', nom)
    return f'{m.group(1)}x{m.group(2)}' if m else None


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    flux = a[0]
    date = a[a.index('--date') + 1] if '--date' in a else datetime.date.today().isoformat()
    cache = a[a.index('--photos') + 1] if '--photos' in a else None
    rows = list(csv.DictReader(open(flux, encoding='utf-8')))
    if len(rows) < 50:
        sys.exit(f'Flux suspect : {len(rows)} lignes seulement, catalogue inchangé.')
    groupes = {}
    for r in rows:
        page = r['merchant_deep_link'].split('?')[0].rstrip('/').rsplit('/', 1)[-1]
        if page not in FICHES or r.get('in_stock', '1') == '0':
            continue
        t, prix = taille_de(r['product_name']), prix_de(r['search_price'])
        if not t or not prix:
            continue
        g = groupes.setdefault(page, {})
        if t not in g or prix < g[t]['prix']:
            g[t] = dict(prix=prix, url=r['merchant_deep_link'].strip(), image=r['merchant_image_url'].strip())
    cat = json.load(open(CAT))
    photos = json.load(open(PHOTOS))
    cles = sorted({k for p in cat for k in p['caracteristiques']})
    index = {p['id']: p for p in cat}
    a_convertir, faits = {}, []
    for page, tailles in sorted(groupes.items()):
        f = FICHES[page]
        tailles = dict(sorted(tailles.items(), key=lambda kv: tuple(map(int, kv[0].split('x')))))
        choix_t = '140x190' if '140x190' in tailles else min(tailles, key=lambda k: tailles[k]['prix'])
        choix = tailles[choix_t]
        det = lambda k: k.replace('x', ' × ')
        p = index.get(f['id'])
        if p is None:
            p = dict(id=f['id'], marque=MARQUE, modele=f['modele'], categorie=f['categorie'], caracteristiques={k: None for k in cles},
                     prix_eur=None, prix_lu_le=None, prix_source=None, asin=None, sources=[], image=None, imageSource=MARQUE,
                     prix_tailles=None, offres=[])
            cat.append(p); index[f['id']] = p
        c = p['caracteristiques']
        c.update(COMMUN); c.update(f['car'])
        if c.get('fermete_mot'):
            c['fermete_echelle'] = ECHELLE[c['fermete_mot']]
        for k in tailles:
            c['t_' + k] = 'oui'
        c['dimensions'] = ', '.join(k.replace('x', '×') for k in tailles)
        c['taille_prix'] = det(choix_t)
        p['prix_tailles'] = {k: dict(prix=v['prix'], detail=det(k)) for k, v in tailles.items()}
        p['offres'] = [dict(marchand=MARQUE, prix=choix['prix'], url=choix['url'], date=date, detail=det(choix_t), image=None, stock=None)]
        p['sources'] = [dict(label='fiche Epeda', url='https://epeda.fr/' + page, lu_le=LU)]
        faits.append(f['id'])
        ph, img = photos.get(f['id']), choix['image']
        if cache and img and (not ph or ph.get('origine_flux') != img):
            dest = os.path.join(cache, f['id'] + '.jpg')
            try:
                with urllib.request.urlopen(urllib.request.Request(img, headers={'User-Agent': UA}), timeout=30) as r:
                    open(dest, 'wb').write(r.read())
                a_convertir[f['id']] = dict(fichier=dest, origine=img)
            except Exception as e:
                print('Photo en échec', f['id'], e, file=sys.stderr)
    for p in cat:
        for k in cles:
            p['caracteristiques'].setdefault(k, None)
    json.dump(cat, open(CAT, 'w'), ensure_ascii=False, indent=1)
    if cache:
        json.dump(dict(date=date, photos=a_convertir), open(os.path.join(cache, 'a-convertir.json'), 'w'), ensure_ascii=False, indent=1)
    print(f'Epeda : {len(rows)} lignes dans le flux, {len(faits)} modèles mis à jour ({", ".join(faits)}), {len(a_convertir)} photos à convertir.')


if __name__ == '__main__':
    main()
