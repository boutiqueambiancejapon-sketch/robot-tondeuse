/** E-mails du site modèle : jamais en ligne, aucune liste, aucun envoi. */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Site modèle',
  adresse: null,
  listeBrevo: null,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'produit',
  produits: 'produits',
  genre: 'm',
}
