/**
 * Polices de Quel matelas choisir (site literie, DA finale validée le 08/12/2026) : Fraunces (titres, sérif douce, axe SOFT,
 * licence OFL, fichier latin téléchargé une fois depuis Google Fonts) et Nunito Sans
 * (texte, douce et lisible sur iPhone), fichiers servis par le site (next/font/local, aucune requête à Google).
 * Les 3 variables sont obligatoires ; la mono reprend Nunito Sans.
 */
import localFont from 'next/font/local'

export const fontDisplay = localFont({
  src: [{ path: './fonts/fraunces.woff2', weight: '500 700', style: 'normal' }],
  variable: '--next-font-display',
  adjustFontFallback: 'Times New Roman',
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
