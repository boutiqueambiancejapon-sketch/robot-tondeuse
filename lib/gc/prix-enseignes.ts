/**
 * Écarts de prix entre deux enseignes (bloc « source citable » des guides du gabarit C, 18/12/2026).
 * Fonction pure, tirée du relevé du jour : les modèles vendus dans les deux enseignes, le décompte (même prix, moins
 * cher chez l'une, chez l'autre) et les plus gros écarts. Rien d'inventé : un modèle sans prix dans les deux enseignes
 * n'entre pas ; moins de 3 écarts d'au moins 1 €, pas de tableau.
 */
import type { JeuCitable } from '@/lib/citable'
import { euros } from '@/lib/ga/format'

export type LignePrix = { nom: string; href: string; offres: { marchand: string; prix: number | null; date: string | null }[] }
export type Decompte = { a: string; b: string; total: number; egal: number; moinsA: number; moinsB: number }

/** Prix au format de la langue du site, espaces insécables : le tableau ne coupe jamais entre le chiffre et l'euro. */
const eur = (n: number) => euros(n).replace(/[\u202f ]/g, '\u00a0')

/** Les deux enseignes les plus présentes (ou celles demandées), et les modèles qui ont un prix chez les deux. */
export function paires(lignes: LignePrix[], demandees?: [string, string]) {
  const compte = new Map<string, number>()
  for (const l of lignes) for (const o of l.offres) if (o.prix !== null) compte.set(o.marchand, (compte.get(o.marchand) ?? 0) + 1)
  const [a, b] = demandees ?? ([...compte.entries()].sort((x, y) => y[1] - x[1]).map(([m]) => m) as [string, string])
  if (!a || !b) return null
  const xs = lignes.flatMap((l) => {
    const oa = l.offres.find((o) => o.marchand === a && o.prix !== null)
    const ob = l.offres.find((o) => o.marchand === b && o.prix !== null)
    return oa && ob ? [{ l, pa: oa.prix as number, pb: ob.prix as number, date: [oa.date, ob.date].filter(Boolean).sort().pop() ?? null }] : []
  })
  return { a, b, xs }
}

export function decompte(lignes: LignePrix[], demandees?: [string, string]): Decompte | null {
  const p = paires(lignes, demandees)
  if (!p || !p.xs.length) return null
  const ecart = (x: { pa: number; pb: number }) => x.pb - x.pa
  return {
    a: p.a,
    b: p.b,
    total: p.xs.length,
    egal: p.xs.filter((x) => Math.abs(ecart(x)) < 1).length,
    moinsA: p.xs.filter((x) => ecart(x) >= 1).length,
    moinsB: p.xs.filter((x) => ecart(x) <= -1).length,
  }
}

/** Jeu citable : les `n` plus gros écarts (1 € ou plus), avec le décompte dans la description. */
export function jeuPrixEnseignes(lignes: LignePrix[], { n = 8, langue = 'fr', site, sujet, demandees }: { n?: number; langue?: 'fr' | 'nl'; site: string; sujet: string; demandees?: [string, string] }): (JeuCitable & { hrefs: Map<string, string> }) | null {
  const p = paires(lignes, demandees)
  const d = decompte(lignes, demandees)
  if (!p || !d) return null
  const nl = langue === 'nl'
  const ecarts = p.xs.filter((x) => Math.abs(x.pb - x.pa) >= 1).sort((x, y) => Math.abs(y.pb - y.pa) - Math.abs(x.pb - x.pa) || x.l.nom.localeCompare(y.l.nom)).slice(0, n)
  if (ecarts.length < 3) return null
  const dates = p.xs.map((x) => x.date).filter((x): x is string => Boolean(x)).sort()
  if (!dates.length) return null
  const moinsCher = (x: { pa: number; pb: number }) => (x.pa < x.pb ? p.a : p.b)
  return {
    titre: nl ? `${sujet}: de grootste prijsverschillen tussen ${p.a} en ${p.b}` : `${sujet} : les plus gros écarts de prix entre ${p.a} et ${p.b}`,
    description: nl
      ? `${d.total} modellen te koop bij beide winkels: ${d.egal} aan dezelfde prijs, ${d.moinsA} goedkoper bij ${p.a}, ${d.moinsB} goedkoper bij ${p.b}. Prijzen gecontroleerd door ${site}, zonder leveringskosten.`
      : `${d.total} modèles vendus dans les deux enseignes : ${d.egal} au même prix, ${d.moinsA} moins chers chez ${p.a}, ${d.moinsB} moins chers chez ${p.b}. Prix relevés par ${site}, hors frais de livraison.`,
    date: dates[dates.length - 1]!,
    debut: dates[0],
    // Pas de colonne de date : un seul relevé, déjà dit sous le tableau (« Données relevées le … »), et l'iPhone garde la place.
    colonnes: nl ? ['Model', p.a, p.b, 'Verschil', 'Goedkoopst bij'] : ['Modèle', p.a, p.b, 'Écart', 'Moins cher chez'],
    lignes: ecarts.map((x) => [x.l.nom, eur(x.pa), eur(x.pb), eur(Math.abs(x.pb - x.pa)), moinsCher(x)]),
    hrefs: new Map(ecarts.map((x) => [x.l.nom, x.l.href])),
  }
}
