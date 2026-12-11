#!/usr/bin/env bash
# Essai du circuit des alertes e-mail SANS envoi réel (11/12/2026).
#   bash scripts/alertes/essai.sh pg-start                 # base PostgreSQL privée et jetable (socket local, aucun port réseau)
#   bash scripts/alertes/essai.sh build <site>             # construction du site avec alertes ouvertes (formulaires visibles)
#   bash scripts/alertes/essai.sh run <site> [port]        # next start + scripts/alertes/essai.mjs (inscription → désinscription)
#   bash scripts/alertes/essai.sh pg-stop
# Les e-mails sont écrits dans ~/.cache/alertes-essai/emails/<site>/ (ALERTES_ESSAI) : Brevo n'est jamais appelé,
# BREVO_API_KEY vaut « essai-sans-envoi ». Ne jamais lancer en ligne : la base et les adresses sont factices.
set -euo pipefail
cd "$(dirname "$0")/../.."
RACINE="${ALERTES_ESSAI_RACINE:-$HOME/.cache/alertes-essai}"
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin | sort -V | tail -1)}"
PGDATA="$RACINE/pg" ; SOCK="$RACINE/sock" ; PGPORT_ESSAI=5499
DBURL="postgresql://$(id -un)@/essai?host=$SOCK&port=$PGPORT_ESSAI"
env_essai() {
  local site="$1"
  echo "NEXT_PUBLIC_SITE=$site ALERTES_ENVOI=1 BREVO_API_KEY=essai-sans-envoi ALERTES_ESSAI=$RACINE/emails/$site DATABASE_URL=$DBURL"
}
case "${1:-}" in
  pg-start)
    mkdir -p "$SOCK"
    [[ -f "$PGDATA/PG_VERSION" ]] || "$PGBIN/initdb" -D "$PGDATA" -A trust -U "$(id -un)" >/dev/null
    "$PGBIN/pg_ctl" -D "$PGDATA" -o "-k $SOCK -p $PGPORT_ESSAI -c listen_addresses=''" -l "$RACINE/pg.log" -w status >/dev/null 2>&1 \
      || "$PGBIN/pg_ctl" -D "$PGDATA" -o "-k $SOCK -p $PGPORT_ESSAI -c listen_addresses=''" -l "$RACINE/pg.log" -w start >/dev/null
    psql -h "$SOCK" -p $PGPORT_ESSAI -d postgres -Atc "SELECT 1 FROM pg_database WHERE datname='essai'" | grep -q 1 \
      || "$PGBIN/createdb" -h "$SOCK" -p $PGPORT_ESSAI essai
    echo "base d'essai prête : $DBURL" ;;
  pg-stop) "$PGBIN/pg_ctl" -D "$PGDATA" -m fast stop ;;
  build)
    site="${2:?site}"
    env $(env_essai "$site") vps-build -- npm run build ;;
  run)
    site="${2:?site}" ; port="${3:-3197}"
    if ss -ltn | grep -q ":$port "; then echo "port $port déjà pris : choisir un autre port" >&2; exit 1; fi
    rm -rf "$RACINE/emails/$site" ; mkdir -p "$RACINE/emails/$site"
    jeton="$(head -c 32 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 40)"
    setsid env $(env_essai "$site") ALERTES_JETON="$jeton" PORT="$port" npx next start -p "$port" >"$RACINE/next-$site.log" 2>&1 &
    pid=$!
    # Arrêt par groupe de processus (npx + next-server), jamais pkill -f. GARDER=1 laisse le serveur pour les captures.
    [[ "${GARDER:-0}" == 1 ]] && echo "serveur gardé : groupe $pid (kill -- -$pid)" || trap 'kill -- -$pid 2>/dev/null || true' EXIT
    for _ in $(seq 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
    ALERTES_JETON="$jeton" PGSOCK="$SOCK" PGPORT_ESSAI=$PGPORT_ESSAI node scripts/alertes/essai.mjs "$site" "http://127.0.0.1:$port" "$RACINE/emails/$site" ;;
  *) sed -n 2,9p "$0"; exit 1 ;;
esac
