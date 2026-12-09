/**
 * /img/reponse/<slug>.png — carte réponse d'un guide du gabarit C (règle du 08/12/2026) : la question, la réponse en gros,
 * son détail, la mascotte et le nom du site. Construite au build pour chaque guide qui a `carteReponse` (aucun appel payant).
 */
import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react'
import { ImageResponse } from 'next/og'
import { PopDessin } from '@/components/gc/Pop'
import { profilC } from '@/lib/gc/profil'
import { guidesC, piliersC } from '@/components/gc/routes'
import { loadOgFonts } from '@/lib/og/assets'
import { OG_FONTS } from '@/lib/og/site'
import { CARTE_REPONSE_TAILLE, carteReponseDe, paletteSite } from '@/lib/gc/carte-reponse'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'

/** L'image n'accepte que des éléments SVG simples : on déplie le dessin (fragments compris) en une liste plate. */
function aplatir(n: ReactNode): ReactNode[] {
  return Children.toArray(n).flatMap((x) => (isValidElement(x) && x.type === Fragment ? aplatir((x as ReactElement<{ children?: ReactNode }>).props.children) : [x]))
}

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  const l = [...guidesC(), ...piliersC()].filter((g) => carteReponseDe(g.carteReponse))
  // Un paramètre factice quand aucun guide n'a de carte (Next refuse une liste vide en export statique).
  return l.length ? l.map((g) => ({ file: `${g.slug}.png` })) : [{ file: 'aucune.png' }]
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const g = [...guidesC(), ...piliersC()].find((x) => `${x.slug}.png` === file)
  const c = g ? carteReponseDe(g.carteReponse) : null
  if (!c) return new Response('Not found', { status: 404 })
  const col = paletteSite(siteActif.id)
  const fonts = await loadOgFonts(OG_FONTS)
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: col('nuit'), color: col('blanc'), padding: '56px 64px', fontFamily: 'Hanken Grotesk' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: col('sur-nuit'), maxWidth: 820 }}>{c.question}</div>
          <div style={{ display: 'flex', fontFamily: 'Schibsted Grotesk', fontWeight: 900, fontSize: c.reponse.length > 12 ? 120 : 170, lineHeight: 1, color: col('mais') }}>{c.reponse}</div>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 500, lineHeight: 1.3, maxWidth: 860 }}>{c.detail}</div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: col('sur-nuit') }}>{`${niche.siteName} · ${niche.domain}`}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <svg width="230" height="230" viewBox="0 0 64 64">
            {aplatir((profilC().MascotteDessin ?? PopDessin)({ pose: 'lunettes', palette: col }))}
          </svg>
        </div>
      </div>
    ),
    { ...CARTE_REPONSE_TAILLE, fonts, headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  )
}
