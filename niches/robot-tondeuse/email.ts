/**
 * E-mails de Quel Robot Tondeuse : liste Brevo n° 6 « Quel Robot Tondeuse » (compte partagé avec Toutou Gourmet),
 * domaine quel-robot-tondeuse.com authentifié chez Brevo (propriétaire, 15/11/2026).
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Quel Robot Tondeuse',
  adresse: 'bonjour@quel-robot-tondeuse.com',
  listeBrevo: 6,
  lettre: 'la lettre du jardin',
  rythme: 'une fois par mois au plus',
  produit: 'robot',
  produits: 'robots',
  genre: 'm',
  // Couleurs du design V2 (app/v2.css, .v2) : bandeau mousse (l'icône du site, vert très sombre, s'y détache), encre,
  // papier, blanc cassé, filet, cuivre du bouton, mousse pour la baisse.
  habillage: { bandeau: '#2F6B3C', bandeauTexte: '#FFFEFB', fond: '#F7F3EA', carte: '#FFFEFB', texte: '#12211B', doux: '#56655B', ligne: '#DDD5C3', bouton: '#C44F23', boutonTexte: '#FFFEFB', baisse: '#2F6B3C', titre: 'Arial, Helvetica, sans-serif' },
}
