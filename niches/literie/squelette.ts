/**
 * Géométrie du petit squelette du simulateur (demande du propriétaire du 08/12/2026 au soir) : vu de profil, allongé sur
 * le matelas, il s'enfonce selon la fermeté et le poids ; la colonne se creuse (trop mou) ou se casse aux épaules et au
 * bassin (trop ferme). Calcul pur, sans React, pour être testé. Schéma pédagogique, pas une mesure.
 */
import type { Colonne, Position } from './fermete'

export const SQ = { largeur: 320, hauteur: 150, dessus: 96, x0: 78, x1: 200 } as const

/** Écart en crans entre la fermeté essayée et la zone conseillée (0 = dans la zone). */
export function ecart(n: number, z: [number, number]): number {
  return n < z[0] ? z[0] - n : n > z[1] ? n - z[1] : 0
}
/** Gravité affichée : 0 vert, 1 orange, 2 rouge. */
export function gravite(e: number): 0 | 1 | 2 {
  return e === 0 ? 0 : e === 1 ? 1 : 2
}

export type Pt = [number, number]
export type Geo = {
  posture: 'dos' | 'cote' | 'ventre'
  vertebres: Pt[]
  colonne: string
  surface: string
  /** Enfoncement moyen (px), utile aux tests. */
  enfoncement: number
  /** Hauteur des jambes (px), qui s'enfoncent peu. */
  yJambes: number
}

const r1 = (x: number) => Math.round(x * 10) / 10

/** Enfoncement de base : plus le matelas est souple et le dormeur lourd, plus le corps descend (2 à 18 px). */
export function enfoncementBase(n: number, kg: number): number {
  return Math.max(2, Math.min(18, ((kg - 35) / 115) * 7 + (10 - n) * 1.2))
}

export function geometrie(pos: Position, forme: Colonne, e: number, n: number, kg: number): Geo {
  const posture = pos === 'mixte' ? 'cote' : pos
  const k = enfoncementBase(n, kg)
  const { dessus, x0, x1 } = SQ
  // Enfoncement aux épaules (S), à la taille (W) et au bassin (H).
  let S = k
  let W = k * 0.9
  let H = k
  if (forme === 'creusee') {
    H = k + 5 + 4 * e
    W = k + 7 + 5 * e
  } else if (forme === 'cassee') {
    S = Math.max(1, k * 0.5)
    H = Math.max(1, k * 0.5)
    W = -(5 + 3 * e) // la taille ne touche plus : la colonne remonte entre épaules et bassin
  }
  const off = posture === 'dos' ? 13 : 21
  const yS = dessus + S - off
  const yW = dessus + W - off
  const yH = dessus + H - off
  const vertebres: Pt[] = []
  const N = 13
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    const x = x0 + (x1 - x0) * t
    let y: number
    if (forme === 'cassee') {
      // Ligne brisée : épaule (t ≤ 0,3) et bassin (t ≥ 0,8) poussés, taille suspendue.
      y = t <= 0.3 ? yS : t >= 0.8 ? yH : yW
    } else {
      // Courbe douce passant par S (t=0), W (t=0,6) et H (t=1).
      const a = 1 - t
      const c = (yW - 0.16 * yS - 0.36 * yH) / 0.48
      y = a * a * yS + 2 * a * t * c + t * t * yH
    }
    vertebres.push([r1(x), r1(y)])
  }
  const colonne = vertebres.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')
  // Surface du matelas : suit le corps, sauf à la taille si le matelas est trop ferme.
  const sW = forme === 'cassee' ? dessus + 1 : dessus + W
  const surface = `M8 ${dessus} L40 ${dessus} Q${x0} ${r1(dessus + S)} ${x0 + 20} ${r1(dessus + S)} Q140 ${r1(sW)} ${x1 - 10} ${r1(dessus + H)} Q${x1 + 30} ${r1(dessus + H * 0.6)} 260 ${r1(dessus + k * 0.35)} L312 ${dessus}`
  return { posture, vertebres, colonne, surface, enfoncement: r1((S + W + H) / 3), yJambes: r1(dessus + k * 0.35 - off * 0.6) }
}
