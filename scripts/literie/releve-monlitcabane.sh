#!/usr/bin/env bash
# Relevé de nuit du flux produits Mon Lit Cabane (FR) pour le site literie (mission du propriétaire, 10/12/2026).
# Appelé par le relevé des prix du moteur (Toutou/deploy/sites/qrt-offres.sh, passage de minuit, heure de Paris),
# dans sa copie de travail : met à jour niches/literie/catalogue.json, photos-produits.json et les photos webp.
# L'adresse du flux contient l'identifiant de partenariat : lue dans le .env du site, jamais écrite ni affichée.
# La plateforme refuse plus d'un téléchargement par heure (réponse 429) : on garde alors la copie précédente.
set -euo pipefail
ICI=$(cd "$(dirname "$0")/../.." && pwd)
CACHE=/home/administrator/.cache/literie-mlc
ENV=/srv/sites/literie/shared/.env
SHARP=/home/administrator/sites-src/robot-tondeuse/node_modules/sharp
mkdir -p "$CACHE/photos"; chmod 700 "$CACHE"
# Flux Epeda (Awin) dans le même passage, avant Mon Lit Cabane ; un échec Epeda ne bloque jamais Mon Lit Cabane.
bash "$ICI/scripts/literie/releve-epeda.sh" || echo "Epeda : relevé en échec, catalogue Epeda inchangé." >&2
URL=$(grep -m1 '^MLC_FLUX_FR=' "$ENV" | cut -d= -f2- | tr -d '"'"'" || true)
if [[ -z "$URL" ]]; then echo "Mon Lit Cabane : adresse du flux FR absente, relevé sauté." >&2; exit 0; fi
code=$(curl -sS --max-time 300 -o "$CACHE/flux-fr.csv.new" -w '%{http_code}' "$URL" || echo 000)
if [[ "$code" == 200 ]] && head -c 40 "$CACHE/flux-fr.csv.new" | grep -q '^Id du produit'; then
  mv "$CACHE/flux-fr.csv.new" "$CACHE/flux-fr.csv"
else
  rm -f "$CACHE/flux-fr.csv.new"
  echo "Mon Lit Cabane : flux non téléchargé (code $code), copie précédente gardée." >&2
  exit 0  # sans flux du jour, on ne réécrit pas les prix avec une date du jour
fi
python3 -I "$ICI/scripts/literie/flux-monlitcabane.py" "$CACHE/flux-fr.csv" --date "$(date -u +%F)" --photos "$CACHE/photos"
node "$ICI/scripts/literie/flux-monlitcabane-photos.cjs" "$CACHE/photos" "$SHARP"
