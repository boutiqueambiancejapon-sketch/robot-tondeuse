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
import { sansVeuve, carteReponseDe, cheminCarteReponse, ECART_MASCOTTE, FORMATS_CARTE, miseEnPageReponse, paletteSite, type FormatCarte } from '@/lib/gc/carte-reponse'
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
  return l.length ? l.flatMap((g) => (['large', 'carre'] as const).map((fm) => ({ file: cheminCarteReponse(g.slug, fm).split('/').pop()! }))) : [{ file: 'aucune.png' }]
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const carre = file.endsWith('-carre.png')
  const slug = file.replace(/(-carre)?\.png$/, '')
  const g = [...guidesC(), ...piliersC()].find((x) => x.slug === slug)
  const c = g ? carteReponseDe(g.carteReponse) : null
  if (!c) return new Response('Not found', { status: 404 })
  const fm: FormatCarte = carre ? 'carre' : 'large'
  const F = FORMATS_CARTE[fm]
  // Réponse et mascotte sur la même ligne, centrées l'une sur l'autre ; la taille de la réponse suit la place restante.
  const rep = miseEnPageReponse(c.reponse, F.width - 2 * F.pad - F.mascotte - ECART_MASCOTTE, F.reponseMax)
  const col = paletteSite(siteActif.id)
  // Nom et domaine identiques (« Quel matelas choisir » = quel-matelas-choisir.com) : le domaine seul, sans redite.
  const piedCarte = niche.domain.replace(/\.[a-z]+$/, '').replace(/-/g, ' ') === niche.siteName.toLowerCase() ? niche.domain : `${niche.siteName} · ${niche.domain}`
  const fonts = await loadOgFonts(OG_FONTS)
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: col('nuit'), color: col('blanc'), padding: F.pad, fontFamily: 'Hanken Grotesk' }}>
        <div style={{ display: 'flex', fontSize: F.question, fontWeight: 700, lineHeight: 1.2, color: col('sur-nuit') }}>{sansVeuve(c.question)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: ECART_MASCOTTE }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {rep.lignes.map((l) => (
              <div key={l} style={{ display: 'flex', whiteSpace: 'nowrap', fontFamily: 'Schibsted Grotesk', fontWeight: 900, fontSize: rep.taille, lineHeight: 1.04, color: col('mais') }}>{l}</div>
            ))}
          </div>
          <svg width={F.mascotte} height={F.mascotte} viewBox="0 0 64 64">
            {aplatir((profilC().MascotteDessin ?? PopDessin)({ pose: 'lunettes', palette: col }))}
          </svg>
        </div>
        <div style={{ display: 'flex', fontSize: F.detail, fontWeight: 500, lineHeight: 1.3 }}>{sansVeuve(c.detail)}</div>
        <div style={{ display: 'flex', fontSize: F.pied, fontWeight: 700, color: col('sur-nuit') }}>{piedCarte}</div>
      </div>
    ),
    { width: F.width, height: F.height, fonts, headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  )
}
