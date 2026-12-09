/**
 * Quel matelas choisir : site literie FR du moteur produits (décision du propriétaire du 08/12/2026 : « je valide, pas besoin
 * d'analyse, on part à fond »). Matelas et lits, adulte, bébé et enfant. Gabarit C (site de référence
 * meilleur-videoprojecteur.fr), DA « cocooning » (theme.css), mascotte Lolo le loir (components/literie/Dodo.tsx).
 * Domaine quel-matelas-choisir.com, acheté par le propriétaire le 09/12/2026 ; jamais indexé avant son « ouvre ».
 */
import type { NicheConfig } from '../types'

export const site: NicheConfig = {
  siteName: 'Quel matelas choisir',
  domain: 'quel-matelas-choisir.com',
  tagline: 'Matelas et lits comparés sur une échelle de fermeté commune, pour adultes, bébés et enfants.',

  entity: 'matelas',
  entities: 'matelas',
  entityVerb: 'acheter',
  dealWord: 'offres',

  heroPrefix: 'Le bon matelas',
  heroSuffix: 'pour votre dos',
  rotatingWords: ['adulte', 'bébé', 'enfant'],
  subtitle: 'Fermeté, essai, garantie : chiffres des marques, datés.',
  ctaPrimary: { text: 'Voir les matelas', url: '/meilleur-matelas' },
  ctaSecondary: { text: 'Accueil', url: '/' },

  categories: [
    { slug: 'matelas', label: 'Matelas', accent: '#3A4FA8', description: 'Matelas adulte, bébé et enfant' },
    { slug: 'sommiers', label: 'Sommiers', accent: '#2BB38A', description: 'Sommiers à lattes, tapissiers, boxsprings' },
    { slug: 'lits', label: 'Lits', accent: '#C2410C', description: 'Lits adulte, bébé et enfant' },
  ],

  quiz: { enabled: false, question: '', criteria: [] },
  comparator: { enabled: false, criteria: [] },
  simulator: { enabled: false, title: '', description: '' },

  // Valeurs reprises dans theme.css (seule source des couleurs affichées).
  palette: {
    accent1: '#C2410C',
    accent2: '#FFD36E',
    accent3: '#1E2148',
    accent4: '#2BB38A',
    accent5: '#8DB4F5',
    bgPrimary: '#FFFFFF',
    bgSurface: '#FFFFFF',
    bgSurface2: '#EEF1FB',
    textPrimary: '#1E2148',
    textSecondary: '#55597A',
    textMuted: '#55597A',
  },
  fonts: { display: 'Bricolage Grotesque', body: 'Nunito Sans' },

  author: {
    name: 'Auteur du site',
    slug: 'auteur',
    title: 'Fondateur',
    bio: 'Pas de photo ni de vraie bio (règle de l’usine).',
    tone: ['direct', 'rassurant', 'précis'],
    noGo: ['révolutionnaire', 'incroyable'],
    formulations: ['Concrètement,'],
  },

  // Aucun lien Amazon sur ce site pour l'instant (marchands en liens simples par /go/).
  affiliateTag: '',
  defaultStore: 'Tediber',

  defaultLocale: 'fr',
  locales: ['fr'],

  vercelRegion: 'fra1',
  repo: '',
  branch: '',
}
