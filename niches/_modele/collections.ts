/** Collections d'exemple : un critère chacune (≥ 4 modèles pour ouvrir une page, règle commune). */
import type { CollectionDef } from '../types'

export const collections: CollectionDef[] = [
  { id: 'legers', label: 'Moins de 5 kg', champ: 'poids_kg', max: 5, titre: 'Quel produit de moins de 5 kg choisir ?' },
  { id: 'autonomes', label: '45 min d’autonomie ou plus', champ: 'autonomie_min', min: 45, titre: 'Quel produit tient 45 minutes ou plus ?' },
]
