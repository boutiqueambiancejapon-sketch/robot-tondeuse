/**
 * lib/ga/donnees.ts — ce que les pages du gabarit A affichent, calculé depuis le dossier du site actif :
 * note sur 10 (lib/modele/note.ts, barème public), rang, prix et photo Amazon datés, radar contre la catégorie.
 * Rien n'est inventé : une valeur non publiée s'écrit « non publié », un modèle sans note n'a pas de rang.
 */
import { noterProduit, type NoteProduit } from '@/lib/modele/note'
import { seriesModele, axesModele, type SerieGenerique } from '@/lib/modele/radar'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'

export type ProduitA = {
  p: ProduitCatalogue
  nom: string
  href: string
  note: NoteProduit
  rang: number | null
  serie: SerieGenerique | null
  /** Deux caractéristiques chiffrées courtes pour les cartes (« 36 000 Pa · 7,98 cm »). */
  meta: string
}

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
export { euros, dateFr, noteFr } from './format'

export const nomA = (p: ProduitCatalogue) => `${p.marque} ${p.modele}`
export const hrefA = (p: ProduitCatalogue) => p.href ?? `/${p.categorie}/${p.id}`

/** Valeur lisible d'une caractéristique, ou null si non publiée. */
export function valeurA(f: FichesSite, p: ProduitCatalogue, champ: string): string | null {
  const v = p.caracteristiques[champ]
  if (v === null || v === undefined || v === '') return null
  const unite = f.caracteristiques.find((c) => c.id === champ)?.unite
  if (typeof v !== 'number') return v
  if (unite === 'mm' && v >= 10) return `${nf.format(v / 10)} cm`
  return `${nf.format(v)}${unite ? ` ${unite}` : ''}`
}

const cache = new WeakMap<FichesSite, ProduitA[]>()

/** Tous les produits du site, notés et rangés une seule fois (meilleure note d'abord, sans note à la fin). */
export function produitsA(f: FichesSite): ProduitA[] {
  const deja = cache.get(f)
  if (deja) return deja
  const unites = Object.fromEntries(f.caracteristiques.map((c) => [c.id, c.unite]))
  const series = new Map<string, SerieGenerique>()
  for (const cat of new Set(f.catalogue.map((p) => p.categorie))) for (const s of seriesModele(f, cat)) series.set(s.id, s)
  const liste = f.catalogue.map((p) => {
    const meta = ['aspiration_pa', 'hauteur_mm', 'eau_chaude_c']
      .map((c) => valeurA(f, p, c))
      .filter(Boolean)
      .slice(0, 2)
      .join(' · ')
    return { p, nom: nomA(p), href: hrefA(p), note: noterProduit(p, f.bareme, unites), rang: null as number | null, serie: series.get(p.id) ?? null, meta }
  })
  liste.sort((a, b) => (b.note.note ?? -1) - (a.note.note ?? -1) || (a.p.prix_eur ?? 1e9) - (b.p.prix_eur ?? 1e9))
  let r = 0
  for (const x of liste) if (x.note.note !== null) x.rang = ++r
  cache.set(f, liste)
  return liste
}

export const axesA = axesModele

/** Classement : produits notés, filtrés par prix maximum (prix Amazon daté obligatoire dans ce cas). */
export function classementA(f: FichesSite, prixMax?: number): ProduitA[] {
  return produitsA(f).filter((x) => x.note.note !== null && (prixMax === undefined || (x.p.prix_eur !== null && x.p.prix_eur <= prixMax)))
}

export const produitA = (f: FichesSite, id: string) => produitsA(f).find((x) => x.p.id === id) ?? null

/** Les 2 concurrents les plus proches en note dans la même catégorie (radar de la fiche). */
export function concurrentsA(f: FichesSite, x: ProduitA, n = 2): ProduitA[] {
  return produitsA(f)
    .filter((y) => y.p.id !== x.p.id && y.p.categorie === x.p.categorie && y.note.note !== null && y.serie)
    .sort((a, b) => Math.abs((a.note.note ?? 0) - (x.note.note ?? 0)) - Math.abs((b.note.note ?? 0) - (x.note.note ?? 0)))
    .slice(0, n)
}

/** Date du relevé Amazon affichée sous les prix (la plus récente des fiches). */
export function dateReleveA(f: FichesSite): string | null {
  const dates = f.catalogue.map((p) => p.prix_lu_le).filter((d): d is string => Boolean(d)).sort()
  return dates.length ? dates[dates.length - 1] : null
}
