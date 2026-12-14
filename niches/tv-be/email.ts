/**
 * E-mails de Quelle TV choisir : un expéditeur et une liste Brevo par langue (listes 15 FR et 16 NL, créées le 13/12/2026).
 * Domaines à authentifier chez Brevo par la session principale (deploy/lancement/tv-be/brevo.sh, enregistrements DNS) ;
 * le script de démarrage n'ouvre l'envoi (ALERTES_ENVOI=1) qu'une fois le domaine de la langue authentifié.
 */
import type { EmailSite } from '../types'
import { tr } from '@/lib/i18n/langue'

export const email: EmailSite = {
  expediteur: tr({ fr: 'Quelle TV choisir', nl: 'Welke tv kiezen' }),
  adresse: tr({ fr: 'bonjour@quelle-tv-choisir.be', nl: 'hallo@welke-tv-kiezen.be' }),
  listeBrevo: tr({ fr: 15, nl: 16 }),
  lettre: null,
  rythme: tr({ fr: 'une fois par mois au plus', nl: 'hoogstens één keer per maand' }),
  produit: 'TV',
  produits: 'TV',
  genre: 'f',
  // Thème DA B (niches/tv-be/theme.css) : bandeau ardoise, fond gris clair, bouton jaune mètre, baisse en vert.
  habillage: { bandeau: '#1D2630', bandeauTexte: '#FFFFFF', fond: '#EEF1F4', carte: '#FFFFFF', texte: '#1D2630', doux: '#46525F', ligne: '#C9D1D9', bouton: '#F6C445', boutonTexte: '#1D2630', baisse: '#1F7A4D', titre: "'Helvetica Neue', Arial, sans-serif" },
}
