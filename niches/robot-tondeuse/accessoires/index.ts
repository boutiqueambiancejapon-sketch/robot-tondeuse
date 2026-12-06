/**
 * Accessoires de Quel Robot Tondeuse (mission du propriétaire du 06/12/2026) : abris et garages. Relevé Amazon gardé
 * dans content/offres/photos-amazon.json (clé `accessoires`, écrite chaque nuit par scripts/photos-amazon.mjs).
 */
import type { AccessoiresSite, MesuresPubliees, ReleveAccessoires } from '@/lib/accessoires/types'
import photos from '../../../content/offres/photos-amazon.json'
import { abris } from './abris'
import mesures from './mesures.json'

export const accessoires: AccessoiresSite = {
  rubriques: [abris],
  releve: ((photos as { accessoires?: ReleveAccessoires }).accessoires ?? null),
  mesures: mesures as MesuresPubliees,
}
