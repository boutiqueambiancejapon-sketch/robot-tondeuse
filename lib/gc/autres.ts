/**
 * lib/gc/autres.ts — « Autres modèles sur Amazon » du gabarit C (mission du propriétaire du 02/12/2026) : les modèles
 * trouvés par la recherche hebdomadaire (amazon.json → autres, scripts/amazon-niche.mjs) et absents du classement.
 * Une fiche par modèle : les couleurs d'un même modèle sont regroupées (ASIN parent, sinon titre sans la couleur).
 * Photo et prix viennent du relevé de nuit, ignoré au-delà de 24 h : sans photo fraîche, le modèle n'est pas montré.
 * Calculé dans niches/<site>/index.ts (aucun import de niche.config ici : import circulaire sinon).
 * Aucune note : ces modèles n'ont pas de fiche officielle lue. Format, définition et focale sont lus dans le titre Amazon.
 */
import { releveFrais, type ReleveAmazon } from '@/lib/ga/amazon'
import type { ProduitCatalogue } from '@/niches/types'

export type ModeleTrouve = { asin: string; titre: string; marque: string; parent?: string | null; noeud?: string | null; rang?: number | null; requete?: string }
export type ReleveAvecAutres = ReleveAmazon & { autres?: { trouve: string; modeles: ModeleTrouve[] } }

export type Definition = '4K' | 'Full HD' | 'Autre'
export type Format = 'Portable' | 'Home cinéma'

export type AutreModele = {
  asin: string
  nom: string
  marque: string
  marqueId: string
  image: string
  prix: number | null
  date: string
  definition: Definition
  format: Format
  courteFocale: boolean
  /** Couleurs ou versions regroupées sous cette fiche (1 = seule). */
  versions: number
  /** Meilleur rang des ventes Amazon de la catégorie parmi ses versions (plus petit = plus vendu), si l'API le donne. */
  rang: number | null
}

export const idMarque = (m: string) =>
  m
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Marques vendues sous un autre nom sur Amazon (« Soundcore » pour des Nebula d'Anker). */
const ALIAS: Record<string, string> = { soundcore: 'Nebula', 'yaber-projector': 'YABER', awol: 'Valerion', 'awol-vision': 'Valerion' }
/** Sigles gardés en capitales ; les autres marques tout en capitales ou en minuscules prennent une majuscule initiale. */
const SIGLES = new Set(['XGIMI', 'JMGO', 'TCL', 'LG', 'KYF', 'HP'])
export function marqueLisible(m: string): string {
  const t = m.trim()
  const a = ALIAS[idMarque(t)]
  if (a) return a
  if (SIGLES.has(t.toUpperCase())) return t.toUpperCase()
  return t === t.toUpperCase() || t === t.toLowerCase() ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : t
}

/** Nom de marque lisible : la graphie la plus fréquente sur Amazon (XGIMI, BenQ…), ou celle du classement. */
function graphies(modeles: ModeleTrouve[], connues: string[]): Map<string, string> {
  const compte = new Map<string, Map<string, number>>()
  for (const m of modeles) {
    const nom = marqueLisible(m.marque)
    const id = idMarque(nom)
    if (!id) continue
    const c = compte.get(id) ?? new Map<string, number>()
    c.set(nom, (c.get(nom) ?? 0) + 1)
    compte.set(id, c)
  }
  const out = new Map<string, string>()
  for (const [id, c] of compte) out.set(id, connues.find((k) => idMarque(k) === id) ?? [...c.entries()].sort((a, b) => b[1] - a[1])[0][0])
  return out
}

const COULEURS = /\b(noir|noire|blanc|blanche|gris|grise|bleu|bleue|rouge|vert|verte|rose|beige|argent|argenté|or|doré|black|white|grey|gray|blue|red|green|pink|silver|gold|sable|crème|creme|anthracite|graphite)\b/gi

/** Clé d'un modèle sans sa couleur : ASIN parent s'il existe, sinon marque + début du titre sans couleur ni ponctuation. */
export const cleModele = (m: ModeleTrouve) =>
  m.parent
    ? `p:${m.parent}`
    : `t:${idMarque(m.marque)}:${m.titre
        .toLowerCase()
        .replace(/\([^)]*\)/g, ' ')
        .replace(COULEURS, ' ')
        .replace(/[^a-z0-9àâçéèêëîïôûùüÿ]+/gi, ' ')
        .trim()
        .split(' ')
        .slice(0, 9)
        .join(' ')}`

/** Nom court d'une fiche Amazon : le titre coupé au premier séparateur, 70 signes au plus. */
export function nomCourt(titre: string): string {
  const morceaux = titre
    .replace(/^(\s*[[【][^\]】]*[\]】])+\s*/, '')
    .split(/\s[|–—-]\s|,|\s\(|【|｜/)
    .map((m) => m.trim())
    .filter(Boolean)
  // Un premier morceau trop court (« Acer », « Vidéoprojecteur ») ne nomme rien : on garde le suivant avec lui.
  let t = morceaux[0] ?? titre.trim()
  for (const m of morceaux.slice(1)) {
    if (t.length >= 24) break
    t = `${t} ${m}`
  }
  t = t.replace(/\s+[^\s(]*\)$/, '')
  return t.length <= 70 ? t : `${t.slice(0, 68).replace(/\s+\S*$/, '')}…`
}

const NATIF_HD = /1080p\s*natif|natif\s*1080p|full\s*hd\s*natif|natif\s*full\s*hd|1920\s*[x×]\s*1080\s*natif/i
const SUPPORTE_4K = /4k\s*(support|compatible|pris en charge|d[ée]cod|entr[ée]e)|(support[ée]?e?|compatible|prise? en charge)\s*(de\s*la\s*)?4k/i

export function definitionDe(titre: string): Definition {
  const hd = /1080p|full\s*hd|\bfhd\b|1920\s*[x×]\s*1080/i.test(titre)
  if (/\b(4k|uhd|2160p)\b/i.test(titre) && !NATIF_HD.test(titre) && !(hd && SUPPORTE_4K.test(titre))) return '4K'
  return hd ? 'Full HD' : 'Autre'
}
/** « 4K » sur un projecteur à moins de 300 € sans « natif » ni 3 840 px : signal accepté, pas image affichée. */
export const definition4kCredible = (d: Definition, titre: string, prix: number | null): Definition =>
  d === '4K' && (prix === null || prix < 300) && !/3840|4k\s*natif|natif\s*4k|native\s*4k|4k\s*native/i.test(titre) ? 'Autre' : d
export const formatDe = (titre: string): Format => (/portable|batterie|\bmini\b|pocket|poche|\bpico|nomade|outdoor|camping/i.test(titre) ? 'Portable' : 'Home cinéma')
export const courteFocaleDe = (titre: string) => /courte\s*focale|short[- ]?throw|\bust\b/i.test(titre)

/** Pack (projecteur + écran, câble ou support) : doublon du modèle vendu seul, écarté. */
export const estPack = (titre: string) => /^\s*pack\b|\bbundle\b|\bavec\s+(?:son\s+|un\s+)?(?:[ée]cran|toile|c[aâ]ble|support)|\+\s*(?:valerion\s+)?(?:[ée]cran|toile)/i.test(titre)

/** Titre sans nom de produit ni marque (« HDMI, Correction verticale… ») : fiche Amazon illisible, écartée. */
const sansNom = (m: ModeleTrouve) => !/projecteur|projector|beamer|proyector|proiettore|projektor/i.test(m.titre) && !m.titre.toLowerCase().includes(m.marque.trim().toLowerCase())

const echappe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Le titre nomme-t-il un modèle du classement (même marque, nom exact : « TK710 » ne prend pas « TK710STi ») ? */
export function nommeUnNote(m: ModeleTrouve, catalogue: ProduitCatalogue[]): boolean {
  const titre = m.titre.replace(/\b2nd\s*gen\b/gi, '2')
  const marque = idMarque(marqueLisible(m.marque))
  return catalogue.some((p) => idMarque(p.marque) === marque && new RegExp(`(^|[^\\w-])${echappe(p.modele).replace(/[- ]/g, '[- ]?')}(?![\\w-])`, 'i').test(titre))
}

const mots = (t: string) =>
  new Set(
    t
      .toLowerCase()
      .replace(COULEURS, ' ')
      .split(/[^a-z0-9àâçéèêëîïôûùüÿ]+/i)
      .filter((w) => w.length > 1),
  )
export function ressemblance(a: string, b: string): number {
  const x = mots(a)
  const y = mots(b)
  const commun = [...x].filter((w) => y.has(w)).length
  return commun / (x.size + y.size - commun || 1)
}

/** Trois premiers mots du titre, sans crochets ni couleur (« epson ef 61w ») : deux modèles voisins y diffèrent. */
export const tete = (t: string) =>
  [...mots(t.replace(/[[【][^\]】]*[\]】]/g, ' ').replace(/\([^)]*\)/g, ' '))].slice(0, 3).join(' ')

const SPEC = /^(\d+(p|k|w|g|h|hz|mah|lm|im|ansi|iso)?|wifi\d*|bt\d.*|hdr\d*|usb.*|3lcd|ddr\d|20\d\d)$/i
/** Référence du modèle (« ef-61w », « hu715qw ») et mots de gamme (pro, max…) en tête du titre : doivent être égaux. */
export function signature(t: string): string {
  const debut = t.replace(/[[【][^\]】]*[\]】]/g, ' ').split(/\s+/).slice(0, 7).map((w) => w.toLowerCase().replace(/[^a-z0-9-]/g, ''))
  const ref = debut.find((w) => /\d/.test(w) && /[a-z]/.test(w) && w.length >= 3 && !SPEC.test(w)) ?? ''
  const gamme = debut.filter((w) => /^(pro|max|ultra|plus|mini|air|s|se|lite|go|\d{1,2})$/.test(w)).join(' ')
  return `${ref}|${gamme}`
}

/** Couleurs vendues sous des titres un peu différents : même marque, mêmes trois premiers mots et titres proches. */
function fusionnerProches(groupes: ModeleTrouve[][]): ModeleTrouve[][] {
  const out: ModeleTrouve[][] = []
  for (const g of groupes) {
    const marque = idMarque(marqueLisible(g[0].marque))
    const proche = out.find((h) => {
      if (idMarque(marqueLisible(h[0].marque)) !== marque) return false
      return tete(h[0].titre) === tete(g[0].titre) && signature(h[0].titre) === signature(g[0].titre) && ressemblance(h[0].titre, g[0].titre) >= 0.35
    })
    if (proche) proche.push(...g)
    else out.push([...g])
  }
  return out
}

/**
 * Autres modèles, un par modèle, avec photo fraîche (relevé de moins de 24 h), hors ASIN du catalogue noté.
 * Triés par prix décroissant (les modèles chers d'abord, priorité du site), sans prix à la fin.
 */
export function autresModeles(r: ReleveAvecAutres, catalogue: ProduitCatalogue[], maintenant: number): AutreModele[] {
  const liste = r.autres?.modeles ?? []
  if (!liste.length || !releveFrais(r, maintenant)) return []
  const pris = new Set(catalogue.flatMap((p) => [p.asin, ...(p.versions ?? []).map((v) => v.asin)]).filter(Boolean))
  const noms = graphies(liste, [...new Set(catalogue.map((p) => p.marque))])
  const groupes = new Map<string, ModeleTrouve[]>()
  for (const m of liste) {
    if (pris.has(m.asin) || !idMarque(m.marque) || estPack(m.titre) || sansNom(m) || nommeUnNote(m, catalogue)) continue
    const k = cleModele({ ...m, marque: marqueLisible(m.marque) })
    groupes.set(k, [...(groupes.get(k) ?? []), m])
  }
  const jour = r.releve.slice(0, 10)
  const out: AutreModele[] = []
  for (const g of fusionnerProches([...groupes.values()])) {
    if (g.some((m) => pris.has(m.asin))) continue
    const avecPhoto = g.filter((m) => r.produits[m.asin]?.image)
    if (!avecPhoto.length) continue
    const choisi = [...avecPhoto].sort((a, b) => (r.produits[a.asin]?.prix ?? Infinity) - (r.produits[b.asin]?.prix ?? Infinity))[0]
    const a = r.produits[choisi.asin]
    const marqueId = idMarque(marqueLisible(choisi.marque))
    out.push({
      asin: choisi.asin,
      nom: nomCourt(choisi.titre),
      marque: noms.get(marqueId) ?? choisi.marque,
      marqueId,
      image: a.image!,
      prix: a.prix ?? null,
      date: jour,
      definition: definition4kCredible(definitionDe(choisi.titre), choisi.titre, a.prix ?? null),
      format: formatDe(choisi.titre),
      courteFocale: courteFocaleDe(choisi.titre),
      versions: g.length,
      rang: g.map((m) => m.rang).filter((n): n is number => typeof n === 'number' && n > 0).sort((a, b) => a - b)[0] ?? null,
    })
  }
  return out.sort((x, y) => (y.prix ?? -1) - (x.prix ?? -1) || x.nom.localeCompare(y.nom, 'fr'))
}

/** Marques des autres modèles, avec leur nombre (les plus fournies d'abord). */
export function marquesAutres(liste: AutreModele[]): { id: string; nom: string; n: number }[] {
  const m = new Map<string, { id: string; nom: string; n: number }>()
  for (const x of liste) m.set(x.marqueId, { id: x.marqueId, nom: x.marque, n: (m.get(x.marqueId)?.n ?? 0) + 1 })
  return [...m.values()].sort((a, b) => b.n - a.n || a.nom.localeCompare(b.nom, 'fr'))
}
