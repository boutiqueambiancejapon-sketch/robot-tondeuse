/**
 * lib/ga/budgets.ts — hubs par budget des sites du gabarit A (propriétaire, 06/12/2026) : même générateur que le
 * gabarit C (lib/budgets.ts), lu depuis `SiteA.budgets`. Prix : relevé Amazon daté du catalogue. Une page sans modèle
 * noté n'a rien à montrer dans ce gabarit (pas de grille Amazon) : elle n'est pas servie.
 */
import { hubsBudget, MIN_NOTES_BUDGET, type HubBudget, type ModeleBudget } from '@/lib/budgets'
import type { FichesSite } from '@/niches/types'
import { classementA, dateReleveA, produitsA, type ProduitA } from './donnees'
import type { SiteA } from './types'

const memo = new WeakMap<FichesSite, WeakMap<SiteA, HubBudget[]>>()

/** Hubs servis (au moins un modèle noté), du moins cher au plus cher. */
export function budgetsA(a: SiteA, f: FichesSite): HubBudget[] {
  if (!a.budgets) return []
  const parSite = memo.get(f) ?? new WeakMap<SiteA, HubBudget[]>()
  memo.set(f, parSite)
  let h = parSite.get(a)
  if (!h) {
    const modeles: ModeleBudget[] = produitsA(f).map((x) => ({ id: x.p.id, nom: x.nom, note: x.note.note, prix: x.p.prix_eur, valeurs: x.p.caracteristiques }))
    h = hubsBudget(a.budgets, modeles, [], dateReleveA(f)).filter((x) => x.notes.length > 0)
    parSite.set(a, h)
  }
  return h
}
export const budgetsIndexablesA = (a: SiteA, f: FichesSite) => budgetsA(a, f).filter((h) => h.indexable && h.notes.length >= MIN_NOTES_BUDGET)
/** Produits notés d'un palier, dans l'ordre du classement (prix strictement sous le plafond). */
export const produitsBudgetA = (f: FichesSite, h: HubBudget): ProduitA[] => classementA(f).filter((x) => x.p.prix_eur !== null && x.p.prix_eur < h.max)
