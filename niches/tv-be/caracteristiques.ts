/**
 * Caractéristiques des téléviseurs de Quelle TV choisir, lues dans le nom des offres du flux Awin (Coolblue BE, Vanden
 * Borre BE) le 13/12/2026 (scripts/tv-be/flux-awin.py). Mesures d'écran calculées depuis la diagonale (16:9).
 * Une valeur non publiée vaut null, jamais 0.
 */
import type { Caracteristique } from '../types'
import { tr } from '@/lib/i18n/langue'

export const caracteristiques: Caracteristique[] = [
  { id: 'serie', label: tr({ fr: 'Série', nl: 'Serie' }) },
  { id: 'taille_po', label: tr({ fr: 'Taille', nl: 'Formaat' }), unite: tr({ fr: 'pouces', nl: 'inch' }) },
  { id: 'diagonale_cm', label: tr({ fr: 'Diagonale', nl: 'Diagonaal' }), unite: 'cm' },
  { id: 'largeur_ecran_cm', label: tr({ fr: 'Largeur de l’image', nl: 'Breedte van het beeld' }), unite: 'cm' },
  { id: 'hauteur_ecran_cm', label: tr({ fr: 'Hauteur de l’image', nl: 'Hoogte van het beeld' }), unite: 'cm' },
  { id: 'techno_txt', label: tr({ fr: 'Technologie d’écran', nl: 'Schermtechnologie' }) },
  { id: 'definition', label: tr({ fr: 'Définition', nl: 'Resolutie' }) },
  // Écrits par Coolblue ou Vanden Borre dans leur description (recette du 13/12) ; absents : ligne masquée.
  { id: 'frequence_hz', label: tr({ fr: 'Fréquence d’image', nl: 'Verversingssnelheid' }), unite: 'Hz' },
  { id: 'hdmi21', label: tr({ fr: 'Prises HDMI 2.1', nl: 'HDMI 2.1-poorten' }) },
  { id: 'luminosite_nits', label: tr({ fr: 'Luminosité annoncée (pic)', nl: 'Opgegeven helderheid (piek)' }), unite: 'nits' },
]
