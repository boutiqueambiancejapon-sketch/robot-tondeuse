/**
 * Menu et pied de page de secours de Meilleur Vidéoprojecteur (alias @site-actif/menu). Le gabarit C a son propre
 * en-tête (niches/videoprojecteur/gabarit-c.ts) : ces listes ne servent qu'aux anciens composants communs.
 */
import type { LienMenu, MenuGroup, PiedDePage } from '../types'

export const MENU_V2: MenuGroup[] = [
  {
    title: 'Choisir',
    links: [
      { href: '/meilleur-videoprojecteur', label: 'Le classement' },
      { href: '/choisir-videoprojecteur', label: 'Bien choisir' },
    ],
  },
]

export const FOOTER_V2: LienMenu[] = [
  { href: '/meilleur-videoprojecteur', label: 'Classement' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
]

export const PIED_V2: PiedDePage = {
  texte:
    'Nous n’essayons pas les projecteurs. Les fiches comparent les données publiées par les fabricants, avec la date de lecture. Les liens vers Amazon sont des liens partenaires.',
  mascotte: null,
}
