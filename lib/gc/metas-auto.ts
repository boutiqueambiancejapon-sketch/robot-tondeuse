/**
 * lib/gc/metas-auto.ts — titres Google (60 à 70 signes) et descriptions (150 à 160) de toutes les pages d'un site du
 * gabarit C (proposition P655 acceptée par le propriétaire le 14/12/2026, sur le modèle de niches/tv-be/metas.ts).
 *
 * Règles du propriétaire (14/12/2026) :
 *   - formats variés d'une page à l'autre (question, chiffre vrai, promesse), jamais d'inventaire (« 13 modèles de … à … ») ;
 *   - tout chiffre (nombre de modèles, « top 7 », prix, année) est calculé au rendu depuis le catalogue : les formes ne
 *     contiennent que des emplacements {n}, {top}, {des}, {a}, {prix}, {annee}… jamais un chiffre écrit en dur ;
 *   - pas de tournure raide (« Voyez ce qui change »), pas de « ce qui / ce que » (règles de l'usine).
 *
 * Une forme est une phrase avec des emplacements {x} et des morceaux facultatifs [entre crochets] (lib/gc/ajuste.ts) :
 * la première variante qui tombe dans la fourchette l'emporte. Une forme dont un emplacement n'a pas de valeur (prix
 * absent, moins de 3 modèles pour un « top ») est écartée. Les formes de la niche (champ `meta` de la page dans
 * niches/<site>/gabarit-c.ts) passent avant celles du moteur.
 * Activé par site avec `metasAuto: true` (literie d'abord, puis vidéoprojecteur). Garde-fou : tests/unit/metas-auto-*.test.ts.
 */
import { ajuste, DESCRIPTION, TITRE } from '@/lib/gc/ajuste'

export type MetaC = { titre: string; description: string }
/** Formes écrites par la niche pour une page (elles passent avant celles du moteur). */
export type FormesMeta = { titres?: string[]; descriptions?: string[] }
export type VarsMeta = Record<string, string | number | null | undefined>

/** Rang stable d'une adresse : fait tourner les formes d'une page à l'autre. */
const rang = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)
const tourne = <T,>(l: T[], cle: string) => {
  if (l.length < 2) return l
  const i = rang(cle) % l.length
  return [...l.slice(i), ...l.slice(0, i)]
}

/** Remplit les emplacements {x} ; null si l'un d'eux n'a pas de valeur. */
export function remplit(forme: string, v: VarsMeta): string | null {
  let manque = false
  const r = forme.replace(/\{(\w+)\}/g, (_, k: string) => {
    const x = v[k]
    if (x === null || x === undefined || x === '') {
      manque = true
      return ''
    }
    return String(x)
  })
  return manque ? null : r
}

const FINS_T = [' | {site}']
const FINS_D = [' Comparez avant d’acheter.', ' Notre avis en clair.']

/**
 * Titre et description d'une page. `tourner` : nombre de formes de tête qui tournent d'une page à l'autre (les suivantes
 * restent des solutions de repli, dans l'ordre). `titre` : fourchette propre au site (QRT : 50 à 65, règle de l'usine).
 * Sans forme utilisable, null (la page garde son titre d'avant).
 */
export function metaAuto(o: { niche?: FormesMeta; titres: string[]; descriptions: string[]; vars: VarsMeta; cle: string; tourner?: number; titre?: [number, number] }): MetaC | null {
  const prep = (formes: string[]) => formes.map((f) => remplit(f, o.vars)).filter((f): f is string => f !== null)
  const tete = (l: string[]) => {
    const k = Math.min(o.tourner ?? 3, l.length)
    return [...tourne(l.slice(0, k), o.cle), ...l.slice(k)]
  }
  // Formes de la niche d'abord (elles ne tournent pas entre elles : la première est la préférée), puis celles du moteur.
  const t = [...prep(o.niche?.titres ?? []), ...prep(tete(o.titres))]
  const d = [...prep(o.niche?.descriptions ?? []), ...prep(tete(o.descriptions))]
  if (!t.length || !d.length) return null
  const fins = (l: string[]) => l.map((f) => remplit(f, o.vars)).filter((f): f is string => f !== null)
  return { titre: ajuste(t, o.titre ?? TITRE, fins(FINS_T)), description: ajuste(d, DESCRIPTION, fins(FINS_D)) }
}

/** Formes du moteur, par type de page. Emplacements communs : {site}, {M} (« Meilleur lit bébé »), {Q} (« Quel lit bébé choisir ? »), {q} (requête), {lequel}, {n}, {top}, {des}, {a}. */
export const FORMES = {
  facette: {
    titres: [
      '{M} : guide & comparatif pour bien choisir[ le vôtre]',
      '{Q} Notre top {top}[ et le prix du jour]',
      '{M} : {lequel} choisir[ selon votre budget] ? Dès {des}',
      '{M} dès {des} : comparatif[ et conseils] pour bien choisir',
      '{M} : top {top}[ du moment] et conseils[ pour bien choisir]',
      '{M} : {lequel} choisir ?[ Comparatif et prix du jour]',
    ],
    descriptions: [
      '{Q} Comparez les {top} meilleurs modèles[ du moment][ selon votre budget], avec le prix du jour[ chez chaque marchand] et notre conseil[ pour bien choisir].',
      '{M} dès {des} : notre sélection[ du moment], avec les points forts, les défauts et le prix du jour[ de chaque modèle], pour choisir sans vous tromper.',
      '{M} : nos modèles préférés[ du moment], leurs points forts, leurs défauts et le prix du jour[ chez chaque marchand], pour choisir[ le bon] sans vous tromper.',
    ],
  },
  marque: {
    titres: [
      '{M} : {lequel} choisir ?[ Avis et prix du jour]',
      'Avis {marque} : {lequel} choisir ?[ Comparatif et prix du jour]',
      // Jamais « : comparatif » ni « comparés » dans un titre (scripts/usine/pages-check.mjs, titre-formule).
      '{M} : {lequel} choisir[ et à quel prix] ?',
    ],
    descriptions: [
      '{marque} : {lequel} choisir[ dans la gamme] ? Points forts, défauts et prix du jour de chaque modèle[, dès {des}][, comparés aux autres marques][ du site].',
      'Tous les modèles {marque}[ du site] comparés[ entre eux] : points forts, défauts, essai, garantie et prix du jour[ dès {des}][, pour choisir le bon].',
    ],
  },
  fiche: {
    titres: [
      'Avis {nom} : vaut-{il} ses {prix} ?[ Forces et défauts]',
      '{nom} à {prix} : avis, points forts[ et défauts]',
      '{nom} : bon achat à {prix} ?[ Avis et défauts]',
      '{nom} : avis, défauts et prix du jour[ chez {chez}]',
      '{nom} : vaut-{il} son prix ?[ Avis et défauts]',
      'Avis {nom} : bon achat ?[ Forces et défauts]',
      '{nom} : avis[ et prix du jour]',
      '{nomCourt} : avis, défauts et prix du jour[ chez {chez}]',
      // Nom de flux très long (Mon Lit Cabane, 18/12/2026) : le modèle seul après « Avis ».
      'Avis {nomCourt}[ : bon achat ?]',
    ],
    descriptions: [
      '{nom} à {prix} chez {chez}[ au prix du jour] : points forts, défauts, essai[ à domicile] et garantie[ du marchand], face aux autres modèles[ du comparatif].',
      '{nom} vaut-{il} ses {prix} ? Notre avis en clair : points forts, défauts, essai et garantie[ selon le marchand][, et les modèles rivaux][ moins chers].',
      'Avant d’acheter {nom}[ à {prix}], lisez ses défauts et ses points forts[, l’essai et la garantie][ chez {chez}], puis comparez avec les modèles rivaux.',
      '{nom} : points forts, défauts, essai et garantie[ selon le marchand], comparés aux autres modèles[ du site], avec notre avis[ en clair].',
      '{nomCourt} : points forts, défauts, essai et garantie[ selon le marchand], comparés aux autres modèles[ du site], avec notre avis[ en clair].',
    ],
  },
  generique: {
    titres: ['{titre}[ | {site}]'],
    descriptions: ['{description}'],
  },
}
