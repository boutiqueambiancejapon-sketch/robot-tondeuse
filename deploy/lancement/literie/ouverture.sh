#!/usr/bin/env bash
# Ouverture de Quel matelas choisir (quel-matelas-choisir.com) à Google. Généré par lancer-site.sh --ouvrir le 2026-12-09, après les garde-fous verts et
# l'accord écrit du propriétaire (deploy/lancement/literie/accord-ouverture.txt). À lancer APRÈS la mise en ligne de
# « indexable: true » : sudo bash deploy/lancement/literie/ouverture.sh
set -euo pipefail
[[ $EUID -eq 0 ]] || { echo "À lancer avec sudo."; exit 1; }
ICI=$(cd "$(dirname "$0")" && pwd); DEPOT=$(cd "$ICI/../../.." && pwd)
[[ -s $ICI/accord-ouverture.txt ]] || { echo "Pas d'accord écrit du propriétaire : rien n'est fait."; exit 1; }
curl -s -m 10 https://quel-matelas-choisir.com/robots.txt | grep -qiE '^disallow: /$' && { echo "robots.txt ferme encore le site : mettre indexable: true et attendre la mise en ligne."; exit 1; }
ENV=/srv/sites/literie/shared/.env
sed -i 's/^STAGING=1$/STAGING=0/' "$ENV"; echo "  [fait] STAGING=0"
F=$(grep -lE "^quel-matelas-choisir.com \{" /etc/caddy/Caddyfile /etc/caddy/usine/*.caddy | head -1)
if grep -q 'X-Robots-Tag' <(awk '$0=="quel-matelas-choisir.com {"{on=1} on{print} on&&/^}/{exit}' "$F"); then
  cp -a "$F" "$F.avant-ouverture-$(date +%Y%m%d%H%M)"
  awk '$0=="quel-matelas-choisir.com {"{on=1} on&&/# STAGING/{next} on&&/X-Robots-Tag/{next} on&&/^}/{on=0} {print}' "$F" > "$F.tmp" && mv "$F.tmp" "$F"
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null && systemctl reload caddy && echo "  [fait] noindex retiré, Caddy rechargé"
else echo "  [déjà fait] pas de noindex dans le bloc Caddy"; fi
echo "  Plan du site à soumettre par la session principale : https://quel-matelas-choisir.com/sitemap.xml"
