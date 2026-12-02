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

export type ModeleTrouve = { asin: string; titre: string; marque: string; parent?: string | null; noeud?: string | null; requete?: string }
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
}

export const idMarque = (m: string) =>
  m
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Nom de marque lisible : la graphie la plus fréquente sur Amazon (XGIMI, BenQ…), ou celle du classement. */
function graphies(modeles: ModeleTrouve[], connues: string[]): Map<string, string> {
  const compte = new Map<string, Map<string, number>>()
  for (const m of modeles) {
    const id = idMarque(m.marque)
    if (!id) continue
    const c = compte.get(id) ?? new Map<string, number>()
    c.set(m.marque.trim(), (c.get(m.marque.trim()) ?? 0) + 1)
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
  const t = titre.split(/\s[|–—-]\s|,|\s\(/)[0].trim()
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
    if (pris.has(m.asin) || !idMarque(m.marque)) continue
    const k = cleModele(m)
    groupes.set(k, [...(groupes.get(k) ?? []), m])
  }
  const jour = r.releve.slice(0, 10)
  const out: AutreModele[] = []
  for (const g of groupes.values()) {
    if (g.some((m) => pris.has(m.asin))) continue
    const avecPhoto = g.filter((m) => r.produits[m.asin]?.image)
    if (!avecPhoto.length) continue
    const choisi = [...avecPhoto].sort((a, b) => (r.produits[a.asin]?.prix ?? Infinity) - (r.produits[b.asin]?.prix ?? Infinity))[0]
    const a = r.produits[choisi.asin]
    const marqueId = idMarque(choisi.marque)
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
