/**
 * Caractéristiques publiées des écrans de projection (rubrique « Écrans et toiles », propriétaire 06/12/2026), relevées
 * sur les fiches officielles le 06/12/2026 (sources datées dans catalogue.json). Une valeur non publiée vaut null.
 * Champs calculés sans ligne au tableau : anti_lumiere (1 si la toile rejette la lumière ambiante), motorise (1 si
 * l'écran se déroule par moteur). `prix_public_eur` : prix affiché par la marque le jour de lecture, pas une offre.
 */
import type { Caracteristique } from '../../types'

export const caracteristiquesEcrans: Caracteristique[] = [
  { id: 'type', label: 'Type' },
  { id: 'diagonale_po', label: 'Diagonale', unite: 'pouces' },
  { id: 'format', label: 'Format' },
  { id: 'largeur_image_cm', label: 'Largeur d’image', unite: 'cm' },
  { id: 'hauteur_image_cm', label: 'Hauteur d’image', unite: 'cm' },
  { id: 'gain', label: 'Gain' },
  { id: 'alr', label: 'Anti-lumière ambiante' },
  { id: 'toile', label: 'Toile' },
  { id: 'angle_vision_deg', label: 'Angle de vision', unite: '°' },
  { id: 'telecommande', label: 'Télécommande' },
  { id: 'declencheur_12v', label: 'Déclencheur 12 V' },
  { id: 'exterieur', label: 'Extérieur' },
  { id: 'garantie_ans', label: 'Garantie', unite: 'ans' },
  { id: 'poids_kg', label: 'Poids', unite: 'kg' },
  { id: 'prix_public_eur', label: 'Prix public de la marque', unite: '€' },
]
