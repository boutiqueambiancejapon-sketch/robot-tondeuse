/**
 * Polices de Quel Matelas (site literie, 08/12/2026) : Bricolage Grotesque (titres, arrondie et franche) et Nunito Sans
 * (texte, douce et lisible sur iPhone), fichiers servis par le site (next/font/local, aucune requête à Google).
 * Les 3 variables sont obligatoires ; la mono reprend Nunito Sans.
 */
import localFont from 'next/font/local'

export const fontDisplay = localFont({
  src: [{ path: './fonts/bricolage.woff2', weight: '200 800', style: 'normal' }],
  variable: '--next-font-display',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontPrimary = localFont({
  src: [{ path: './fonts/nunitosans.woff2', weight: '300 900', style: 'normal' }],
  variable: '--next-font-primary',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontMono = localFont({
  src: [{ path: './fonts/nunitosans.woff2', weight: '300 900', style: 'normal' }],
  variable: '--next-font-mono',
  adjustFontFallback: 'Arial',
  preload: false,
  display: 'swap',
})
