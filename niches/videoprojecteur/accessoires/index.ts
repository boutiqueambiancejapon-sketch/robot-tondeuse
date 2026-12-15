/**
 * Accessoires de Meilleur Vidéoprojecteur (mission du propriétaire du 06/12/2026) : supports d'abord ; lampes,
 * télécommandes et meubles ensuite. Relevé Amazon gardé dans niches/videoprojecteur/amazon.json (clé `accessoires`,
 * écrite chaque nuit par scripts/amazon-niche.mjs). Poids des projecteurs : catalogue.json (fiches officielles).
 */
import type { AccessoiresSite, ReleveAccessoires } from '@/lib/accessoires/types'
import { lireJsonVivant } from '@/lib/donnees-vivantes'
import releve from '../amazon.json'
import { supports } from './supports'

export const accessoires: AccessoiresSite = {
  rubriques: [supports],
  // Lu au rendu (docs/usine/prix-au-rendu.md, lot 2) : le relevé de nuit ne reconstruit plus le site.
  get releve() {
    return (lireJsonVivant('niches/videoprojecteur/amazon.json', releve as unknown) as { accessoires?: ReleveAccessoires }).accessoires ?? null
  },
}
