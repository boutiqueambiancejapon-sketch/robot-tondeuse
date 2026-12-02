/**
 * Caractéristiques publiées des vidéoprojecteurs, dans l'ordre du tableau de la fiche. Valeurs relevées sur les fiches
 * officielles des fabricants (sources datées dans catalogue.json). Une valeur non publiée vaut null, jamais 0.
 * Champs lus par le calcul sans ligne au tableau : ratio_min et ratio_max (rapport de projection), definition_px
 * (pixels affichés en largeur : 3 840 en 4K, décalage de pixels compris, 1 920 en 1080p). `prix_eur` vient du relevé Amazon.
 */
import type { Caracteristique } from '../types'

export const caracteristiques: Caracteristique[] = [
  { id: 'type', label: 'Type' },
  { id: 'source_lumiere', label: 'Source de lumière' },
  { id: 'lumens', label: 'Luminosité', unite: 'lumens' },
  { id: 'lumens_norme', label: 'Norme de la luminosité' },
  { id: 'lumens_sans_norme', label: 'Luminosité annoncée sans norme', unite: 'lumens' },
  { id: 'definition', label: 'Définition' },
  { id: 'ratio', label: 'Rapport de projection' },
  { id: 'image_min_po', label: 'Image la plus petite', unite: 'pouces' },
  { id: 'image_max_po', label: 'Image la plus grande', unite: 'pouces' },
  { id: 'zoom_optique', label: 'Zoom optique' },
  { id: 'latence_ms', label: 'Latence en jeu', unite: 'ms' },
  { id: 'latence_detail', label: 'Latence, détail publié' },
  { id: 'son_w', label: 'Haut-parleurs', unite: 'W' },
  { id: 'bruit_db', label: 'Bruit', unite: 'dB' },
  { id: 'fixation_plafond', label: 'Fixation au plafond' },
  { id: 'batterie', label: 'Batterie' },
  { id: 'systeme', label: 'Système' },
  { id: 'poids_kg', label: 'Poids', unite: 'kg' },
  { id: 'prix_eur', label: 'Prix', unite: '€' },
]
