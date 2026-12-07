/**
 * components/ga/routes.tsx — branchement du gabarit A sur les routes communes (accueil, /[article], /[article]/[produit]).
 * Actif seulement si le site lu a un `gabaritA` (niches/<site>/index.ts) : QRT n'en a pas et ne passe jamais ici.
 */
import type { Metadata } from 'next'
import { avecSite } from '@/lib/gc/titres'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { adresseMarque, collectionsA, duelsServis, INDEX_MARQUES, marquesServies, slugDuel, slugsRacineA } from '@/lib/ga/adresses'
import { budgetsA } from '@/lib/ga/budgets'
import { MIN_NOTES_BUDGET } from '@/lib/budgets'
import { produitA, produitsA } from '@/lib/ga/donnees'
import { BudgetA } from './pages/Budget'
import { AccueilA } from './pages/Accueil'
import { DuelA, titreDuel } from './pages/Duel'
import { FicheA } from './pages/Fiche'
import { ClassementA, CollectionCritereA, CollectionToutA, MarqueA, MarquesIndexA } from './pages/Listes'
import { GuideA, HubA } from './pages/Textes'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
export const gabaritA = siteActif.gabaritA && siteActif.fiches ? { a: siteActif.gabaritA, f: siteActif.fiches } : null

const meta = (titre: string, description: string, chemin: string): Metadata => ({
  title: { absolute: avecSite(`${titre}`, niche.siteName) },
  description,
  alternates: { canonical: `${SITE_URL}${chemin}` },
})

export function metaAccueilA(): Metadata | null {
  if (!gabaritA) return null
  return meta(gabaritA.a.accueil.title, gabaritA.a.accueil.description, '/')
}
export const accueilA = () => (gabaritA ? <AccueilA a={gabaritA.a} f={gabaritA.f} /> : null)

export const slugsRacine = () => (gabaritA ? slugsRacineA(gabaritA.a, gabaritA.f) : [])

/** Page racine du gabarit A : { meta, page } ou null (adresse inconnue). */
export function racineA(slug: string): { meta: Metadata; page: React.ReactNode } | null {
  if (!gabaritA) return null
  const { a, f } = gabaritA
  const c = a.classements.find((x) => x.slug === slug)
  if (c) return { meta: meta(c.titre, c.description, `/${slug}`), page: <ClassementA a={a} f={f} c={c} /> }
  // Hub par budget (lib/budgets.ts) : noindex sous 3 modèles notés (propriétaire, 06/12/2026).
  const h = budgetsA(a, f).find((x) => x.slug === slug)
  if (h) {
    const m = meta(h.titre, h.description, `/${slug}`)
    return { meta: h.indexable && h.notes.length >= MIN_NOTES_BUDGET ? m : { ...m, robots: { index: false, follow: true } }, page: <BudgetA a={a} f={f} h={h} /> }
  }
  if (slug === a.hub.slug) return { meta: meta(a.hub.titre, a.hub.description, `/${slug}`), page: <HubA a={a} f={f} /> }
  if (slug === a.guide.slug) return { meta: meta(a.guide.titre, a.guide.description, `/${slug}`), page: <GuideA a={a} f={f} /> }
  if (slug === a.collection.slug) return { meta: meta(a.collection.titre, a.collection.description, `/${slug}`), page: <CollectionToutA a={a} f={f} /> }
  if (slug === INDEX_MARQUES) return { meta: meta('Marques de robots aspirateurs laveurs', 'Roborock, Dreame, Ecovacs, Mova, iRobot, Eufy : les gammes notées sur leurs fiches officielles.', `/${slug}`), page: <MarquesIndexA a={a} f={f} /> }
  const m = marquesServies(a, f).find((x) => adresseMarque(a, x.id) === `/${slug}`)
  if (m) return { meta: meta(`Quel robot aspirateur ${m.nom} choisir ?`, `Les robots aspirateurs laveurs ${m.nom} notés sur 10 d’après la fiche officielle, prix Amazon datés.`, `/${slug}`), page: <MarqueA a={a} f={f} id={m.id} /> }
  const d = duelsServis(a, f).find((x) => slugDuel(x) === slug)
  const x = d && produitA(f, d.a)
  const y = d && produitA(f, d.b)
  if (x && y) return { meta: meta(titreDuel(x, y), `${x.nom} contre ${y.nom} : notes, chiffres publiés et prix Amazon datés, côte à côte.`, `/${slug}`), page: <DuelA f={f} x={x} y={y} /> }
  return null
}

export const pairesProduit = () =>
  gabaritA
    ? [...produitsA(gabaritA.f).map((x) => ({ article: x.p.categorie, produit: x.p.id })), ...collectionsA(gabaritA.f).map((c) => ({ article: c.categorie, produit: c.def.id }))]
    : []

export function produitPageA(categorie: string, id: string): { meta: Metadata; page: React.ReactNode } | null {
  if (!gabaritA) return null
  const { a, f } = gabaritA
  const c = collectionsA(f).find((x) => x.categorie === categorie && x.def.id === id)
  if (c) return { meta: meta(c.def.titre ?? c.def.label, `${c.nombre} robots aspirateurs laveurs : ${c.def.label.toLowerCase()}, d’après les fiches des marques.`, `/${categorie}/${id}`), page: <CollectionCritereA f={f} categorie={categorie} def={c.def} /> }
  const x = produitA(f, id)
  if (!x || x.p.categorie !== categorie) return null
  const vs = x.p.versions ?? []
  const titre = vs.length > 1 ? `${x.nom} : avis et prix des ${vs.length} versions` : `${x.nom} : avis et prix`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: x.nom,
    brand: { '@type': 'Brand', name: x.p.marque },
    ...(x.p.image ? { image: x.p.image } : {}),
    ...(x.p.prix_eur && x.p.prix_lu_le ? { offers: { '@type': 'Offer', price: x.p.prix_eur, priceCurrency: 'EUR', url: `${SITE_URL}${x.href}` } } : {}),
  }
  return {
    meta: meta(titre, `${x.nom} : note sur 10 tirée de la fiche officielle, versions et prix Amazon datés, hauteur, seuils, eau chaude.`, x.href),
    page: (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <FicheA a={a} f={f} x={x} />
      </>
    ),
  }
}

/** Plan du site du gabarit A (jamais servi tant que le site n'est pas indexable). */
/** Paliers budget en noindex (moins de 3 notés ou jumeau d'un autre palier) : hors plan du site. */
const budgetsMincesA = () => (gabaritA ? new Set(budgetsA(gabaritA.a, gabaritA.f).filter((h) => !h.indexable).map((h) => h.slug)) : new Set<string>())
export const urlsSitemapA = () => (gabaritA ? ['/', ...slugsRacine().filter((s) => !budgetsMincesA().has(s)).map((s) => `/${s}`), ...pairesProduit().map((p) => `/${p.article}/${p.produit}`)].map((u) => `${SITE_URL}${u === '/' ? '' : u}`) : [])
