/**
 * E-mails de Meilleur Vidéoprojecteur. Domaine meilleur-videoprojecteur.fr authentifié chez Brevo le 08/12/2026 (DKIM, SPF),
 * expéditeur bonjour@meilleur-videoprojecteur.fr, liste Brevo 13 « Meilleur Vidéoprojecteur ». Envoi réel seulement avec ALERTES_ENVOI=1.
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Meilleur Vidéoprojecteur',
  adresse: 'bonjour@meilleur-videoprojecteur.fr',
  listeBrevo: 13,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'vidéoprojecteur',
  produits: 'vidéoprojecteurs',
  genre: 'm',
  // Thème « Soirée canapé » (niches/videoprojecteur/theme.css) : bandeau nuit, fond lavande, bouton maïs, baisse en menthe.
  habillage: { bandeau: '#1B1640', bandeauTexte: '#FFFFFF', fond: '#EEEDFF', carte: '#FFFFFF', texte: '#1B1640', doux: '#5C5878', ligne: '#E4E2EC', bouton: '#FFC53D', boutonTexte: '#1B1640', baisse: '#0B7A63', titre: 'Arial, Helvetica, sans-serif' },
}
