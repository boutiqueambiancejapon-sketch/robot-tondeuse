/**
 * /img/reponse/<slug>.png — carte réponse d'une page du gabarit C (règle du 08/12/2026, refaite après le retour du
 * propriétaire du 09/12/2026) : la question, la réponse en phrase courte et en gros dans la police de titre du site, une
 * ligne de détail, la source en petite mention, la mascotte en grand (un tiers de la carte) dans une pose liée au sujet,
 * le domaine en petit. Fond nuit du site avec un ciel étoilé discret. Construite au build (aucun appel payant).
 * Pages : guides, page « Bien choisir », facettes « Meilleur … » (cartesReponseC).
 */
import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react'
import { ImageResponse } from 'next/og'
import { PopDessin } from '@/components/gc/Pop'
import { profilC } from '@/lib/gc/profil'
import { cartesReponseC } from '@/components/gc/routes'
import { loadOgFonts } from '@/lib/og/assets'
import { OG_FONTS } from '@/lib/og/site'
import { sansVeuve, cheminCarteReponse, FORMATS_CARTE, paletteSite, phraseEnGros, type FormatCarte } from '@/lib/gc/carte-reponse'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'

/** L'image n'accepte que des éléments SVG simples : on déplie le dessin (fragments compris) en une liste plate. */
function aplatir(n: ReactNode): ReactNode[] {
  return Children.toArray(n).flatMap((x) => (isValidElement(x) && x.type === Fragment ? aplatir((x as ReactElement<{ children?: ReactNode }>).props.children) : [x]))
}

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  const l = cartesReponseC()
  // Un paramètre factice quand aucune page n'a de carte (Next refuse une liste vide en export statique).
  return l.length ? l.flatMap((x) => (['large', 'carre'] as const).map((fm) => ({ file: cheminCarteReponse(x.slug, fm).split('/').pop()! }))) : [{ file: 'aucune.png' }]
}

/** Étoiles fixes (pas de hasard : l'image doit être identique d'un build à l'autre), en fraction de la largeur/hauteur. */
const ETOILES = [[0.06, 0.1], [0.22, 0.06], [0.4, 0.13], [0.55, 0.05], [0.68, 0.16], [0.83, 0.08], [0.95, 0.2], [0.9, 0.42], [0.62, 0.36], [0.04, 0.55]]

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const carre = file.endsWith('-carre.png')
  const slug = file.replace(/(-carre)?\.png$/, '')
  const c = cartesReponseC().find((x) => x.slug === slug)?.carte ?? null
  if (!c) return new Response('Not found', { status: 404 })
  const fm: FormatCarte = carre ? 'carre' : 'large'
  const F = FORMATS_CARTE[fm]
  const P = profilC()
  const col = paletteSite(siteActif.id)
  const polices = P.policesImage
  const titre = polices?.titre ?? 'Schibsted Grotesk'
  const texte = polices?.texte ?? 'Hanken Grotesk'
  const fonts = await loadOgFonts(polices ? [...polices.fichiers] : OG_FONTS)
  // Mascotte : un tiers de la largeur (large) ; à droite du détail (carré).
  const largeurTexte = carre ? F.width - 2 * F.pad : F.width - 2 * F.pad - F.mascotte - 24 + F.pad / 2
  // Réponse très courte (« 2,66 m ») : une ligne, plus grande encore.
  const rep = phraseEnGros(c.reponse, largeurTexte, c.reponse.length <= 12 ? Math.round(F.reponseMax * 1.6) : F.reponseMax, F.reponseMin, 3, polices ? 0.98 : 1.04)
  // Nom et domaine identiques (« Quel matelas choisir » = quel-matelas-choisir.com) : le domaine seul, sans redite.
  const pied = niche.domain.replace(/\.[a-z]+$/, '').replace(/-/g, ' ') === niche.siteName.toLowerCase() ? niche.domain : `${niche.siteName} · ${niche.domain}`
  const mascotte = (
    <svg width={F.mascotte} height={F.mascotte} viewBox="0 0 64 64">
      {aplatir(P.MascotteDessin ? P.MascotteDessin({ pose: c.pose ?? 'regard', palette: col }) : PopDessin({ pose: 'lunettes', palette: col }))}
    </svg>
  )
  const question = <div style={{ display: 'flex', fontFamily: texte, fontSize: F.question, fontWeight: 700, lineHeight: 1.2, color: col('blanc') }}>{sansVeuve(c.question)}</div>
  const reponse = (
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: carre ? 22 : 18 }}>
      {rep.lignes.map((l) => (
        <div key={l} style={{ display: 'flex', whiteSpace: 'nowrap', fontFamily: titre, fontWeight: 700, fontSize: rep.taille, lineHeight: 1.08, color: col('mais') }}>{l}</div>
      ))}
    </div>
  )
  const detail = <div style={{ display: 'flex', fontFamily: texte, fontSize: F.detail, fontWeight: 500, lineHeight: 1.3, color: col('sur-nuit'), marginTop: 18 }}>{sansVeuve(c.detail)}</div>
  const basDePage = (
    <div style={{ display: 'flex', flexDirection: carre ? 'column' : 'row', alignItems: carre ? 'flex-start' : 'center', gap: carre ? 12 : 18, fontFamily: texte, fontSize: F.pied, fontWeight: 700 }}>
      {c.source ? <div style={{ display: 'flex', padding: '6px 16px', borderRadius: 999, background: col('nuit-3'), color: col('mais-clair'), whiteSpace: 'nowrap' }}>{c.source}</div> : null}
      <div style={{ display: 'flex', color: col('sur-nuit'), whiteSpace: 'nowrap' }}>{pied}</div>
    </div>
  )
  return new ImageResponse(
    (
      <div style={{ display: 'flex', position: 'relative', width: '100%', height: '100%', background: `linear-gradient(160deg, ${col('nuit')} 0%, ${col('nuit-2')} 100%)`, padding: F.pad }}>
        <svg width={F.width} height={F.height} viewBox={`0 0 ${F.width} ${F.height}`} style={{ position: 'absolute', left: 0, top: 0 }}>
          {ETOILES.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x * F.width} cy={y * F.height} r={carre ? 3 : 2.6} fill={col('mais-clair')} fillOpacity={0.55} />
          ))}
        </svg>
        {carre ? (
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
            {question}
            {reponse}
            <div style={{ display: 'flex', flex: 1, alignItems: 'flex-end', gap: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, height: '100%', paddingBottom: 4 }}>
                {detail}
                {basDePage}
              </div>
              <div style={{ display: 'flex', marginRight: -F.pad / 2, marginBottom: -F.pad / 2 }}>{mascotte}</div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', width: '100%', height: '100%', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
                {question}
                {reponse}
                {detail}
              </div>
              {basDePage}
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', marginRight: -F.pad / 2, marginBottom: -F.pad / 2 }}>{mascotte}</div>
          </div>
        )}
      </div>
    ),
    { width: F.width, height: F.height, fonts, headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  )
}
