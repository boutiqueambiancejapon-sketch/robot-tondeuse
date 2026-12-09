import { ImageResponse } from 'next/og'
import { niche } from '@/niche.config'

// Icône d'onglet et d'écran d'accueil de chaque site (09/12/2026 : aucun site produits n'en avait, /favicon.ico en 404).
// Carré arrondi couleur de nuit de la palette, initiale du produit (M pour matelas) dans la couleur d'accent claire.
export function icone(cote: number) {
  const lettre = (niche.entity || niche.siteName).trim().charAt(0).toUpperCase()
  const { accent2, accent3 } = niche.palette
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: accent3,
          color: accent2,
          borderRadius: Math.round(cote * 0.22),
          fontSize: Math.round(cote * 0.68),
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {lettre}
      </div>
    ),
    { width: cote, height: cote },
  )
}
