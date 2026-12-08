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
}
