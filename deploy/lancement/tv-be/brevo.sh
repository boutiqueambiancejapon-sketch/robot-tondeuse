#!/usr/bin/env bash
# E-mails de Quelle TV choisir (FR) et Welke tv kiezen (NL) chez Brevo, comme pour meilleur-videoprojecteur.fr (08/12/2026).
# Préparé par Nina le 13/12/2026 à partir de deploy/lancement/_gabarits/brevo.sh.
# Session principale : sudo bash deploy/lancement/tv-be/brevo.sh
# Idempotent. Pour chaque domaine : 1) ajouté à Brevo ; 2) enregistrements DNS donnés par Brevo posés dans Cloudflare
# (~/Toutou/deploy/dns.sh, sauvegarde de la zone avant chaque ajout, DMARC existant gardé) ; 3) authentification ;
# 4) expéditeur. Listes déjà créées : 15 « Quelle TV choisir », 16 « Welke tv kiezen » (niches/tv-be/email.ts).
# Clé Brevo lue dans le .env du vidéoprojecteur (même compte), jamais affichée. N'envoie aucun e-mail.
set -euo pipefail
[[ $EUID -eq 0 ]] || { echo "À lancer avec sudo."; exit 1; }
DNS=/home/administrator/Toutou/deploy/dns.sh
K=$(grep -m1 '^BREVO_API_KEY=' /srv/sites/videoprojecteur/shared/.env | cut -d= -f2-)
[[ -n "$K" ]] || { echo "BREVO_API_KEY absent du .env de videoprojecteur (lancer installer.sh d'abord)"; exit 1; }
api() { curl -s -H "api-key: $K" -H 'accept: application/json' -H 'content-type: application/json' "$@"; }
champ() { python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('$1','') if isinstance(d,dict) else '')"; }

un_domaine() {
DOMAINE=$1; NOM=$2; EMAIL=$3
echo "== $DOMAINE"
echo "1. domaine $DOMAINE chez Brevo"
D=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE")
if [[ -z "$(champ domain <<<"$D")" ]]; then
  api -X POST https://api.brevo.com/v3/senders/domains -d "{\"name\":\"$DOMAINE\"}" >/dev/null
  D=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE"); echo "  [fait]      domaine ajouté"
else echo "  [déjà fait] domaine présent"; fi

echo "2. enregistrements DNS (Cloudflare, zone $DOMAINE)"
python3 -c '
import json,sys
d=json.load(sys.stdin)
for r in (d.get("dns_records") or {}).values():
    if isinstance(r,dict) and r.get("type") and r.get("host_name") and r.get("value"):
        print(r["type"], r["host_name"], r["value"], sep="\t")' <<<"$D" | while IFS=$'\t' read -r T H V; do
  NOMDNS=$([[ "$H" == "@" ]] && echo "$DOMAINE" || echo "$H.$DOMAINE")
  if [[ "$T" == TXT && "$H" == _dmarc ]] && bash "$DNS" lister --zone="$DOMAINE" | grep -q "^TXT *_dmarc\.$DOMAINE "; then
    echo "  [déjà fait] DMARC présent : gardé"; continue; fi
  bash "$DNS" ajouter "$T" "$NOMDNS" "$V" --zone="$DOMAINE" --appliquer | sed 's/^/  /'
done

echo "3. authentification"
for i in $(seq 1 12); do
  api -X PUT "https://api.brevo.com/v3/senders/domains/$DOMAINE/authenticate" >/dev/null || true
  A=$(api "https://api.brevo.com/v3/senders/domains/$DOMAINE" | champ authenticated)
  [[ "$A" == True ]] && break
  sleep 20
done
if [[ "$A" == True ]]; then echo "  [fait]      domaine authentifié"
else echo "  [en attente] DNS en cours de propagation : relancer ce script dans 15 minutes"; return 3; fi

echo "4. expéditeur $EMAIL"
if api https://api.brevo.com/v3/senders | grep -q "\"$EMAIL\""; then echo "  [déjà fait] expéditeur présent"
else api -X POST https://api.brevo.com/v3/senders -d "{\"name\":\"$NOM\",\"email\":\"$EMAIL\"}" >/dev/null; echo "  [fait]      expéditeur créé"; fi

}
un_domaine quelle-tv-choisir.be 'Quelle TV choisir' bonjour@quelle-tv-choisir.be || true
un_domaine welke-tv-kiezen.be 'Welke tv kiezen' hallo@welke-tv-kiezen.be || true
echo "Ensuite : bash ~/tmp/tv-lot4/fr.sh puis nl.sh (Nina) ouvrent l'envoi d'une langue dès que son domaine est authentifié."
