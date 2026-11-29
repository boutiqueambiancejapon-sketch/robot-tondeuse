/**
 * lib/mon-jardin.ts — « Mon jardin » (propriétaire, 29/11/2026) : surface et pente saisies une fois, gardées dans le
 * navigateur, et verdict de chaque robot d'après la surface et la pente ANNONCÉES par la marque. Fonctions pures.
 * Règle publique (écrite sous le formulaire) : « convient » = au moins 20 % de surface en plus et 10 points de pente
 * en plus ; « limite » = au-dessus de votre jardin mais sans cette marge, ou pente non publiée ; sinon « ne convient pas ».
 */
export type Jardin = { surface: number; pente: number; filtre?: boolean }
export type Verdict = 'convient' | 'limite' | 'non'

export const CLE_JARDIN = 'qrt-jardin'
export const EVT_JARDIN = 'qrt-jardin'
export const MARGE_SURFACE = 1.2
export const MARGE_PENTE = 10

/** Choix de pente proposés : la valeur retenue est le haut de la fourchette. 35 % = 35 cm de montée sur 1 m. */
export const PENTES = [
  { v: 10, label: 'Plat ou presque (jusqu’à 10 %)' },
  { v: 20, label: 'Légère pente (jusqu’à 20 %)' },
  { v: 35, label: 'Pente marquée (jusqu’à 35 %)' },
  { v: 50, label: 'Forte pente (jusqu’à 50 %)' },
  { v: 70, label: 'Très forte pente (jusqu’à 70 %)' },
] as const

export function lireJardin(brut: string | null): Jardin | null {
  if (!brut) return null
  try {
    const j = JSON.parse(brut) as Partial<Jardin>
    const surface = Number(j.surface)
    const pente = Number(j.pente)
    if (!Number.isFinite(surface) || surface < 10 || surface > 100000 || !PENTES.some((p) => p.v === pente)) return null
    return { surface: Math.round(surface), pente, filtre: j.filtre === true }
  } catch {
    return null
  }
}

type Robot = { surface_m2: number | null; pente_pct: number | null }
/** `raison` : avec les chiffres (fiches) ; `court` : sans chiffres, pour les cartes qui les montrent déjà. */
export type Jugement = { verdict: Verdict; raison: string; court?: string }

const ORDRE: Verdict[] = ['convient', 'limite', 'non']
const nf = new Intl.NumberFormat('fr-FR')

export function juger(r: Robot, j: Jardin): Jugement {
  const s: Jugement =
    r.surface_m2 === null
      ? { verdict: 'limite', raison: 'surface non publiée' }
      : r.surface_m2 >= j.surface * MARGE_SURFACE
        ? { verdict: 'convient', raison: `${nf.format(r.surface_m2)} m² annoncés` }
        : r.surface_m2 >= j.surface
          ? { verdict: 'limite', raison: `surface juste (${nf.format(r.surface_m2)} m² annoncés)` }
          : { verdict: 'non', raison: `trop petit (${nf.format(r.surface_m2)} m² annoncés)` }
  const p: Jugement =
    r.pente_pct === null
      ? { verdict: 'limite', raison: 'pente non publiée' }
      : r.pente_pct >= j.pente + MARGE_PENTE
        ? { verdict: 'convient', raison: `pente ${r.pente_pct} %` }
        : r.pente_pct >= j.pente
          ? { verdict: 'limite', raison: `pente juste (${r.pente_pct} % annoncés)` }
          : { verdict: 'non', raison: `pente trop forte (${r.pente_pct} % annoncés)` }
  const pire = ORDRE.indexOf(s.verdict) >= ORDRE.indexOf(p.verdict) ? s : p
  if (pire.verdict === 'convient') return { verdict: 'convient', raison: `${s.raison}, ${p.raison}` }
  const autre = pire === s ? p : s
  const deux = autre.verdict === pire.verdict
  const sans = (x: string) => x.replace(/ \(.*\)$/, '')
  return {
    verdict: pire.verdict,
    raison: deux ? `${pire.raison}, ${autre.raison}` : pire.raison,
    court: deux ? `${sans(pire.raison)}, ${sans(autre.raison)}` : sans(pire.raison),
  }
}

export const TITRES: Record<Verdict, string> = { convient: 'Convient à votre jardin', limite: 'Limite pour votre jardin', non: 'Ne convient pas à votre jardin' }

/** Texte d'une carte : « Convient à votre jardin », « Limite : pente juste », « Ne convient pas : trop petit ». */
export const texteCarte = (j: Jugement) => (j.verdict === 'convient' ? TITRES.convient : `${j.verdict === 'limite' ? 'Limite' : 'Ne convient pas'} : ${j.court ?? j.raison}`)
