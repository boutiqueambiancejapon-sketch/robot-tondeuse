/**
 * Meilleur Vidéoprojecteur : 3e site du moteur (étude GO du 02/12/2026, tasks/etude-niche-videoprojecteur.md ; domaine
 * meilleur-videoprojecteur.fr au propriétaire). DA « C » Soirée canapé choisie le 02/12/2026 : couleurs dans theme.css,
 * mascotte Pop (pot de pop-corn, components/gc/Pop.tsx). Amazon seulement. Jamais indexé avant l'ouverture.
 */
import type { NicheConfig } from '../types'

export const site: NicheConfig = {
  siteName: 'Meilleur Vidéoprojecteur',
  domain: 'meilleur-videoprojecteur.fr',
  tagline: 'Vidéoprojecteurs comparés sur les fiches des fabricants, selon votre pièce.',

  entity: 'vidéoprojecteur',
  entities: 'vidéoprojecteurs',
  entityVerb: 'acheter',
  dealWord: 'bons plans',

  heroPrefix: 'Le bon vidéoprojecteur',
  heroSuffix: 'pour votre salon',
  rotatingWords: ['films', 'match', 'jeux'],
  subtitle: 'Recul, lumens, latence : chiffres des fabricants, datés.',
  ctaPrimary: { text: 'Voir le classement', url: '/meilleur-videoprojecteur' },
  ctaSecondary: { text: 'Accueil', url: '/' },

  categories: [{ slug: 'videoprojecteurs', label: 'Vidéoprojecteurs', accent: '#EE4436', description: 'Vidéoprojecteurs de salon, courte focale et portables' }],

  quiz: { enabled: false, question: '', criteria: [] },
  comparator: { enabled: false, criteria: [] },
  simulator: { enabled: false, title: '', description: '' },

  // Valeurs reprises dans theme.css (seule source des couleurs affichées).
  palette: {
    accent1: '#EE4436',
    accent2: '#FFC53D',
    accent3: '#1B1640',
    accent4: '#17B897',
    accent5: '#FF8A72',
    bgPrimary: '#FFFFFF',
    bgSurface: '#FFFFFF',
    bgSurface2: '#EEEDFF',
    textPrimary: '#1B1640',
    textSecondary: '#5C5878',
    textMuted: '#5C5878',
  },
  fonts: { display: 'Dela Gothic One', body: 'DM Sans' },

  author: {
    name: 'Auteur du site',
    slug: 'auteur',
    title: 'Fondateur',
    bio: 'Pas de photo ni de vraie bio (règle de l’usine).',
    tone: ['direct', 'précis'],
    noGo: ['révolutionnaire', 'incroyable'],
    formulations: ['Concrètement,'],
  },

  // Étiquette du compte Partenaires en attendant celle du site (à créer par le propriétaire avant l'ouverture).
  affiliateTag: 'ambiancejap0a-21',
  defaultStore: 'Amazon',

  defaultLocale: 'fr',
  locales: ['fr'],

  vercelRegion: 'fra1',
  repo: '',
  branch: '',
}
