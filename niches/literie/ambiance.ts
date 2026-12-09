/**
 * Photos d'ambiance de Quel matelas choisir (DA finale validée le 08/12/2026) : Unsplash, licence Unsplash (ni Premium ni Plus),
 * vérifiées le 08/12/2026 par l'agent design (~/tools/literie-da/final.py). Jamais présentées comme des clients ni des
 * témoignages ; aucune ne montre un produit d'un marchand. Fichiers dans public/images/literie/ambiance (webp 1 200 px).
 */
import type { PhotoAmbiance } from '@/components/gc/Ambiance'

export type Ambiance = PhotoAmbiance

const a = (nom: string, alt: string, auteur: string, hauteur = 800): Ambiance => ({ src: `/images/literie/ambiance/${nom}.webp`, alt, auteur, largeur: 1200, hauteur })

export const AMBIANCE = {
  couple: a('couple', 'Couple endormi dans un grand lit blanc', 'Vitaly Gariev', 675),
  cote: a('cote', 'Femme endormie sur le côté sous une couette', 'Greg Pappas'),
  matin: a('matin', 'Lit défait dans une chambre au soleil du matin', 'MChe Lee'),
  lampe: a('lampe', 'Lampe de chevet allumée près d’une couette', 'Shahraiz Tabassam'),
  chambre: a('chambre', 'Chambre d’adulte avec deux lampes de chevet', 'Francesca Tosolini'),
  litLivre: a('lit-livre', 'Personne qui lit au lit, le soir, près d’une lampe', 'Annie Spratt'),
  tasse: a('tasse', 'Tasse et livre posés sur un lit', 'Galina Kondratenko'),
  histoire: a('histoire', 'Une mère lit une histoire à sa fille, au lit', 'Vitaly Gariev', 675),
  bebeLit: a('bebe-lit', 'Bébé endormi dans un lit à barreaux', 'Toa Heftiba'),
  bebeDort: a('bebe-dort', 'Bébé endormi dans son lit', 'Toa Heftiba'),
  nursery: a('nursery', 'Chambre de bébé avec lit à barreaux et fauteuil', 'Franco Debartolo'),
  enfant: a('enfant', 'Enfant endormi sous un plaid rayé', 'Richard Stachmann'),
  enfant2: a('enfant2', 'Petite fille endormie sous une couverture', 'Richard Stachmann'),
  superpose: a('superpose', 'Chambre d’enfant claire avec lits superposés', 'Alex Tyson'),
  ours: a('ours', 'Ours en peluche sur un lit près de la fenêtre', 'Daria Shevtsova', 799),
} satisfies Record<string, Ambiance>
