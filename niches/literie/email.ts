/**
 * E-mails de Quel Matelas. Aucun domaine ni liste Brevo pour l'instant (domaine à acheter par le propriétaire) :
 * adresse et liste à null, donc aucun formulaire affiché et aucun envoi.
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Quel Matelas',
  adresse: null,
  listeBrevo: null,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'matelas',
  produits: 'matelas',
  genre: 'm',
}
