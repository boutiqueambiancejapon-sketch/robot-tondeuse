/**
 * Polices de Quelle TV choisir (DA B « Le mètre du salon », choisie le 13/12/2026) : Space Grotesk (titres) et Inter
 * (texte), fichiers variables latins de Fontsource (licence OFL), servis par le site (next/font/local, aucune requête à
 * Google). Les 3 variables sont obligatoires ; la mono reprend Inter.
 */
import localFont from 'next/font/local'

export const fontDisplay = localFont({
  src: [{ path: './fonts/spacegrotesk.woff2', weight: '300 700', style: 'normal' }],
  variable: '--next-font-display',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontPrimary = localFont({
  src: [{ path: './fonts/inter.woff2', weight: '100 900', style: 'normal' }],
  variable: '--next-font-primary',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontMono = localFont({
  src: [{ path: './fonts/inter.woff2', weight: '100 900', style: 'normal' }],
  variable: '--next-font-mono',
  adjustFontFallback: 'Arial',
  preload: false,
  display: 'swap',
})
