/**
 * lib/amazon-etat.ts — ce que la ligne « Amazon » d'un encart ou d'une fiche a le droit d'afficher (18/12/2026).
 * Seule source : le dernier relevé daté (content/offres/photos-amazon.json, chaque soir). Le prix écrit dans un article
 * ou une fiche YAML n'est jamais montré : il n'a pas de date et peut être faux depuis des semaines.
 * - relevé de moins de 24 h avec un prix : ce prix et sa date ;
 * - sinon : pas de prix (« Voir le prix ») ;
 * - aucun prix Amazon depuis SEUIL_SANS_PRIX relevés de suite (compteur `sansPrixAmazon`, scripts/photos-amazon.mjs) :
 *   `horsStock`. Le composant remplace alors le bouton par « Hors stock sur Amazon » quand aucun autre marchand n'a d'offre.
 * Lu au rendu (lib/releves-qrt.ts) : jamais de résultat gardé dans une constante de module.
 */
import { photosAmazonQrt } from './releves-qrt'
import { releveAmazonValide } from './photos-produits'
import { CATALOGUE } from './radar-fiche'
import { nomRobot } from './radar'
import { cleNom } from './offres-releves'

/** Nombre de relevés de suite sans prix Amazon à partir duquel le robot est dit « hors stock sur Amazon ». */
export const SEUIL_SANS_PRIX = 7

export type EtatAmazon = { prix: number | null; date: string | null; horsStock: boolean; releve: string | null }

type Releve = {
  releve?: string | null
  produits?: Record<string, { asin?: string; prix?: number }>
  sansPrixAmazon?: Record<string, number>
}

/** ASIN d'une adresse Amazon (/dp/, /gp/product/), sinon null. */
export function asinDeUrl(url: string | undefined): string | null {
  const m = url?.match(/amazon\.[a-z.]+\/(?:[^?#]*\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})/i)
  return m ? m[1].toUpperCase() : null
}

let asinParNom: Map<string, string> | null = null
/** ASIN du robot de la base qui porte ce nom (« Mammotion Luba 3 AWD 3000 »), sinon null. */
function asinDuNom(nom: string): string | null {
  asinParNom ??= new Map(CATALOGUE.filter((r) => r.asin).map((r) => [cleNom(nomRobot(r)), r.asin as string]))
  return asinParNom.get(cleNom(nom)) ?? null
}

/** Calcul pur (testable) : état Amazon d'un ASIN dans un relevé donné. */
export function etatDansReleve(rel: Releve | null, asin: string | null, maintenant: number = Date.now()): EtatAmazon {
  const date = rel?.releve ?? null
  if (!rel || !asin) return { prix: null, date: null, horsStock: false, releve: date }
  const entree = Object.values(rel.produits ?? {}).find((p) => p.asin === asin)
  const frais = releveAmazonValide(date, maintenant)
  const prix = frais && entree?.prix && entree.prix > 0 ? entree.prix : null
  const horsStock = !prix && (rel.sansPrixAmazon?.[asin] ?? 0) >= SEUIL_SANS_PRIX
  return { prix, date: prix && date ? date.slice(0, 10) : null, horsStock, releve: date }
}

/** État Amazon d'un robot : par l'ASIN de son lien, sinon par son nom dans la base. */
export function etatAmazon(url: string | undefined, nom: string): EtatAmazon {
  return etatDansReleve(photosAmazonQrt() as Releve, asinDeUrl(url) ?? asinDuNom(nom))
}

/** Prix Amazon du dernier relevé (moins de 24 h), sinon undefined : à la place du prix écrit dans l'article. */
export const prixAmazon = (url: string | undefined, nom: string): number | undefined => etatAmazon(url, nom).prix ?? undefined
