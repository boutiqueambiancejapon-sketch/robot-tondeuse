/**
 * Adresses jumelles FR / NL de Quelle TV choisir (plan des pages du 13/12/2026, 20 premières pages + accessoires).
 * Une ligne = une page rédigée dans les deux langues ; une page absente d'une langue n'a pas de jumelle (pas de hreflang).
 * Fiches : /tv/<id> dans les deux langues (même identifiant, issu du flux).
 */
import { HREFLANG, type Langue } from '@/lib/i18n/langue'

export const DOMAINES: Record<Langue, string> = { fr: 'quelle-tv-choisir.be', nl: 'welke-tv-kiezen.be' }

export const JUMELLES: [fr: string, nl: string][] = [
  ['/', '/'],
  ['/meilleure-tv', '/beste-tv'],
  ['/quelle-tv-choisir', '/welke-tv-kopen'],
  ['/tv-50-pouces', '/tv-50-inch'],
  ['/tv-55-pouces', '/tv-55-inch'],
  ['/tv-65-pouces', '/tv-65-inch'],
  ['/tv-75-pouces', '/tv-75-inch'],
  ['/tv-oled', '/oled-tv'],
  ['/tv-qled', '/qled-tv'],
  ['/tv-mini-led', '/mini-led-tv'],
  ['/tv-moins-de-500-euros', '/tv-onder-500-euro'],
  ['/tv-moins-de-1000-euros', '/tv-onder-1000-euro'],
  ['/tv-gaming-ps5', '/gaming-tv-ps5'],
  ['/qled-ou-oled', '/oled-of-qled'],
  ['/distance-tv-canape', '/tv-kijkafstand'],
  ['/tv-55-pouces-en-cm', '/tv-55-inch-in-cm'],
  ['/tv-samsung', '/samsung-tv'],
  ['/tv-lg', '/lg-tv'],
  ['/tv-eco-cheques', '/tv-ecocheques'],
  ['/support-tv-mural', '/tv-muurbeugel'],
  ['/barre-de-son', '/soundbar'],
]

const autre = (l: Langue): Langue => (l === 'fr' ? 'nl' : 'fr')
const index = (l: Langue) => (l === 'fr' ? 0 : 1)

/** Adresse de la même page dans l'autre langue, ou null si elle n'y est pas rédigée. */
export function jumelle(chemin: string, depuis: Langue): string | null {
  if (/^\/tv\/[a-z0-9-]+$/.test(chemin)) return chemin
  const ligne = JUMELLES.find((j) => j[index(depuis)] === chemin)
  return ligne ? ligne[index(autre(depuis))] : null
}

/** Balises hreflang d'une page (Next : metadata.alternates.languages) ; vide sans jumelle. x-default = français. */
export function hreflangs(chemin: string, langue: Langue, bases: Record<Langue, string> = { fr: `https://${DOMAINES.fr}`, nl: `https://${DOMAINES.nl}` }): Record<string, string> {
  const j = jumelle(chemin, langue)
  if (!j) return {}
  const fr = langue === 'fr' ? chemin : j
  const nl = langue === 'nl' ? chemin : j
  return { [HREFLANG.fr]: bases.fr + fr, [HREFLANG.nl]: bases.nl + nl, 'x-default': bases.fr + fr }
}
