/**
 * Prix Cdiscount, Fnac et Navimow (boutique officielle) relevés dans les flux Awin (content/offres/offres.json).
 * Sans accès aux fichiers : utilisable dans un composant client.
 */
import { offresQrt, parReleves } from './releves-qrt'
import type { Offre } from './offres-format'
import { toGo } from './go'

export type Releve = { prix: number; url: string; date: string }
type Releves = Record<string, { cdiscount?: Releve; fnac?: Releve; navimow?: Releve }>
const protege = (r?: Releve): Releve | undefined => (r ? { ...r, url: toGo(r.url) } : undefined)
/** Liens Awin du flux protégés une fois pour toutes : /go/<jeton>, jamais en clair dans la page (lib/go.ts). */
/** Lu au rendu (lib/releves-qrt.ts) : recalculé seulement quand un nouveau relevé arrive sur le disque. */
const relevesProteges = parReleves(
  () => [offresQrt()],
  (): Releves =>
    Object.fromEntries(Object.entries(offresQrt() as Releves).map(([k, v]) => [k, { cdiscount: protege(v.cdiscount), fnac: protege(v.fnac), navimow: protege(v.navimow) }])),
)

/** Même clé que scripts/offres-awin.mjs : minuscules, sans accents ni ponctuation, « + » lu « plus ». */
export const cleNom = (n: string) =>
  n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ').trim()

export function releves(nom: string, slug?: string): Releves[string] | undefined {
  const tous = relevesProteges()
  const c = cleNom(nom)
  // « Navimow i205 AWD » (articles) et « Segway Navimow i205 AWD » (base) : même robot, même clé.
  const parNom = tous[`nom:${c}`] ?? (c.startsWith('navimow ') ? tous[`nom:segway ${c}`] : undefined)
  const parSlug = slug ? tous[slug] : undefined
  // Fiche produit (slug) et nom : les deux relevés se complètent (Navimow est rangé sous le nom du robot).
  return parSlug && parNom ? { ...parNom, ...Object.fromEntries(Object.entries(parSlug).filter(([, v]) => v)) } : (parSlug ?? parNom)
}

/** Seulement les offres relevées dans les flux (Cdiscount, Fnac, Navimow), avec prix et date (pour les encarts d'article). */
export function offresRelevees(nom: string, slug?: string): Offre[] {
  const r = releves(nom, slug)
  const list: Offre[] = []
  if (r?.cdiscount) list.push({ marchand: 'Cdiscount', url: r.cdiscount.url, prix: r.cdiscount.prix, date: r.cdiscount.date })
  if (r?.fnac) list.push({ marchand: 'Fnac', url: r.fnac.url, prix: r.fnac.prix, date: r.fnac.date })
  if (r?.navimow) list.push({ marchand: 'Navimow', url: r.navimow.url, prix: r.navimow.prix, date: r.navimow.date })
  return list.sort((a, b) => (a.prix ?? 0) - (b.prix ?? 0))
}

