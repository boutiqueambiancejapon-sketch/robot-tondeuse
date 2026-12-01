/**
 * Menu et pied de page de Quel Robot Aspirateur (provisoire, en attente de la maquette de l'agent 7).
 * Seulement des pages que le gabarit commun sert déjà : classement et collections à 4 modèles ou plus.
 */
import type { LienMenu, MenuGroup, PiedDePage } from '../types'

export const MENU_V2: MenuGroup[] = [
  {
    title: 'Choisir',
    links: [
      { href: '/meilleur-robots-aspirateurs', label: 'Le classement' },
      { href: '/robots-aspirateurs/eau-chaude', label: 'Serpillière lavée à l’eau chaude' },
      { href: '/robots-aspirateurs/moins-de-500-euros', label: 'Moins de 500 €' },
      { href: '/robots-aspirateurs/extra-plats', label: 'Passe sous le canapé' },
      { href: '/robots-aspirateurs/seuils-2-cm', label: 'Franchit les seuils' },
    ],
  },
]

export const FOOTER_V2: LienMenu[] = [
  { href: '/meilleur-robots-aspirateurs', label: 'Classement' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
]

/** Pas de mascotte tant que l'agent 7 ne l'a pas dessinée : celles de public/images/mascotte sont des robots tondeuses. */
export const PIED_V2: PiedDePage = {
  texte:
    'Nous n’essayons pas les robots. Nos fiches comparent les données publiées par les fabricants, avec la date de lecture. Les liens vers Amazon sont des liens partenaires.',
  mascotte: null,
}
