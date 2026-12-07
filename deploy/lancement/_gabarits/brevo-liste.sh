#!/usr/bin/env bash
# Crée (si absente) la liste Brevo « @NOM@ » et affiche seulement son numéro. Généré par lancer-site.sh le @DATE@.
# Session principale : sudo bash deploy/lancement/@SITE@/brevo-liste.sh   (la clé est lue dans le .env, jamais affichée)
set -euo pipefail
K=$(grep -m1 '^BREVO_API_KEY=' /srv/sites/@SITE@/shared/.env | cut -d= -f2-)
[[ -n "$K" ]] || { echo "BREVO_API_KEY absent du .env de @SITE@ (lancer installer.sh d'abord)"; exit 1; }
api() { curl -s -H "api-key: $K" -H 'accept: application/json' -H 'content-type: application/json' "$@"; }
ID=$(api 'https://api.brevo.com/v3/contacts/lists?limit=50' | NOM='@NOM@' python3 -c 'import json,os,sys; d=json.load(sys.stdin); print(next((str(l["id"]) for l in d.get("lists",[]) if l["name"]==os.environ["NOM"]),""))')
if [[ -z "$ID" ]]; then
  DOSSIER=$(api 'https://api.brevo.com/v3/contacts/folders?limit=1' | python3 -c 'import json,sys; print(json.load(sys.stdin)["folders"][0]["id"])')
  ID=$(api -X POST https://api.brevo.com/v3/contacts/lists -d "{\"name\":\"@NOM@\",\"folderId\":$DOSSIER}" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')
  echo "liste créée : $ID"
else echo "liste déjà là : $ID"; fi
echo "à écrire dans niches/@SITE@/email.ts : listeBrevo: $ID"
