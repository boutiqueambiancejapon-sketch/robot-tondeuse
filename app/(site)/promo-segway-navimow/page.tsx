/** /promo-segway-navimow — prix du jour des robots Segway Navimow notés face à leur prix habituel (lib/promos-qrt.ts). */
import type { Metadata } from 'next'
import { PromoQrt } from '@/components/promos/PromoQrt'
import { pagesPromoQrt } from '@/lib/promos-qrt'
import { metaPromoQrt } from '@/lib/promos-qrt-meta'

export const revalidate = 3600

export function generateMetadata(): Metadata {
  return metaPromoQrt(pagesPromoQrt().find((p) => p.marque === 'Segway Navimow'))
}

export default function Page() {
  return <PromoQrt marque="Segway Navimow" />
}
