/** Métadonnées des pages promos QRT (lib/promos-qrt.ts) : title absolu, canonique, carte réponse en image de partage, noindex sous 3 robots notés. */
import type { Metadata } from 'next'
import { niche } from '@/niche.config'
import { cheminCarteReponse } from '@/lib/gc/carte-reponse'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export function metaPromoQrt(p: { slug: string; title: string; description: string; indexable: boolean } | null | undefined): Metadata {
  if (!p) return {}
  const url = `${SITE_URL}/${p.slug}`
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    ...(p.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: { images: [{ url: `${SITE_URL}${cheminCarteReponse(p.slug)}`, width: 1200, height: 630 }], title: p.title, description: p.description, url, siteName: niche.siteName, type: 'website' },
  }
}
