/**
 * lib/modele/duel.ts — gabarit DUEL « A ou B : lequel choisir ? » (maquette validée le 28/11/2026, onglet Duel).
 * Paires servies : chaque produit contre ses 2 voisins de prix de la même catégorie (jamais toutes les paires).
 * Adresse /<a>-vs-<b>, ids dans l'ordre alphabétique. Verdict tiré des seuls chiffres : note, prix daté, différences.
 */
import type { OffreGabarit, ProduitGabarit } from '@/components/v2/gabarits'
import { euros } from '@/lib/gabarits'
import { noteFr } from '@/lib/note-objective'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { nomProduit, offresProduit, versGabarit } from './fiche'
import { noterProduit } from './note'
import { axesModele, differences, seriesModele, type AxeRadar, type LigneDiff, type SerieGenerique } from './radar'

export const adresseDuel = (a: string, b: string) => `/${[a, b].sort().join('-vs-')}`

/** Paires du site actif : [a, b] avec a < b, chaque produit face à ses 2 voisins de prix dans sa catégorie. */
export function pairesDuel(f: FichesSite | null, voisins = 2): [string, string][] {
  if (!f) return []
  const vues = new Map<string, [string, string]>()
  for (const p of f.catalogue) {
    if (p.prix_eur === null) continue
    f.catalogue
      .filter((x) => x.id !== p.id && x.categorie === p.categorie && x.prix_eur !== null)
      .sort((x, y) => Math.abs((x.prix_eur as number) - (p.prix_eur as number)) - Math.abs((y.prix_eur as number) - (p.prix_eur as number)) || x.id.localeCompare(y.id))
      .slice(0, voisins)
      .forEach((x) => {
        const paire = [p.id, x.id].sort() as [string, string]
        vues.set(paire.join('|'), paire)
      })
  }
  return [...vues.values()]
}

export function duelDuSlug(slug: string, f: FichesSite | null): [ProduitCatalogue, ProduitCatalogue] | null {
  if (!f || !slug.includes('-vs-')) return null
  const paire = pairesDuel(f).find(([a, b]) => adresseDuel(a, b) === `/${slug}`)
  if (!paire) return null
  const [a, b] = paire.map((id) => f.catalogue.find((p) => p.id === id) as ProduitCatalogue)
  return [a, b]
}

export type DonneesDuel = {
  a: { produit: ProduitGabarit; offre: OffreGabarit | null }
  b: { produit: ProduitGabarit; offre: OffreGabarit | null }
  verdict: string[]
  axes: AxeRadar[]
  series: SerieGenerique[]
  total: number
  diff: LigneDiff[]
  categorie: string
  exemple: boolean
}

/** Verdict en 1 à 3 phrases, à partir de la note, du prix daté et de l'axe où chacun mène le plus. */
export function verdictDuel(na: string, nb: string, notes: [number | null, number | null], prix: [number | null, number | null], meneurs: [string | null, string | null]): string[] {
  const v: string[] = []
  const [x, y] = notes
  if (x !== null && y !== null && x !== y) v.push(`Le ${x > y ? na : nb} a la meilleure note : ${noteFr(Math.max(x, y))}/10 contre ${noteFr(Math.min(x, y))}/10.`)
  else if (x !== null && x === y) v.push(`Même note pour les deux : ${noteFr(x)}/10.`)
  const [pa, pb] = prix
  if (pa !== null && pb !== null && pa !== pb) v.push(`Le ${pa < pb ? na : nb} coûte ${euros(Math.abs(pa - pb))} de moins (prix publics datés).`)
  const cote = (n: string, axe: string | null) => (axe ? `${axe.toLowerCase()} pour le ${n}` : null)
  const ecarts = [cote(na, meneurs[0]), cote(nb, meneurs[1])].filter(Boolean)
  if (ecarts.length) v.push(`Plus gros écart sur le radar : ${ecarts.join(', ')}.`)
  return v
}

/** Axe où un produit devance le plus l'autre (écart d'au moins 2 points sur 10), sinon null. */
function meneur(axes: AxeRadar[], s: SerieGenerique, t: SerieGenerique): string | null {
  const ecarts = axes
    .map((a) => ({ a, e: (s.notes[a.cle] ?? NaN) - (t.notes[a.cle] ?? NaN) }))
    .filter((x) => !Number.isNaN(x.e) && x.e >= 2)
    .sort((p, q) => q.e - p.e)
  return ecarts[0]?.a.label ?? null
}

export function donneesDuel(f: FichesSite, a: ProduitCatalogue, b: ProduitCatalogue): DonneesDuel {
  const u = Object.fromEntries(f.caracteristiques.map((c) => [c.id, c.unite]))
  const [na, nb] = [noterProduit(a, f.bareme, u).note, noterProduit(b, f.bareme, u).note]
  const axes = axesModele(f)
  const toutes = seriesModele(f, a.categorie)
  const [sa, sb] = [a, b].map((p) => toutes.find((s) => s.id === p.id) as SerieGenerique)
  const prix = (p: ProduitCatalogue) => (p.prix_eur && p.prix_lu_le ? p.prix_eur : null)
  const extra: LigneDiff[] = [
    { label: 'Note', valeurs: [na, nb].map((n) => (n !== null ? `${noteFr(n)}/10` : null)) },
    { label: 'Prix public', valeurs: [a, b].map((p) => (prix(p) !== null ? euros(prix(p) as number) : null)) },
  ]
  return {
    a: { produit: versGabarit(a, f, na), offre: offresProduit(a)[0] ?? null },
    b: { produit: versGabarit(b, f, nb), offre: offresProduit(b)[0] ?? null },
    verdict: verdictDuel(nomProduit(a), nomProduit(b), [na, nb], [prix(a), prix(b)], [meneur(axes, sa, sb), meneur(axes, sb, sa)]),
    axes,
    series: [sa, sb],
    total: toutes.length,
    diff: differences(axes, [sa, sb], extra),
    categorie: a.categorie,
    exemple: Boolean(a.exemple || b.exemple),
  }
}
