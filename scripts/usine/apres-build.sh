#!/usr/bin/env bash
# Garde-fous sur les pages construites (propriétaire, 07/12/2026). À lancer par l'intégrateur avant chaque fusion, sur
# le serveur local de la branche (next start), et après chaque mise en ligne sur le site servi :
#   bash scripts/usine/apres-build.sh <site> <base>     ex. : bash scripts/usine/apres-build.sh videoprojecteur http://127.0.0.1:4111
# Échec = ne pas fusionner (ou revenir en arrière si c'est le site en ligne).
set -uo pipefail
SITE=${1:?site}; BASE=${2:?base}
cd "$(dirname "$0")/../.."
ko=0
node scripts/usine/pages-check.mjs "$BASE" --site "$SITE" || ko=1
node scripts/usine/qa-visuel.cjs "$BASE" --puces-toutes || ko=1
# Guides du gabarit C (corps .g-prose) : rythme et listes ; sans objet sur un site sans /guides.
if curl -sf -o /dev/null "$BASE/guides"; then node scripts/rythme-check.mjs "$BASE" || ko=1; fi
exit $ko
