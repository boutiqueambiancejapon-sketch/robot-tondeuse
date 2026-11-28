/**
 * lib/marques-base.ts — pages « Robot tondeuse <marque> : avis et gamme » servies depuis data/robots-tondeuses.json
 * (mission du propriétaire du 28/11/2026, longue traîne, étape 4). Publiées par lots (data/marques-lots.json).
 * Garde-fou Google (abus de contenu à grande échelle) : une marque n'a de page que si elle a au moins 3 modèles et
 * aucune page voisine (/choisir/<marque>, guide de gamme MDX) ; la page n'est indexée qu'avec au moins 3 robots notés.
 * Donnée propre de la page : la gamme entière chiffrée et sa position face au reste de la base. Fonctions pures.
 */
import lotsJson from '@/data/marques-lots.json'
import { mediane } from './gabarits'
import { noteObjective } from './note-objective'
import type { RobotBase } from './avis-base'

export type LotMarques = { n: number; publie_le: string; marques: string[] }
export const LOTS_MARQUES = (lotsJson as { lots: LotMarques[] }).lots

export const MIN_MODELES = 3
export const MIN_NOTES = 3
export const PREFIXE_MARQUE = 'robot-tondeuse-'

const kebab = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const slugMarque = (marque: string) => `${PREFIXE_MARQUE}${kebab(marque)}`

export const marquesPubliees = (lots: LotMarques[] = LOTS_MARQUES) => lots.flatMap((l) => l.marques)
export const lotDeMarque = (marque: string, lots: LotMarques[] = LOTS_MARQUES) => lots.find((l) => l.marques.includes(marque)) ?? null

/** Robots vendus de la marque (arrêtés exclus), du moins cher au plus cher ; sans prix public : à la fin, par surface. */
export function gamme(marque: string, base: RobotBase[]): RobotBase[] {
  return base
    .filter((r) => r.marque === marque && !r.arrete)
    .sort((a, b) => (a.prix_eur ?? Infinity) - (b.prix_eur ?? Infinity) || (a.surface_m2 ?? 0) - (b.surface_m2 ?? 0) || a.id.localeCompare(b.id))
}

export const notes = (robots: RobotBase[]) =>
  robots.flatMap((r) => {
    const n = noteObjective(r).note
    return n === null ? [] : [{ r, note: n }]
  })

/** Indexable ? Sinon, la raison en clair (journal et commentaire de la page). */
export function marqueIndexable(robots: RobotBase[]): { ok: boolean; raison: string | null } {
  if (robots.length < MIN_MODELES) return { ok: false, raison: `${robots.length} modèles sur ${MIN_MODELES}` }
  const n = notes(robots).length
  if (n < MIN_NOTES) return { ok: false, raison: `${n} robot(s) noté(s) sur ${MIN_NOTES} : prix public non publié par la marque` }
  return { ok: true, raison: null }
}

/** Le mieux noté (à égalité, le moins cher). */
export function meilleur(robots: RobotBase[]): RobotBase | null {
  const l = notes(robots).sort((a, b) => b.note - a.note || (a.r.prix_eur ?? 0) - (b.r.prix_eur ?? 0))
  return l[0]?.r ?? null
}

export const TRANCHES = [
  { id: 'petit', label: 'Jusqu’à 600 m²', min: 0, max: 600 },
  { id: 'moyen', label: 'De 601 à 1 500 m²', min: 601, max: 1500 },
  { id: 'grand', label: 'De 1 501 à 3 000 m²', min: 1501, max: 3000 },
  { id: 'tres-grand', label: 'Plus de 3 000 m²', min: 3001, max: Infinity },
] as const

/** Pour chaque tranche de surface : nombre de modèles, le mieux noté et le moins cher. Tranche vide : absente. */
export function parTranche(robots: RobotBase[]) {
  return TRANCHES.flatMap((t) => {
    const l = robots.filter((r) => (r.surface_m2 ?? 0) >= t.min && (r.surface_m2 ?? 0) <= t.max)
    if (!l.length) return []
    const moinsCher = l.filter((r) => r.prix_eur).sort((a, b) => (a.prix_eur as number) - (b.prix_eur as number))[0] ?? null
    return [{ tranche: t, nombre: l.length, meilleur: meilleur(l), moinsCher }]
  })
}

export type Ecart = { label: string; marque: string; autres: string }

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const eur = (n: number | null) => (n === null ? 'non publié' : `${nf.format(Math.round(n))} €`)
const pct = (a: number, t: number) => (t ? `${Math.round((a / t) * 100)} %` : '—')

/** La gamme face au reste de la base (les autres marques), sur les seuls chiffres publiés. */
export function faceAuMarche(robots: RobotBase[], base: RobotBase[]): Ecart[] {
  const autres = base.filter((r) => r.marque !== robots[0]?.marque && !r.arrete)
  const prix = (l: RobotBase[]) => mediane(l.map((r) => r.prix_eur).filter((x): x is number => Boolean(x)))
  const parCent = (l: RobotBase[]) =>
    mediane(l.filter((r) => r.prix_eur && r.surface_m2).map((r) => ((r.prix_eur as number) / (r.surface_m2 as number)) * 100))
  const pente = (l: RobotBase[]) => mediane(l.map((r) => r.pente_pct).filter((x): x is number => Boolean(x)))
  const bruit = (l: RobotBase[]) => mediane(l.map((r) => r.bruit_db).filter((x): x is number => Boolean(x)))
  const sansFil = (l: RobotBase[]) => pct(l.filter((r) => r.sans_fil).length, l.length)
  const note = (l: RobotBase[]) => mediane(notes(l).map((x) => x.note))
  const f = (v: number | null, u: string) => (v === null ? 'non publié' : `${nf.format(v)}${u}`)
  return [
    { label: 'Prix public médian', marque: eur(prix(robots)), autres: eur(prix(autres)) },
    { label: 'Prix médian pour 100 m² de surface annoncée', marque: eur(parCent(robots)), autres: eur(parCent(autres)) },
    { label: 'Pente médiane annoncée', marque: f(pente(robots), ' %'), autres: f(pente(autres), ' %') },
    { label: 'Bruit médian annoncé', marque: f(bruit(robots), ' dB(A)'), autres: f(bruit(autres), ' dB(A)') },
    { label: 'Modèles sans câble périphérique', marque: sansFil(robots), autres: sansFil(autres) },
    { label: 'Note médiane sur 10 (même barème)', marque: f(note(robots), '/10'), autres: f(note(autres), '/10') },
  ]
}

/** Dernière date utile : publication du lot, relevé des prix ou lecture des fiches. */
export function dateModifMarque(robots: RobotBase[], publie: string): string {
  return [publie, ...robots.flatMap((r) => [r.prix_lu_le ?? '', ...(r.sources ?? []).map((s) => s.lu_le)])].filter(Boolean).sort().at(-1) as string
}

/** Sites lus pour la gamme, avec la date de lecture la plus récente. */
export function sourcesMarque(robots: RobotBase[]): { site: string; lu_le: string }[] {
  const m = new Map<string, string>()
  for (const s of robots.flatMap((r) => r.sources ?? [])) {
    const site = new URL(s.url).hostname.replace(/^www\./, '')
    if (!m.has(site) || (m.get(site) as string) < s.lu_le) m.set(site, s.lu_le)
  }
  return [...m].map(([site, lu_le]) => ({ site, lu_le }))
}
