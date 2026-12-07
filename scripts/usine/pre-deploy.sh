#!/usr/bin/env bash
# Garde-fous du moteur produits avant mise en ligne (propriétaire, 07/12/2026).
# Lancé par ~/Toutou/deploy/sites/deploy-site.sh depuis le dossier de la version, AVANT la construction :
#   bash -euo pipefail scripts/usine/pre-deploy.sh <site>     (site = robot-tondeuse, videoprojecteur, robot-aspirateur…)
# Un échec bloque la mise en ligne. Durée visée : moins de 3 minutes (mesuré le 07/12 : 1 min 20 à 1 min 45).
#   1. types (tsc --noEmit)
#   2. tests (vitest) : rythme et listes des guides du gabarit C (gc-rythme), titres des hubs budget, liens /go/, photos,
#      intentions, menus… tout le dossier tests/unit
#   3. sources du site (scripts/usine/source-check.mjs) : titres, formules interdites, « ce qui / ce que », « notre test »,
#      emoji, intertitres-étiquettes, moins de 500 mots ; dette connue en alerte (scripts/usine/dette.json)
# Les contrôles qui demandent les pages construites (scripts/usine/apres-build.sh : rythme de toutes les pages, images,
# 500 mots servis, contraste, boutons, débordement 390/1 440 px, WebKit iPhone) tournent avant chaque fusion par
# l'intégrateur, sur le serveur local de la branche.
set -euo pipefail
SITE=${1:?site}
cd "$(dirname "$0")/../.."
debut=$SECONDS
etape() { printf '\n== %s (%ss)\n' "$1" $((SECONDS - debut)); }

etape "1/3 types"
npx tsc --noEmit --incremental false

etape "2/3 tests"
# --cache=false : node_modules est une copie par liens durs de la version précédente, on n'y écrit rien.
# Environnement propre : deploy-site.sh a chargé le .env du site (étiquette Amazon, base…) ; les tests ont leurs propres valeurs.
env -i PATH="$PATH" HOME="$HOME" npx vitest run --cache=false --reporter=dot

etape "3/3 sources de $SITE"
node scripts/usine/source-check.mjs "$SITE"

printf '\n✓ garde-fous OK pour %s en %ss\n' "$SITE" $((SECONDS - debut))
