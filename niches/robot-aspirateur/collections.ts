/**
 * Collections des robots aspirateurs laveurs : un critère éliminatoire chacune, tiré des recherches relevées dans
 * tasks/etude-niches-produits.md § 3 (animaux, eau chaude, moins de 500 €, passer sous le canapé, seuils, aspiration).
 * Une page ne s'ouvre qu'à partir de 4 modèles (règle commune).
 */
import type { CollectionDef } from '../types'

export const collections: CollectionDef[] = [
  { id: 'animaux', label: 'Poils d’animaux : 20 000 Pa ou plus', champ: 'aspiration_pa', min: 20000, titre: 'Quel robot aspirateur laveur pour les poils de chien ou de chat ?' },
  { id: 'eau-chaude', label: 'Serpillière lavée à 75 °C ou plus', champ: 'eau_chaude_c', min: 75, titre: 'Quel robot laveur lave sa serpillière à l’eau chaude ?' },
  { id: 'moins-de-500-euros', label: 'Moins de 500 €', champ: 'prix_eur', max: 500, titre: 'Quel robot aspirateur laveur avec station sous 500 € ?' },
  { id: 'extra-plats', label: '9,5 cm de haut ou moins', champ: 'hauteur_mm', max: 95, titre: 'Quel robot aspirateur passe sous un canapé de 10 cm ?' },
  { id: 'seuils-2-cm', label: 'Franchit 2 cm ou plus', champ: 'franchissement_mm', min: 20, titre: 'Quel robot aspirateur franchit les seuils de porte ?' },
  { id: 'aspiration-25000-pa', label: '25 000 Pa ou plus', champ: 'aspiration_pa', min: 25000, titre: 'Quel robot aspirateur aspire à 25 000 Pa ou plus ?' },
]
