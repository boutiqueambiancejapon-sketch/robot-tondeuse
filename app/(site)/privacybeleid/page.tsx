/** /privacybeleid — Privacybeleid (site en néerlandais seulement ; ailleurs 404). noindex : page légale. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { niche } from '@/niche.config'
import { estNl } from '@/lib/i18n/langue'
import { Privacybeleid } from '@/components/legal/JuridischNl'

export const metadata: Metadata = {
  title: { absolute: `Privacybeleid | ${niche.siteName}` },
  description: `Privacybeleid van de site ${niche.siteName}.`,
  robots: { index: false, follow: false },
}

export default function Page() {
  if (!estNl()) notFound()
  return <Privacybeleid />
}
