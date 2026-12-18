/**
 * Caractéristique + prix du jour (bloc « source citable » des guides du gabarit C, 18/12/2026).
 * Fonction pure : pour chaque modèle, la valeur lue sur sa fiche officielle (catalogue) et le prix le plus bas du
 * relevé. Rien d'inventé : un modèle sans valeur ou sans prix daté n'entre pas ; moins de 3 lignes, pas de tableau.
 */
import type { JeuCitable } from '@/lib/citable'
import { euros } from '@/lib/ga/format'

export type LigneCarac = { nom: string; href: string; valeur: string | null; offres: { marchand: string; prix: number | null; date: string | null }[] }

/** Prix sans coupure entre le chiffre et l'euro. */
const eur = (n: number) => euros(n).replace(/[  ]/g, ' ')

export function jeuCaracs(lignes: LigneCarac[], { titre, description, colonne, ordre }: { titre: string; description: string; colonne: string; ordre?: string[] }): (JeuCitable & { hrefs: Map<string, string> }) | null {
  const xs = lignes.flatMap((l) => {
    const o = l.offres.filter((x) => x.prix !== null && x.date).sort((a, b) => (a.prix as number) - (b.prix as number))[0]
    return l.valeur && o ? [{ l, valeur: l.valeur, prix: o.prix as number, marchand: o.marchand, date: o.date as string }] : []
  })
  if (xs.length < 3) return null
  // Regroupés par valeur (dans l'ordre demandé, sinon alphabétique), puis du moins cher au plus cher.
  const rang = (v: string) => (ordre?.includes(v) ? ordre.indexOf(v) : (ordre?.length ?? 0))
  xs.sort((a, b) => rang(a.valeur) - rang(b.valeur) || a.valeur.localeCompare(b.valeur) || a.prix - b.prix || a.l.nom.localeCompare(b.l.nom))
  const dates = xs.map((x) => x.date.slice(0, 10)).sort()
  return {
    titre,
    description,
    date: dates[dates.length - 1]!,
    debut: dates[0],
    colonnes: ['Modèle', colonne, 'Prix le plus bas', 'Chez'],
    lignes: xs.map((x) => [x.l.nom, x.valeur, eur(x.prix), x.marchand]),
    hrefs: new Map(xs.map((x) => [x.l.nom, x.l.href])),
  }
}
