/**
 * Quel Robot Aspirateur : identité validée le 29/11/2026 (direction A, mascotte Zou ; couleurs dans theme.css). Domaine à acheter par le propriétaire (quel-robot-aspirateur.fr et .com
 * semblaient libres le 28/11/2026, tasks/etude-niches-produits.md § 3). Couleurs et polices : maquette de l'agent 7.
 * Étiquette Amazon à créer dans le compte Partenaires du propriétaire avant l'ouverture.
 */
import type { NicheConfig } from '../types'

export const site: NicheConfig = {
  siteName: 'Quel Robot Aspirateur',
  domain: 'quel-robot-aspirateur.fr',
  tagline: 'Robots aspirateurs laveurs comparés sur les fiches des marques.',

  entity: 'robot',
  entities: 'robots',
  entityVerb: 'acheter',
  dealWord: 'bons plans',

  heroPrefix: 'Le bon robot laveur',
  heroSuffix: 'pour vos sols',
  rotatingWords: ['carrelage', 'parquet', 'tapis'],
  subtitle: 'Aspiration, station, serpillière, seuils et bruit : chiffres des marques, datés.',
  ctaPrimary: { text: 'Voir le classement', url: '/meilleur-robot-aspirateur' },
  ctaSecondary: { text: 'Accueil', url: '/' },

  categories: [{ slug: 'robots-aspirateurs', label: 'Robots aspirateurs laveurs', accent: '#FF6A2B', description: 'Robots qui aspirent et lavent, avec ou sans station' }],

  quiz: { enabled: false, question: '', criteria: [] },
  comparator: { enabled: false, criteria: [] },
  simulator: { enabled: false, title: '', description: '' },

  // Valeurs reprises dans theme.css (seule source des couleurs affichées).
  palette: {
    accent1: '#FF6A2B',
    accent2: '#E0531A',
    accent3: '#0C1B2E',
    accent4: '#C9DEF2',
    accent5: '#CDEDE1',
    bgPrimary: '#EEF3F8',
    bgSurface: '#FFFFFF',
    bgSurface2: '#D8E1EB',
    textPrimary: '#0C1B2E',
    textSecondary: '#4A5B70',
    textMuted: '#7C8BA0',
  },
  fonts: { display: 'Sora', body: 'Sora' },

  author: {
    name: 'Auteur du site',
    slug: 'auteur',
    title: 'Fondateur',
    bio: 'Présentation à écrire avec la maquette (pas de photo ni de vraie bio, règle de l’usine).',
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
