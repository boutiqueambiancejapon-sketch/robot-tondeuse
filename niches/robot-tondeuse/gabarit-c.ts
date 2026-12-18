/**
 * Quel Robot Tondeuse en gabarit C (PRÉVERSION, mission du propriétaire du 18/12/2026, tasks/gabarit-c-qrt.md).
 * Actif par défaut depuis le 18/12/2026 (accord du propriétaire) ; NEXT_PUBLIC_QRT_GC=0 le coupe (niches/robot-tondeuse/index.ts).
 * Règle de la mission : aucune adresse indexée ne change. Chaque adresse du gabarit C pointe donc sur une page qui
 * existe déjà (classement, « Bien choisir », marques) ; les pages que le gabarit C créerait en plus ne sont pas servies
 * sur QRT (ADRESSES_C_QRT, components/gc/qrt.ts).
 */
import type { SiteC } from '@/lib/gc/types'
import { PIED_V2 } from './menu'
import { profilQrt } from './profil-c'
import { gammesPubliees } from '@/lib/avis-base'

const TITRE_ACCUEIL = 'Le guide indépendant pour bien choisir votre robot tondeuse.'

export const gabaritCQrt: SiteC = {
  metasAuto: false,
  logo: ['Quel ', 'Robot', ' Tondeuse'],
  nav: [
    { href: '/meilleur-robot-tondeuse-2026', label: 'Classement' },
    { href: '/comparatifs', label: 'Comparatifs' },
    { href: '/marques', label: 'Marques' },
    { href: '/quiz', label: 'Le quiz' },
    { href: '/deals', label: 'Bons plans' },
  ],
  pied: {
    liens: [
      { href: '/meilleur-robot-tondeuse-2026', label: 'Classement' },
      { href: '/comment-choisir-robot-tondeuse', label: 'Bien choisir' },
      { href: '/blog', label: 'Guides' },
      { href: '/calendrier-du-gazon', label: 'Calendrier du gazon' },
      { href: '/code-promo', label: 'Codes promo' },
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/confidentialite', label: 'Confidentialité' },
    ],
    texte: PIED_V2.texte,
  },
  accueil: {
    titreFixe: TITRE_ACCUEIL,
    title: TITRE_ACCUEIL,
    description: TITRE_ACCUEIL,
    titre: 'Quel robot pour votre pelouse ?',
    texte: 'Comparatifs, avis et guides pour choisir un robot tondeuse selon la surface, la pente et le guidage de votre jardin, chiffres tirés des fiches officielles.',
    classementTitre: 'Les mieux notés, au prix du jour',
  },
  produit: ['robot tondeuse', 'robots tondeuses'],
  // Gammes publiées (data/avis-lots.json) : le choix « Même gamme » de la fiche montre les autres versions.
  gammes: gammesPubliees().map((g) => g.ids),
  classement: {
    slug: 'meilleur-robot-tondeuse-2026',
    titre: 'Quel est le meilleur robot tondeuse ?',
    description: 'Chaque robot noté sur 10 d’après sa fiche officielle : guidage, prix pour 100 m², pente, bruit et connexion.',
    intro: 'La note vient des fiches officielles : guidage, prix public pour 100 m², pente, bruit et connexion. Un critère non publié ne compte ni pour ni contre.',
  },
  usages: [],
  reculs: [],
  guide: {
    slug: 'comment-choisir-robot-tondeuse',
    titre: 'Comment choisir un robot tondeuse ?',
    description: 'Surface, pente, guidage, bruit et budget : les critères qui comptent pour choisir un robot tondeuse.',
    intro: 'Surface, pente, guidage, bruit et budget : les critères qui comptent.',
    sections: [],
  },
  marques: [],
  prefixeMarque: '/robot-tondeuse-',
  indexMarques: { slug: 'marques', titre: 'Marques de robots tondeuses', description: 'Les marques de robots tondeuses comparées.', intro: '' },
  autres: { slug: 'autres-robots-tondeuses', titre: '', description: '', intro: '' },
  noteMethode: 'Note sur 10 d’après la fiche officielle : guidage, prix pour 100 m², pente, bruit et connexion.',
  profil: profilQrt,
}
