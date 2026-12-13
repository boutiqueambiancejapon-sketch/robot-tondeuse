/**
 * Quelle TV choisir (Belgique) : premier site bilingue du moteur produits (mission du propriétaire du 13/12/2026).
 * Un seul dossier, deux constructions : NEXT_PUBLIC_LANGUE=fr → quelle-tv-choisir.be, nl → welke-tv-kiezen.be
 * (domaines achetés le 13/12/2026, jamais indexés avant l'accord écrit du propriétaire). Gabarit C, DA B « Le mètre du
 * salon » + mascotte Zap. Prix : flux Awin Coolblue BE et Vanden Borre BE ; Amazon.be en bouton sans prix.
 */
import type { NicheConfig } from '../types'
import { langueActive, tr } from '@/lib/i18n/langue'
import { DOMAINES } from './adresses'

const nl = langueActive() === 'nl'

export const site: NicheConfig = {
  siteName: tr({ fr: 'Quelle TV choisir', nl: 'Welke tv kiezen' }),
  domain: DOMAINES[langueActive()],
  tagline: tr({ fr: 'Le bon téléviseur pour votre pièce et votre budget, au meilleur prix belge du jour.', nl: 'De juiste tv voor uw kamer en uw budget, aan de beste Belgische prijs van vandaag.' }),

  entity: 'TV',
  entities: 'TV',
  entityVerb: tr({ fr: 'acheter', nl: 'kopen' }),
  dealWord: tr({ fr: 'offres', nl: 'aanbiedingen' }),

  heroPrefix: tr({ fr: 'La bonne TV', nl: 'De juiste tv' }),
  heroSuffix: tr({ fr: 'pour votre salon', nl: 'voor uw woonkamer' }),
  rotatingWords: ['OLED', 'QLED', 'Mini-LED'],
  subtitle: tr({ fr: 'Prix Coolblue et Vanden Borre du jour, côte à côte.', nl: 'Prijzen van Coolblue en Vanden Borre van vandaag, naast elkaar.' }),
  ctaPrimary: { text: tr({ fr: 'Voir les TV', nl: 'Bekijk de tv’s' }), url: nl ? '/beste-tv' : '/meilleure-tv' },
  ctaSecondary: { text: tr({ fr: 'Accueil', nl: 'Home' }), url: '/' },

  categories: [{ slug: 'tv', label: tr({ fr: 'Téléviseurs', nl: 'Televisies' }), accent: '#1D2630', description: tr({ fr: 'Téléviseurs vendus en Belgique', nl: 'Televisies verkocht in België' }) }],

  quiz: { enabled: false, question: '', criteria: [] },
  comparator: { enabled: false, criteria: [] },
  simulator: { enabled: false, title: '', description: '' },

  // Valeurs reprises dans theme.css (seule source des couleurs affichées).
  palette: {
    accent1: '#1D2630',
    accent2: '#F6C445',
    accent3: '#4CC9F0',
    accent4: '#3BAA6E',
    accent5: '#FF8FA3',
    bgPrimary: '#EEF1F4',
    bgSurface: '#FFFFFF',
    bgSurface2: '#E3E8ED',
    textPrimary: '#1D2630',
    textSecondary: '#46525F',
    textMuted: '#46525F',
  },
  fonts: { display: 'Space Grotesk', body: 'Inter' },

  author: {
    name: tr({ fr: 'Auteur du site', nl: 'Auteur van de site' }),
    slug: 'auteur',
    title: '',
    bio: 'Pas de photo ni de vraie bio (règle de l’usine).',
    tone: ['direct', 'précis'],
    noGo: ['révolutionnaire', 'incroyable'],
    formulations: [],
  },

  // Amazon.be : bouton « voir le prix » sans prix (liens construits dans niches/tv-be/index.ts).
  affiliateTag: 'cetaniandcie-21',
  defaultStore: 'Coolblue',

  defaultLocale: langueActive(),
  locales: [langueActive()],

  vercelRegion: 'fra1',
  repo: '',
  branch: '',
}
