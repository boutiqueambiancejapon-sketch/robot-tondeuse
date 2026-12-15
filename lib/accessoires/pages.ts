/**
 * lib/accessoires/pages.ts — pages de la catégorie « accessoires » du site lu (côté serveur) : hub et sous-pages de chaque
 * rubrique, produits principaux et leurs mesures, bloc des fiches. Commun à tous les gabarits : les fiches sont soit le
 * catalogue du gabarit (fiches du site), soit la base des avis (sites dont les fiches restent des articles).
 */
import { siteActif } from '@/niches'
import { produitsA } from '@/lib/ga/donnees'
import { CATALOGUE } from '@/lib/radar-fiche'
import { hrefsRobots } from '@/lib/server/avis-base'
import { concerne, pagesCalculees, type ArticleAffiche, type PageCalculee } from './calcul'

export { concerne }
import type { Principal, RubriqueAccessoires } from './types'

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null)

let principauxMemo: Principal[] | null = null
let principauxDe: unknown = null
/** Produits principaux publiés (une fiche en ligne), avec leurs mesures : catalogue du site, sinon mesures.json. */
export function principaux(): Principal[] {
  // Fiches lues au rendu (docs/usine/prix-au-rendu.md) : recalcul quand un nouveau relevé change l'objet des fiches.
  if (principauxMemo && principauxDe === siteActif.fiches) return principauxMemo
  principauxDe = siteActif.fiches
  const acc = siteActif.accessoires
  const mesures = acc?.mesures ?? {}
  if (siteActif.fiches) {
    principauxMemo = produitsA(siteActif.fiches).map((x) => {
      const c = x.p.caracteristiques
      const m = mesures[x.p.id]
      return { id: x.p.id, nom: x.nom, marque: x.p.marque, href: x.href, longueur_cm: m?.longueur_cm ?? num(c.longueur_cm), largeur_cm: m?.largeur_cm ?? num(c.largeur_cm), hauteur_cm: m?.hauteur_cm ?? num(c.hauteur_cm), poids_kg: m?.poids_kg ?? num(c.poids_kg), source: m?.source ?? x.p.sources[0] ?? null, attributs: c }
    })
  } else {
    const hrefs = hrefsRobots(CATALOGUE.map((r) => r.id))
    principauxMemo = CATALOGUE.flatMap((r) => {
      const href = hrefs.get(r.id)
      if (!href) return []
      const m = mesures[r.id]
      return [{ id: r.id, nom: `${r.marque} ${r.modele}`, marque: r.marque, href, longueur_cm: m?.longueur_cm ?? null, largeur_cm: m?.largeur_cm ?? null, hauteur_cm: m?.hauteur_cm ?? null, poids_kg: m?.poids_kg ?? num((r as unknown as Record<string, unknown>).poids_kg), source: m?.source ?? null, attributs: r as unknown as Record<string, unknown> }]
    })
  }
  return principauxMemo
}

export type PageServie = PageCalculee

let pagesMemo: { releve: unknown; principaux: Principal[]; heure: number; pages: PageServie[] } | null = null
/** Toutes les pages d'accessoires du site, servies même vides (noindex) pour que l'adresse existe dès le premier relevé. */
export function pagesAccessoires(): PageServie[] {
  const acc = siteActif.accessoires
  const releve = acc?.releve ?? null
  const pr = principaux()
  // Relevé lu au rendu : recalcul à chaque nouveau relevé, et une fois par heure (un prix trop ancien doit disparaître).
  const heure = Math.floor(Date.now() / 3_600_000)
  if (pagesMemo && pagesMemo.releve === releve && pagesMemo.principaux === pr && pagesMemo.heure === heure) return pagesMemo.pages
  const pages = acc ? pagesCalculees(acc, pr, Date.now()) : []
  pagesMemo = { releve, principaux: pr, heure, pages }
  return pages
}

export const pageAccessoire = (slug: string) => pagesAccessoires().find((x) => x.p.slug === slug) ?? null
export const slugsAccessoires = () => pagesAccessoires().map((x) => x.p.slug)
export const slugsAccessoiresIndexables = () => pagesAccessoires().filter((x) => x.indexable).map((x) => x.p.slug)
/** Hubs ouverts à Google : seuls eux reçoivent des liens (menu, fiches, guides). */
export const hubsOuverts = () => pagesAccessoires().filter((x) => x.hub && x.indexable)

export type BlocFiche = { r: RubriqueAccessoires; href: string; compatibles: ArticleAffiche[]; mesure: boolean }
/** Bloc des fiches : pour chaque hub ouvert, les articles qui conviennent à ce produit (ou le lien seul, sans mesure). */
export function accessoiresDuProduit(id: string): BlocFiche[] {
  const p = principaux().find((x) => x.id === id)
  return hubsOuverts().filter((h) => !p || concerne(h.p, p)).map((h) => ({
    r: h.r,
    href: `/${h.p.slug}`,
    compatibles: p ? h.articles.filter((a) => a.compatibles.some((c) => c.id === p.id)) : [],
    mesure: Boolean(p && (h.r.compat?.mode === 'charge' ? p.poids_kg : p.longueur_cm && p.largeur_cm && p.hauteur_cm)),
  }))
}
