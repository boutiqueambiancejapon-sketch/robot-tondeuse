/**
 * Polices de Quel Robot Aspirateur (maquette A validée le 29/11/2026) : Sora et JetBrains Mono, servies par le site
 * (next/font, jamais fonts.googleapis.com). Les 3 variables sont obligatoires.
 */
import { Sora, JetBrains_Mono } from 'next/font/google'

export const fontDisplay = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800'],
  variable: '--next-font-display',
  adjustFontFallback: true,
  preload: true,
  display: 'swap',
})

export const fontPrimary = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800'],
  variable: '--next-font-primary',
  adjustFontFallback: true,
  preload: false,
  display: 'swap',
})

export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--next-font-mono',
  adjustFontFallback: true,
  preload: false,
  display: 'swap',
})
