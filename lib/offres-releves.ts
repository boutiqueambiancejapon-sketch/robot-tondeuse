/**
 * Prix Cdiscount et Fnac relevés dans les flux Awin (content/offres/offres.json).
 * Sans accès aux fichiers : utilisable dans un composant client.
 */
import { offresQrt, parReleves } from './releves-qrt'
import type { Offre } from './offres-format'
import { toGo } from './go'

export type Releve = { prix: number; url: string; date: string }
type Releves = Record<string, { cdiscount?: Releve; fnac?: Releve }>
const protege = (r?: Releve): Releve | undefined => (r ? { ...r, url: toGo(r.url) } : undefined)
/** Liens Awin du flux protégés une fois pour toutes : /go/<jeton>, jamais en clair dans la page (lib/go.ts). */
/** Lu au rendu (lib/releves-qrt.ts) : recalculé seulement quand un nouveau relevé arrive sur le disque. */
const relevesProteges = parReleves(
  () => [offresQrt()],
  (): Releves =>
    Object.fromEntries(Object.entries(offresQrt() as Releves).map(([k, v]) => [k, { cdiscount: protege(v.cdiscount), fnac: protege(v.fnac) }])),
)

/** Même clé que scripts/offres-awin.mjs : minuscules, sans accents ni ponctuation, « + » lu « plus ». */
export const cleNom = (n: string) =>
  n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ').trim()

export function releves(nom: string, slug?: string) {
  const tous = relevesProteges()
  return (slug ? tous[slug] : undefined) ?? tous[`nom:${cleNom(nom)}`]
}

/** Seulement les offres Cdiscount et Fnac relevées dans les flux, avec prix et date (pour les encarts d'article). */
export function offresRelevees(nom: string, slug?: string): Offre[] {
  const r = releves(nom, slug)
  const list: Offre[] = []
  if (r?.cdiscount) list.push({ marchand: 'Cdiscount', url: r.cdiscount.url, prix: r.cdiscount.prix, date: r.cdiscount.date })
  if (r?.fnac) list.push({ marchand: 'Fnac', url: r.fnac.url, prix: r.fnac.prix, date: r.fnac.date })
  return list.sort((a, b) => (a.prix ?? 0) - (b.prix ?? 0))
}

