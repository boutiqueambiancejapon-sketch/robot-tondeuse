/**
 * E-mails de Quel Robot Aspirateur. Domaine quel-robot-aspirateur.fr pas encore actif ni authentifié chez Brevo, liste
 * pas encore créée : adresse et liste à null, donc aucun formulaire affiché et aucun envoi possible.
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Quel Robot Aspirateur',
  adresse: null,
  listeBrevo: null,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'robot',
  produits: 'robots',
  genre: 'm',
}
