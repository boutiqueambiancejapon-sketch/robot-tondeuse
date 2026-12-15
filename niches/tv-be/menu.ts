/**
 * Menu de secours et liens du pied de page de Quelle TV choisir (alias @site-actif/menu) : seulement des pages servies,
 * dans la langue de la construction (NEXT_PUBLIC_LANGUE).
 */
import type { LienMenu, MenuGroup, PiedDePage } from '../types'
import { langueActive } from '@/lib/i18n/langue'

const nl = langueActive() === 'nl'

export const MENU_V2: MenuGroup[] = [
  {
    title: nl ? 'Kiezen' : 'Choisir',
    links: nl
      ? [{ href: '/beste-tv', label: 'Alle tv’s' }, { href: '/welke-tv-kopen', label: 'Goed kiezen' }, { href: '/gidsen', label: 'Gidsen' }]
      : [{ href: '/meilleure-tv', label: 'Toutes les TV' }, { href: '/quelle-tv-choisir', label: 'Bien choisir' }, { href: '/guides', label: 'Guides' }],
  },
]

export const FOOTER_V2: LienMenu[] = nl
  ? [
      { href: '/beste-tv', label: 'Alle tv’s' },
      { href: '/oled-tv', label: 'OLED-tv' },
      { href: '/tv-55-inch', label: 'Tv 55 inch' },
      { href: '/tv-65-inch', label: 'Tv 65 inch' },
      { href: '/welke-tv-kopen', label: 'Goed kiezen' },
      { href: '/gidsen', label: 'Gidsen' },
      { href: '/wettelijke-vermeldingen', label: 'Wettelijke vermeldingen' },
      { href: '/privacybeleid', label: 'Privacy' },
    ]
  : [
      { href: '/meilleure-tv', label: 'Toutes les TV' },
      { href: '/tv-oled', label: 'TV OLED' },
      { href: '/tv-55-pouces', label: 'TV 55 pouces' },
      { href: '/tv-65-pouces', label: 'TV 65 pouces' },
      { href: '/quelle-tv-choisir', label: 'Bien choisir' },
      { href: '/guides', label: 'Guides' },
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/confidentialite', label: 'Confidentialité' },
    ]

export const PIED_V2: PiedDePage = {
  texte: nl
    ? 'De site probeert de tv’s niet zelf uit. De productpagina’s vergelijken de gegevens en prijzen van de winkels, met de datum.'
    : 'Le site n’essaie pas les téléviseurs. Les fiches comparent les données et les prix des enseignes, avec leur date.',
  mascotte: null,
}
