/**
 * Boutons marchands Amazon, Cdiscount, Fnac et, quand le flux l'a en stock, Navimow pour un robot.
 * - Prix relevé : content/offres/offres.json (flux Awin, scripts/offres-awin.mjs, chaque nuit).
 * - Sinon : lien partenaire vers la recherche du modèle chez le marchand, sans prix.
 * Aucun prix n'est affiché sans sa date de relevé.
 */
import awin from '@/content/offres/awin.json'
import { getProduct, getPrimaryLink } from '@/lib/products'
import { affiliateHref } from '@/lib/utils/affiliate'
import { toGo } from '@/lib/go'

import type { Offre } from './offres-format'
export type { Offre } from './offres-format'

import { releves, type Releve } from './offres-releves'

const SEARCH: Record<'Cdiscount' | 'Fnac', (q: string) => string> = {
  Cdiscount: (q) => `https://www.cdiscount.com/search/10/${encodeURIComponent(q.toLowerCase().replace(/\s+/g, '+'))}.html`,
  Fnac: (q) => `https://www.fnac.com/SearchResult/ResultList.aspx?Search=${encodeURIComponent(q)}`,
}

/** Lien partenaire Awin vers n'importe quelle page du marchand (recherche comprise). */
function awinLink(marchand: 'Cdiscount' | 'Fnac', target: string): string {
  const mid = marchand === 'Cdiscount' ? awin.cdiscount : awin.fnac
  return toGo(`https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=${awin.affid}&ued=${encodeURIComponent(target)}`)
}

/** Les trois offres d'un robot, dans l'ordre : prix relevés d'abord (du moins cher au plus cher), puis recherches. */
export function offresPour(nom: string, slug?: string, amazonUrl?: string): Offre[] {
  const releve = releves(nom, slug)
  const produit = slug ? getProduct(slug) : null
  const amazonSrc = amazonUrl || produit?.links?.find((l) => l.store.toLowerCase() === 'amazon')?.url
  const amazon: Offre = {
    marchand: 'Amazon',
    url: affiliateHref(amazonSrc ?? (produit ? getPrimaryLink(produit) : `https://www.amazon.fr/s?k=${encodeURIComponent(`robot tondeuse ${nom}`)}`)),
  }
  const autre = (marchand: 'Cdiscount' | 'Fnac', r?: Releve): Offre =>
    r ? { marchand, url: r.url, prix: r.prix, date: r.date } : { marchand, url: awinLink(marchand, SEARCH[marchand](nom)) }
  const list = [amazon, autre('Cdiscount', releve?.cdiscount), autre('Fnac', releve?.fnac)]
  // Navimow (boutique officielle) seulement avec un relevé du jour : jamais de recherche vers la boutique de la marque.
  if (releve?.navimow) list.push({ marchand: 'Navimow', url: releve.navimow.url, prix: releve.navimow.prix, date: releve.navimow.date })
  return list.sort((a, b) => (a.prix ?? Infinity) - (b.prix ?? Infinity))
}
