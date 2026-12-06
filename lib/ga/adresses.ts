/**
 * lib/ga/adresses.ts — adresses servies par un site du gabarit A, tirées de son dossier (niches/<site>/gabarit-a.ts).
 * Racine : hub, guide, classements, index des marques, pages marque, duels. Sous la catégorie : fiches et collections.
 */
import { collectionsServies, dansCollection } from '@/lib/modele/collection'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { budgetsA } from './budgets'
import type { DuelA, SiteA } from './types'

export const INDEX_MARQUES = 'marques-robot-aspirateur'
export const adresseMarque = (a: SiteA, id: string) => `${a.prefixeMarque}${id}`
export const slugDuel = (d: DuelA) => `${d.a}-vs-${d.b}`

const existe = (f: FichesSite, id: string) => f.catalogue.some((p) => p.id === id)

/** Duels dont les 2 produits sont au catalogue (un duel cassé n'est jamais servi). */
export const duelsServis = (a: SiteA, f: FichesSite) => a.duels.filter((d) => existe(f, d.a) && existe(f, d.b))

/** Marques qui ont au moins un produit au catalogue. */
export const marquesServies = (a: SiteA, f: FichesSite) => a.marques.filter((m) => produitsMarque(f, m.nom).length > 0)
export const produitsMarque = (f: FichesSite, nom: string): ProduitCatalogue[] => f.catalogue.filter((p) => p.marque === nom)

export function slugsRacineA(a: SiteA, f: FichesSite): string[] {
  return [
    a.hub.slug,
    a.guide.slug,
    a.collection.slug,
    ...a.classements.map((c) => c.slug),
    ...budgetsA(a, f).map((h) => h.slug),
    INDEX_MARQUES,
    ...marquesServies(a, f).map((m) => adresseMarque(a, m.id).slice(1)),
    ...duelsServis(a, f).map(slugDuel),
  ]
}

export const collectionsA = (f: FichesSite) =>
  collectionsServies(f).map((c) => ({ ...c, nombre: f.catalogue.filter((p) => p.categorie === c.categorie && dansCollection(p, c.def)).length }))
