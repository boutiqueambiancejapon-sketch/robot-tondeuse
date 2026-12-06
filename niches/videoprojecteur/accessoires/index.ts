/**
 * Accessoires de Meilleur Vidéoprojecteur (mission du propriétaire du 06/12/2026) : supports d'abord ; lampes,
 * télécommandes et meubles ensuite. Relevé Amazon gardé dans niches/videoprojecteur/amazon.json (clé `accessoires`,
 * écrite chaque nuit par scripts/amazon-niche.mjs). Poids des projecteurs : catalogue.json (fiches officielles).
 */
import type { AccessoiresSite, ReleveAccessoires } from '@/lib/accessoires/types'
import releve from '../amazon.json'
import { supports } from './supports'

export const accessoires: AccessoiresSite = {
  rubriques: [supports],
  releve: ((releve as { accessoires?: ReleveAccessoires }).accessoires ?? null),
}
