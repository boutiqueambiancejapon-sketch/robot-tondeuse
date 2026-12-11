#!/usr/bin/env bash
# Lancement d'un nouveau site du moteur produits, en une commande (propriétaire, 07/12/2026 : « tu peux faire des sites sans
# mon intervention ? »). Idempotent : on peut le relancer à chaque étape, il dit pour chaque point
#   [fait]  [déjà fait]  [à faire · session principale]  [à faire · moteur]  [à faire · propriétaire]  [arrêt]
#
#   bash scripts/usine/lancer-site.sh <site> <domaine> [--dry-run] [--ouvrir] [--port N] [--base NOM] [--ref SITE]
#     <site>     dossier de la niche (niches/<site>) et nom du service site@<site>
#     --dry-run  rien n'est écrit : on lit l'état du serveur et on affiche ce qui serait fait
#     --ouvrir   étape 6 : ouverture à Google, seulement avec l'accord écrit du propriétaire (voir plus bas) et garde-fous verts
#     --ref      site existant dont on copie les réglages communs (défaut : videoprojecteur, le site de référence)
#     --creneau-redacteur HH:MM  passage du rédacteur (heure de Paris) choisi à la main après lecture des tâches planifiées
#     --redacteur  nom court du rédacteur dans le centre de contrôle (« 4 · Rédaction · <nom> ») ; défaut : nom du site
#
# Ce que le script fait lui-même (sans sudo) : l'étude (étape 0) et les fichiers du lancement dans deploy/lancement/<site>/
# (unités systemd, bloc Caddy, installer.sh, SQL du rédacteur, ouverture.sh). Tout ce qui touche au serveur (/srv, /etc,
# PostgreSQL, Caddy, DNS, centre de contrôle) est écrit dans installer.sh, que la session principale lance :
#   sudo bash deploy/lancement/<site>/installer.sh
# Aucun secret n'est lu ni affiché ici : installer.sh recopie les réglages communs d'un .env à l'autre sans les montrer.
set -euo pipefail

SITE=${1:-}; DOMAINE=${2:-}
[[ -n "$SITE" && -n "$DOMAINE" && "$SITE" != --* && "$DOMAINE" != --* ]] || { sed -n '2,12p' "$0"; exit 2; }
shift 2
DRY=0; OUVRIR=0; PORT=''; BASE=''; REF=videoprojecteur; REDACTEUR=''; SLOT_FORCE=''
while [[ $# -gt 0 ]]; do
  case $1 in
    --dry-run) DRY=1 ;;
    --ouvrir) OUVRIR=1 ;;
    --port) PORT=$2; shift ;;
    --base) BASE=$2; shift ;;
    --ref) REF=$2; shift ;;
    --redacteur) REDACTEUR=$2; shift ;;
    --creneau-redacteur) SLOT_FORCE=$2; shift ;;
    *) echo "Option inconnue : $1"; exit 2 ;;
  esac
  shift
done
[[ "$SITE" =~ ^[a-z0-9-]+$ ]] || { echo "Nom de site invalide : $SITE (minuscules, chiffres, tirets)"; exit 2; }
[[ "$DOMAINE" =~ ^[a-z0-9.-]+\.[a-z]{2,}$ ]] || { echo "Domaine invalide : $DOMAINE"; exit 2; }

cd "$(dirname "$0")/../.."
DEPOT=$PWD
H=/home/administrator
CONF=$H/Toutou/deploy/sites/sites.conf
BRANCHE=claude/setup-nextjs-apple-guide-En4gb
IP=85.190.127.13
CTRL_DB=/var/lib/controle/controle.db
OUT=deploy/lancement/$SITE
ETUDE=tasks/etude-niche-$SITE.md
NICHE=niches/$SITE
AUJ=$(date +%d/%m/%Y)

# --- affichage --------------------------------------------------------------------------------------------------------
declare -a GESTES_PROPRIO=() ; declare -a GESTES_SESSION=() ; declare -a GESTES_MOTEUR=()
fait()      { printf '  [fait]        %s\n' "$*"; }
deja()      { printf '  [déjà fait]   %s\n' "$*"; }
session()   { printf '  [à faire · session principale] %s\n' "$*"; GESTES_SESSION+=("$*"); }
moteur()    { printf '  [à faire · moteur] %s\n' "$*"; GESTES_MOTEUR+=("$*"); }
proprio()   { printf '  [à faire · propriétaire] %s\n' "$*"; GESTES_PROPRIO+=("$*"); }
info()      { printf '              %s\n' "$*"; }
titre()     { printf '\n== %s\n' "$*"; }
ecrire()    { # ecrire <fichier> : lit l'entrée standard ; n'écrit qu'en mode réel et seulement si le contenu change
  local f=$1 tmp; tmp=$(mktemp); cat > "$tmp"
  if [[ $DRY == 1 ]]; then rm -f "$tmp"; info "(dry-run) $f non écrit"; return 0; fi
  mkdir -p "$(dirname "$f")"
  if [[ -f "$f" ]] && cmp -s "$tmp" "$f"; then rm -f "$tmp"; info "$f inchangé"; else mv "$tmp" "$f"; info "$f écrit"; fi
}

printf 'Lancement de %s (%s), le %s%s\n' "$SITE" "$DOMAINE" "$AUJ" "$([[ $DRY == 1 ]] && echo ' — DRY-RUN : aucun changement')"

# --- réglages déduits de l'existant -----------------------------------------------------------------------------------
LIGNE_CONF=$(awk -v n="$SITE" '$1==n' "$CONF" 2>/dev/null || true)
if [[ -n "$LIGNE_CONF" ]]; then PORT=$(awk '{print $3}' <<<"$LIGNE_CONF"); fi
if [[ -z "$PORT" ]]; then
  PORT=$(( $(awk '$3 ~ /^31[0-9][0-9]$/ {print $3}' "$CONF" | sort -n | tail -1) + 1 ))
fi
# Unité existante qui sert déjà ce site (ex. vp-ingest pour videoprojecteur) : on garde son nom.
unite_de() { { grep -l "/srv/sites/$SITE/" /etc/systemd/system/*-"$1".service 2>/dev/null || true; } | head -1 | xargs -r basename | sed "s/-$1\.service$//"; }
PREFIXE=$(unite_de ingest); [[ -n "$PREFIXE" ]] || PREFIXE=$(unite_de seo-collect); [[ -n "$PREFIXE" ]] || PREFIXE=$SITE
if [[ -z "$BASE" ]]; then
  BASE=$(grep -ho 'DATABASE_URL=postgresql:///[a-z_0-9]*' /etc/systemd/system/"$PREFIXE"-ingest.service 2>/dev/null | sed 's#.*///##' || true)
  [[ -n "$BASE" ]] || BASE=${SITE//-/_}
fi
NOM=$(grep -m1 -oP "siteName: '\K[^']+" "$NICHE/site.ts" 2>/dev/null || echo "$SITE")
[[ -n "$REDACTEUR" ]] || REDACTEUR=$NOM
info "port $PORT · base $BASE · unités $PREFIXE-* · réglages communs copiés de $REF · nom « $NOM »"

# ======================================================================================================================
titre "Étape 0 · étude de la niche (docs/usine/etude-niche-modele.md)"
CONSTRUIT=0; [[ -f "$NICHE/index.ts" && -n "$LIGNE_CONF" ]] && CONSTRUIT=1
if [[ $CONSTRUIT == 1 ]]; then
  deja "site déjà construit ($NICHE, ligne dans sites.conf) : l'étude est passée$([[ -f $ETUDE ]] && echo " ($ETUDE)")"
elif [[ ! -f "$ETUDE" ]]; then
  sed -e "s/<site>/$SITE/g" -e "s/<domaine>/$DOMAINE/g" -e "s#<date>#$AUJ#g" docs/usine/etude-niche-modele.md | ecrire "$ETUDE"
  [[ $DRY == 1 ]] || fait "gabarit de l'étude copié dans $ETUDE"
  moteur "passage « étude » (docs/usine/passage-etude.md) : remplir $ETUDE, l'enregistrer, la montrer au propriétaire"
  proprio "lire l'étude $ETUDE et répondre « ok » (ou corriger le plan)"
  printf '\n  [arrêt] Pas de construction avant le « ok » du propriétaire sur l’étude (règle du 07/12/2026).\n'
  ARRET=1
elif ! grep -qE '^ACCORD DU PROPRIÉTAIRE : ok' "$ETUDE"; then
  if grep -q '<à remplir>' "$ETUDE"; then moteur "finir l'étude $ETUDE (des cases « <à remplir> » restent)"; fi
  proprio "lire l'étude $ETUDE et répondre « ok » ; le moteur écrit alors « ACCORD DU PROPRIÉTAIRE : ok (date, ses mots) » en bas"
  printf '\n  [arrêt] Étude en attente du « ok » du propriétaire.\n'
  ARRET=1
else
  deja "étude validée : $(grep -m1 -E '^ACCORD DU PROPRIÉTAIRE' "$ETUDE")"
fi

if [[ ${ARRET:-0} == 1 ]]; then
  titre "Étape 7 · gestes du propriétaire"
  for g in "${GESTES_PROPRIO[@]}"; do printf '  - %s\n' "$g"; done
  exit 0
fi

# ======================================================================================================================
titre "Étape 1 · niche, sites.conf, service, base, .env"
if [[ -f "$NICHE/index.ts" ]] && grep -q "from './$SITE'" niches/index.ts; then
  deja "niche $NICHE déclarée dans niches/index.ts"
else
  moteur "créer $NICHE par copie de niches/$REF (site de référence), changer données et DA, la déclarer dans niches/index.ts"
fi
INDEXABLE=$(grep -oE 'indexable: (true|false)' "$NICHE/index.ts" 2>/dev/null | head -1 | awk '{print $2}' || true)
if [[ -n "$LIGNE_CONF" ]]; then deja "ligne dans sites.conf : $(tr -s ' ' <<<"$LIGNE_CONF")"
else session "ligne « $SITE robot-tondeuse $PORT $BRANCHE » dans sites.conf (installer.sh)"; fi
if systemctl is-enabled --quiet "site@$SITE" 2>/dev/null; then deja "service site@$SITE activé ($(systemctl is-active "site@$SITE" 2>/dev/null))"
else session "activer site@$SITE et site-deploy@$SITE.timer (installer.sh)"; fi
if systemctl is-enabled --quiet "site-deploy@$SITE.timer" 2>/dev/null; then deja "mise en ligne horaire site-deploy@$SITE.timer activée"
elif systemctl is-enabled --quiet "site@$SITE" 2>/dev/null; then session "activer site-deploy@$SITE.timer (installer.sh)"; fi
if psql -h /var/run/postgresql -d "$BASE" -Atc 'select 1' >/dev/null 2>&1; then
  SCHEMAS=$(psql -h /var/run/postgresql -d "$BASE" -Atc "select string_agg(nspname, ' ' order by nspname) from pg_namespace where nspname in ('analytics','alertes','dashboard')")
  if [[ "$SCHEMAS" == "alertes analytics dashboard" ]]; then deja "base $BASE avec analytics, alertes, dashboard"
  else session "base $BASE : migrations manquantes (présent : ${SCHEMAS:-aucun schéma}) (installer.sh)"; fi
else session "créer la base $BASE et jouer db/analytics.sql, db/alertes.sql, db/dashboard-login.sql (installer.sh)"; fi
if [[ -e /srv/sites/$SITE/shared/.env ]]; then deja ".env partagé présent (contenu non lu ; installer.sh ajoute seulement les clés manquantes)"
else session "créer /srv/sites/$SITE/shared/.env : réglages du site, réglages communs copiés de $REF, STAGING=1 (installer.sh)"; fi

# ======================================================================================================================
titre "Étape 2 · Caddy et DNS"
CADDY_FICHIER=$(grep -lE "^$DOMAINE \{" /etc/caddy/Caddyfile /etc/caddy/usine/*.caddy 2>/dev/null | head -1 || true)
bloc_caddy() { awk -v d="$DOMAINE {" '$0==d{on=1} on{print} on&&/^}/{exit}' "$CADDY_FICHIER"; }
if [[ -n "$CADDY_FICHIER" ]]; then
  B=$(bloc_caddy)
  deja "bloc Caddy de $DOMAINE dans $CADDY_FICHIER$(grep -q 'format json' <<<"$B" && echo ', journal json' || echo ' — SANS journal json : relevé des visites vide')"
  if grep -q 'X-Robots-Tag' <<<"$B"; then info "en-tête noindex présent (site fermé à Google)"; CADDY_NOINDEX=1; else info "pas d'en-tête noindex (site ouvert côté Caddy)"; CADDY_NOINDEX=0; fi
  grep -q "127.0.0.1:$PORT" <<<"$B" || session "le bloc Caddy ne pointe pas sur le port $PORT : à corriger"
else
  session "bloc Caddy /etc/caddy/usine/$SITE.caddy (journal json, en-têtes, noindex) puis rechargement (installer.sh)"; CADDY_NOINDEX=1
fi
A=$(dig +short A "$DOMAINE" 2>/dev/null | tail -1); W=$(dig +short A "www.$DOMAINE" 2>/dev/null | tail -1)
if [[ "$A" == "$IP" ]]; then deja "DNS : $DOMAINE → $IP$([[ "$W" == "$IP" ]] && echo ", www aussi" || echo " ; www → ${W:-rien}")"
  [[ "$W" == "$IP" ]] || session "DNS www : ~/Toutou/deploy/dns.sh ajouter CNAME www $DOMAINE --zone=$DOMAINE --appliquer"
elif [[ -n "$A" ]]; then
  session "DNS : $DOMAINE pointe vers $A. Si le domaine est dans le compte Cloudflare : ~/Toutou/deploy/dns.sh lister --zone=$DOMAINE puis « modifier A @ $IP --zone=$DOMAINE --appliquer » et « ajouter CNAME www $DOMAINE --zone=$DOMAINE --appliquer »"
  info "si « zone introuvable » : le domaine n'est pas dans le compte Cloudflare, geste du propriétaire"
elif dig +short NS "$DOMAINE" 2>/dev/null | grep -q 'ns\.cloudflare\.com'; then
  # Domaine acheté et zone chez Cloudflare, sans adresse : la session principale pose A et www (dns.sh sauvegarde la zone avant).
  session "DNS : bash ~/Toutou/deploy/dns.sh ajouter A @ $IP --zone=$DOMAINE --appliquer puis bash ~/Toutou/deploy/dns.sh ajouter CNAME www $DOMAINE --zone=$DOMAINE --appliquer (enregistrements « DNS only »)"
else
  proprio "acheter $DOMAINE (ou l'ajouter au compte Cloudflare) ; ensuite la session principale pose le DNS avec ~/Toutou/deploy/dns.sh --zone=$DOMAINE"
fi

# ======================================================================================================================
titre "Étape 3 · Search Console, relevé des visites, tableau de bord"
# Créneau libre de la collecte : à 15 minutes au moins des tâches de nuit déjà planifiées (heure UTC, de 00:45 à 05:30).
heures_prises() {
  systemctl list-timers --all --no-legend --no-pager 2>/dev/null | awk '{print $(NF-1)}' | grep '\.timer$' | while read -r t; do
    v=$(systemctl show -p NextElapseUSecRealtime --value "$t" 2>/dev/null)
    [[ -n "$v" && "$v" != n/a ]] && TZ=UTC date -d "$v" +%H:%M 2>/dev/null
  done | sort -u
}
creneau_collecte() {
  local prises m ok h
  prises=$(heures_prises | awk -F: '{print $1*60+$2}')
  for ((m = 45; m <= 330; m += 5)); do
    ok=1; for h in $prises; do (( m - h < 15 && h - m < 15 )) && { ok=0; break; }; done
    # la rédaction de nuit (23:37 UTC) dure jusqu'à 01:00 environ : on la laisse finir
    (( m < 60 )) && ok=0
    [[ $ok == 1 ]] && { printf '%02d:%02d' $((m / 60)) $((m % 60)); return; }
  done
  echo 04:55
}
SEO_UNITE=$(unite_de seo-collect)
if [[ -n "$SEO_UNITE" ]]; then
  QUAND=$(systemctl show -p LastTriggerUSec --value "$SEO_UNITE-seo-collect.timer" 2>/dev/null); QUAND=${QUAND:-n/a}
  if systemctl is-enabled --quiet "$SEO_UNITE-seo-collect.timer" 2>/dev/null; then
    deja "collecte Search Console $SEO_UNITE-seo-collect.timer ($(systemctl show -p TimersCalendar --value "$SEO_UNITE-seo-collect.timer" | grep -oP 'OnCalendar=\K[^;]+' | xargs) ; dernier passage : $([[ $QUAND == n/a || -z $QUAND ]] && echo jamais || echo "$QUAND"))"
  else session "activer $SEO_UNITE-seo-collect.timer"; fi
  if grep -q 'robot-tondeuse/current' deploy/seo-collect.sh; then
    moteur "deploy/seo-collect.sh se place dans le dossier de QRT : la collecte de $SITE lirait le code de QRT"
  fi
  CRENEAU=$(systemctl show -p TimersCalendar --value "$SEO_UNITE-seo-collect.timer" | grep -oP '\d\d:\d\d' | head -1)
else
  CRENEAU=$(creneau_collecte)
  session "collecte Search Console $PREFIXE-seo-collect.timer chaque nuit à $CRENEAU UTC (créneau libre calculé) (installer.sh)"
fi
ING_UNITE=$(unite_de ingest)
if [[ -n "$ING_UNITE" ]] && systemctl is-enabled --quiet "$ING_UNITE-ingest.timer" 2>/dev/null; then
  deja "relevé des visites $ING_UNITE-ingest.timer (chaque minute)"
else session "relevé des visites $PREFIXE-ingest.timer, chaque minute (installer.sh)"; fi
if psql -h /var/run/postgresql -d "$BASE" -Atc 'select 1' >/dev/null 2>&1; then
  GSC=$(psql -h /var/run/postgresql -d "$BASE" -Atc "select count(*)||' jours, dernier '||coalesce(max(day)::text,'aucun') from analytics.gsc_site_daily" 2>/dev/null || echo "illisible")
  HITS=$(psql -h /var/run/postgresql -d "$BASE" -Atc "select count(*) from analytics.hits where ts > now() - interval '24 hours'" 2>/dev/null || echo "?")
  info "données : Search Console $GSC · visites des 24 h : $HITS lignes"
  [[ "$GSC" == 0\ jours* ]] && proprio "ajouter la propriété Search Console « Domaine » $DOMAINE et y inviter le compte de service (adresse : page Réglages du tableau de bord), droit « Propriétaire » pour pouvoir soumettre le plan du site"
fi
CODE=$(curl -s -o /dev/null -m 10 -w '%{http_code}' "https://$DOMAINE/dashboard" || true)
case $CODE in
  200|302|303|307|401) deja "tableau de bord https://$DOMAINE/dashboard répond ($CODE)" ;;
  *) session "tableau de bord : https://$DOMAINE/dashboard répond $CODE (DASHBOARD_* dans le .env, base, site en ligne)" ;;
esac
proprio "créer son accès au tableau de bord https://$DOMAINE/dashboard (clé d'accès du téléphone) — une seule fois"

# ======================================================================================================================
titre "Étape 4 · e-mails : liste Brevo, alertes prix"
ADRESSE=$(grep -oP "adresse: \K[^,]+" "$NICHE/email.ts" 2>/dev/null || echo absent)
LISTE=$(grep -oP "listeBrevo: \K[^,]+" "$NICHE/email.ts" 2>/dev/null || echo absent)
if [[ "$LISTE" =~ ^[0-9]+$ ]]; then deja "liste Brevo n° $LISTE dans $NICHE/email.ts"
else session "e-mails chez Brevo : sudo bash $OUT/brevo.sh (domaine ajouté, DNS posés avec dns.sh, authentification, expéditeur bonjour@$DOMAINE, liste « $NOM » ; affiche seulement le numéro de liste) ; le moteur écrit ensuite adresse et listeBrevo dans $NICHE/email.ts"; fi
if [[ "$ADRESSE" == null || "$ADRESSE" == absent ]]; then
  if [[ "$LISTE" =~ ^[0-9]+$ ]]; then session "relancer sudo bash $OUT/brevo.sh (domaine pas encore authentifié) ; le moteur met adresse: 'bonjour@$DOMAINE' dans $NICHE/email.ts"; fi
else deja "adresse d'envoi $ADRESSE"; fi
info "tant que listeBrevo ou adresse vaut null : aucun formulaire affiché, aucun envoi (lib/server/alertes/envoi.ts)"
info "alerte prix sur chaque fiche dès le lancement (règle du 11/12/2026) ; essai complet sans envoi : bash scripts/alertes/essai.sh pg-start, puis build et run $SITE ; ALERTES_ENVOI=1 seulement après un e-mail d’essai accepté par le propriétaire"
proprio "dire « envoie » pour les vrais e-mails (ALERTES_ENVOI=1 dans le .env) : envoi réel = décision du propriétaire"

# ======================================================================================================================
titre "Étape 5 · rédacteur dédié dans le centre de contrôle"
REDAC=''
[[ -r $CTRL_DB ]] && REDAC=$(sqlite3 -readonly "$CTRL_DB" "select name||' (passage '||slot||', '||case paused when 0 then 'actif' else 'en pause' end||')' from agents where mission like '%$DOMAINE%' and mission like '%RÔLE DEPUIS LE 07/12/2026%' limit 1" 2>/dev/null || true)
# Créneau libre (heure de Paris, horloge du centre de contrôle) : 45 min d'écart avec les autres agents planifiés,
# hors 10 h 00-11 h 45 (pas de mise en ligne 10 h 35-11 h 30) et hors soirée (quota de la rédaction de nuit).
creneau_redacteur() {
  local prises m ok h
  prises=$(sqlite3 -readonly "$CTRL_DB" "select slot from agents where paused=0 and rhythm!='demande'" 2>/dev/null | awk -F: '{print $1*60+$2}')
  for ((m = 6 * 60; m <= 21 * 60; m += 15)); do
    ok=1; (( m >= 600 && m < 705 )) && ok=0
    for h in $prises; do (( m - h < 45 && h - m < 45 )) && { ok=0; break; }; done
    [[ $ok == 1 ]] && { printf '%02d:%02d' $((m / 60)) $((m % 60)); return; }
  done
  echo 16:00
}
if [[ -n "$REDAC" ]]; then deja "rédacteur : $REDAC"; SLOT_REDAC=$(grep -oP 'passage \K\d\d:\d\d' <<<"$REDAC")
else SLOT_REDAC=${SLOT_FORCE:-$(creneau_redacteur)}; session "créer le rédacteur « 4 · Rédaction · $REDACTEUR », passage à $SLOT_REDAC (heure de Paris) : sqlite3 $CTRL_DB < $OUT/redacteur.sql"; fi

# ======================================================================================================================
titre "Étape 6 · ouverture à Google"
OUVERT=0; [[ "$INDEXABLE" == true && "${CADDY_NOINDEX:-1}" == 0 ]] && OUVERT=1
if [[ $OUVERT == 1 ]]; then
  ROBOTS=$(curl -s -m 10 "https://$DOMAINE/robots.txt" | grep -ciE '^disallow: /$' || true)
  deja "site ouvert : indexable: true, pas de noindex Caddy$([[ $ROBOTS == 0 ]] && echo ', robots.txt ouvert' || echo ' — MAIS robots.txt bloque tout')"
  info "plan du site : node scripts/usine/soumettre-sitemap.mjs $DOMAINE (liste ; --appliquer pour soumettre)"
elif [[ $OUVRIR == 0 ]]; then
  proprio "valider le site en préversion puis dire « ouvre » ; le moteur relance alors avec --ouvrir"
  info "fermé : indexable ${INDEXABLE:-?} dans $NICHE/index.ts, noindex Caddy ${CADDY_NOINDEX:-?}"
else
  ACCORD=$OUT/accord-ouverture.txt
  if [[ ! -s $ACCORD ]]; then
    proprio "dire « ouvre » ; le moteur recopie sa phrase et la date dans $ACCORD avant de relancer avec --ouvrir"
    printf '  [arrêt] Pas d’ouverture sans accord écrit du propriétaire.\n'
  elif [[ $DRY == 1 ]]; then
    info "(dry-run) lancerait scripts/usine/pre-deploy.sh $SITE puis écrirait $OUT/ouverture.sh"
  elif bash -euo pipefail scripts/usine/pre-deploy.sh "$SITE"; then
    fait "garde-fous verts (scripts/usine/pre-deploy.sh $SITE)"
    moteur "mettre indexable: true dans $NICHE/index.ts, fusionner et pousser (le site sert alors robots.txt et le plan du site)"
    session "après la mise en ligne : sudo bash $OUT/ouverture.sh (STAGING=0, retrait du noindex Caddy, plan du site soumis)"
    OUVERTURE_OK=1
  else
    printf '  [arrêt] Garde-fous en échec : pas d’ouverture.\n'
  fi
fi

# ======================================================================================================================
titre "Fichiers du lancement ($OUT/)"
TPL=deploy/lancement/_gabarits
subst() { sed -e "s#@SITE@#$SITE#g" -e "s#@DOMAINE@#$DOMAINE#g" -e "s#@PORT@#$PORT#g" -e "s#@BASE@#$BASE#g" \
  -e "s#@PREFIXE@#$PREFIXE#g" -e "s#@REF@#$REF#g" -e "s#@NOM@#$NOM#g" -e "s#@REDACTEUR@#$REDACTEUR#g" -e "s#@CRENEAU@#$CRENEAU#g" -e "s#@BRANCHE@#$BRANCHE#g" \
  -e "s#@SLOT@#${SLOT_REDAC:-16:00}#g" -e "s#@DATE@#$AUJ#g" -e "s#@IP@#$IP#g" "$1"; }
for f in ingest.service ingest.timer seo-collect.service seo-collect.timer; do subst "$TPL/$f" | ecrire "$OUT/$PREFIXE-$f"; done
subst "$TPL/site.caddy" | ecrire "$OUT/$SITE.caddy"
subst "$TPL/installer.sh" | ecrire "$OUT/installer.sh"
subst "$TPL/brevo.sh" | ecrire "$OUT/brevo.sh"
subst "$TPL/redacteur.sql" | ecrire "$OUT/redacteur.sql"
[[ ${OUVERTURE_OK:-0} == 1 ]] && subst "$TPL/ouverture.sh" | ecrire "$OUT/ouverture.sh"
info "à lancer par la session principale : sudo bash $OUT/installer.sh   (idempotent, n'affiche aucun secret)"

# ======================================================================================================================
titre "Étape 7 · récapitulatif"
printf '  Session principale (%d) :\n' "${#GESTES_SESSION[@]}"; for g in "${GESTES_SESSION[@]}"; do printf '    - %s\n' "$g"; done
printf '  Moteur (%d) :\n' "${#GESTES_MOTEUR[@]}"; for g in "${GESTES_MOTEUR[@]}"; do printf '    - %s\n' "$g"; done
printf '  Propriétaire, seuls gestes (%d) :\n' "${#GESTES_PROPRIO[@]}"; for g in "${GESTES_PROPRIO[@]}"; do printf '    - %s\n' "$g"; done
printf '    - programmes d’affiliation hors Amazon, Fnac et Cdiscount, si l’étude en retient (inscription à son nom)\n'
printf '    - étiquette Amazon Partenaires propre au site (sinon les ventes comptent sur l’étiquette de %s)\n' "$REF"
