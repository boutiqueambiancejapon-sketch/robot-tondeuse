/**
 * Caractéristiques publiées des robots aspirateurs laveurs, dans l'ordre du tableau de la fiche.
 * Valeurs relevées sur les fiches officielles françaises des marques (sources datées dans catalogue.json).
 * Une valeur non publiée vaut null, jamais 0. `prix_eur` est recopié depuis le prix daté du produit (index.ts).
 */
import type { Caracteristique } from '../types'

export const caracteristiques: Caracteristique[] = [
  { id: 'aspiration_pa', label: 'Aspiration', unite: 'Pa' },
  { id: 'autonomie_min', label: 'Autonomie', unite: 'min' },
  { id: 'station', label: 'Station' },
  { id: 'eau_chaude_c', label: 'Lavage de la serpillière à l’eau chaude', unite: '°C' },
  { id: 'sechage_c', label: 'Séchage à l’air chaud', unite: '°C' },
  { id: 'serpillere', label: 'Serpillière' },
  { id: 'relevage_mm', label: 'Serpillière relevée sur les tapis', unite: 'mm' },
  { id: 'franchissement_mm', label: 'Seuil franchi', unite: 'mm' },
  { id: 'hauteur_mm', label: 'Hauteur du robot', unite: 'mm' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'bruit_db', label: 'Bruit', unite: 'dB' },
  { id: 'eau_propre_l', label: 'Réservoir d’eau propre de la station', unite: 'L' },
  { id: 'eau_sale_l', label: 'Réservoir d’eau sale de la station', unite: 'L' },
  { id: 'prix_eur', label: 'Prix', unite: '€' },
]
