/**
 * components/gc/routes.tsx — branchement du gabarit C (Soirée canapé) sur les routes communes (accueil, /[article],
 * /[article]/[produit], plan du site). Actif seulement si le site lu a un `gabaritC` (niches/<site>/index.ts) :
 * QRT et le site aspirateur n'en ont pas et ne passent jamais ici.
 */
import type { Metadata } from 'next'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { produitA, produitsA } from '@/lib/ga/donnees'
import { adresseMarqueC, marquesMincesC, marquesServiesC, reculsServis, slugsRacineC, usagesServis } from '@/lib/gc/donnees'
import { AccueilC } from './pages/Accueil'
import { FicheC } from './pages/Fiche'
import { AutresC } from './pages/Autres'
import { ClassementC, GuideC, MarqueC, MarquesIndexC, ReculC, UsageC } from './pages/Pages'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
export const gabaritC = siteActif.gabaritC && siteActif.fiches ? { c: siteActif.gabaritC, f: siteActif.fiches } : null

type Page = { meta: Metadata; page: React.ReactNode }
const meta = (titre: string, description: string, chemin: string): Metadata => ({
  title: { absolute: `${titre} | ${niche.siteName}` },
  description,
  alternates: { canonical: `${SITE_URL}${chemin}` },
})

export const metaAccueilC = (): Metadata | null => (gabaritC ? meta(gabaritC.c.accueil.title, gabaritC.c.accueil.description, '/') : null)
export const accueilC = () => (gabaritC ? <AccueilC c={gabaritC.c} f={gabaritC.f} /> : null)
export const slugsRacineGC = () => (gabaritC ? slugsRacineC(gabaritC.c, gabaritC.f) : [])

export function racineC(slug: string): Page | null {
  if (!gabaritC) return null
  const { c, f } = gabaritC
  const chemin = `/${slug}`
  if (slug === c.classement.slug) return { meta: meta(c.classement.titre, c.classement.description, chemin), page: <ClassementC c={c} f={f} /> }
  if (slug === c.guide.slug) return { meta: meta(c.guide.titre, c.guide.description, chemin), page: <GuideC c={c} /> }
  if (slug === c.indexMarques.slug) return { meta: meta(c.indexMarques.titre, c.indexMarques.description, chemin), page: <MarquesIndexC c={c} f={f} /> }
  if (slug === c.autres.slug && (f.autresAmazon ?? []).length) return { meta: meta(c.autres.titre, c.autres.description, chemin), page: <AutresC c={c} f={f} /> }
  const u = usagesServis(c, f).find((x) => x.slug === slug)
  if (u) return { meta: meta(u.titre, u.description, chemin), page: <UsageC c={c} f={f} u={u} /> }
  const r = reculsServis(c, f).find((x) => x.slug === slug)
  if (r) return { meta: meta(r.titre, r.description, chemin), page: <ReculC c={c} f={f} r={r} /> }
  const m = marquesServiesC(c, f).find((x) => adresseMarqueC(c, x.id) === chemin)
  if (m && m.notes) return { meta: meta(`Vidéoprojecteur ${m.nom} : les modèles comparés`, `Les vidéoprojecteurs ${m.nom} notés sur 10 d’après les fiches officielles, taille d’image selon le recul, prix Amazon datés.`, chemin), page: <MarqueC c={c} f={f} id={m.id} /> }
  // Marque sans modèle noté : page utile au visiteur, mais trop mince pour Google (règle des 500 mots, 05/12/2026).
  if (m) return { meta: { ...meta(`Vidéoprojecteur ${m.nom} : les modèles sur Amazon`, `Les ${m.autres} vidéoprojecteurs ${m.nom} vendus sur Amazon.fr : photo, prix relevé chaque nuit, définition et format. Sans note tant que la fiche officielle n’est pas lue.`, chemin), robots: { index: false, follow: true } }, page: <MarqueC c={c} f={f} id={m.id} /> }
  return null
}

export const pairesProduitC = () => (gabaritC ? produitsA(gabaritC.f).map((x) => ({ article: x.p.categorie, produit: x.p.id })) : [])

export function produitPageC(categorie: string, id: string): Page | null {
  if (!gabaritC) return null
  const { c, f } = gabaritC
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
    meta: meta(titre, `${x.nom} : note sur 10 tirée de la fiche officielle, taille d’image selon le recul, lumens, latence et prix Amazon datés.`, x.href),
    page: (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <FicheC c={c} f={f} x={x} />
      </>
    ),
  }
}

/** Plan du site du gabarit C (jamais servi tant que le site n'est pas indexable). */
export const urlsSitemapC = () =>
  gabaritC ? ['/', ...slugsRacineGC().filter((s) => !marquesMincesC(gabaritC!.c, gabaritC!.f).includes(s)).map((s) => `/${s}`), ...pairesProduitC().map((p) => `/${p.article}/${p.produit}`)].map((u) => `${SITE_URL}${u === '/' ? '' : u}`) : []
