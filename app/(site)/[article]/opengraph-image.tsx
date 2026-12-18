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
import { cartesReponseC, gabaritC, racineC, slugsRacineGC } from '@/components/gc/routes'
import { parC, QRT_C } from '@/components/gc/qrt'
import { gabaritA, slugsRacine } from '@/components/ga/routes'
import { slugsAccessoires } from '@/components/accessoires/routes'
import { GET as carteReponsePng } from '@/app/img/reponse/[file]/route'

// Miniature de partage par article, générée au build (1200×630, JPEG).
export const size = OG_SIZE
export const contentType = 'image/jpeg'
export const alt = niche.siteName

export function generateStaticParams() {
  // Mêmes pages que app/(site)/[article]/page.tsx : sur les sites des gabarits A et C, jamais les 345 articles de QRT
  // (11/12/2026 : le vidéoprojecteur construisait leurs images de partage et dépassait le temps de construction).
  if (gabaritC && !QRT_C) return [...slugsRacineGC(), ...slugsAccessoires()].map((article) => ({ article }))
  if (gabaritA) return [...slugsRacine(), ...slugsAccessoires()].map((article) => ({ article }))
  return [...getAllStandaloneSlugs(), ...slugsAvisBase()].map((article) => ({ article }))
}

/** Avis d'un robot de la base : nom du robot, sans photo (l'image de partage n'utilise que nos fichiers). */
function avisBase(slug: string) {
  const r = slug.startsWith(PREFIXE) ? CATALOGUE.find((x) => `${PREFIXE}${x.id}` === slug) : undefined
  if (!r) return null
  const nom = nomRobot(r)
  return { pill: 'Avis', title: `Avis ${nom}`, shortTitle: nom, hook: null, meta: null, cover: undefined }
}

/** Titre et phrase de partage d'une page du gabarit C : titre Open Graph (sinon title), sans « | Nom du site ». */
function partagePageC(slug: string): { titre: string; court: string; phrase: string | null } | null {
  const m = racineC(slug)?.meta
  const brut = m?.openGraph?.title ?? m?.title
  const t = typeof brut === 'string' ? brut : brut && typeof brut === 'object' && 'absolute' in brut && typeof brut.absolute === 'string' ? brut.absolute : null
  if (!t) return null
  const titre = t.replace(/\s*[|·–-]\s*[^|·–-]*$/, (x) => (x.includes(niche.siteName) ? '' : x)).trim()
  // Version courte : la question seule (« Quel est le meilleur matelas ? »), sinon la partie avant les deux-points.
  const q = titre.indexOf('?')
  const court = q > 0 ? titre.slice(0, q + 1) : titre.split(' : ')[0]
  const d = typeof m?.description === 'string' ? m.description : null
  const phrase = d ? (d.length > 110 ? `${d.slice(0, d.lastIndexOf(' ', 107))}…` : d) : null
  return { titre, court, phrase }
}

export default async function Image({ params }: { params: Promise<{ article: string }> }) {
  const { article } = await params
  // Sites du gabarit C (09/12/2026) : une page qui a une carte réponse la partage telle quelle (même dessin que
  // /img/reponse), les autres prennent leur propre titre aux couleurs du site, jamais l'image de QRT.
  if (siteActif.gabaritC && parC(true, article)) {
    if (cartesReponseC().some((x) => x.slug === article)) {
      const r = await carteReponsePng(new Request('http://localhost/'), { params: Promise.resolve({ file: `${article}.png` }) })
      if (r.ok) return pngResponseToJpeg(r)
    }
    const pc = partagePageC(article)
    const fonts = await loadOgFonts(OG_FONTS)
    const png = new ImageResponse(
      <ShareCard theme={OG_THEME} pill={article === 'guides' ? 'Guides' : 'Comparatif'} title={pc?.titre ?? niche.siteName} shortTitle={pc?.court} hook={null} meta={pc?.phrase ?? null} photo={null} fallback={<OgFallback />} logo={<OgLogo />} />,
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
