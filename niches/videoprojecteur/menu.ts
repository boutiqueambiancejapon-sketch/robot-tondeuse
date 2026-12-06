/**
 * Menu de secours et liens du pied de page de Meilleur Vidéoprojecteur (alias @site-actif/menu). Le gabarit C a son propre
 * en-tête ; son pied (components/gc/Pied.tsx) lit FOOTER_V2, comme le pied commun du moteur.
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
  { href: '/meilleur-videoprojecteur', label: 'Le classement' },
  { href: '/videoprojecteur-4k', label: 'Vidéoprojecteur 4K' },
  { href: '/videoprojecteur-ultra-courte-focale', label: 'Ultra courte focale' },
  { href: '/videoprojecteur-portable', label: 'Portables' },
  { href: '/videoprojecteur-laser', label: 'Laser' },
  { href: '/videoprojecteur-pas-cher', label: 'Moins de 800 €' },
  { href: '/videoprojecteurs-amazon', label: 'Tous les modèles vendus sur Amazon' },
  { href: '/choisir-videoprojecteur', label: 'Bien choisir' },
  { href: '/marques-videoprojecteur', label: 'Toutes les marques' },
  // Affiché seulement s'il y a au moins un guide dans niches/videoprojecteur/articles (components/gc/Pied.tsx).
  { href: '/guides', label: 'Guides' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
]

export const PIED_V2: PiedDePage = {
  texte:
    'Nous n’essayons pas les projecteurs. Les fiches comparent les données publiées par les fabricants, avec la date de lecture. Les liens vers Amazon sont des liens partenaires.',
  mascotte: null,
}
