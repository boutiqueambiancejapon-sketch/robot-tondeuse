/** /wettelijke-vermeldingen — Wettelijke vermeldingen (site en néerlandais seulement ; ailleurs 404). noindex : page légale. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { niche } from '@/niche.config'
import { estNl } from '@/lib/i18n/langue'
import { WettelijkeVermeldingen } from '@/components/legal/JuridischNl'

export const metadata: Metadata = {
  title: { absolute: `Wettelijke vermeldingen | ${niche.siteName}` },
  description: `Wettelijke vermeldingen van de site ${niche.siteName}.`,
  robots: { index: false, follow: false },
}

export default function Page() {
  if (!estNl()) notFound()
  return <WettelijkeVermeldingen />
}
