import { ImageResponse } from 'next/og'
import { getAllArticles } from '@/lib/blog'
import { loadOgFonts, loadOgPhoto, pngResponseToJpeg } from '@/lib/og/assets'
import { countProducts } from '@/lib/og/data'
import { OG_SIZE, PHOTO, ShareCard } from '@/lib/og/ShareCard'
import { OG_FONTS, OG_QRT, OG_THEME, OgFallback, OgLogo } from '@/lib/og/site'
import { ogSafe } from '@/lib/og/text'
import { profilC } from '@/lib/gc/profil'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'

// Image de partage par défaut (accueil et pages sans image dédiée).
export const alt = `${niche.siteName} — ${niche.tagline}`
export const size = OG_SIZE
export const contentType = 'image/jpeg'

/**
 * Accueil des autres sites du moteur (09/12/2026, propriétaire : « les OG c'est encore QRT ») : titre de l'accueil du
 * site, nombre de modèles de son catalogue, photo d'ambiance de l'accueil (sinon ciel de nuit et mascotte).
 */
function accueilSite() {
  const titre = siteActif.gabaritC?.accueil.title ?? `${niche.heroPrefix} ${niche.heroSuffix}`
  const modeles = siteActif.fiches?.catalogue.length ?? 0
  const photo = profilC().accueilCro?.photos[0]?.src
  return { titre, modeles, photo }
}

export default async function OGImage() {
  if (!OG_QRT) {
    const a = accueilSite()
    const [fonts, photo] = await Promise.all([loadOgFonts(OG_FONTS), loadOgPhoto(a.photo, PHOTO.width, PHOTO.height)])
    const png = new ImageResponse(
      <ShareCard
        theme={OG_THEME}
        pill="Guides · Comparatifs · Outils"
        title={ogSafe(a.titre)}
        hook={a.modeles ? { big: String(a.modeles), small: ['modèles', 'comparés'] } : null}
        meta={null}
        photo={photo}
        fallback={<OgFallback />}
        logo={<OgLogo />}
      />,
      { ...OG_SIZE, fonts },
    )
    return pngResponseToJpeg(png)
  }
  const guides = getAllArticles().length
  const models = countProducts()
  const [fonts, photo] = await Promise.all([
    loadOgFonts(OG_FONTS),
    loadOgPhoto('/images/robots/mammotion-yuka-mini-2-jardin.jpeg', PHOTO.width, PHOTO.height),
  ])
  const png = new ImageResponse(
    <ShareCard
      theme={OG_THEME}
      pill="Avis · Comparatifs · Outils"
      title={ogSafe('Quel robot tondeuse choisir pour votre jardin ?')}
      hook={{ big: String(guides), small: ['guides et', 'comparatifs'] }}
      meta={models ? `${models} robots en fiche détaillée` : null}
      photo={photo}
      fallback={<OgFallback />}
      logo={<OgLogo />}
    />,
    { ...OG_SIZE, fonts },
  )
  return pngResponseToJpeg(png)
}
