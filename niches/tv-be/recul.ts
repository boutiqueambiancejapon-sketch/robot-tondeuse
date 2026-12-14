/**
 * Calculateur de recul de Quelle TV choisir : taille d'écran conseillée pour une distance canapé → TV.
 * Calcul : l'écran 16:9 occupe entre 30° et 40° du champ de vision (repères des cinémas, jamais nommés sur le site :
 * retour du propriétaire du 13/12/2026, une phrase simple suffit). Largeur = 2 × distance × tan(angle / 2), diagonale =
 * largeur × √337 / 16. Chiffres arrondis au pouce ; les tailles proposées sont celles vendues en Belgique (flux du jour).
 */
const DIAG_PAR_LARGEUR = Math.sqrt(337) / 16
const CM_PAR_POUCE = 2.54

export function diagonalePour(distanceM: number, angleDeg: number): number {
  const largeur = 2 * distanceM * Math.tan(((angleDeg / 2) * Math.PI) / 180)
  return Math.round((largeur * DIAG_PAR_LARGEUR * 100) / CM_PAR_POUCE)
}

/** Fourchette conseillée (pouces) : confortable (30°) à immersive (40°). */
export function fourchettePour(distanceM: number): [number, number] {
  return [diagonalePour(distanceM, 30), diagonalePour(distanceM, 40)]
}

/** Tailles vendues comprises dans la fourchette (sinon la plus proche de chaque bord). */
export function taillesConseillees(distanceM: number, vendues: number[]): number[] {
  const [min, max] = fourchettePour(distanceM)
  const dedans = [...new Set(vendues)].filter((t) => t >= min && t <= max).sort((a, b) => a - b)
  if (dedans.length) return dedans
  const proche = (x: number) => [...vendues].sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0]
  return [...new Set([proche(min), proche(max)])].filter((t) => t !== undefined).sort((a, b) => a - b)
}

/** Mesures d'un écran 16:9 : diagonale, largeur et hauteur en cm (pages « TV 55 pouces en cm »). */
export function mesuresEcran(pouces: number): { diagonale: number; largeur: number; hauteur: number } {
  const d = pouces * CM_PAR_POUCE
  const r = (x: number) => Math.round(x * 10) / 10
  return { diagonale: r(d), largeur: r((d * 16) / Math.sqrt(337)), hauteur: r((d * 9) / Math.sqrt(337)) }
}
