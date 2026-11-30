/**
 * lib/server/marques-base.ts — quelles marques ont une page « Robot tondeuse <marque> » (lib/marques-base.ts) :
 * publiées dans un lot de data/marques-lots.json, au moins 3 modèles, sans page /choisir/<marque> ni adresse prise.
 * Lit les articles : côté serveur seulement.
 */
import { getAllStandaloneArticles } from '@/lib/articles'
import { dateModifMarque, gamme, lotDeMarque, marqueIndexable, marquesPubliees, MIN_MODELES, slugMarque } from '@/lib/marques-base'
import { BASE } from '@/lib/server/avis-base'
import { niche } from '@/niche.config'

/** Marques qui ont déjà leur page (/choisir/<marque>) : pas de deuxième page sur la même intention. */
const AVEC_PAGE = new Set(niche.categories.map((c) => c.label))

function marquesServies(): string[] {
  const slugs = new Set(getAllStandaloneArticles().map((a) => a.slug))
  return marquesPubliees().filter((m) => !AVEC_PAGE.has(m) && !slugs.has(slugMarque(m)) && gamme(m, BASE).length >= MIN_MODELES)
}

export const slugsMarqueBase = () => marquesServies().map(slugMarque)
export const marqueDe = (slug: string) => marquesServies().find((m) => slugMarque(m) === slug) ?? null
export const estMarqueBase = (slug: string) => slug.startsWith('robot-tondeuse-') && marqueDe(slug) !== null

/** Adresse de la page marque, si elle existe (liens depuis /marques et les avis). */
export const hrefMarque = (marque: string) => (marquesServies().includes(marque) ? `/${slugMarque(marque)}` : undefined)

/** Même adresse, seulement si la page est indexable : le fil d'Ariane d'un avis ne mène jamais vers une page en noindex. */
export const hrefMarqueIndexable = (marque: string) => {
  const h = hrefMarque(marque)
  return h && marqueIndexable(gamme(marque, BASE)).ok ? h : undefined
}

/** Pages indexables (plan du site), avec leur date de mise à jour. */
export function marquesIndexables(): { slug: string; modifie: string }[] {
  return marquesServies()
    .filter((m) => marqueIndexable(gamme(m, BASE)).ok)
    .map((m) => ({ slug: slugMarque(m), modifie: dateModifMarque(gamme(m, BASE), lotDeMarque(m)?.publie_le ?? '') }))
}
