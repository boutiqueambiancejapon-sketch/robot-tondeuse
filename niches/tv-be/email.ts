/**
 * E-mails de Quelle TV choisir. Liste Brevo et domaine d'envoi pas encore créés (brevo.sh de lancer-site.sh, session
 * principale) : tant que adresse et liste valent null, aucun formulaire d'alerte n'envoie quoi que ce soit.
 */
import type { EmailSite } from '../types'
import { tr } from '@/lib/i18n/langue'

export const email: EmailSite = {
  expediteur: tr({ fr: 'Quelle TV choisir', nl: 'Welke tv kiezen' }),
  adresse: null,
  listeBrevo: null,
  lettre: null,
  rythme: tr({ fr: 'une fois par mois au plus', nl: 'hoogstens één keer per maand' }),
  produit: 'TV',
  produits: 'TV',
  genre: 'f',
  // Thème DA B (niches/tv-be/theme.css) : bandeau ardoise, fond gris clair, bouton jaune mètre, baisse en vert.
  habillage: { bandeau: '#1D2630', bandeauTexte: '#FFFFFF', fond: '#EEF1F4', carte: '#FFFFFF', texte: '#1D2630', doux: '#46525F', ligne: '#C9D1D9', bouton: '#F6C445', boutonTexte: '#1D2630', baisse: '#1F7A4D', titre: "'Helvetica Neue', Arial, sans-serif" },
}
