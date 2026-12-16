import type { Metadata } from 'next'
import { fontDisplay, fontPrimary, fontMono } from '@site-actif/fonts'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { HREFLANG, langueActive } from '@/lib/i18n/langue'
import './globals.css'
import './alertes.css'
import './accessoires.css'
import './faq.css'
import './citable.css'
// Thème du site actif (variables seulement), après les valeurs de base : niches/<site>/theme.css.
import '@site-actif/theme.css'
// Styles du gabarit du site actif (gabarit A : niches/<site>/gabarit.css ; vide sur QRT).
import '@site-actif/gabarit.css'
import { fx } from '@/lib/i18n/langue'

// Polices du site actif : niches/<site>/fonts.ts (choisi par next.config.ts).

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
  ),
  title: {
    // Nom du site seulement dans le titre de l'accueil : la limite de 65 signes passe avant (propriétaire, 07/12/2026).
    template: '%s',
    default: `${niche.tagline} | ${niche.siteName}`.length <= 65 ? `${niche.tagline} | ${niche.siteName}` : niche.tagline,
  },
  description: niche.tagline,
  twitter: { card: 'summary_large_image' },
  robots: {
    index: siteActif.indexable,
    follow: siteActif.indexable,
    // Carte réponse (08/12/2026) : Google peut montrer les images en grand.
    googleBot: { index: siteActif.indexable, follow: siteActif.indexable, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: '/',
    ...(niche.locales.length > 1 ? {
      languages: Object.fromEntries(
        niche.locales.map((locale) => [locale, `https://${niche.domain}/${locale === niche.defaultLocale ? '' : locale}`])
      ),
    } : {}),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang={HREFLANG[langueActive()]}
      className={`${fontDisplay.variable} ${fontPrimary.variable} ${fontMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-to-content">
          {fx('Aller au contenu principal', 'Naar de hoofdinhoud')}
        </a>
        {children}
      </body>
    </html>
  )
}
