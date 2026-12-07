/**
 * Branchement de la catégorie « accessoires » sur la route commune /[article] (tous les gabarits) et le plan du site.
 * Une page sous son seuil (articles ou 500 mots) est servie en noindex, hors plan du site, sans lien entrant.
 */
import type { Metadata } from 'next'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { pageAccessoire, pagesAccessoires, principaux, slugsAccessoiresIndexables } from '@/lib/accessoires/pages'
import { avecSite } from '@/lib/gc/titres'
import { PageAccessoire } from './PageAccessoire'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export { slugsAccessoires } from '@/lib/accessoires/pages'
export const estAccessoire = (slug: string) => pageAccessoire(slug) !== null
export const urlsSitemapAccessoires = () => slugsAccessoiresIndexables().map((s) => `${SITE_URL}/${s}`)

export function metaAccessoire(slug: string): Metadata {
  const s = pageAccessoire(slug)
  if (!s) return {}
  const titre = s.p.seoTitle ?? s.p.titre
  const url = `${SITE_URL}/${slug}`
  return {
    title: { absolute: avecSite(titre, niche.siteName) },
    description: s.p.description,
    alternates: { canonical: url },
    openGraph: { title: s.p.titre, description: s.p.description, url, siteName: niche.siteName, type: 'article' },
    ...(s.indexable ? {} : { robots: { index: false, follow: true } }),
  }
}

export function RouteAccessoire({ slug }: { slug: string }) {
  const s = pageAccessoire(slug)
  if (!s) return null
  const soeurs = pagesAccessoires().filter((x) => x.r.id === s.r.id)
  const hub = soeurs.find((x) => x.hub)!
  const jour = siteActif.accessoires?.releve?.releve ?? null
  const url = `${SITE_URL}/${slug}`
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Accueil', item: SITE_URL }, ...(s.hub ? [] : [{ name: hub.p.court, item: `${SITE_URL}/${hub.p.slug}` }]), { name: s.p.court, item: url }].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) },
    ...(s.articles.length ? [{ '@context': 'https://schema.org', '@type': 'ItemList', name: s.p.titre, itemListElement: s.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.nom })) }] : []),
    ...(s.p.faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.p.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.r } })) }] : []),
  ]
  return <PageAccessoire s={s} soeurs={soeurs} principaux={principaux()} jour={jour} jsonLd={jsonLd} />
}
