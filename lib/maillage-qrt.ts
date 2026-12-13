/**
 * lib/maillage-qrt.ts — maillage interne des pages d'une même marque sur Quel Robot Tondeuse (propriétaire, 13/12/2026 :
 * « n'oublie pas le maillage interne entre les différents hubs d'une marque : Black Friday, coupon, deals »).
 * Calcule les liens du bloc « Tout sur <Marque> » (components/marque/ToutSurMarque.tsx) et la liste des bons plans par
 * marque des hubs (/deals, /code-promo, /black-friday-robot-tondeuse, /idee-cadeau-robot-tondeuse).
 * Seules les pages servies ET indexables sont liées : articles publiés (hors ébauches), avis de la base indexables,
 * pages marque indexables, pages promo et Black Friday au-dessus du seuil de robots notés.
 */
import { articleHref, getAllArticles, getCategories, type ArticleMeta } from '@/lib/blog'
import { STUB_SLUGS } from '@/lib/stub-slugs'
import { PRODUIT_SLUGS } from '@/lib/comparateur'
import { getPromoBrand, PROMO_TONDEUSES } from '@/lib/promos'
import { avisBaseIndexables } from '@/lib/server/avis-base'
import { marquesIndexables } from '@/lib/server/marques-base'
import { hrefBFQrt, kebabMarque, pageCadeauQrt, pagePromoQrt, robotsNotes, slugPromoQrt, SLUG_CADEAU_QRT } from '@/lib/promos-qrt'
import type { LienMarque } from '@/components/marque/ToutSurMarque'

export const HUB_BF = '/black-friday-robot-tondeuse'

type Index = { articles: ArticleMeta[]; indexables: Set<string>; marques: Map<string, string>; blog: Set<string> }
let memo: Index | null = null
function index(): Index {
  if (memo) return memo
  const articles = getAllArticles().filter((a) => !STUB_SLUGS.has(a.slug))
  const indexables = new Set([...articles.map(articleHref), ...avisBaseIndexables().map((a) => `/${a.slug}`)])
  // Nom affiché de chaque marque, par adresse (« segway-navimow » → « Segway Navimow ») : robots notés et marques suivies.
  const marques = new Map<string, string>()
  for (const x of robotsNotes()) if (x.p.marque) marques.set(kebabMarque(x.p.marque), x.p.marque)
  for (const b of PROMO_TONDEUSES) if (!marques.has(b.slug)) marques.set(b.slug, b.label)
  const blog = new Set(getCategories().filter((c) => c.count > 0).map((c) => c.slug))
  memo = { articles, indexables, marques, blog }
  return memo
}

/** Marque dont l'adresse commence `s` (la plus longue d'abord : « segway-navimow » avant « segway »). */
function marqueEnTete(s: string): string | null {
  const k = [...index().marques.keys()].sort((a, b) => b.length - a.length).find((m) => s === m || s.startsWith(`${m}-`))
  return k ? index().marques.get(k)! : null
}

/** Duel de marques : « husqvarna-vs-worx-quelle-marque-choisir-2026 » → [Husqvarna, Worx]. */
function duelMarques(slug: string): [string, string] | null {
  const m = /^(.+?)-vs-(.+?)-quelle-marque-choisir/.exec(slug)
  if (!m) return null
  const a = index().marques.get(m[1]!)
  const b = index().marques.get(m[2]!)
  return a && b ? [a, b] : null
}

/** Marques traitées par un article (au plus deux, pour un duel de marques). */
export function marquesArticleQrt(slug: string, categorie: string, marqueFiche?: string | null): string[] {
  if (marqueFiche) return [marqueFiche]
  const d = duelMarques(slug)
  if (d) return d
  const cat = index().marques.get(categorie)
  if (cat) return [cat]
  const avis = /^(?:avis|test)-(.+)$/.exec(slug)
  const gamme = /^quel-(.+)-choisir.*guide-gamme/.exec(slug)
  const m = marqueEnTete((avis ?? gamme)?.[1] ?? '')
  return m ? [m] : []
}

const parMarque = new Map<string, { liens: LienMarque[]; hubs: LienMarque[] }>()

/** Liens du bloc « Tout sur <Marque> » : pages de la marque d'abord, hubs des bons plans ensuite. */
export function liensMarqueQrt(marque: string): { liens: LienMarque[]; hubs: LienMarque[] } {
  const deja = parMarque.get(marque)
  if (deja) return deja
  const { articles, indexables, blog } = index()
  const k = kebabMarque(marque)
  const brand = getPromoBrand(k)
  const base = marquesIndexables().find((m) => m.slug === `robot-tondeuse-${k}`)
  // Collection de la marque : page « choisir », sinon page marque de la base, sinon le catalogue filtré sur la marque.
  const collection = PRODUIT_SLUGS.includes(k) ? `/choisir/${k}` : base ? `/${base.slug}` : `/robots-tondeuses?marque=${k}`
  const promo = pagePromoQrt(marque)
  const bf = hrefBFQrt(marque)
  const gamme = articles.find((a) => a.slug.startsWith(`quel-${k}-`) && a.slug.includes('guide-gamme'))
  // Avis : les deux robots les mieux notés dont la page d'avis est indexable, une seule fois par page (une page de gamme
  // couvre plusieurs versions : le lien garde l'ancre de la version, /avis-<gamme>#v=<id>).
  const pages = new Set<string>()
  const avis = robotsNotes()
    .filter((x) => x.p.marque === marque && indexables.has(x.p.href.split('#')[0]!))
    .sort((a, b) => b.p.note - a.p.note)
    .filter((x) => (pages.has(x.p.href.split('#')[0]!) ? false : (pages.add(x.p.href.split('#')[0]!), true)))
    .slice(0, 2)
    .map((x) => ({ href: x.p.href, label: `Avis ${x.p.nom.replace(new RegExp(`^${marque} `), '')}` }))
  // Duels de marques : les deux plus récents.
  const duels = articles
    .filter((a) => duelMarques(a.slug)?.includes(marque))
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 2)
    .map((a) => ({ href: articleHref(a), label: `${duelMarques(a.slug)!.join(' ou ')} ?` }))
  const liens: LienMarque[] = [
    ...(collection ? [{ href: collection, label: `Tous les robots ${marque}` }] : []),
    ...(promo?.indexable ? [{ href: `/${slugPromoQrt(marque)}`, label: `Promo ${marque}` }] : []),
    ...(bf ? [{ href: bf, label: `Black Friday ${marque}` }] : []),
    ...(brand && brand.univers === 'tondeuse' ? [{ href: `/code-promo/${brand.slug}`, label: `Code promo ${marque}` }] : []),
    ...(gamme ? [{ href: articleHref(gamme), label: `Quel ${marque} choisir ?` }] : []),
    ...avis,
    ...duels,
    ...(blog.has(k) ? [{ href: `/blog/${k}`, label: `Articles ${marque}` }] : []),
  ]
  const hubs: LienMarque[] = [
    { href: '/deals', label: 'Bons plans' },
    { href: '/code-promo', label: 'Codes promo' },
    { href: HUB_BF, label: 'Black Friday' },
    ...(pageCadeauQrt().indexable ? [{ href: `/${SLUG_CADEAU_QRT}`, label: 'Idée cadeau' }] : []),
  ]
  const r = { liens, hubs }
  parMarque.set(marque, r)
  return r
}

/** Nom affiché d'une marque à partir de son adresse (« segway-navimow »), s'il est connu. */
export const nomMarqueQrt = (slug: string) => index().marques.get(slug) ?? null

export type LigneBonsPlans = { marque: string; liens: LienMarque[] }
/** Bons plans par marque pour les hubs : promo, Black Friday et code promo de chaque marque qui en a au moins un. */
export function bonsPlansParMarqueQrt(): LigneBonsPlans[] {
  const noms = [...new Set([...index().marques.values()])].sort((a, b) => a.localeCompare(b, 'fr'))
  return noms.flatMap((marque) => {
    const brand = getPromoBrand(kebabMarque(marque))
    const bf = hrefBFQrt(marque)
    const liens: LienMarque[] = [
      ...(pagePromoQrt(marque)?.indexable ? [{ href: `/${slugPromoQrt(marque)}`, label: 'Promo' }] : []),
      ...(bf ? [{ href: bf, label: 'Black Friday' }] : []),
      ...(brand && brand.univers === 'tondeuse' ? [{ href: `/code-promo/${brand.slug}`, label: 'Code promo' }] : []),
    ]
    return liens.length ? [{ marque, liens }] : []
  })
}
