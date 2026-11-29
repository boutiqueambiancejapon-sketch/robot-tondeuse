/** Menu et pied de page du site modèle : seulement des pages que le modèle sert (aucun lien vers une page vide). */
import type { LienMenu, MenuGroup } from '../types'

export const MENU_V2: MenuGroup[] = [
  {
    title: 'Choisir',
    links: [
      { href: '/meilleur-produits', label: 'Le classement' },
      { href: '/produits/legers', label: 'Moins de 5 kg' },
      { href: '/produits/autonomes', label: '45 min d’autonomie ou plus' },
    ],
  },
]

export const FOOTER_V2: LienMenu[] = [
  { href: '/meilleur-produits', label: 'Classement' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
]
