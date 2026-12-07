/**
 * lib/ga/amazon.ts — prix et photos Amazon d'un site du gabarit A (niches/<site>/amazon.json, scripts/amazon-niche.mjs).
 * Règle du Partenariat Amazon : l'adresse de la photo est servie telle quelle et gardée 24 h au plus ; au-delà, ni photo
 * ni prix (le bouton reste, sans chiffre). Le prix de la fiche est celui de la première version disponible.
 */
import type { ProduitCatalogue } from '@/niches/types'

export type ReleveAmazon = { releve: string; produits: Record<string, { image: string | null; prix: number | null; dispo?: string | null }> }

export const DUREE_MAX_MS = 24 * 3600 * 1000

/** Heure du calcul du catalogue : l'heure réelle, sauf pendant les tests (CATALOGUE_MAINTENANT, posé par tests/setup.ts). */
export const maintenantCatalogue = () => Number(process.env.CATALOGUE_MAINTENANT) || Date.now()

export const releveFrais = (r: ReleveAmazon, maintenant: number) => maintenant - Date.parse(r.releve) <= DUREE_MAX_MS

/** Recopie prix, photo et date du relevé dans chaque version, puis dans la fiche (prix_eur lu par le barème). */
export function avecAmazon(catalogue: ProduitCatalogue[], r: ReleveAmazon, maintenant: number): ProduitCatalogue[] {
  const frais = releveFrais(r, maintenant)
  const jour = r.releve.slice(0, 10)
  return catalogue.map((p) => {
    const versions = (p.versions ?? []).map((v) => {
      const a = frais ? r.produits[v.asin] : undefined
      return { ...v, prix: a?.prix ?? null, image: a?.image ?? null }
    })
    const vendue = versions.find((v) => v.prix) ?? null
    const photo = versions.find((v) => v.image)?.image ?? null
    const prix = vendue?.prix ?? null
    return {
      ...p,
      versions,
      asin: vendue?.asin ?? versions[0]?.asin ?? p.asin,
      image: photo,
      prix_eur: prix,
      prix_lu_le: prix ? jour : null,
      prix_source: prix ? 'Amazon' : null,
      caracteristiques: { ...p.caracteristiques, prix_eur: prix },
    }
  })
}
