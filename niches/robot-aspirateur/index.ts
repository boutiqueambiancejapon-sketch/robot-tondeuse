/**
 * Quel Robot Aspirateur, 2e site du moteur (choix du propriétaire, 29/11/2026 : robots aspirateurs laveurs, Amazon seulement).
 * Jamais indexé tant que la maquette n'est pas validée et que le domaine n'est pas acheté.
 * Le prix daté du produit est recopié en caractéristique `prix_eur` : le barème et le radar ne lisent que les caractéristiques.
 */
import type { ProduitCatalogue, SiteNiche } from '../types'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import brut from './catalogue.json'
import { collections } from './collections'
import { partenaires } from './partenaires'
import { site } from './site'

const catalogue: ProduitCatalogue[] = (brut as ProduitCatalogue[]).map((p) => ({
  ...p,
  caracteristiques: { ...p.caracteristiques, prix_eur: p.prix_eur },
}))

export const robotAspirateur: SiteNiche = {
  id: 'robot-aspirateur',
  site,
  indexable: false,
  partenaires,
  fiches: { catalogue, caracteristiques, bareme, collections },
}
