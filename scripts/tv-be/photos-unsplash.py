#!/usr/bin/env python3
"""Photos d'ambiance de Quelle TV choisir par l'API officielle Unsplash (13/12/2026).

Usage : python3 -I scripts/tv-be/photos-unsplash.py <fichier .env avec UNSPLASH_ACCESS_KEY>
Pour chaque photo choisie : copie webp 1 200 px dans public/images/tv-be/, appel du point « download » (règle Unsplash),
et crédit (auteur, page) dans niches/tv-be/photos.json. La clé n'est jamais affichée.
"""
import json, sys, urllib.request
from pathlib import Path

CHOIX = {
    'salon': '9PRDJ6XRp4c', 'noel': 'kkCT7p57v-A', 'film': '0DcJc1RexJk', 'match': 'B7FUVavJyfk',
    'petit-salon': 'Wx23XPAlseI', 'famille': 'ZFEs1Xhbhl4', 'mur': 'mJk3xEjXnBU', 'telecommande': 'EOQhsfFBhRk',
    'meuble-tv': 'uV1weWrJnRM', 'canape': '439WmdedHVA',
}
RACINE = Path(__file__).resolve().parents[2]

def cle(env):
    for l in open(env):
        if l.startswith('UNSPLASH_ACCESS_KEY='):
            return l.split('=', 1)[1].strip().strip('"\'')
    sys.exit('UNSPLASH_ACCESS_KEY absente')

def get(url, k, raw=False):
    r = urllib.request.Request(url, headers={'Authorization': 'Client-ID ' + k, 'Accept-Version': 'v1'})
    with urllib.request.urlopen(r, timeout=60) as x:
        return x.read() if raw else json.load(x)

def main():
    k = cle(sys.argv[1])
    sortie = RACINE / 'niches/tv-be/photos.json'
    deja = json.loads(sortie.read_text()) if sortie.exists() else {}
    for nom, pid in CHOIX.items():
        if nom in deja and deja[nom]['id'] == pid and (RACINE / f'public/images/tv-be/{nom}.webp').exists():
            continue
        p = get(f'https://api.unsplash.com/photos/{pid}', k)
        img = urllib.request.urlopen(p['urls']['raw'] + '&w=1200&fm=webp&q=68', timeout=60).read()
        (RACINE / f'public/images/tv-be/{nom}.webp').write_bytes(img)
        get(p['links']['download_location'], k)  # obligatoire : compte le téléchargement chez Unsplash
        h = round(1200 * p['height'] / p['width'])
        deja[nom] = {'id': pid, 'src': f'/images/tv-be/{nom}.webp', 'auteur': p['user']['name'], 'page': p['links']['html'], 'largeur': 1200, 'hauteur': h, 'alt_en': p.get('alt_description') or ''}
        print(nom, len(img) // 1024, 'ko', p['user']['name'])
    sortie.write_text(json.dumps(deja, ensure_ascii=False, indent=1) + '\n')

main()
