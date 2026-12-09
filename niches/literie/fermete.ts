/**
 * Échelle de fermeté commune de Quel matelas choisir (demande du propriétaire du 08/12/2026) : de 1 (le plus moelleux) à 10 (le
 * plus ferme), la même pour toutes les marques. Chaque marque dit « ferme » à sa façon : on place un matelas d'après
 * le mot ou l'indice que SA fiche annonce, avec la table publique ci-dessous, jamais d'après une mesure du site (aucun
 * matelas n'a été essayé). Sans mot ni indice publié, le matelas n'est pas placé et sa fiche le dit.
 *
 * La densité (kg/m³) ne sert pas à placer un matelas : elle dit la tenue dans le temps d'une mousse, pas sa fermeté.
 * Règles du simulateur : règle du site, écrite en clair sur la page, pas un avis médical.
 */

/** Repère du quotidien de chaque niveau, pour se représenter la fermeté sans essayer. */
export const NIVEAUX: { n: number; nom: string; repere: string }[] = [
  { n: 1, nom: 'Très moelleux', repere: 'comme un oreiller en plumes : la main s’enfonce sans résistance' },
  { n: 2, nom: 'Très moelleux', repere: 'comme une couette pliée en quatre' },
  { n: 3, nom: 'Moelleux', repere: 'comme un canapé profond où l’on s’enfonce' },
  { n: 4, nom: 'Souple', repere: 'comme un fauteuil rembourré qui accueille le dos' },
  { n: 5, nom: 'Équilibré', repere: 'comme un siège de voiture : on s’enfonce un peu, puis ça tient' },
  { n: 6, nom: 'Mi-ferme', repere: 'comme un siège de train : soutien net, un peu d’accueil' },
  { n: 7, nom: 'Ferme', repere: 'comme un tapis de gym épais : la main marque à peine' },
  { n: 8, nom: 'Très ferme', repere: 'comme un banc rembourré' },
  { n: 9, nom: 'Très ferme', repere: 'comme un futon posé au sol' },
  { n: 10, nom: 'Extra ferme', repere: 'comme une planche recouverte d’un tapis fin' },
]

/**
 * Table publique : mot annoncé par la marque → place sur l'échelle commune. Le mot le plus long qui figure dans le texte
 * de la fiche l'emporte (« très ferme » avant « ferme »). Écrite le 08/12/2026, jamais ajustée pour un modèle.
 */
export const MOTS: [string, number][] = [
  ['extra ferme', 9],
  ['très ferme', 8],
  ['ferme +', 8],
  ['ferme', 7],
  ['mi-ferme', 6],
  ['semi-ferme', 6],
  ['medium ferme', 6],
  ['médium ferme', 6],
  ['équilibré', 5],
  ['équilibrée', 5],
  ['medium', 5],
  ['médium', 5],
  ['intermédiaire', 5],
  ['souple', 4],
  ['moelleux', 3],
  ['très moelleux', 2],
]

export type Placement = { n: number; source: string } | null

/** Place d'un matelas : indice de la marque converti (« 4 sur 5 » → 8) ou mot annoncé ; null si rien de publié. */
export function placer(mot: string | null | undefined, indice?: { v: number; sur: number } | null): Placement {
  if (indice && indice.sur > 1 && indice.v >= 1 && indice.v <= indice.sur) {
    const n = Math.round(1 + ((indice.v - 1) * 9) / (indice.sur - 1))
    return { n, source: `indice ${indice.v} sur ${indice.sur} annoncé par la marque` }
  }
  if (!mot) return null
  const t = mot.toLowerCase()
  const trouve = [...MOTS].sort((a, b) => b[0].length - a[0].length).find(([m]) => t.includes(m))
  return trouve ? { n: trouve[1], source: `« ${mot} » annoncé par la marque` } : null
}

// ── Simulateur d'enfoncement ────────────────────────────────────────────────────────────────────────────────
export type Position = 'dos' | 'cote' | 'ventre' | 'mixte'
export const POSITIONS: [Position, string][] = [
  ['cote', 'Sur le côté'],
  ['dos', 'Sur le dos'],
  ['ventre', 'Sur le ventre'],
  ['mixte', 'Je change souvent'],
]

/**
 * Zone conseillée (règle du site) : sur le côté, l'épaule et la hanche doivent s'enfoncer (plus souple) ; sur le ventre,
 * le bassin ne doit pas plonger (plus ferme) ; plus le dormeur est lourd, plus il enfonce, donc plus ferme.
 */
const BASE: Record<Position, [number, number]> = { cote: [4, 6], dos: [5, 7], ventre: [6, 8], mixte: [5, 7] }
export function decalagePoids(kg: number): number {
  return kg < 60 ? -1 : kg <= 90 ? 0 : kg <= 110 ? 1 : 2
}
export function zone(kg: number, pos: Position): [number, number] {
  const d = decalagePoids(kg)
  const [a, b] = BASE[pos]
  return [Math.min(9, Math.max(2, a + d)), Math.min(10, Math.max(3, b + d))]
}

/** Zone commune à deux dormeurs, ou null si leurs zones ne se recouvrent pas. */
export function zoneCouple(z1: [number, number], z2: [number, number]): [number, number] | null {
  const a = Math.max(z1[0], z2[0])
  const b = Math.min(z1[1], z2[1])
  return a <= b ? [a, b] : null
}

export type Colonne = 'alignee' | 'creusee' | 'cassee'
/** Forme de la colonne sur un matelas de fermeté n : dans la zone, alignée ; trop mou, creusée ; trop ferme, cassée. */
export function colonne(n: number, z: [number, number]): Colonne {
  return n < z[0] ? 'creusee' : n > z[1] ? 'cassee' : 'alignee'
}
/** Verdict du schéma : titre court (« colonne alignée ») puis la phrase ; jamais deux deux-points de suite (09/12/2026). */
export const COLONNE_TITRE: Record<Colonne, string> = { alignee: 'colonne alignée', creusee: 'colonne creusée', cassee: 'colonne cassée' }
export const COLONNE_PHRASE: Record<Colonne, string> = {
  alignee: 'Épaules et bassin s’enfoncent juste assez, le dos reste droit.',
  creusee: 'Le bassin, plus lourd, plonge et le bas du dos se cambre comme dans un hamac.',
  cassee: 'Le matelas repousse l’épaule et la hanche, la taille ne touche plus et le dos se tord.',
}
/** « Colonne alignée. Épaules… » ou « Dormeur 2 · colonne alignée. Épaules… » (texte alternatif du schéma). */
export const colonneTxt = (c: Colonne, qui?: string) => `${qui ? `${qui} · ${COLONNE_TITRE[c]}` : COLONNE_TITRE[c].replace(/^c/, 'C')}. ${COLONNE_PHRASE[c]}`
