/**
 * lib/modele/collection-page.ts — page collection du gabarit commun pour les sites à fiches (niches/<site>/), servie sous
 * /<catégorie> : tous les produits de la catégorie, filtres (collections du dossier, budget, marque), tri, fenêtre
 * « Plus d'infos » et tiroir Comparer. Même moteur que /robots-tondeuses sur QRT (lib/collection-robots.ts). Rien d'inventé.
 */
import type { CarteCollection, DetailCollection, DonneesDetails } from '@/lib/collection-page'
import { kebab, type GroupeFiltre, type Tri } from '@/lib/collection-robots'
import { euros, mediane } from '@/lib/gabarits'
import { toGo } from '@/lib/go'
import { affiliateHref } from '@/lib/utils/affiliate'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { adresseCollection, collectionsServies, dansCollection } from './collection'
import { adresseFiche, nomProduit } from './fiche'
import { noterProduit } from './note'
import { axesModele, seriesModele } from './radar'

export const TRIS_MODELE: { id: Tri; label: string }[] = [
  { id: 'note', label: 'Note, de la meilleure à la plus basse' },
  { id: 'prix', label: 'Prix, du moins cher au plus cher' },
]

const produitsDe = (f: FichesSite, categorie: string) => f.catalogue.filter((p) => p.categorie === categorie)
const prixDate = (p: ProduitCatalogue) => (p.prix_eur && p.prix_lu_le ? p.prix_eur : null)

/** Seuil de budget : le prix médian de la catégorie, arrondi à la centaine. */
function seuil(f: FichesSite, categorie: string): number | null {
  const m = mediane(produitsDe(f, categorie).map(prixDate).filter((x): x is number => x !== null))
  return m === null ? null : Math.max(100, Math.round(m / 100) * 100)
}

export function groupesModele(f: FichesSite, categorie: string): GroupeFiltre[] {
  const s = seuil(f, categorie)
  const marques = [...new Set(produitsDe(f, categorie).map((p) => p.marque))].sort((a, b) => a.localeCompare(b, 'fr'))
  return [
    { id: 'critere', label: 'Critère', options: f.collections.map((c) => ({ id: c.id, label: c.label })) },
    ...(s ? [{ id: 'budget', label: 'Budget', options: [{ id: `moins-${s}`, label: `Moins de ${euros(s)}` }, { id: `plus-${s}`, label: `${euros(s)} et plus` }] }] : []),
    { id: 'marque', label: 'Marque', options: marques.map((m) => ({ id: kebab(m), label: m })) },
  ]
}

/** Achat : fiche Amazon (ASIN) ou lien marchand du dossier, toujours par /go/ ; sinon hors stock. */
function achat(p: ProduitCatalogue) {
  if (p.asin) return { marchand: 'Amazon', url: affiliateHref(`https://www.amazon.fr/dp/${p.asin}`), prix: null, date: null }
  if (p.lienMarchand) return { marchand: p.lienMarchand.marchand, url: toGo(p.lienMarchand.url), prix: null, date: null }
  return null
}

export function cartesModele(f: FichesSite, categorie: string): CarteCollection[] {
  const s = seuil(f, categorie)
  const series = seriesModele(f, categorie)
  const unites = Object.fromEntries(f.caracteristiques.map((c) => [c.id, c.unite]))
  return produitsDe(f, categorie).map((p) => {
    const note = noterProduit(p, f.bareme, unites).note
    const prix = prixDate(p)
    const cles = [
      ...f.collections.filter((c) => dansCollection(p, c)).map((c) => `critere:${c.id}`),
      ...(s && prix ? [prix < s ? `budget:moins-${s}` : `budget:plus-${s}`] : []),
      `marque:${kebab(p.marque)}`,
    ]
    const meta = f.caracteristiques.slice(0, 2).map((c) => (typeof p.caracteristiques[c.id] === 'number' ? `${p.caracteristiques[c.id]} ${c.unite ?? ''}`.trim() : null))
    return {
      id: p.id,
      nom: nomProduit(p),
      marque: p.marque,
      href: adresseFiche(p),
      photo: null,
      note,
      serie: series.find((x) => x.id === p.id)!,
      achat: achat(p),
      prix: prix ? { montant: prix, date: p.prix_lu_le as string, source: p.prix_source ?? 'prix public' } : null,
      meta: meta.filter(Boolean).join(' · '),
      cles,
      tri: { note, prix, surface: null, nom: nomProduit(p) },
    }
  })
}

/** Collections du dossier qui ont déjà leur page (≥ 4 produits) : un seul filtre actif renvoie vers elle. */
export function pagesModele(f: FichesSite, categorie: string): Record<string, string> {
  return Object.fromEntries(collectionsServies(f).filter((c) => c.categorie === categorie).map((c) => [`critere:${c.def.id}`, adresseCollection(categorie, c.def)]))
}

export function detailsModele(f: FichesSite, categorie: string): DonneesDetails {
  const cartes = cartesModele(f, categorie)
  const produits = produitsDe(f, categorie)
  const detail = (p: ProduitCatalogue): DetailCollection => {
    const c = cartes.find((x) => x.id === p.id)!
    const proches = produits
      .filter((x) => x.id !== p.id)
      .sort((a, b) => Math.abs((prixDate(a) ?? 1e9) - (prixDate(p) ?? 0)) - Math.abs((prixDate(b) ?? 1e9) - (prixDate(p) ?? 0)))
    return {
      id: p.id,
      nom: c.nom,
      note: c.note,
      serie: c.serie,
      rivaux: proches.slice(0, 2).map((x) => x.id),
      specs: f.caracteristiques.slice(0, 5).map((k) => {
        const v = p.caracteristiques[k.id]
        return { label: k.label, valeur: v === null || v === undefined ? 'non publié' : `${v}${k.unite ? ` ${k.unite}` : ''}` }
      }).concat([{ label: 'Prix public', valeur: c.prix ? `${euros(c.prix.montant)}, ${c.prix.source}` : 'non publié' }]),
      source: p.sources[0] ? `${p.sources[0].label}, lue le ${p.sources[0].lu_le.split('-').reverse().join('/')}` : null,
      pourQui: p.pourQui ? [p.pourQui] : [],
      pasPourQui: [],
      achat: c.achat,
      prix: c.prix,
      avis: c.href,
    }
  }
  return { axes: axesModele(f), total: produits.length, robots: Object.fromEntries(produits.map((p) => [p.id, detail(p)])) }
}
