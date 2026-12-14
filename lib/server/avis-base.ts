/**
 * lib/server/avis-base.ts — quels robots de la base ont une page « Avis » générée (/avis-<id>) : publiés dans un lot de
 * data/avis-lots.json, sans avis MDX (champ `base`), sans adresse déjà prise. Lit les articles : côté serveur seulement.
 */
import { getAllStandaloneArticles } from '@/lib/articles'
import { ancreVariante, dateModif, gammesPubliees, idsPublies, indexable, lotDe, PREFIXE, slugAvis, type Gamme, type RobotBase } from '@/lib/avis-base'
import { CATALOGUE } from '@/lib/radar-fiche'

export const BASE = CATALOGUE as RobotBase[]

/**
 * Avis MDX existants, par id de la base (champ `base`) : ces robots n'ont pas de page générée.
 * Un robot cité par plusieurs avis va vers le plus précis (le moins de versions) ; `n` = nombre de versions de la page.
 */
type PageMdx = { slug: string; n: number; avis: boolean }
const avant = (a: PageMdx, b: PageMdx) => (a.avis !== b.avis ? a.avis : a.n < b.n)
// Calculs gardés une fois par processus (14/12/2026) : appelés pour chaque robot de chaque page, ils relisaient tous les
// articles à chaque fois (5 à 6 s par page avis, pages > 60 s au build). Même règle que lireArticles : recalcul en développement.
const garder = process.env.NODE_ENV !== 'development'
function memo<T>(calcul: () => T): () => T {
  let v: { t: T } | undefined
  return () => (garder && v ? v.t : (v = { t: calcul() }).t)
}

const avisMdx = memo((): Map<string, PageMdx> => {
  const m = new Map<string, PageMdx>()
  for (const a of getAllStandaloneArticles()) {
    if (a.base === undefined) continue
    const ids = Array.isArray(a.base) ? a.base : [a.base]
    const page = { slug: a.slug, n: ids.length, avis: /^(avis|test)-/.test(a.slug) }
    for (const id of ids) {
      const deja = m.get(id)
      if (!deja || avant(page, deja)) m.set(id, page)
    }
  }
  return m
})

/** Page de gamme à plusieurs versions : l'ancre #v=<id> ouvre la bonne version (components/v2/gamme/VariantesGamme). */
const adresseMdx = (id: string, p: PageMdx) => `/${p.slug}${p.n > 1 ? `#${ancreVariante(id)}` : ''}`

const robotsServis = memo((): RobotBase[] => {
  const mdx = avisMdx()
  const slugs = new Set(getAllStandaloneArticles().map((a) => a.slug))
  return idsPublies()
    .filter((id) => !mdx.has(id) && !slugs.has(slugAvis(id)))
    .map((id) => BASE.find((r) => r.id === id))
    .filter((r): r is RobotBase => Boolean(r))
})

/** Page de gamme servie : ses versions de la base, sans celles qui ont un avis MDX ; la première porte la note. */
export type GammeServie = Gamme & { publie_le: string; robots: RobotBase[] }
const gammesServies = memo((): GammeServie[] => {
  const mdx = avisMdx()
  const slugs = new Set(getAllStandaloneArticles().map((a) => a.slug))
  return gammesPubliees()
    .filter((g) => !slugs.has(slugAvis(g.id)))
    .map((g) => ({ ...g, robots: g.ids.filter((id) => !mdx.has(id)).map((id) => BASE.find((r) => r.id === id)).filter((r): r is RobotBase => Boolean(r)) }))
    .filter((g) => g.robots.length > 0)
})

export const slugsAvisBase = () => [...robotsServis().map((r) => slugAvis(r.id)), ...gammesServies().map((g) => slugAvis(g.id))]

export const gammeDe = (slug: string) => (slug.startsWith(PREFIXE) ? (gammesServies().find((g) => slugAvis(g.id) === slug) ?? null) : null)

/** Robot d'une page : le robot seul, ou la version principale d'une page de gamme. */
export const robotDe = (slug: string) =>
  slug.startsWith(PREFIXE) ? (robotsServis().find((r) => slugAvis(r.id) === slug) ?? gammeDe(slug)?.robots[0] ?? null) : null
export const estAvisBase = (slug: string) => robotDe(slug) !== null

/** Adresses indexables (plan du site et IndexNow), avec leur date de mise à jour. */
export function avisBaseIndexables(): { slug: string; modifie: string }[] {
  const seuls = robotsServis()
    .filter((r) => indexable(r, BASE).ok)
    .map((r) => ({ slug: slugAvis(r.id), modifie: dateModif(r, lotDe(r.id)?.publie_le ?? '') }))
  const gammes = gammesServies()
    .filter((g) => indexable(g.robots[0], BASE).ok)
    .map((g) => ({ slug: slugAvis(g.id), modifie: g.robots.map((r) => dateModif(r, g.publie_le)).sort().at(-1) as string }))
  return [...seuls, ...gammes]
}

/** Adresse d'une version dans les pages générées : page seule, ou page de gamme sur son ancre (une gamme d'une version : sans ancre). */
const adressesBase = memo((): Map<string, string> => {
  const m = new Map<string, string>()
  for (const r of robotsServis()) m.set(r.id, `/${slugAvis(r.id)}`)
  for (const g of gammesServies()) for (const r of g.robots) m.set(r.id, `/${slugAvis(g.id)}${g.robots.length > 1 ? `#${ancreVariante(r.id)}` : ''}`)
  return m
})

/** Adresse de la fiche d'un robot sur le site : avis MDX (sur la bonne version), sinon page de la base, sinon aucune. */
export function hrefRobot(id: string): string | undefined {
  const mdx = avisMdx().get(id)
  if (mdx) return adresseMdx(id, mdx)
  return adressesBase().get(id)
}

/** Même règle que hrefRobot pour toute une liste, en ne lisant les articles qu'une fois (page collection). */
export function hrefsRobots(ids: string[]): Map<string, string | undefined> {
  const mdx = avisMdx()
  const base = adressesBase()
  return new Map(ids.map((id) => {
    const p = mdx.get(id)
    return [id, p ? adresseMdx(id, p) : base.get(id)]
  }))
}
