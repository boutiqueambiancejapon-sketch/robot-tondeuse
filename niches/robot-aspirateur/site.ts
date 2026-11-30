/**
 * Quel Robot Aspirateur : identité provisoire. Domaine à acheter par le propriétaire (quel-robot-aspirateur.fr et .com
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
  ctaPrimary: { text: 'Voir le classement', url: '/meilleur-robots-aspirateurs' },
  ctaSecondary: { text: 'Accueil', url: '/' },

  categories: [{ slug: 'robots-aspirateurs', label: 'Robots aspirateurs laveurs', accent: '#2f5bd3', description: 'Robots qui aspirent et lavent, avec ou sans station' }],

  quiz: { enabled: false, question: '', criteria: [] },
  comparator: { enabled: false, criteria: [] },
  simulator: { enabled: false, title: '', description: '' },

  // Valeurs reprises dans theme.css (seule source des couleurs affichées).
  palette: {
    accent1: '#2f5bd3',
    accent2: '#3d5a80',
    accent3: '#1b2430',
    accent4: '#4a74e8',
    accent5: '#9fb3c8',
    bgPrimary: '#f4f6f9',
    bgSurface: '#ffffff',
    bgSurface2: '#e9edf3',
    textPrimary: '#1b2430',
    textSecondary: '#3c4656',
    textMuted: '#5f6b7a',
  },
  fonts: { display: 'Schibsted Grotesk', body: 'Hanken Grotesk' },

  author: {
    name: 'Auteur du site',
    slug: 'auteur',
    title: 'Fondateur',
    bio: 'Présentation à écrire avec la maquette (pas de photo ni de vraie bio, règle de l’usine).',
    tone: ['direct', 'précis'],
    noGo: ['révolutionnaire', 'incroyable'],
    formulations: ['Concrètement,'],
  },

  affiliateTag: '',
  defaultStore: 'Amazon',

  defaultLocale: 'fr',
  locales: ['fr'],

  vercelRegion: 'fra1',
  repo: '',
  branch: '',
}
