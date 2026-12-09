/**
 * lib/gc/couvertures.ts — couverture 3:2 des guides (propriétaire, 09/12/2026) : photo de chambre + mascotte dessinée,
 * générée une fois par guide par scripts/gc/couvertures-guides.mjs. Elle sert à la carte du guide (blog, rubriques) et
 * à l'image de partage. Sans couverture, la carte affiche un repli dessiné avec la mascotte, jamais un cadre vide.
 * Registre : niches/<site>/couvertures.json (alt, largeur, hauteur) ; fichier : public/images/<site>/guides/<slug>.webp.
 */
import { existsSync, readFileSync } from 'fs'
import path from 'path'

/** partage : copie JPEG pour l'image de partage (og:image), certains réseaux ne lisent pas le WebP. */
export type Couverture = { src: string; alt: string; width: number; height: number; partage?: string }

type Entree = { alt?: string; largeur?: number; hauteur?: number }

const registres = new Map<string, Record<string, Entree>>()
function registre(site: string): Record<string, Entree> {
  if (!registres.has(site)) {
    let r: Record<string, Entree> = {}
    try {
      r = JSON.parse(readFileSync(path.join(process.cwd(), 'niches', site, 'couvertures.json'), 'utf8'))
    } catch {
      r = {}
    }
    registres.set(site, r)
  }
  return registres.get(site)!
}

export const cheminCouverture = (site: string, slug: string) => `/images/${site}/guides/${slug}.webp`

/** Couverture d'un guide, ou null si le fichier ou son texte alternatif manquent (le repli dessiné prend alors la place). */
export function couvertureDe(site: string, slug: string): Couverture | null {
  const e = registre(site)[slug]
  const src = cheminCouverture(site, slug)
  if (!e?.alt || !existsSync(path.join(process.cwd(), 'public', src))) return null
  const jpg = src.replace(/\.webp$/, '.jpg')
  return { src, alt: e.alt, width: e.largeur ?? 1200, height: e.hauteur ?? 800, ...(existsSync(path.join(process.cwd(), 'public', jpg)) ? { partage: jpg } : {}) }
}
