/**
 * Petits éléments de décor du gabarit C, sans dépendance au profil du site (importables depuis niches/<site>) : ciel
 * étoilé fixe (aucune animation) et photo d'ambiance avec texte de remplacement. Auteur gardé pour la ligne de crédits.
 */
import Image from 'next/image'

export type PhotoAmbiance = { src: string; alt: string; auteur: string; largeur: number; hauteur: number }

const ETOILES: [number, number, number, number][] = [[20, 30, .54, .5], [70, 140, .4, .4], [120, 60, .63, .6], [180, 20, .45, .4], [230, 110, .5, .5], [300, 40, .68, .6], [350, 150, .45, .35], [390, 80, .54, .5], [260, 175, .4, .4], [40, 95, .45, .45]]

export function Etoiles() {
  return (
    <svg className="lt-etoiles" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {ETOILES.map(([x, y, r, o]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r * 2} style={{ fill: 'var(--c-fond)', opacity: o }} />
      ))}
    </svg>
  )
}

/** Dossier de l'aperçu statique (APERCU_BASE, next.config.ts) : next/image ne l'ajoute pas à une adresse en texte. */
const BASE = process.env.APERCU_BASE && /^\/[a-z0-9-]+$/.test(process.env.APERCU_BASE) ? process.env.APERCU_BASE : ''

/** Photos déjà en webp 1 200 px (20 à 60 ko) : servies telles quelles, ce qui marche aussi dans l'aperçu statique. */
export function Photo({ p, className, priority, sizes = '(min-width: 900px) 40vw, 90vw' }: { p: PhotoAmbiance; className?: string; priority?: boolean; sizes?: string }) {
  return <Image className={className} src={`${BASE}${p.src}`} unoptimized alt={p.alt} width={p.largeur} height={p.hauteur} sizes={sizes} priority={priority} loading={priority ? undefined : 'lazy'} />
}

/** « Photos d'ambiance : A, B (Unsplash). Ce ne sont pas des clients. », auteurs sans doublon. */
export const creditsAmbiance = (ps: PhotoAmbiance[]) => `Photos d’ambiance : ${[...new Set(ps.map((p) => p.auteur))].join(', ')} (Unsplash). Ce ne sont pas des clients.`
