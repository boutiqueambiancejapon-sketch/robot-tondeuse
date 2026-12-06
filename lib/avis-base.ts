/**
 * lib/avis-base.ts — pages « Avis <modèle> » servies depuis data/robots-tondeuses.json, pour les robots qui n'ont pas
 * d'avis MDX (mission du propriétaire du 28/11/2026, gabarit FICHE PRODUIT). Publiées par lots (data/avis-lots.json).
 * Garde-fou Google (abus de contenu à grande échelle) : une page n'est indexée que si la fiche a au moins
 * 8 caractéristiques sourcées, une note sur 10 et au moins 2 rivaux chiffrés ; sinon noindex.
 * Fonctions pures : la liste des avis MDX existants est passée en paramètre.
 */
import lotsJson from '@/data/avis-lots.json'
import { noteFr, noteObjective } from './note-objective'
import { concurrentsParDefaut, nomRobot, type RobotCatalogue } from './radar'

/** Robot tel que la base le décrit, avec les champs que le radar ne lit pas. */
export type RobotBase = RobotCatalogue & {
  largeur_coupe_cm?: number | null
  hauteur_coupe_mm?: number[] | null
  ip?: string | null
  poids_kg?: number | null
  transmission?: string | null
  zones_max?: number | null
  prix_source?: string | null
  asin?: string | null
  sources?: { url: string; lu_le: string; note?: string }[]
}

/**
 * Gamme : une page pour toutes les versions d'un même modèle (propriétaire, 29/11/2026), /avis-<id de la gamme>,
 * avec un sélecteur de version (#v=<id>). La première version est celle de la note détaillée et du radar.
 */
export type Gamme = { id: string; nom: string; ids: string[] }
export type Lot = { n: number; publie_le: string; ids: string[]; gammes?: Gamme[] }
export const LOTS = (lotsJson as { lots: Lot[] }).lots

/** Toutes les gammes publiées, dans l'ordre des lots. */
export const gammesPubliees = (lots: Lot[] = LOTS) => lots.flatMap((l) => (l.gammes ?? []).map((g) => ({ ...g, publie_le: l.publie_le })))

/** Gamme d'une version, si elle en a une. */
export const gammeDeRobot = (id: string, lots: Lot[] = LOTS) => gammesPubliees(lots).find((g) => g.ids.includes(id)) ?? null

/**
 * Anciennes pages par version fusionnées dans la page de gamme : /avis-<version> → /avis-<gamme> (lu par next.config.ts).
 */
export const redirectionsGammes = (lots: Lot[] = LOTS) =>
  gammesPubliees(lots).flatMap((g) => g.ids.filter((id) => id !== g.id).map((id) => ({ source: `/${PREFIXE}${id}`, destination: `/${PREFIXE}${g.id}` })))

export const MIN_CARACTERISTIQUES = 8
export const MAX_PAR_LOT = 10
export const PREFIXE = 'avis-'

export const slugAvis = (id: string) => `${PREFIXE}${id}`

/** Ancre d'une version dans une page de gamme : /avis-<gamme>#v=<id> (id HTML du panneau, ciblé par :target). */
export const ancreVariante = (id: string) => `v=${id}`

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const GUIDAGE: Record<string, string> = { rtk: 'GPS RTK', lidar: 'LiDAR', vision: 'caméra', fil: 'câble périphérique' }
const CONNEXION: Record<string, string> = { wifi: 'wifi', bluetooth: 'Bluetooth', '4g': '4G' }

/** Articles devant un nom de robot : « l’Ecovacs », « de l’Automower », mais « le Husqvarna » (h aspiré), « le YUKA ». */
const voyelle = (nom: string) => /^[aeiouéèêâîôû]/i.test(nom)
export const le = (nom: string) => (voyelle(nom) ? `l’${nom}` : `le ${nom}`)
export const Le = (nom: string) => (voyelle(nom) ? `L’${nom}` : `Le ${nom}`)
export const du = (nom: string) => (voyelle(nom) ? `de l’${nom}` : `du ${nom}`)
export const au = (nom: string) => (voyelle(nom) ? `à l’${nom}` : `au ${nom}`)

/** Prix au centime près quand il en a (999,99 € reste 999,99 €, jamais arrondi à 1 000 €). */
const nf2 = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const prixFr = (eur: number) => (Number.isInteger(eur) ? new Intl.NumberFormat('fr-FR').format(eur) : nf2.format(eur))

export const texteGuidage = (g: string) => g.split('+').map((x) => GUIDAGE[x] ?? x).join(' + ')

/** Caractéristiques publiées, dans l'ordre du tableau. Une valeur absente n'apparaît pas (jamais « 0 »). */
export function caracteristiques(r: RobotBase): { label: string; valeur: string }[] {
  const l: { label: string; valeur: string | null }[] = [
    { label: 'Surface maximale annoncée', valeur: r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : null },
    { label: 'Pente maximale annoncée', valeur: r.pente_pct ? `${r.pente_pct} %` : null },
    { label: 'Guidage', valeur: r.guidage ? texteGuidage(r.guidage) : null },
    { label: 'Câble périphérique', valeur: r.sans_fil === undefined ? null : r.sans_fil ? 'non, sans câble' : 'oui' },
    { label: 'Largeur de coupe', valeur: r.largeur_coupe_cm ? `${nf.format(r.largeur_coupe_cm)} cm` : null },
    { label: 'Hauteur de coupe', valeur: r.hauteur_coupe_mm?.length === 2 ? `${r.hauteur_coupe_mm[0]} à ${r.hauteur_coupe_mm[1]} mm` : null },
    { label: 'Autonomie annoncée', valeur: r.autonomie_min ? `${r.autonomie_min} min` : null },
    { label: 'Bruit annoncé', valeur: r.bruit_db ? `${r.bruit_db} dB(A)` : null },
    { label: 'Roues motrices', valeur: r.transmission ? (r.transmission === '4rm' ? '4 roues motrices' : '2 roues motrices') : null },
    { label: 'Zones de tonte', valeur: r.zones_max ? `${r.zones_max}` : null },
    { label: 'Connexion', valeur: r.connectivite?.length ? r.connectivite.map((c) => CONNEXION[c] ?? c).join(', ') : null },
    { label: 'Indice de protection', valeur: r.ip ?? null },
    { label: 'Poids', valeur: r.poids_kg ? `${nf.format(r.poids_kg)} kg` : null },
  ]
  return l.filter((x): x is { label: string; valeur: string } => Boolean(x.valeur))
}

/** Nombre de caractéristiques sourcées (le guidage compte ; le câble, simple conséquence du guidage, non). */
export const nbSourcees = (r: RobotBase) => (r.sources?.length ? caracteristiques(r).filter((c) => c.label !== 'Câble périphérique').length : 0)

/** Ids de robots publiés seuls dans un lot (hors versions passées dans une page de gamme), dans l'ordre des lots. */
export const idsPublies = (lots: Lot[] = LOTS) => {
  const enGamme = new Set(gammesPubliees(lots).flatMap((g) => g.ids))
  return lots.flatMap((l) => l.ids).filter((id) => !enGamme.has(id))
}

/** Lot d'un robot seul, ou de la gamme qui le contient. */
export const lotDe = (id: string, lots: Lot[] = LOTS) => lots.find((l) => l.ids.includes(id) || (l.gammes ?? []).some((g) => g.id === id || g.ids.includes(id))) ?? null

/** La page peut-elle être indexée ? Sinon, la raison en clair (écrite dans le journal et en commentaire). */
export function indexable(r: RobotBase, catalogue: RobotBase[]): { ok: boolean; raison: string | null } {
  if (r.arrete) return { ok: false, raison: 'robot arrêté' }
  if (nbSourcees(r) < MIN_CARACTERISTIQUES) return { ok: false, raison: `${nbSourcees(r)} caractéristiques sourcées sur ${MIN_CARACTERISTIQUES}` }
  if (noteObjective(r).note === null) return { ok: false, raison: 'pas de note sur 10 (prix public ou données manquantes)' }
  if (concurrentsParDefaut(r, catalogue).length < 2) return { ok: false, raison: 'moins de 2 rivaux comparables' }
  return { ok: true, raison: null }
}

/**
 * « Avis Automower 435X AWD NERA : 7,6/10, 5 000 m² », 60 signes au plus, sans année. La note n'entre dans le titre
 * qu'à 100 % de confiance : un critère non publié peut gonfler la note (un robot sans bruit publié a eu 10/10).
 * Sinon, surface et pente annoncées.
 */
export function titreAvis(r: RobotBase): string {
  const n = noteObjective(r)
  // Le nom porte déjà la surface (« SILENO pro 500 m² », « RTKⁿ 2000 m² ») : ne pas la répéter après les deux-points.
  const surface = r.surface_m2 && !/\d\s*m²/.test(r.modele) ? `${nf.format(r.surface_m2)}\u00a0m²` : null
  const pente = r.pente_pct ? `${r.pente_pct}\u00a0% de pente` : null
  const long = n.note !== null && n.confiance === 100 ? [`${noteFr(n.note)}/10`, surface] : [surface, pente]
  const court = long.filter(Boolean).slice(0, 1)
  const fin = (x: (string | null)[]) => x.filter(Boolean).join(', ') || 'fiche chiffrée'
  const essais = [`Avis ${nomRobot(r)} : ${fin(long)}`, `Avis ${nomRobot(r)} : ${fin(court)}`, `Avis ${r.modele} : ${fin(long)}`, `Avis ${r.modele} : ${fin(court)}`]
  return essais.find((t) => t.length <= 60) ?? essais[essais.length - 1].slice(0, 60)
}

export function descriptionAvis(r: RobotBase): string {
  const note = noteObjective(r).note
  const parts = [
    note !== null ? `note ${noteFr(note)}/10 sur la fiche officielle` : 'fiche officielle chiffrée',
    r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : null,
    r.pente_pct ? `${r.pente_pct} % de pente` : null,
    r.prix_eur ? `${prixFr(r.prix_eur)} € prix public` : null,
  ].filter(Boolean)
  return `${nomRobot(r)} : ${parts.join(', ')}. Radar face à ses rivaux, points forts, limites et alternatives, sans essai.`
}

/** Dernière date utile de la page : relevé du prix, lecture des sources ou publication du lot. */
export function dateModif(r: RobotBase, publie: string): string {
  return [publie, r.prix_lu_le ?? '', ...(r.sources ?? []).map((s) => s.lu_le)].filter(Boolean).sort().at(-1) as string
}

/** « Avis Kress EyePilot 4×4 RTKⁿ : 800 à 5 000 m² » ; 60 signes au plus, sans année. */
export function titreGamme(nom: string, robots: RobotBase[]): string {
  const s = robots.map((r) => r.surface_m2).filter((x): x is number => Boolean(x))
  const fin = s.length ? (Math.min(...s) === Math.max(...s) ? `${nf.format(s[0])}\u00a0m²` : `${nf.format(Math.min(...s))} à ${nf.format(Math.max(...s))}\u00a0m²`) : `${robots.length} versions`
  const t = `Avis ${nom} : ${fin}`
  return t.length <= 60 ? t : `Avis ${nom}`.slice(0, 60)
}

export function descriptionGamme(nom: string, robots: RobotBase[]): string {
  const avecPrix = robots.filter((r) => r.prix_eur)
  const p = avecPrix.map((r) => r.prix_eur as number)
  // Un seul prix connu sur plusieurs versions : il est attribué à sa version (Aspire R6V), jamais à toute la gamme.
  const prix = !p.length ? '' : avecPrix.length === 1 && robots.length > 1 ? `, ${prixFr(p[0])} € prix public pour ${le(avecPrix[0].modele)}`
    : Math.min(...p) === Math.max(...p) ? `, ${prixFr(p[0])} € prix public` : `, de ${prixFr(Math.min(...p))} à ${prixFr(Math.max(...p))} € prix public`
  return `${nom} : ${robots.length} versions comparées${prix}. Note, radar face aux rivaux, limites et version à choisir selon le jardin, sans essai.`
}
