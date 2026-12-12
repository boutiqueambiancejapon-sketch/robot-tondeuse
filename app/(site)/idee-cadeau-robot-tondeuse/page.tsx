/** /idee-cadeau-robot-tondeuse — robots notés par budget et par jardin, au prix du jour (lib/promos-qrt.ts). */
import type { Metadata } from 'next'
import { CadeauQrt } from '@/components/promos/PromoQrt'
import { pageCadeauQrt } from '@/lib/promos-qrt'
import { metaPromoQrt } from '@/lib/promos-qrt-meta'

export const revalidate = 3600

export function generateMetadata(): Metadata {
  return metaPromoQrt(pageCadeauQrt())
}

export default function Page() {
  return <CadeauQrt />
}
