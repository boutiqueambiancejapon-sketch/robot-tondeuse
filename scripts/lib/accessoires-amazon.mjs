// Relevé Amazon de la catégorie « accessoires » d'un site du moteur (mission du propriétaire du 06/12/2026).
// Règles par site dans niches/<site>/accessoires/recherche.json : une recherche (searchItems) par rubrique une fois par
// semaine, puis photo et prix de chaque article gardé chaque nuit (getItems, paquets de 10). Rien n'est téléchargé :
// seules les adresses des photos sont gardées. Appelé par scripts/amazon-niche.mjs et scripts/photos-amazon.mjs, qui
// donnent leur fonction d'appel (jeton, pauses et 429 déjà gérés). Fonctions pures testées dans tests/unit/accessoires.test.ts.
import { existsSync, readFileSync } from 'node:fs'
import { RESSOURCES, lireReponse, paquets } from './photos-amazon.mjs'
import { RESSOURCES_RECHERCHE, lireRecherche } from './recherche-amazon.mjs'

export const VERSION_ACCESSOIRES = 1
export const JOURS_ENTRE_RECHERCHES = 7
/** Puces de la fiche (dimensions, charge) : demandées en plus ; si l'API les refuse, la recherche repart sans elles. */
export const RESSOURCES_ACCESSOIRES = [...RESSOURCES_RECHERCHE, 'itemInfo.features']

const re = (s) => new RegExp(s, 'i')

/** Règles de recherche du site, ou null s'il n'a pas d'accessoires. */
export function lireRegles(site) {
  const f = new URL(`../../niches/${site}/accessoires/recherche.json`, import.meta.url)
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null
}

/** Recherche à refaire : jamais faite, version ancienne, rubrique nouvelle ou plus de 7 jours. */
export function rechercheAccessoiresDue(avant, regles, maintenant = Date.now()) {
  if (!avant || (avant.version ?? 0) < VERSION_ACCESSOIRES) return true
  if (Object.keys(regles.rubriques).some((id) => !(id in (avant.rubriques ?? {})))) return true
  const t = Date.parse(avant.trouve ?? '')
  return !Number.isFinite(t) || maintenant - t > JOURS_ENTRE_RECHERCHES * 24 * 3600 * 1000
}

/** Article gardé : un mot attendu dans le titre, aucun mot exclu, prix connu dans la fourchette, photo Amazon. */
export function garderAccessoire(a, r) {
  if (!a.asin || !a.image || !/^https:\/\/m\.media-amazon\.com\/images\//.test(a.image)) return false
  if (!re(r.garder).test(a.titre ?? '')) return false
  if (r.exclure && re(r.exclure).test(a.titre ?? '')) return false
  if (!Number.isFinite(a.prix) || a.prix < (r.prixMin ?? 0) || (r.prixMax && a.prix > r.prixMax)) return false
  return true
}

/** Puces de la fiche dans une réponse searchItems (au plus 6, 300 caractères chacune). */
export function lirePuces(json) {
  const out = {}
  for (const it of json?.searchResult?.items ?? []) {
    const v = it?.itemInfo?.features?.displayValues
    if (it?.asin && Array.isArray(v)) out[it.asin] = v.slice(0, 6).map((s) => String(s).slice(0, 300))
  }
  return out
}

/**
 * Relève les accessoires d'un site. `appel(route, corps)` renvoie la réponse fetch ; `avant` est le relevé précédent.
 * Renvoie le nouveau relevé, ou `avant` si tout a échoué (rien n'est perdu).
 */
export async function releverAccessoires({ regles, appel, avant, pause, journal = console }) {
  const maintenant = new Date().toISOString().slice(0, 16) + 'Z'
  let rubriques = avant?.rubriques ?? {}
  let trouve = avant?.trouve ?? null
  if (rechercheAccessoiresDue(avant, regles)) {
    const neuves = {}
    let appels = 0
    let refus = 0
    let ressources = RESSOURCES_ACCESSOIRES
    for (const [id, r] of Object.entries(regles.rubriques)) {
      const gardes = new Map()
      for (const requete of r.requetes) {
        for (const itemPage of r.pages ?? [1]) {
          let rep = await appel('searchItems', { keywords: requete, itemPage, resources: ressources })
          appels++
          if (rep.status === 400 && ressources !== RESSOURCES_RECHERCHE) {
            ressources = RESSOURCES_RECHERCHE
            rep = await appel('searchItems', { keywords: requete, itemPage, resources: ressources })
          }
          if (!rep.ok) { refus++; await pause(2500); break }
          const json = await rep.json().catch(() => ({}))
          const puces = lirePuces(json)
          const lus = lireRecherche(json, requete)
          for (const a of lus) if (garderAccessoire(a, r) && !gardes.has(a.asin)) gardes.set(a.asin, { asin: a.asin, titre: a.titre, marque: a.marque, rang: a.rang, requete, ...(puces[a.asin] ? { details: puces[a.asin] } : {}) })
          await pause(2500)
          if (lus.length < 10) break
        }
      }
      neuves[id] = [...gardes.values()].sort((a, b) => (a.rang ?? 1e9) - (b.rang ?? 1e9)).slice(0, r.max ?? 48)
    }
    const total = Object.values(neuves).reduce((n, l) => n + l.length, 0)
    if (total && refus <= appels / 4) {
      rubriques = neuves
      trouve = maintenant
      journal.log(`Accessoires : ${total} articles gardés (${appels} demandes, ${refus} refusées).`)
    } else journal.error(`Accessoires : recherche sans résultat (${appels} demandes, ${refus} refusées), liste précédente gardée.`)
  }
  const asins = [...new Set(Object.values(rubriques).flat().map((a) => a.asin))]
  if (!asins.length) return avant ?? null
  const produits = {}
  let echecs = 0
  for (const lot of paquets(asins)) {
    const rep = await appel('getItems', { itemIds: lot, itemIdType: 'ASIN', resources: RESSOURCES })
    if (!rep.ok) { echecs++; continue }
    for (const [asin, v] of Object.entries(lireReponse(await rep.json().catch(() => ({}))))) produits[asin] = { image: v.image, prix: v.prix ?? null }
    await pause(1500)
  }
  if (!Object.keys(produits).length) {
    journal.error(`Accessoires : aucun prix relu (${echecs} paquet(s) en échec), relevé précédent gardé.`)
    return avant ? { ...avant, rubriques, trouve } : null
  }
  journal.log(`Accessoires : ${Object.keys(produits).length} photos et prix sur ${asins.length} articles.`)
  return { version: VERSION_ACCESSOIRES, trouve, releve: maintenant, rubriques, produits }
}
