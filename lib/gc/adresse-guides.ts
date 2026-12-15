/**
 * Premier segment des adresses du blog : /guides et /guides/<slug> ; /gidsen sur un site néerlandais (Welke tv kiezen,
 * 15/12/2026). Fichier sans dépendance : lu par l'en-tête, le pied et les thèmes sans charger la lecture des MDX.
 */
const nl = process.env.NEXT_PUBLIC_LANGUE === 'nl'
export const GUIDES = nl ? 'gidsen' : 'guides'
/** Nom de la rubrique dans le fil d'Ariane, le menu et le pied de page. */
export const NOM_GUIDES = nl ? 'Gidsen' : 'Guides'
