/**
 * Quel matelas choisir : site literie FR du moteur produits (décision du propriétaire du 08/12/2026). Gabarit C, comme le site
 * de référence. Prix : relevé des pages publiques des marchands (catalogue.json, scripts/literie/convertir-catalogue.py),
 * affichés avec leur date ; boutons par /go/ selon la table des marchands (marchands.ts). Jamais indexé avant
 * l'ouverture (accord écrit du propriétaire, scripts/usine/lancer-site.sh --ouvrir).
 */
import { lireJsonVivant } from '@/lib/donnees-vivantes'
import type { FichesSite, ProduitCatalogue, SiteNiche } from '../types'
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

/**
 * Prix lus au rendu (lot 2, 15/12/2026, docs/usine/prix-au-rendu.md) : catalogue.json, réécrit chaque nuit par le flux
 * Mon Lit Cabane, est relu sur le disque de la version en ligne ; le relevé ne reconstruit plus le site. Les adresses
 * restent celles de la construction : seuls les modèles présents à la construction sont servis (un lit nouveau dans le
 * flux attend la prochaine construction de code ; un lit retiré sort des listes, sa fiche répond 404 à sa régénération).
 */
const IDS_CONSTRUCTION = new Set((brut as ProduitCatalogue[]).map((p) => p.id))
let memo: { b: unknown; fiches: FichesSite } | null = null

export function fichesLiterie(): FichesSite {
  const b = lireJsonVivant('niches/literie/catalogue.json', brut as unknown)
  if (memo && memo.b === b) return memo.fiches
  // Lits : champs `lit_*` du barème des lits (niches/literie/lits.ts) et sources des normes sur les fiches concernées.
  const servis = (b as ProduitCatalogue[]).filter((p) => IDS_CONSTRUCTION.has(p.id))
  const catalogue: ProduitCatalogue[] = preparerLits(servis).map((p) => ({ ...p, offres: (p.offres ?? []).map((o) => ({ ...o, url: lienMarchand(o.marchand, o.url) })) }))
  const fiches: FichesSite = { catalogue, caracteristiques, bareme, collections }
  memo = { b, fiches }
  return fiches
}

export const literie: SiteNiche = {
  id: 'literie',
  site,
  indexable: true,
  partenaires,
  email,
  // Getter : chaque lecture rend les fiches du dernier relevé (même objet tant qu'il ne change pas).
  get fiches() {
    return fichesLiterie()
  },
  gabaritC,
}
