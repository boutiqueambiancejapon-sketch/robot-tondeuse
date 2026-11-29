/**
 * lib/collection-robots.ts — filtres, tri et adresses de la page collection /robots-tondeuses (demande du propriétaire,
 * 29/11/2026 : « comme une page collection d'un e-commerce »). Fonctions pures, sans accès aux fichiers : utilisées par le
 * serveur (rendu des cartes, sans JavaScript) et par le navigateur (filtre instantané). Une carte porte la liste de ses
 * « clés » (groupe:option) ; un filtre garde les cartes qui ont au moins une des clés cochées dans chaque groupe actif
 * (cases à cocher, comme un site marchand : 2 marques cochées = l'une ou l'autre ; marque et surface = les deux).
 */
import { familleGuidage, type RobotCatalogue } from './radar'

export type OptionFiltre = { id: string; label: string }
export type GroupeFiltre = {
  id: string
  label: string
  options: OptionFiltre[]
  /** Libellé du bouton replié (« Pente ») ; sinon `label`. */
  court?: string
  /** Cases à cocher (plusieurs choix) ; sinon un seul choix (seuils cumulés : budget, pente). */
  multiple?: boolean
  /** Options montrées d'abord ; les autres derrière « Voir les autres » (marques). */
  visibles?: number
  /** Rangé sous « Plus » dans la barre des filtres. */
  plus?: boolean
}
/** Groupe → options cochées, plus le tri. */
export type Filtres = { choix: Record<string, string[]>; tri: Tri }
export type Tri = 'note' | 'prix' | 'surface'

export const TRIS: { id: Tri; label: string }[] = [
  { id: 'note', label: 'Note, de la meilleure à la plus basse' },
  { id: 'prix', label: 'Prix, du moins cher au plus cher' },
  { id: 'surface', label: 'Surface, de la plus grande à la plus petite' },
]

/** Silencieux : 58 dB(A) annoncés au plus, le quart le plus discret des robots qui publient leur bruit. */
export const SEUIL_SILENCE = 58

export const kebab = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const SURFACES = [
  { id: 'jusqua-500', label: 'Jusqu’à 500 m²', test: (s: number) => s <= 500 },
  { id: '500-1000', label: '500 à 1 000 m²', test: (s: number) => s > 500 && s <= 1000 },
  { id: '1000-2000', label: '1 000 à 2 000 m²', test: (s: number) => s > 1000 && s <= 2000 },
  { id: 'plus-2000', label: 'Plus de 2 000 m²', test: (s: number) => s > 2000 },
]
/** Budgets cumulés (« moins de 1 000 € » garde aussi les robots à 400 €), sauf le dernier. */
const BUDGETS = [
  { id: 'moins-500', label: 'Moins de 500 €', test: (p: number) => p < 500 },
  { id: 'moins-1000', label: 'Moins de 1 000 €', test: (p: number) => p < 1000 },
  { id: 'moins-1500', label: 'Moins de 1 500 €', test: (p: number) => p < 1500 },
  { id: 'plus-1500', label: '1 500 € et plus', test: (p: number) => p >= 1500 },
]
const GUIDAGES = [
  { id: 'rtk', label: 'Sans fil, GPS RTK' },
  { id: 'lidar', label: 'LiDAR' },
  { id: 'vision', label: 'Caméra seule' },
  { id: 'fil', label: 'Câble périphérique' },
]
const PENTES = [
  { id: '35', label: '35 % et plus' },
  { id: '45', label: '45 % et plus' },
  { id: '70', label: '70 % et plus' },
]

/** Les 6 marques montrées d'abord (filtres et menu), dans l'ordre du propriétaire (29/11). */
export const MARQUES_PRINCIPALES = ['Mammotion', 'Husqvarna', 'Segway Navimow', 'Worx', 'Gardena', 'Dreame']

/** Groupes de filtres, dans l'ordre de l'écran. Les marques viennent de la base : les 6 principales, puis les autres de A à Z. */
export function groupesRobots(robots: Pick<RobotCatalogue, 'marque'>[]): GroupeFiltre[] {
  const base = new Set(robots.map((r) => r.marque))
  const principales = MARQUES_PRINCIPALES.filter((m) => base.has(m))
  const autres = [...base].filter((m) => !principales.includes(m)).sort((a, b) => a.localeCompare(b, 'fr'))
  return [
    { id: 'surface', label: 'Surface de la pelouse', court: 'Surface', multiple: true, options: SURFACES.map(({ id, label }) => ({ id, label })) },
    { id: 'budget', label: 'Budget', options: BUDGETS.map(({ id, label }) => ({ id, label })) },
    { id: 'guidage', label: 'Guidage', multiple: true, options: GUIDAGES },
    { id: 'pente', label: 'Pente maximale annoncée', court: 'Pente', options: PENTES },
    {
      id: 'marque',
      label: 'Marque',
      multiple: true,
      visibles: principales.length,
      options: [...principales, ...autres].map((m) => ({ id: kebab(m), label: m })),
    },
    { id: 'bruit', label: 'Bruit', multiple: true, plus: true, options: [{ id: 'silencieux', label: `Silencieux (${SEUIL_SILENCE} dB ou moins)` }] },
  ]
}

/** Clés d'un robot. `prix` : le prix affiché sur la carte (relevé ou prix public daté), sinon rien pour le budget. */
export function clesRobot(r: RobotCatalogue, prix: number | null): string[] {
  const k: string[] = []
  if (r.surface_m2) for (const s of SURFACES) if (s.test(r.surface_m2)) k.push(`surface:${s.id}`)
  if (prix) for (const b of BUDGETS) if (b.test(prix)) k.push(`budget:${b.id}`)
  k.push(`guidage:${familleGuidage(r.guidage)}`)
  if (r.pente_pct) for (const p of PENTES) if (r.pente_pct >= Number(p.id)) k.push(`pente:${p.id}`)
  k.push(`marque:${kebab(r.marque)}`)
  if (r.bruit_db && r.bruit_db <= SEUIL_SILENCE) k.push('bruit:silencieux')
  return k
}

type Params = Record<string, string | string[] | undefined>

/**
 * Lit l'adresse (?surface=500-1000&marque=worx&marque=dreame&tri=prix). Valeur inconnue : ignorée, jamais une page vide
 * par erreur. Groupe à un seul choix : la première valeur connue.
 */
export function lireFiltres(params: Params, groupes: GroupeFiltre[], tris: { id: Tri }[] = TRIS): Filtres {
  const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
  const choix: Record<string, string[]> = {}
  for (const g of groupes) {
    const brut = params[g.id]
    const vus = (Array.isArray(brut) ? brut : brut ? [brut] : []).filter((v) => g.options.some((o) => o.id === v))
    const v = g.options.map((o) => o.id).filter((id) => vus.includes(id))
    if (v.length) choix[g.id] = g.multiple ? v : [vus[0]]
  }
  const t = un(params.tri)
  return { choix, tri: tris.some((x) => x.id === t) ? (t as Tri) : 'note' }
}

/** Adresse d'un état des filtres, dans l'ordre des groupes ; tri par note : absent. */
export function requete(f: Filtres, groupes: GroupeFiltre[]): string {
  const q = new URLSearchParams()
  for (const g of groupes) for (const o of f.choix[g.id] ?? []) q.append(g.id, o)
  if (f.tri !== 'note') q.set('tri', f.tri)
  const s = q.toString()
  return s ? `?${s}` : ''
}

/** Nombre de cases cochées, tous groupes confondus. */
export const filtresActifs = (f: Filtres) => Object.values(f.choix).reduce((n, v) => n + v.length, 0)

/** La carte passe-t-elle les filtres ? `sauf` : groupe ignoré (pour compter les options de ce groupe). */
export function garde(cles: string[], choix: Record<string, string[]>, sauf?: string): boolean {
  return Object.entries(choix).every(([g, os]) => g === sauf || !os.length || os.some((o) => cles.includes(`${g}:${o}`)))
}

/** Coche ou décoche une option ; groupe à un seul choix : remplace le choix précédent. */
export function basculer(choix: Record<string, string[]>, g: GroupeFiltre, o: string): Record<string, string[]> {
  const avant = choix[g.id] ?? []
  const apres = avant.includes(o) ? avant.filter((x) => x !== o) : g.multiple ? g.options.map((x) => x.id).filter((id) => id === o || avant.includes(id)) : [o]
  const { [g.id]: _retire, ...reste } = choix
  return apres.length ? { ...reste, [g.id]: apres } : reste
}

/** Nombre de cartes de chaque option, les autres groupes appliqués (comme sur un site marchand). */
export function compter(cartes: { cles: string[] }[], choix: Record<string, string[]>, groupes: GroupeFiltre[]): Record<string, number> {
  const n: Record<string, number> = {}
  for (const g of groupes) {
    const restantes = cartes.filter((c) => garde(c.cles, choix, g.id))
    for (const o of g.options) n[`${g.id}:${o.id}`] = restantes.filter((c) => c.cles.includes(`${g.id}:${o.id}`)).length
  }
  return n
}

export type Tris = { note: number | null; prix: number | null; surface: number | null; nom: string }

/** Ordre des cartes. Une valeur absente (robot non noté, prix non publié) passe toujours en dernier. */
export function comparer(a: Tris, b: Tris, tri: Tri): number {
  const dernier = (x: number | null, y: number | null, sens: 1 | -1) =>
    x === null && y === null ? 0 : x === null ? 1 : y === null ? -1 : sens * (x - y)
  const d = tri === 'prix' ? dernier(a.prix, b.prix, 1) : tri === 'surface' ? dernier(a.surface, b.surface, -1) : dernier(a.note, b.note, -1)
  return d || a.nom.localeCompare(b.nom, 'fr')
}

/**
 * Une seule case cochée, qui a déjà sa page publiée et indexée (classement, page marque) : son adresse.
 * La page filtrée renvoie alors vers elle (adresse canonique) au lieu de passer en noindex.
 */
export function pagePubliee(choix: Record<string, string[]>, table: Record<string, string>): string | null {
  const actifs = Object.entries(choix).flatMap(([g, os]) => os.map((o) => `${g}:${o}`))
  return actifs.length === 1 ? (table[actifs[0]] ?? null) : null
}
