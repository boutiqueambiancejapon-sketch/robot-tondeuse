/**
 * Polices de Meilleur Vidéoprojecteur (DA « C » Soirée canapé, choisie par le propriétaire le 02/12/2026) :
 * Dela Gothic One (titres) et DM Sans (texte), fichiers servis par le site (next/font/local, aucune requête
 * fonts.googleapis.com, ni à la construction ni en ligne). Les 3 variables sont obligatoires ; la mono reprend DM Sans.
 */
import localFont from 'next/font/local'

export const fontDisplay = localFont({
  src: [{ path: './fonts/dela.woff2', weight: '400', style: 'normal' }],
  variable: '--next-font-display',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontPrimary = localFont({
  src: [
    { path: './fonts/dmsans-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dmsans-600.woff2', weight: '600 800', style: 'normal' },
  ],
  variable: '--next-font-primary',
  adjustFontFallback: 'Arial',
  preload: true,
  display: 'swap',
})

export const fontMono = localFont({
  src: [{ path: './fonts/dmsans-600.woff2', weight: '600 800', style: 'normal' }],
  variable: '--next-font-mono',
  adjustFontFallback: 'Arial',
  preload: false,
  display: 'swap',
})
