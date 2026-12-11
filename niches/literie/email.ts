/**
 * E-mails de Quel matelas choisir (quel-matelas-choisir.com). Liste Brevo et domaine d'envoi créés par
 * deploy/lancement/literie/brevo.sh (session principale) : tant que adresse et liste valent null, aucun formulaire
 * affiché et aucun envoi. Ensuite : adresse 'bonjour@quel-matelas-choisir.com' et le numéro de liste donné par le script.
 */
import type { EmailSite } from '../types'

export const email: EmailSite = {
  expediteur: 'Quel matelas choisir',
  adresse: 'bonjour@quel-matelas-choisir.com',
  listeBrevo: 14,
  lettre: null,
  rythme: 'une fois par mois au plus',
  produit: 'matelas',
  produits: 'matelas',
  genre: 'm',
  // Thème « Nuit douce » (niches/literie/theme.css) : bandeau nuit, fond crème, bouton jaune lune, baisse en menthe.
  habillage: { bandeau: '#121C3A', bandeauTexte: '#FFFAF2', fond: '#F6ECDD', carte: '#FFFAF2', texte: '#1B2342', doux: '#545C78', ligne: '#DDD0BB', bouton: '#F2C66D', boutonTexte: '#121C3A', baisse: '#276A55', titre: "Georgia, 'Times New Roman', serif" },
}
