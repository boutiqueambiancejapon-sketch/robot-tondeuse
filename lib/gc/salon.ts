/**
 * lib/gc/salon.ts — « test du salon » : taille d'image d'un projecteur à une distance donnée, avec le rapport de
 * projection publié (largeur = distance ÷ rapport). Fonctions pures, servies aussi dans le navigateur.
 * Le zoom optique donne une plage (rapport mini → image la plus grande). L'image est bornée par les tailles publiées.
 * Règle de lumière du site (publique) : lumens visés = lumens par m² d'image selon la pièce, arrondis à la centaine, 500 au moins.
 */
export type ValeursSalon = {
  ratio_min: number | null
  ratio_max: number | null
  image_min_po: number | null
  image_max_po: number | null
  lumens: number | null
  latence_ms: number | null
  definition_px: number | null
  fixation_plafond: string | null
}

export type Image = { largeur: number; pouces: number }
export type ResultatImage = { statut: 'ok'; image: Image } | { statut: 'loin' | 'pres' | 'inconnu' }

const DIAG = Math.hypot(16, 9)
/** Largeur (m) d'une image 16:9 de `po` pouces de diagonale. */
export const largeurDe = (po: number) => (po * 0.0254 * 16) / DIAG
/** Diagonale arrondie (pouces) d'une image 16:9 de `l` mètres de large. */
export const poucesDe = (l: number) => Math.round((l * DIAG) / 16 / 0.0254)

/** Ultra courte focale : rapport de projection de 0,4:1 ou moins au plus grand angle (posé contre le mur). */
export const estUst = (v: Pick<ValeursSalon, 'ratio_min'>) => v.ratio_min !== null && v.ratio_min <= 0.4

export function imageA(v: ValeursSalon, distance: number): ResultatImage {
  if (!v.ratio_min) return { statut: 'inconnu' }
  const rmax = v.ratio_max ?? v.ratio_min
  const wMax = v.image_max_po ? largeurDe(v.image_max_po) : Infinity
  const wMin = v.image_min_po ? largeurDe(v.image_min_po) : 0
  const grande = distance / v.ratio_min
  const petite = distance / rmax
  if (petite > wMax + 0.005) return { statut: 'loin' }
  if (grande < wMin - 0.005) return { statut: 'pres' }
  const largeur = Math.min(grande, wMax)
  return { statut: 'ok', image: { largeur, pouces: poucesDe(largeur) } }
}

export type Lumiere = 'noir' | 'penombre' | 'jour'
export const LUMENS_PAR_M2: Record<Lumiere, number> = { noir: 150, penombre: 300, jour: 600 }

export function lumensVises(largeur: number, lumiere: Lumiere): number {
  const surface = largeur * ((largeur * 9) / 16)
  return Math.max(500, Math.round((LUMENS_PAR_M2[lumiere] * surface) / 100) * 100)
}

export type Pose = 'table' | 'plafond' | 'mur'
export type Usage = 'films' | 'match' | 'jeux' | 'tele'
export type ChoixSalon = { distance: number; pose: Pose; lumiere: Lumiere; usage: Usage }

export const CHOIX_DEFAUT: ChoixSalon = { distance: 3, pose: 'table', lumiere: 'penombre', usage: 'films' }
export const LATENCE_JEUX = 20

/** Un projecteur convient-il à la pièce ? Toute valeur manquante l'écarte (jamais « convient » sur un chiffre deviné). */
export function convient(v: ValeursSalon, c: ChoixSalon): Image | null {
  if (c.pose === 'mur' ? !estUst(v) : estUst(v)) return null
  if (c.pose === 'plafond' && v.fixation_plafond !== 'oui') return null
  const r = imageA(v, c.distance)
  if (r.statut !== 'ok') return null
  if (v.lumens === null || v.lumens < lumensVises(r.image.largeur, c.lumiere)) return null
  if (c.usage === 'jeux' && (v.latence_ms === null || v.latence_ms > LATENCE_JEUX)) return null
  if (c.usage === 'films' && (v.definition_px ?? 0) < 3840) return null
  return r.image
}

export const metres = (n: number, d = 2) => `${n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d })} m`
