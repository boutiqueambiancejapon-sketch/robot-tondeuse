/**
 * Adresses jumelles FR / NL de Quelle TV choisir (plan des pages du 13/12/2026, 20 premières pages + accessoires).
 * Une ligne = une page rédigée dans les deux langues ; une page absente d'une langue n'a pas de jumelle (pas de hreflang).
 * Fiches : /tv/<id> dans les deux langues (même identifiant, issu du flux).
 */
import { HREFLANG, type Langue } from '@/lib/i18n/langue'
import duels from './duels.json'

/** Comparatifs « X vs Y » rédigés en FR et NL (niches/tv-be/pages et pages-nl, générés par scripts/tv-be/duels.py). */
export const DUELS_TV: string[] = duels.map((d) => d.slug)

export const DOMAINES: Record<Langue, string> = { fr: 'quelle-tv-choisir.be', nl: 'welke-tv-kiezen.be' }

export const JUMELLES: [fr: string, nl: string][] = [
  ['/', '/'],
  ['/meilleure-tv', '/beste-tv'],
  ['/quelle-tv-choisir', '/welke-tv-kopen'],
  ['/marques-tv', '/tv-merken'],
  ...[43, 50, 55, 65, 75, 85].map((n): [string, string] => [`/tv-${n}-pouces`, `/tv-${n}-inch`]),
  ['/tv-oled', '/oled-tv'],
  ['/tv-qled', '/qled-tv'],
  ['/tv-mini-led', '/mini-led-tv'],
  ['/tv-pas-chere', '/goedkope-tv'],
  ['/tv-moins-de-1000-euros', '/tv-onder-1000-euro'],
  ['/tv-moins-de-1500-euros', '/tv-onder-1500-euro'],
  ['/qled-ou-oled', '/oled-of-qled'],
  ['/distance-tv-canape', '/tv-kijkafstand'],
  ['/tv-gaming-ps5', '/gaming-tv-ps5'],
  ['/coolblue-ou-vanden-borre', '/coolblue-of-vanden-borre'],
  // Comparatifs X vs Y (scripts/tv-be/duels.py) : même adresse dans les deux langues.
  ...DUELS_TV.map((d): [string, string] => [`/${d}`, `/${d}`]),
  // Blog à thèmes (15/12/2026) : un thème n'est servi qu'avec au moins une page ; jumelles thème par thème.
  ['/guides', '/gidsen'],
  ...([['choisir', 'kiezen'], ['comparer', 'vergelijken'], ['usages', 'gebruik'], ['installer', 'installeren'], ['prix', 'prijs']] as const).map(([fr, nl]): [string, string] => [`/guides/${fr}`, `/gidsen/${nl}`]),
  ['/mentions-legales', '/wettelijke-vermeldingen'],
  ['/confidentialite', '/privacybeleid'],
  ...['samsung', 'lg', 'sony', 'philips', 'hisense', 'tcl'].map((m): [string, string] => [`/tv-${m}`, `/${m}-tv`]),
]

/** Pages prévues au plan (13/12/2026), pas encore construites : elles entreront dans JUMELLES une fois rédigées. */
export const JUMELLES_PREVUES: [fr: string, nl: string][] = [
  ['/tv-moins-de-500-euros', '/tv-onder-500-euro'],
  ['/tv-55-pouces-en-cm', '/tv-55-inch-in-cm'],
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
