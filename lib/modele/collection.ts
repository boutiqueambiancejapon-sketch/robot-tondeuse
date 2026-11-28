/**
 * lib/modele/collection.ts — tout ce que le gabarit COLLECTION affiche (« Quel … pour … ? »), calculé depuis le dossier du site.
 * Maquette validée : ~/drafts/qrt-gabarits/maquette-validee.html (onglet Collection). Une collection = un critère du dossier
 * (niches/<site>/collections.ts) ; elle n'existe qu'à partir de 4 produits (règle commune). Rien n'est inventé.
 */
import type { LigneEssentiel, ProduitGabarit } from '@/components/v2/gabarits'
import { euros, mediane, type FacetteComptee, type ResumeChiffre } from '@/lib/gabarits'
import { noteFr } from '@/lib/note-objective'
import type { CollectionDef, FichesSite, ProduitCatalogue } from '@/niches/types'
import { nomProduit, versGabarit } from './fiche'
import { noterProduit } from './note'
import { axesModele, seriesModele, type AxeRadar, type LigneDiff, type SerieGenerique } from './radar'

export const MIN_PRODUITS = 4

export const adresseCollection = (categorie: string, c: CollectionDef) => `/${categorie}/${c.id}`

const valeur = (p: ProduitCatalogue, champ: string) => {
  const v = p.caracteristiques[champ]
  return typeof v === 'number' ? v : null
}

/** Le produit répond-il au critère ? Valeur non publiée : non (jamais devinée). */
export function dansCollection(p: ProduitCatalogue, c: CollectionDef): boolean {
  const v = valeur(p, c.champ)
  if (v === null) return false
  return (c.min === undefined || v >= c.min) && (c.max === undefined || v <= c.max)
}

/** Collections servies : (catégorie, collection) avec au moins 4 produits. */
export function collectionsServies(f: FichesSite | null): { categorie: string; def: CollectionDef }[] {
  if (!f) return []
  const cats = [...new Set(f.catalogue.map((p) => p.categorie))]
  return cats.flatMap((categorie) =>
    f.collections
      .filter((def) => f.catalogue.filter((p) => p.categorie === categorie && dansCollection(p, def)).length >= MIN_PRODUITS)
      .map((def) => ({ categorie, def })),
  )
}

export type DonneesCollection = {
  def: CollectionDef
  categorie: string
  resume: ResumeChiffre
  essentiel: LigneEssentiel[]
  facettes: FacetteComptee[]
  cartes: { produit: ProduitGabarit; filtres: string[] }[]
  axes: AxeRadar[]
  series: SerieGenerique[]
  /** Nombre de produits de la catégorie contre lesquels le radar est calculé. */
  total: number
  extra: LigneDiff[]
  exemple: boolean
}

export function donneesCollection(f: FichesSite, categorie: string, def: CollectionDef): DonneesCollection {
  const unites = Object.fromEntries(f.caracteristiques.map((c) => [c.id, c.unite]))
  const noteDe = (p: ProduitCatalogue) => noterProduit(p, f.bareme, unites).note
  const tries = f.catalogue
    .filter((p) => p.categorie === categorie && dansCollection(p, def))
    .map((p) => ({ p, note: noteDe(p) }))
    .sort((a, b) => (b.note ?? -1) - (a.note ?? -1) || nomProduit(a.p).localeCompare(nomProduit(b.p), 'fr'))
  const produits = tries.map((t) => t.p)
  const notes = tries.map((t) => t.note).filter((n): n is number => n !== null)
  const dates = produits.filter((p) => p.prix_eur && p.prix_lu_le)
  const prix = dates.map((p) => p.prix_eur as number).sort((a, b) => a - b)
  const resume: ResumeChiffre = {
    noteMoyenne: notes.length ? Math.round((notes.reduce((a, n) => a + n, 0) / notes.length) * 10) / 10 : null,
    modeles: produits.length,
    notes: notes.length,
    prixMedian: mediane(prix),
    misAJour: dates.map((p) => p.prix_lu_le as string).sort().at(-1) ?? null,
  }

  // Filtres : les autres collections de la catégorie, et « sous le prix médian ». Un filtre qui ne trie rien est retiré.
  const filtres = [
    ...f.collections.filter((c) => c.id !== def.id).map((c) => ({ id: c.id, label: c.label, test: (p: ProduitCatalogue) => dansCollection(p, c) })),
    ...(resume.prixMedian !== null ? [{ id: 'sous-median', label: `Moins de ${euros(resume.prixMedian)}`, test: (p: ProduitCatalogue) => Boolean(p.prix_lu_le && p.prix_eur && p.prix_eur < (resume.prixMedian as number)) }] : []),
  ]
  const facettes = filtres
    .map((x) => ({ id: x.id, label: x.label, nombre: produits.filter(x.test).length }))
    .filter((x) => x.nombre > 0 && x.nombre < produits.length)

  const axes = axesModele(f)
  const toutes = seriesModele(f, categorie)
  const serie = (id: string) => toutes.find((s) => s.id === id) as SerieGenerique
  const total = toutes.length

  const essentiel: LigneEssentiel[] = []
  if (prix.length >= 2) essentiel.push({ type: 'info', texte: `Prix publics relevés : de ${euros(prix[0])} à ${euros(prix[prix.length - 1])}.` })
  const premier = tries.find((t) => t.note !== null)
  if (premier) essentiel.push({ type: 'info', texte: `Le mieux noté : ${nomProduit(premier.p)}, ${noteFr(premier.note as number)}/10.` })
  const vals = produits.map((p) => valeur(p, def.champ) as number)
  const carac = f.caracteristiques.find((c) => c.id === def.champ)
  if (carac) essentiel.push({ type: 'info', texte: `${carac.label} : de ${noteFr(Math.min(...vals))} à ${noteFr(Math.max(...vals))}${carac.unite ? ` ${carac.unite}` : ''} selon le modèle.` })
  if (resume.notes < resume.modeles) essentiel.push({ type: 'faible', texte: `${resume.modeles - resume.notes} modèle(s) sans note : trop de valeurs non publiées.` })

  return {
    def,
    categorie,
    resume,
    essentiel,
    facettes,
    cartes: tries.map(({ p, note }) => ({
      produit: { ...versGabarit(p, f, note), radar: { axes, serie: serie(p.id), total } },
      filtres: filtres.filter((x) => x.test(p)).map((x) => x.id),
    })),
    axes,
    series: produits.map((p) => serie(p.id)),
    total,
    extra: [
      { label: 'Note', valeurs: tries.map((t) => (t.note !== null ? `${noteFr(t.note)}/10` : null)) },
      { label: 'Prix public', valeurs: produits.map((p) => (p.prix_eur && p.prix_lu_le ? euros(p.prix_eur) : null)) },
    ],
    exemple: produits.some((p) => p.exemple),
  }
}
