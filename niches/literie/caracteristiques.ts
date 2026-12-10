/**
 * Caractéristiques publiées des matelas et des lits, dans l'ordre du tableau de la fiche. Valeurs relevées sur les fiches
 * des marchands le 08/12/2026 (catalogue.json, sources datées). Une valeur non publiée vaut null, jamais 0.
 * Champs lus par le calcul sans ligne au tableau : famille, public, type_lit, fermete_echelle, certifications_n,
 * densites_publiees, fabrication_fr, retour_gratuit, t_<taille>.
 */
import type { Caracteristique } from '../types'

export const caracteristiques: Caracteristique[] = [
  { id: 'technologie', label: 'Technologie' },
  { id: 'fermete_mot', label: 'Fermeté annoncée' },
  { id: 'fermete_detail', label: 'Fermeté, précision de la marque' },
  { id: 'epaisseur_cm', label: 'Épaisseur', unite: 'cm' },
  { id: 'couches', label: 'Couches' },
  { id: 'densite_max_kg_m3', label: 'Mousse la plus dense', unite: 'kg/m³' },
  { id: 'zones', label: 'Zones de confort' },
  { id: 'dimensions', label: 'Tailles vendues' },
  { id: 'materiaux', label: 'Matériaux' },
  { id: 'hauteur', label: 'Hauteur, barrières' },
  { id: 'age', label: 'Âge conseillé' },
  { id: 'options_lit', label: 'Options, matelas' },
  { id: 'dehoussable', label: 'Déhoussable' },
  { id: 'certifications', label: 'Labels' },
  { id: 'fabrication', label: 'Fabrication' },
  { id: 'essai_nuits', label: 'Essai à domicile', unite: 'nuits' },
  { id: 'garantie_ans', label: 'Garantie', unite: 'ans' },
]
