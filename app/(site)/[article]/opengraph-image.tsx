import { ImageResponse } from 'next/og'
import { getAllStandaloneSlugs, getStandaloneArticle } from '@/lib/articles'
import { loadOgFonts, loadOgPhoto, pngResponseToJpeg } from '@/lib/og/assets'
import { articleOg } from '@/lib/og/data'
import { OG_SIZE, PHOTO, ShareCard } from '@/lib/og/ShareCard'
import { OG_FONTS, OG_THEME, OgFallback, OgLogo } from '@/lib/og/site'
import { niche } from '@/niche.config'
import { slugsAvisBase } from '@/lib/server/avis-base'
import { CATALOGUE } from '@/lib/radar-fiche'
import { nomRobot } from '@/lib/radar'
import { PREFIXE } from '@/lib/avis-base'
import { siteActif } from '@/niches'
import { cartesReponseC, racineC } from '@/components/gc/routes'
import { GET as carteReponsePng } from '@/app/img/reponse/[file]/route'

// Miniature de partage par article, générée au build (1200×630, JPEG).
export const size = OG_SIZE
export const contentType = 'image/jpeg'
export const alt = niche.siteName

export function generateStaticParams() {
  return [...getAllStandaloneSlugs(), ...slugsAvisBase()].map((article) => ({ article }))
}

/** Avis d'un robot de la base : nom du robot, sans photo (l'image de partage n'utilise que nos fichiers). */
function avisBase(slug: string) {
  const r = slug.startsWith(PREFIXE) ? CATALOGUE.find((x) => `${PREFIXE}${x.id}` === slug) : undefined
  if (!r) return null
  const nom = nomRobot(r)
  return { pill: 'Avis', title: `Avis ${nom}`, shortTitle: nom, hook: null, meta: null, cover: undefined }
}

/** Titre de partage d'une page du gabarit C (classement, marques, guides…) : son titre Open Graph, sinon son title. */
function titrePageC(slug: string): string | null {
  const m = racineC(slug)?.meta
  const t = m?.openGraph?.title ?? m?.title
  if (typeof t === 'string') return t
  if (t && typeof t === 'object' && 'absolute' in t && typeof t.absolute === 'string') return t.absolute
  return null
}

export default async function Image({ params }: { params: Promise<{ article: string }> }) {
  const { article } = await params
  // Sites du gabarit C (09/12/2026) : une page qui a une carte réponse la partage telle quelle (même dessin que
  // /img/reponse), les autres prennent leur propre titre aux couleurs du site, jamais l'image de QRT.
  if (siteActif.gabaritC) {
    if (cartesReponseC().some((x) => x.slug === article)) {
      const r = await carteReponsePng(new Request('http://localhost/'), { params: Promise.resolve({ file: `${article}.png` }) })
      if (r.ok) return pngResponseToJpeg(r)
    }
    const titre = titrePageC(article) ?? niche.siteName
    const [fonts] = await Promise.all([loadOgFonts(OG_FONTS)])
    const png = new ImageResponse(
      <ShareCard theme={OG_THEME} pill={article === 'guides' ? 'Guides' : 'Comparatif'} title={titre} shortTitle={titre.split(' : ')[0]} hook={null} meta={null} photo={null} fallback={<OgFallback />} logo={<OgLogo />} />,
      { ...OG_SIZE, fonts },
    )
    return pngResponseToJpeg(png)
  }
  const data = getStandaloneArticle(article)
  const og = data
    ? articleOg({ ...data.meta, slug: article }, data.content)
    : avisBase(article) ?? { pill: 'Guide', title: niche.siteName, shortTitle: niche.siteName, hook: null, meta: null, cover: undefined }
  const [fonts, photo] = await Promise.all([loadOgFonts(OG_FONTS), loadOgPhoto(og.cover, PHOTO.width, PHOTO.height)])
  const png = new ImageResponse(
    <ShareCard theme={OG_THEME} pill={og.pill} title={og.title} shortTitle={og.shortTitle} hook={og.hook} meta={og.meta} photo={photo} fallback={<OgFallback />} logo={<OgLogo />} />,
    { ...OG_SIZE, fonts },
  )
  return pngResponseToJpeg(png)
}
