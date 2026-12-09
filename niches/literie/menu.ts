/**
 * Menu de secours et liens du pied de page de Quel matelas choisir (alias @site-actif/menu) : seulement des pages servies.
 */
import type { LienMenu, MenuGroup, PiedDePage } from '../types'

export const MENU_V2: MenuGroup[] = [
  {
    title: 'Choisir',
    links: [
      { href: '/meilleur-matelas', label: 'Tous les matelas' },
      { href: '/choisir-matelas', label: 'Bien choisir' },
    ],
  },
]

export const FOOTER_V2: LienMenu[] = [
  { href: '/meilleur-matelas', label: 'Tous les matelas' },
  { href: '/matelas-140x190', label: 'Matelas 140x190' },
  { href: '/matelas-160x200', label: 'Matelas 160x200' },
  { href: '/sommier', label: 'Sommiers' },
  { href: '/matelas-bebe', label: 'Matelas bébé' },
  { href: '/matelas-enfant', label: 'Matelas enfant' },
  { href: '/lit-enfant', label: 'Lits enfant' },
  { href: '/choisir-matelas', label: 'Bien choisir' },
  { href: '/marques-matelas', label: 'Marques et marchands' },
  { href: '/guides', label: 'Guides' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
]

export const PIED_V2: PiedDePage = {
  texte: 'Nous n’essayons pas les matelas. Les fiches comparent les données publiées par les marques, avec la date de lecture.',
  mascotte: null,
}
