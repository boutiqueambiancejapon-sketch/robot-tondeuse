/**
 * Sous-hubs d'une page facette (propriétaire, 10/12/2026 : « Meilleur lit enfant cabane » sous « Meilleur lit enfant ») :
 * rangée de pastilles en tête de la page parente et de ses sous-hubs (la page en cours est marquée), fil d'Ariane à
 * 3 niveaux et son JSON-LD BreadcrumbList, identique au fil affiché. Rendu côté serveur, sans JS.
 */
import Link from 'next/link'
import { insecables } from '@/lib/gc/insecables'
import { jsonScript } from '@/lib/gc/jsonld'
import { sousHubsC } from '@/lib/gc/donnees'
import type { PageUsageC, SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'

export function PastillesSousHubs({ c, f, u }: { c: SiteC; f: FichesSite; u: PageUsageC }) {
  const parentSlug = u.parent ?? u.slug
  const parent = c.usages.find((x) => x.slug === parentSlug)
  const enfants = sousHubsC(c, f, parentSlug)
  if (!parent || !enfants.length) return null
  const liens = [{ slug: parent.slug, label: parent.pastille ?? `Tous les ${parent.court.toLowerCase()}` }, ...enfants.map((x) => ({ slug: x.slug, label: x.pastille ?? x.court }))]
  return (
    <nav className="sous-hubs" aria-label={`${parent.court} : choisir un type`}>
      <ul className="pastilles-liens">
        {liens.map((l) => (
          <li key={l.slug}>
            <Link href={`/${l.slug}`} aria-current={l.slug === u.slug ? 'page' : undefined}>
              {insecables(l.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Fil d'Ariane d'une page d'usage : « Lits enfant / Lit cabane » quand elle a un parent, sinon son libellé court. */
export function arianeUsage(c: SiteC, u: PageUsageC): React.ReactNode {
  const parent = u.parent ? c.usages.find((x) => x.slug === u.parent) : undefined
  if (!parent) return u.court
  return (
    <>
      <Link href={`/${parent.slug}`}>{parent.court}</Link> / {u.court}
    </>
  )
}

/** JSON-LD du fil d'Ariane, mêmes libellés et adresses que le fil affiché. */
export function ArianeJsonLd({ c, u, siteUrl }: { c: SiteC; u: PageUsageC; siteUrl: string }) {
  const parent = u.parent ? c.usages.find((x) => x.slug === u.parent) : undefined
  const fil = [{ name: 'Accueil', item: siteUrl }, ...(parent ? [{ name: parent.court, item: `${siteUrl}/${parent.slug}` }] : []), { name: u.court, item: `${siteUrl}/${u.slug}` }]
  const d = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: fil.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonScript(d) }} />
}
