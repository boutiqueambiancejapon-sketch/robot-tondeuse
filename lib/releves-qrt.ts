/**
 * lib/releves-qrt.ts — relevés de Quel Robot Tondeuse (content/offres/*) lus au moment de servir la page (lot 3,
 * 15/12/2026 ; conception : docs/usine/prix-au-rendu.md). Un relevé recopié par deploy-site.sh dans la version en ligne
 * change les prix sans reconstruction ; les pages se régénèrent dans l'heure (revalidate).
 *
 * Toujours appeler ces fonctions au moment du calcul, jamais garder leur résultat dans une constante de module :
 * sinon le prix reste celui de la construction. Les calculs coûteux passent par `parReleves`, qui recalcule seulement
 * quand l'un des fichiers lus a changé (même objet renvoyé par lireJsonVivant tant que le fichier ne bouge pas).
 * Sans accès aux fichiers (navigateur) : la copie de la construction.
 */
import offresJson from '@/content/offres/offres.json'
import historiqueAwinJson from '@/content/offres/historique-awin.json'
import historiquePrixJson from '@/content/offres/historique-prix.json'
import historiqueFnacCdiscountJson from '@/content/offres/historique-fnac-cdiscount.json'
import photosAmazonJson from '@/content/offres/photos-amazon.json'
import { lireJsonVivant } from './donnees-vivantes'

/** Flux Awin Cdiscount et Fnac, deux fois par jour (scripts/offres-awin.mjs). */
export const offresQrt = (): unknown => lireJsonVivant('content/offres/offres.json', offresJson as unknown)
/** Un prix par relevé Cdiscount et Fnac (lib/deals.ts). */
export const historiqueAwinQrt = (): unknown => lireJsonVivant('content/offres/historique-awin.json', historiqueAwinJson as unknown)
/** Prix des boutiques officielles (scripts/releve-prix.mjs). */
export const historiquePrixQrt = (): unknown => lireJsonVivant('content/offres/historique-prix.json', historiquePrixJson as unknown)
/** Historique jour par jour Fnac et Cdiscount (scripts/gc/historique-niche.mjs robot-tondeuse). */
export const historiqueFnacCdiscountQrt = (): unknown =>
  lireJsonVivant('content/offres/historique-fnac-cdiscount.json', historiqueFnacCdiscountJson as unknown)
/** Adresses des photos et prix Amazon, chaque soir (scripts/photos-amazon.mjs), valables 24 h. */
export const photosAmazonQrt = (): unknown => lireJsonVivant('content/offres/photos-amazon.json', photosAmazonJson as unknown)

/**
 * Mémo d'un calcul qui dépend de relevés : `calc` n'est rappelé que si l'un des objets rendus par `sources` a changé
 * (nouveau relevé lu sur le disque). `dureeMs` : recalcul forcé passé ce délai (offre trop vieille, date du jour).
 */
export function parReleves<T>(sources: () => unknown[], calc: () => T, dureeMs = 3_600_000): () => T {
  let vu: { s: unknown[]; t: number; v: T } | null = null
  return () => {
    const s = sources()
    const t = Date.now()
    if (vu && t - vu.t < dureeMs && s.length === vu.s.length && s.every((x, i) => x === vu!.s[i])) return vu.v
    const v = calc()
    vu = { s, t, v }
    return v
  }
}
