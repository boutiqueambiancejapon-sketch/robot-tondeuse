#!/usr/bin/env bash
# Relevé de nuit du flux produits Epeda FR (Awin, flux 113557) pour le site literie (mission du propriétaire, 16/12/2026).
# Appelé en tête de releve-monlitcabane.sh (même passage de minuit) : met à jour niches/literie/catalogue.json,
# photos-produits.json et les photos webp des modèles Epeda listés dans scripts/literie/flux-epeda.py.
# L'adresse du flux contient la clé Awin : lue dans un fichier privé (chmod 600), jamais écrite ni affichée.
set -euo pipefail
ICI=$(cd "$(dirname "$0")/../.." && pwd)
CACHE=/home/administrator/.cache/literie-epeda
FICHIER=/home/administrator/.config/toutou/awin-literie-113557.url
SHARP=/home/administrator/sites-src/robot-tondeuse/node_modules/sharp
mkdir -p "$CACHE/photos"; chmod 700 "$CACHE"
if [[ ! -r "$FICHIER" ]]; then echo "Epeda : adresse du flux absente, relevé sauté." >&2; exit 0; fi
code=$(curl -sS --max-time 300 -o "$CACHE/flux.raw.new" -w '%{http_code}' "$(cat "$FICHIER")" || echo 000)
if [[ "$code" == 200 ]] && gunzip -c "$CACHE/flux.raw.new" > "$CACHE/flux.csv.new" 2>/dev/null && head -c 40 "$CACHE/flux.csv.new" | grep -q '^aw_deep_link'; then
  mv "$CACHE/flux.csv.new" "$CACHE/flux.csv"; rm -f "$CACHE/flux.raw.new"
else
  rm -f "$CACHE/flux.raw.new" "$CACHE/flux.csv.new"
  echo "Epeda : flux non téléchargé (code $code), copie précédente gardée." >&2
  exit 0  # sans flux du jour, on ne réécrit pas les prix avec une date du jour
fi
python3 -I "$ICI/scripts/literie/flux-epeda.py" "$CACHE/flux.csv" --date "$(date -u +%F)" --photos "$CACHE/photos"
node "$ICI/scripts/literie/flux-monlitcabane-photos.cjs" "$CACHE/photos" "$SHARP" Epeda
