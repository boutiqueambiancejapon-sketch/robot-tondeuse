/**
 * lib/offres-niche.ts — offres Fnac et Cdiscount d'un site produit (niches/<site>/offres.json, flux Awin relu deux fois
 * par jour par scripts/offres-niche.mjs). Une offre de plus de 3 jours n'est plus affichée. Le meilleur prix compare
 * Amazon (relevé de moins de 24 h) et ces marchands, chacun avec sa date. Les liens passent par /go/ (lib/go.ts).
 */
import type { OffreMarchand, ProduitCatalogue } from '@/niches/types'
import { toGo } from '@/lib/go'

type OffreBrute = Omit<OffreMarchand, 'marchand'>
export type ReleveOffres = { releve: string; produits: Record<string, Record<string, OffreBrute>> }

export const DUREE_OFFRES_MS = 3 * 24 * 3600 * 1000
// Coolblue et Vanden Borre : Quelle TV choisir (Belgique, 13/12/2026).
const NOMS: Record<string, string> = { fnac: 'Fnac', cdiscount: 'Cdiscount', coolblue: 'Coolblue', vandenborre: 'Vanden Borre' }

/** Ajoute les offres fraîches à chaque produit, la photo du marchand si Amazon n'en a pas, et le drapeau « hors vente ». */
export function avecOffres(catalogue: ProduitCatalogue[], r: ReleveOffres, maintenant: number, amazonFrais: boolean): ProduitCatalogue[] {
  const frais = maintenant - Date.parse(r.releve) <= DUREE_OFFRES_MS
  return catalogue.map((p) => {
    const brutes = frais ? (r.produits[p.id] ?? {}) : {}
    const offres = Object.entries(brutes)
      .filter(([m, o]) => NOMS[m] && o.prix > 0 && o.url)
      .map(([m, o]) => ({ ...o, marchand: NOMS[m] }))
      .sort((a, b) => a.prix - b.prix)
    const photo = p.image ? null : (offres.find((o) => o.image)?.image ?? null)
    return {
      ...p,
      offres,
      image: p.image ?? photo,
      imageSource: p.image ? 'Amazon' : photo ? offres.find((o) => o.image)!.marchand : null,
      horsVente: amazonFrais && !p.prix_eur && offres.length === 0,
    }
  })
}

/** Ligne d'achat affichée : marchand, prix (null : prix chez Amazon au clic), date, lien /go/. */
export type Enseigne = { marchand: string; prix: number | null; date: string | null; go: string; detail?: string; livraison?: number | null; stock?: boolean | null }

/** Fnac et Cdiscount seulement (la colonne d'achat ajoute Amazon selon la version choisie). */
export const enseignesMarchands = (p: ProduitCatalogue): Enseigne[] =>
  (p.offres ?? []).map((o) => ({ marchand: o.marchand, prix: o.prix, date: o.date, go: toGo(o.url), detail: o.detail, livraison: o.livraison ?? null, stock: o.stock ?? null }))
