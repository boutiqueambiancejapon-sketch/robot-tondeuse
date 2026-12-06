-- Alertes e-mail du moteur produits (mission du propriétaire du 06/12/2026) : alerte prix, offres flash, outils.
-- Idempotent. Le site crée aussi ces tables lui-même au premier usage (lib/server/alertes/base.ts), avec le même texte.
-- Apply by hand if needed: sudo -n -u postgres psql -d qrt -v ON_ERROR_STOP=1 -f db/alertes.sql
--
-- Données personnelles : l'adresse e-mail n'est gardée que pour une alerte demandée (double confirmation).
-- Une alerte non confirmée est effacée après 7 jours ; une alerte désinscrite perd son adresse tout de suite.

CREATE SCHEMA IF NOT EXISTS alertes;

-- Une demande d'un visiteur : un outil (alerte-prix, offres-flash…), une cible (produit ou rubrique), un seuil.
CREATE TABLE IF NOT EXISTS alertes.abonnements (
  id            bigserial PRIMARY KEY,
  site          text NOT NULL,
  outil         text NOT NULL,
  cible         text NOT NULL,
  choix         text,
  seuil         numeric(10,2),
  prix_depart   numeric(10,2),
  email         text,
  jeton         text NOT NULL UNIQUE,
  page          text NOT NULL DEFAULT '/',
  lettre        boolean NOT NULL DEFAULT false,
  cree_le       timestamptz NOT NULL DEFAULT now(),
  confirme_le   timestamptz,
  envoye_le     timestamptz,
  desinscrit_le timestamptz
);
CREATE INDEX IF NOT EXISTS abonnements_actifs_idx ON alertes.abonnements (site, outil) WHERE confirme_le IS NOT NULL AND desinscrit_le IS NULL;

-- Meilleur prix du jour d'un produit (toutes enseignes), un par nuit : historique pour les offres flash.
CREATE TABLE IF NOT EXISTS alertes.prix (
  site     text NOT NULL,
  produit  text NOT NULL,
  jour     date NOT NULL,
  prix     numeric(10,2) NOT NULL,
  marchand text NOT NULL,
  PRIMARY KEY (site, produit, jour)
);

-- E-mails partis (sans l'adresse) : confirmation, alerte prix, offre flash. Pour le tableau de bord et le « une fois ».
CREATE TABLE IF NOT EXISTS alertes.envois (
  id          bigserial PRIMARY KEY,
  ts          timestamptz NOT NULL DEFAULT now(),
  site        text NOT NULL,
  type        text NOT NULL,
  outil       text NOT NULL,
  cible       text NOT NULL,
  abonnement  bigint
);
CREATE INDEX IF NOT EXISTS envois_site_ts_idx ON alertes.envois (site, ts);
