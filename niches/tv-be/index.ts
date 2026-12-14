/**
 * Quelle TV choisir (Belgique, FR + NL) : 6e site du moteur produits (mission du propriétaire du 13/12/2026). Gabarit C.
 * Catalogue : flux Awin Coolblue BE + Vanden Borre BE (scripts/tv-be/flux-awin.py), une fiche par série et par taille.
 * Lot 2 : seuls les modèles vendus par les deux enseignes (72 au 13/12/2026) ont une fiche ; un prix n'est comparé qu'à
 * référence, taille et année identiques. Liens marchands dans la langue de la construction (FR ou NL), par /go/.
 * Amazon.be : bouton sans prix (recherche du modèle, étiquette cetaniandcie-21), jamais de prix ni de contenu Amazon.
 * Jamais indexé avant l'accord écrit du propriétaire.
 */
import { maintenantCatalogue } from '@/lib/ga/amazon'
import { avecOffres, type ReleveOffres } from '@/lib/offres-niche'
import { langueActive } from '@/lib/i18n/langue'
import { lireJsonVivant } from '@/lib/donnees-vivantes'
import type { FichesSite, ProduitCatalogue, SiteNiche } from '../types'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import asinBe from './asin-be.json'
import brut from './catalogue.json'
import { collections } from './collections'
import { email } from './email'
import { gabaritC } from './gabarit-c'
import { hreflangs } from './adresses'
import photosWebp from './photos-produits.json'
import offresBrutes from './offres.json'
import { partenaires } from './partenaires'
import { site } from './site'

const langue = langueActive()
const TECHNO: Record<string, string> = { oled: 'OLED', 'qd-oled': 'QD-OLED', qled: 'QLED', 'mini-led': 'Mini-LED', led: 'LED' }

type OffreTv = { prix: number; url: string; url_nl?: string; nom?: string; image?: string | null; date: string; livraison?: number | null; stock?: boolean | null }
type BrutOffres = { releve: string; produits: Record<string, Record<string, OffreTv>> }

/** Photos marchands converties en webp ≤ 120 Ko et servies par le site (scripts/tv-be/photos-webp.mjs) ; sinon la photo du marchand. */
const PHOTOS = photosWebp as Record<string, Record<string, string>>

/** Offres dans la langue du site : lien NL (cread.php vers la page /nl/ du marchand) sur welke-tv-kiezen.be. */
const releveDe = (r: BrutOffres): ReleveOffres => ({
  releve: r.releve,
  produits: Object.fromEntries(
    Object.entries(r.produits).map(([id, ms]) => [id, Object.fromEntries(Object.entries(ms).map(([m, o]) => [m, { prix: o.prix, url: langue === 'nl' && o.url_nl ? o.url_nl : o.url, nom: o.nom, image: PHOTOS[id]?.[m] ?? o.image ?? null, date: o.date, livraison: o.livraison ?? null, stock: o.stock ?? null }]))]),
  ),
})

/** ASIN Amazon.be connus (id de fiche → ASIN), relevés à la main ou par l'API ; aucun prix ni contenu Amazon repris. */
const ASIN_BE = asinBe as Record<string, string>

/** Page du modèle sur Amazon.be si son ASIN est connu, sinon recherche du modèle, dans la langue du site (aucun prix). */
export const lienAmazonBe = (p: ProduitCatalogue) => {
  const asin = ASIN_BE[p.id]
  if (asin) return `https://www.amazon.com.be/dp/${asin}?language=${langue === 'nl' ? 'nl_BE' : 'fr_BE'}&tag=cetaniandcie-21`
  const q = encodeURIComponent(`${p.marque} ${String(p.caracteristiques.serie ?? '')} ${p.caracteristiques.taille_po ?? ''}`.replace(/\s+/g, ' ').trim())
  return `https://www.amazon.com.be/s?k=${q}&language=${langue === 'nl' ? 'nl_BE' : 'fr_BE'}&tag=cetaniandcie-21`
}

/**
 * Fiches calculées à partir du relevé lu AU RENDU (lib/donnees-vivantes.ts, docs/usine/prix-au-rendu.md, 14/12/2026) :
 * un relevé de prix ne reconstruit plus le site. Les adresses restent celles de la construction : seuls les modèles
 * comparés au moment de la construction (imports statiques de catalogue.json et offres.json) peuvent être servis ; un nouveau modèle
 * attend la prochaine construction de code, un modèle retiré du relevé sort des listes (sa fiche répond 404).
 */
const offresConstruction = (offresBrutes as unknown as BrutOffres).produits
const IDS_CONSTRUCTION = new Set((brut as ProduitCatalogue[]).filter((p) => Object.keys(offresConstruction[p.id] ?? {}).length >= 2).map((p) => p.id))
const HEURE_MS = 3_600_000
let memo: { brut: unknown; offres: unknown; heure: number; fiches: FichesSite } | null = null

export function fichesTvBe(maintenant = maintenantCatalogue()): FichesSite {
  const b = lireJsonVivant('niches/tv-be/catalogue.json', brut as unknown)
  const o = lireJsonVivant('niches/tv-be/offres.json', offresBrutes as unknown)
  // Recalcul à chaque nouveau relevé, et une fois par heure (une offre trop ancienne doit disparaître même sans relevé).
  const heure = Math.floor(maintenant / HEURE_MS)
  if (memo && memo.brut === b && memo.offres === o && memo.heure === heure) return memo.fiches
  const r = o as BrutOffres
  const comparees = (b as ProduitCatalogue[]).filter((p) => IDS_CONSTRUCTION.has(p.id) && Object.keys(r.produits[p.id] ?? {}).length >= 2)
  const catalogue: ProduitCatalogue[] = avecOffres(
    comparees.map((p) => ({
      ...p,
      modele: langue === 'nl' ? p.modele.replace(/ pouces$/, ' inch') : p.modele,
      caracteristiques: { ...p.caracteristiques, techno_txt: TECHNO[String(p.caracteristiques.techno)] ?? null, ...(p.caracteristiques.hdmi21 === 'oui' && langue === 'nl' ? { hdmi21: 'ja' } : {}) },
      // Recette du 13/12 : « (flux Awin) » est une coulisse, jamais affichée ; la source reste marquée « marchand ».
      sources: p.sources.map((s) => ({ ...s, marchand: true, label: (langue === 'nl' ? s.label.replace(/^Fiche /, 'Productfiche ') : s.label).replace(/\s*\(flux Awin\)/, '') })),
      amazonBe: null,
    })),
    releveDe(r),
    maintenant,
    false,
  ).map((p) => ({ ...p, amazonBe: lienAmazonBe(p) }))
  const fiches: FichesSite = { catalogue, caracteristiques, bareme, collections, heures: { Coolblue: r.releve, 'Vanden Borre': r.releve } }
  memo = { brut: b, offres: o, heure, fiches }
  return fiches
}

export const tvBe: SiteNiche = {
  id: 'tv-be',
  site,
  indexable: true, // ouvert à Google le 14/12/2026 (accord du propriétaire du 13/12 au soir)
  partenaires,
  email,
  // Getter : chaque lecture rend les fiches du dernier relevé (même objet tant qu'il ne change pas).
  get fiches() {
    return fichesTvBe()
  },
  gabaritC,
  hreflang: (chemin) => hreflangs(chemin, langue),
}
