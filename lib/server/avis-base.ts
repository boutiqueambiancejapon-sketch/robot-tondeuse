/**
 * lib/server/avis-base.ts — quels robots de la base ont une page « Avis » générée (/avis-<id>) : publiés dans un lot de
 * data/avis-lots.json, sans avis MDX (champ `base`), sans adresse déjà prise. Lit les articles : côté serveur seulement.
 */
import { getAllStandaloneArticles } from '@/lib/articles'
import { ancreVariante, dateModif, idsPublies, indexable, lotDe, PREFIXE, slugAvis, type RobotBase } from '@/lib/avis-base'
import { CATALOGUE } from '@/lib/radar-fiche'

export const BASE = CATALOGUE as RobotBase[]

/**
 * Avis MDX existants, par id de la base (champ `base`) : ces robots n'ont pas de page générée.
 * Un robot cité par plusieurs avis va vers le plus précis (le moins de versions) ; `n` = nombre de versions de la page.
 */
type PageMdx = { slug: string; n: number; avis: boolean }
const avant = (a: PageMdx, b: PageMdx) => (a.avis !== b.avis ? a.avis : a.n < b.n)
function avisMdx(): Map<string, PageMdx> {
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
}

/** Page de gamme à plusieurs versions : l'ancre #v=<id> ouvre la bonne version (components/v2/gamme/VariantesGamme). */
const adresseMdx = (id: string, p: PageMdx) => `/${p.slug}${p.n > 1 ? `#${ancreVariante(id)}` : ''}`

function robotsServis(): RobotBase[] {
  const mdx = avisMdx()
  const slugs = new Set(getAllStandaloneArticles().map((a) => a.slug))
  return idsPublies()
    .filter((id) => !mdx.has(id) && !slugs.has(slugAvis(id)))
    .map((id) => BASE.find((r) => r.id === id))
    .filter((r): r is RobotBase => Boolean(r))
}

export const slugsAvisBase = () => robotsServis().map((r) => slugAvis(r.id))

export const robotDe = (slug: string) => (slug.startsWith(PREFIXE) ? (robotsServis().find((r) => slugAvis(r.id) === slug) ?? null) : null)
export const estAvisBase = (slug: string) => robotDe(slug) !== null

/** Adresses indexables (plan du site et IndexNow), avec leur date de mise à jour. */
export function avisBaseIndexables(): { slug: string; modifie: string }[] {
  return robotsServis()
    .filter((r) => indexable(r, BASE).ok)
    .map((r) => ({ slug: slugAvis(r.id), modifie: dateModif(r, lotDe(r.id)?.publie_le ?? '') }))
}

/** Adresse de la fiche d'un robot sur le site : avis MDX (sur la bonne version), sinon page de la base, sinon aucune. */
export function hrefRobot(id: string): string | undefined {
  const mdx = avisMdx().get(id)
  if (mdx) return adresseMdx(id, mdx)
  return slugsAvisBase().includes(slugAvis(id)) ? `/${slugAvis(id)}` : undefined
}

/** Même règle que hrefRobot pour toute une liste, en ne lisant les articles qu'une fois (page collection). */
export function hrefsRobots(ids: string[]): Map<string, string | undefined> {
  const mdx = avisMdx()
  const base = new Set(slugsAvisBase())
  return new Map(ids.map((id) => {
    const p = mdx.get(id)
    return [id, p ? adresseMdx(id, p) : base.has(slugAvis(id)) ? `/${slugAvis(id)}` : undefined]
  }))
}
