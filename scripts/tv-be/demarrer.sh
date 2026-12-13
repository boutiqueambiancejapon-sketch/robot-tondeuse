#!/bin/bash
# Construction et lancement d'une langue de Quelle TV choisir (13/12/2026).
#   bash scripts/tv-be/demarrer.sh fr|nl [start]   (« start » : relance sans reconstruire)
# FR : quelle-tv-choisir.be sur le port 3221 (.next) ; NL : welke-tv-kiezen.be sur 3222 (.next-nl).
# Alertes e-mail : la clé Brevo est lue dans le .env du vidéoprojecteur (même compte Brevo, accord du propriétaire du
# 13/12/2026), jamais affichée ni écrite dans le dépôt. DATABASE_URL et ALERTES_JETON viennent de ~/.config/tv-be/alertes.env
# (rempli par la session principale, droits 600). L'envoi s'ouvre (ALERTES_ENVOI=1) seulement si tout est là ET si le
# domaine de la langue est authentifié chez Brevo ; sinon les formulaires restent masqués (suivi dans le navigateur seul).
# Les variables sont lues à la construction (pages statiques) : un changement demande une reconstruction.
set -uo pipefail
cd "$(dirname "$0")/../.."
L="${1:?fr ou nl}"
LOG="$HOME/tmp/tv-lot4"
mkdir -p "$LOG"
if [ "$L" = fr ]; then
  PORT=3221 DIST=.next DOM=quelle-tv-choisir.be AUTRE=welke-tv-kiezen.be
else
  PORT=3222 DIST=.next-nl DOM=welke-tv-kiezen.be AUTRE=quelle-tv-choisir.be
fi
export NEXT_DIST_DIR=$DIST NEXT_PUBLIC_SITE=tv-be NEXT_PUBLIC_LANGUE=$L NEXT_PUBLIC_SITE_URL=https://$DOM NEXT_PUBLIC_AUTRE_LANGUE_URL=https://$AUTRE

ENV_VP=/srv/sites/videoprojecteur/shared/.env
ENV_TV="$HOME/.config/tv-be/alertes.env"
BREVO_API_KEY=$(grep -m1 '^BREVO_API_KEY=' "$ENV_VP" 2>/dev/null | cut -d= -f2-)
DATABASE_URL=$(grep -m1 '^DATABASE_URL=' "$ENV_TV" 2>/dev/null | cut -d= -f2-)
ALERTES_JETON=$(grep -m1 '^ALERTES_JETON=' "$ENV_TV" 2>/dev/null | cut -d= -f2-)
export BREVO_API_KEY DATABASE_URL ALERTES_JETON
ALERTES_ENVOI=0
if [ -n "$BREVO_API_KEY" ] && [ -n "$DATABASE_URL" ] && [ -n "$ALERTES_JETON" ]; then
  AUTH=$(curl -s -m 15 -H "api-key: $BREVO_API_KEY" -H 'accept: application/json' "https://api.brevo.com/v3/senders/domains/$DOM" |
    python3 -c 'import json,sys; print(json.load(sys.stdin).get("authenticated"))' 2>/dev/null)
  [ "$AUTH" = True ] && ALERTES_ENVOI=1
  echo "alertes $L : domaine $DOM authentifié chez Brevo = ${AUTH:-?} → ALERTES_ENVOI=$ALERTES_ENVOI"
else
  echo "alertes $L : fermées (clé Brevo $([ -n "$BREVO_API_KEY" ] && echo lue || echo absente), base $([ -n "$DATABASE_URL" ] && echo lue || echo absente), jeton $([ -n "$ALERTES_JETON" ] && echo lu || echo absent))"
fi
export ALERTES_ENVOI

# Arrêt du serveur du port par son PID (jamais pkill -f : le motif tuerait ce script).
P=$(ss -ltnp | grep ":$PORT " | grep -o 'pid=[0-9]*' | cut -d= -f2)
if [ "${2:-}" != start ]; then
  # 2 ouvriers : à 3, chacun monte à 2,9 Go, le total dépasse le plafond de 8 Go de la file et les fiches passent 60 s (13/12/2026).
  BUILD_CPUS=${BUILD_CPUS:-2} vps-build -- npm run build >"$LOG/build-$L.log" 2>&1 || { echo BUILD_KO; exit 1; }
fi
[ -n "$P" ] && kill "$P" && sleep 2
setsid nohup npx next start -p "$PORT" >"$LOG/start-$L.log" 2>&1 </dev/null &
for _ in $(seq 40); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
echo "OK $L $(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/")"
