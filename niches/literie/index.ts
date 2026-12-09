/**
 * Quel matelas choisir : site literie FR du moteur produits (décision du propriétaire du 08/12/2026). Gabarit C, comme le site
 * de référence. Prix : relevé des pages publiques des marchands (catalogue.json, scripts/literie/convertir-catalogue.py),
 * affichés avec leur date ; boutons par /go/ selon la table des marchands (marchands.ts). Jamais indexé avant
 * l'ouverture (accord écrit du propriétaire, scripts/usine/lancer-site.sh --ouvrir).
 */
import type { ProduitCatalogue, SiteNiche } from '../types'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import brut from './catalogue.json'
import { collections } from './collections'
import { email } from './email'
import { gabaritC } from './gabarit-c'
import { preparerLits } from './lits'
import { lienMarchand } from './marchands'
import { partenaires } from './partenaires'
import { site } from './site'

// Lits : champs `lit_*` du barème des lits (niches/literie/lits.ts) et sources des normes sur les fiches concernées.
const catalogue: ProduitCatalogue[] = preparerLits(brut as ProduitCatalogue[]).map((p) => ({ ...p, offres: (p.offres ?? []).map((o) => ({ ...o, url: lienMarchand(o.marchand, o.url) })) }))

export const literie: SiteNiche = {
  id: 'literie',
  site,
  indexable: false,
  partenaires,
  email,
  fiches: { catalogue, caracteristiques, bareme, collections },
  gabaritC,
}
