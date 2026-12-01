/**
 * lib/gc/donnees.ts — ce que les pages du gabarit C affichent : produits notés et rangés (lib/ga/donnees.ts, même
 * barème public), listes par usage et par recul, adresses servies. Rien n'est inventé : une règle sur une valeur non
 * publiée écarte le modèle de la liste, jamais l'inverse.
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { estUst, imageA, type ValeursSalon } from './salon'
import type { PageReculC, PageUsageC, RegleC, SiteC } from './types'

const nombre = (p: ProduitCatalogue, c: string) => {
  const v = p.caracteristiques[c]
  return typeof v === 'number' ? v : null
}
const texte = (p: ProduitCatalogue, c: string) => {
  const v = p.caracteristiques[c]
  return typeof v === 'string' ? v : null
}

export const valeursSalon = (p: ProduitCatalogue): ValeursSalon => ({
  ratio_min: nombre(p, 'ratio_min'),
  ratio_max: nombre(p, 'ratio_max'),
  image_min_po: nombre(p, 'image_min_po'),
  image_max_po: nombre(p, 'image_max_po'),
  lumens: nombre(p, 'lumens'),
  latence_ms: nombre(p, 'latence_ms'),
  definition_px: nombre(p, 'definition_px'),
  fixation_plafond: texte(p, 'fixation_plafond'),
})

export function tientRegle(p: ProduitCatalogue, r: RegleC): boolean {
  const v = p.caracteristiques[r.champ]
  if (v === null || v === undefined) return false
  if (r.egal !== undefined) return v === r.egal
  if (typeof v !== 'number') return false
  if (r.min !== undefined && v < r.min) return false
  if (r.max !== undefined && v > r.max) return false
  return true
}

/** Produits rangés : notés d'abord (meilleure note), puis sans note. */
export const produitsC = (f: FichesSite): ProduitA[] => produitsA(f)
export const notesC = (f: FichesSite) => produitsA(f).filter((x) => x.note.note !== null)

export const listeUsage = (f: FichesSite, u: PageUsageC) => produitsA(f).filter((x) => u.regles.every((r) => tientRegle(x.p, r)))

/** Image de 80 pouces ou plus à l'une des distances qui décident (et pose tenue). */
export const IMAGE_MIN_RECUL = 80
export function dansRecul(p: ProduitCatalogue, r: PageReculC): boolean {
  const v = valeursSalon(p)
  if (r.pose === 'mur' ? !estUst(v) : estUst(v)) return false
  if (r.pose === 'plafond' && v.fixation_plafond !== 'oui') return false
  return r.decide.some((d) => {
    const i = imageA(v, d)
    return i.statut === 'ok' && i.image.pouces >= IMAGE_MIN_RECUL
  })
}
export const listeRecul = (f: FichesSite, r: PageReculC) => produitsA(f).filter((x) => dansRecul(x.p, r))

export const adresseMarqueC = (c: SiteC, id: string) => `${c.prefixeMarque}${id}`
export const produitsMarqueC = (f: FichesSite, nom: string) => produitsA(f).filter((x) => x.p.marque === nom)
export const marquesServiesC = (c: SiteC, f: FichesSite) => c.marques.filter((m) => produitsMarqueC(f, m.nom).length > 0)

/** Une page de liste ne s'ouvre qu'avec 3 modèles ou plus (sinon, ni adresse ni lien). */
export const MIN_LISTE = 3
export const usagesServis = (c: SiteC, f: FichesSite) => c.usages.filter((u) => listeUsage(f, u).length >= MIN_LISTE)
export const reculsServis = (c: SiteC, f: FichesSite) => c.reculs.filter((r) => listeRecul(f, r).length >= MIN_LISTE)

export function slugsRacineC(c: SiteC, f: FichesSite): string[] {
  return [
    c.classement.slug,
    c.guide.slug,
    c.indexMarques.slug,
    ...usagesServis(c, f).map((u) => u.slug),
    ...reculsServis(c, f).map((r) => r.slug),
    ...marquesServiesC(c, f).map((m) => adresseMarqueC(c, m.id).slice(1)),
  ]
}
