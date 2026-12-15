/**
 * Accessoires de Quel Robot Tondeuse (mission du propriétaire du 06/12/2026) : abris et garages. Relevé Amazon gardé
 * dans content/offres/photos-amazon.json (clé `accessoires`, écrite chaque nuit par scripts/photos-amazon.mjs).
 */
import type { AccessoiresSite, MesuresPubliees, ReleveAccessoires } from '@/lib/accessoires/types'
import { photosAmazonQrt } from '@/lib/releves-qrt'
import { abris } from './abris'
import mesures from './mesures.json'

export const accessoires: AccessoiresSite = {
  rubriques: [abris],
  // Lu au rendu (lib/releves-qrt.ts) : le relevé du soir arrive sans reconstruction.
  get releve() {
    return (photosAmazonQrt() as { accessoires?: ReleveAccessoires }).accessoires ?? null
  },
  mesures: mesures as MesuresPubliees,
}
