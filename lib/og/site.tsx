/**
 * lib/og/site.tsx — images de partage, aux couleurs du site lu.
 * Quel Robot Tondeuse : direction « Atelier Vert » (papier crème, vert forêt, cuivre, Schibsted + Hanken Grotesk).
 * Autres sites du moteur (09/12/2026, propriétaire : « les OG c'est encore QRT ») : couleurs de niches/<site>/theme.css,
 * polices du site (profil.policesImage) et mascotte du site (profil.MascotteDessin, sinon Pop), comme la carte réponse.
 */
import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { PopDessin } from '@/components/gc/Pop'
import { profilC } from '@/lib/gc/profil'
import { paletteSite } from '@/lib/gc/carte-reponse'
import type { OgFontDef } from './assets'
import type { OgTheme } from './ShareCard'

/** Le site lu garde-t-il l'identité de QRT (images de partage historiques) ? */
export const OG_QRT = siteActif.id === 'robot-tondeuse'

const QRT_FONTS: OgFontDef[] = [
  { name: 'Schibsted Grotesk', file: 'schibsted-grotesk-latin-900-normal.woff', weight: 900 },
  { name: 'Schibsted Grotesk', file: 'schibsted-grotesk-latin-800-normal.woff', weight: 800 },
  { name: 'Hanken Grotesk', file: 'hanken-grotesk-latin-500-normal.woff', weight: 500 },
  { name: 'Hanken Grotesk', file: 'hanken-grotesk-latin-700-normal.woff', weight: 700 },
]

const C = {
  forestDeep: '#14241a',
  forest: '#1d3526',
  moss: '#3c6b45',
  sageLight: '#d6e2cf',
  sagePale: '#e6efe1',
  paper: '#f6f1e7',
  ivory: '#fffdf7',
  copper: '#c25a32',
  inkSoft: '#3d4a3f',
} as const

const QRT_THEME: OgTheme = {
  bg: C.paper,
  ink: C.forestDeep,
  inkSoft: C.inkSoft,
  pillBg: C.copper,
  pillInk: C.ivory,
  hookBg: C.sagePale,
  hookInk: C.forestDeep,
  hookBorder: C.forestDeep,
  photoBg: C.forest,
  display: 'Schibsted Grotesk',
  displayWeight: 900,
  body: 'Hanken Grotesk',
  charRatio: 1.15,
}

function RobotMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="18" stroke={C.forestDeep} strokeWidth="2" fill="none" />
      <rect x="11" y="14" width="18" height="13" rx="3" fill={C.forestDeep} />
      <circle cx="15" cy="27" r="2.5" fill={C.copper} />
      <circle cx="25" cy="27" r="2.5" fill={C.copper} />
      <circle cx="20" cy="18" r="1.5" fill={C.sageLight} />
      <path d="M14 10 L14 14 M20 8 L20 14 M26 10 L26 14" stroke={C.copper} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function QrtLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <RobotMark size={50} />
      <span style={{ fontFamily: 'Schibsted Grotesk', fontWeight: 800, fontSize: 34, color: C.forestDeep, letterSpacing: -0.5 }}>
        {niche.siteName}
      </span>
    </div>
  )
}

/** Panneau de remplacement quand l'article n'a pas de couverture : pelouse rayée + robot. */
function QrtFallback() {
  const stripes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: C.forest, position: 'relative' }}>
      {stripes.map((i) => (
        <div key={i} style={{ display: 'flex', width: '100%', height: 50, background: i % 2 === 0 ? C.moss : C.forest }} />
      ))}
      <div style={{ display: 'flex', position: 'absolute', top: 155, left: 115, width: 240, height: 240, borderRadius: 240, background: C.paper, alignItems: 'center', justifyContent: 'center' }}>
        <RobotMark size={180} />
      </div>
    </div>
  )
}

// ─── Autres sites du moteur ───────────────────────────────────────────────

/** Palette du site (theme.css), lue une fois au chargement du module : images de partage et cartes réponse. */
export const col = paletteSite(siteActif.id)
/** Polices propres au site pour les images (sinon les grotesques du moteur). */
export const polices = OG_QRT ? undefined : profilC().policesImage

export const OG_FONTS: OgFontDef[] = OG_QRT ? QRT_FONTS : polices ? [...polices.fichiers] : QRT_FONTS

export const OG_THEME: OgTheme = OG_QRT
  ? QRT_THEME
  : {
      bg: col('fond'),
      ink: col('texte'),
      inkSoft: col('doux'),
      pillBg: col('nuit'),
      pillInk: col('blanc'),
      hookBg: col('plaque'),
      hookInk: col('texte'),
      hookBorder: col('nuit'),
      photoBg: col('nuit'),
      display: polices?.titre ?? 'Schibsted Grotesk',
      displayWeight: polices ? 700 : 900,
      body: polices?.texte ?? 'Hanken Grotesk',
      charRatio: polices ? 1.02 : 1.15,
    }

/** L'image n'accepte que des éléments SVG simples : le dessin est déplié (fragments compris) en une liste plate. */
export function aplatir(n: ReactNode): ReactNode[] {
  return Children.toArray(n).flatMap((x) => (isValidElement(x) && x.type === Fragment ? aplatir((x as ReactElement<{ children?: ReactNode }>).props.children) : [x]))
}

/** Mascotte du site (robot pour QRT, Lolo pour la literie, Pop sinon), dans la pose demandée. */
export function OgMascotte({ size, pose = 'regard' }: { size: number; pose?: string }) {
  // Quel Robot Tondeuse : son robot, sur une pastille papier (jamais la mascotte d'un autre site).
  if (OG_QRT)
    return (
      <div style={{ display: 'flex', width: size, height: size, borderRadius: size, background: C.paper, alignItems: 'center', justifyContent: 'center' }}>
        <RobotMark size={Math.round(size * 0.78)} />
      </div>
    )
  const P = profilC()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      {aplatir(P.MascotteDessin ? P.MascotteDessin({ pose, palette: col }) : PopDessin({ pose: 'lunettes', palette: col }))}
    </svg>
  )
}

export function OgLogo() {
  if (OG_QRT) return <QrtLogo />
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <OgMascotte size={58} />
      <span style={{ fontFamily: OG_THEME.display, fontWeight: 700, fontSize: 34, color: col('texte'), letterSpacing: -0.3 }}>{niche.siteName}</span>
    </div>
  )
}

/** Étoiles fixes (même image d'un build à l'autre), en fraction du panneau. */
const ETOILES = [[0.1, 0.08], [0.3, 0.14], [0.55, 0.06], [0.8, 0.12], [0.9, 0.3], [0.15, 0.35], [0.7, 0.42], [0.4, 0.28]]

/** Panneau de remplacement quand la page n'a pas de photo : ciel de nuit du site et grande mascotte. */
export function OgFallback() {
  if (OG_QRT) return <QrtFallback />
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(160deg, ${col('nuit')} 0%, ${col('nuit-2')} 100%)` }}>
      <svg width={400} height={550} viewBox="0 0 400 550" style={{ position: 'absolute', left: 0, top: 0 }}>
        {ETOILES.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x * 400} cy={y * 550} r={3} fill={col('mais-clair')} fillOpacity={0.6} />
        ))}
      </svg>
      <OgMascotte size={300} />
    </div>
  )
}
