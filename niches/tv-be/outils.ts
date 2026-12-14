/**
 * Petites aides communes au profil (profil.tsx) et à l'accueil (accueil.tsx) de Quelle TV choisir. Jamais d'import de
 * lib/gc/enseignes ni de lib/gc/v2 ici : cela crée une boucle au chargement des niches.
 */
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite, ProduitCatalogue } from '../types'
import { langueActive } from '@/lib/i18n/langue'
import { produitsA } from '@/lib/ga/donnees'
import { trierEnseignes } from '@/lib/ordre-marchands'

export const nl = langueActive() === 'nl'
/** Texte dans la langue de la construction (français, néerlandais de Belgique). */
export const L = (fr: string, nlTxt: string) => (nl ? nlTxt : fr)
export const inch = nl ? 'inch' : 'pouces'
export const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
export const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : null)
export const prixJour = (p: ProduitCatalogue) => (p.offres ?? []).reduce<number | null>((m, o) => (o.prix > 0 && (m === null || o.prix < m) ? o.prix : m), null)
export const technoCle = (p: ProduitCatalogue) => (p.caracteristiques.techno === 'qd-oled' ? 'oled' : String(p.caracteristiques.techno ?? ''))

/** Tailles vendues (pouces) et page qui les liste, pour le calculateur. */
export const liensTailles = (c: SiteC) => Object.fromEntries(c.usages.filter((u) => /^\/?tv-\d+-(pouces|inch)$/.test(u.slug)).map((u) => [Number(/\d+/.exec(u.slug)![0]), `/${u.slug}`]))

/** « 13/12 » d'une date ISO (lib/gc/v2 en fait autant, mais l'importer ici crée une boucle au chargement des niches). */
/** Valeur du filtre « taille » des listes (t1 à t5) pour une taille en pouces ; même découpage que le profil. */
export const cleTaille = (t: number) => (t <= 48 ? 't1' : t <= 55 ? 't2' : t <= 65 ? 't3' : t <= 77 ? 't4' : 't5')

export const jourFr = (iso: string) => iso.slice(0, 10).split('-').reverse().slice(0, 2).join('/')

/** La moins chère au prix du jour parmi les TV comparées qui passent le filtre, avec son marchand (ordre de trierEnseignes). */
export const moinsChere = (f: FichesSite, ok: (p: ProduitCatalogue) => boolean) => {
  const x = produitsA(f).filter((y) => ok(y.p) && prixJour(y.p) !== null).sort((a, b) => prixJour(a.p)! - prixJour(b.p)!)[0]
  if (!x) return null
  const o = trierEnseignes([...(x.p.offres ?? [])].filter((y) => y.prix > 0))[0]!
  return { x, prix: o.prix, marchand: o.marchand, url: o.url }
}

/** TV vendues dans les deux enseignes, prix du même relevé : base du duel et des écarts du temps fort. */
export const duelEnseignes = (f: FichesSite) =>
  produitsA(f).flatMap((x) => {
    const cb = (x.p.offres ?? []).find((o) => o.marchand === 'Coolblue' && o.prix > 0)
    const vb = (x.p.offres ?? []).find((o) => o.marchand === 'Vanden Borre' && o.prix > 0)
    return cb && vb ? [{ x, cb: cb.prix, vb: vb.prix, cbUrl: cb.url, vbUrl: vb.url, date: cb.date ?? vb.date }] : []
  })
