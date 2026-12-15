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

# Types et tests ne dépendent pas du site (env -i) : une seule fois par version, pas une fois par site (15/12/2026 : les
# 5 sites lançaient chacun toute la batterie en même temps, hors de la file des constructions ; charge 16, mémoire de
# secours à 99 %, et un test de 0,1 s a dépassé 5 s, ce qui a bloqué le vidéoprojecteur). Le premier site qui passe pose
# une marque pour la version (dossier releases/<sha>) ; les autres l'attendent puis s'en servent. Un échec ne pose rien.
VERSION=$(basename "$PWD")
MARQUES=${USINE_CONTROLES:-$HOME/.cache/usine-controles}
if [[ "$VERSION" =~ ^[0-9a-f]{12}$ ]]; then
  mkdir -p "$MARQUES"
  find "$MARQUES" -maxdepth 1 -type f -mtime +2 -delete 2>/dev/null || true
  exec 8>"$MARQUES/$VERSION.lock"
  flock 8
fi
if [[ "$VERSION" =~ ^[0-9a-f]{12}$ && -f "$MARQUES/$VERSION.ok" ]]; then
  etape "1-2/3 types et tests déjà passés pour la version $VERSION (autre site du moteur)"
else
  etape "1/3 types"
  npx tsc --noEmit --incremental false

  etape "2/3 tests"
  # --cache=false : node_modules est une copie par liens durs de la version précédente, on n'y écrit rien.
  # Environnement propre : deploy-site.sh a chargé le .env du site (étiquette Amazon, base…) ; les tests ont leurs propres valeurs.
  # --testTimeout=60000 : un test vérifie une règle, pas la vitesse du serveur à l'instant (règle du 14/12/2026 : rien ne
  # bloque une mise en ligne pour une raison secondaire). La lenteur réelle a ses propres tests (rendu-rapide-qrt).
  env -i PATH="$PATH" HOME="$HOME" npx vitest run --cache=false --reporter=dot --testTimeout=60000
  if [[ "$VERSION" =~ ^[0-9a-f]{12}$ ]]; then touch "$MARQUES/$VERSION.ok"; fi
fi

etape "3/3 sources de $SITE"
node scripts/usine/source-check.mjs "$SITE"

printf '\n✓ garde-fous OK pour %s en %ss\n' "$SITE" $((SECONDS - debut))
