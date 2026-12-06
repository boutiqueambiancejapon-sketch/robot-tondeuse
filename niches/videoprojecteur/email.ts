/**
 * E-mails de Meilleur Vidéoprojecteur. Domaine meilleur-videoprojecteur.fr pas encore authentifié chez Brevo, liste pas
 * encore créée : adresse et liste à null, donc aucun formulaire affiché et aucun envoi possible.
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Meilleur Vidéoprojecteur',
  adresse: null,
  listeBrevo: null,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'vidéoprojecteur',
  produits: 'vidéoprojecteurs',
  genre: 'm',
}
