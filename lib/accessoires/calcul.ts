/**
 * lib/accessoires/calcul.ts — fonctions pures de la catégorie « accessoires » : lecture des dimensions et de la charge
 * annoncées dans le titre Amazon, compatibilité avec les produits principaux, liste d'une page, ouverture à Google.
 * Testées dans tests/unit/accessoires.test.ts. Aucun mot d'une niche ici.
 */
import type { AccessoiresSite, ArticleTrouve, CompatAccessoire, PageAccessoire, Principal, ReleveAccessoires, RubriqueAccessoires } from './types'

/** Photo et prix gardés 24 heures au plus (règle du Partenariat Amazon, comme lib/ga/amazon.ts). */
export const DUREE_MAX_MS = 24 * 3600 * 1000
/** Sous ce nombre d'articles, la page reste en noindex, hors plan du site et sans lien depuis les fiches. */
export const MIN_INDEX = 4

export type Dimensions = { a: number; b: number; c: number }

const nombre = (s: string) => Number(s.replace(',', '.'))

/** « 88 x 70 x 50 cm », « 88×70×50cm », « 880 x 700 x 500 mm » : trois mesures, en cm. Null si rien de sûr. */
export function lireDimensions(texte: string): Dimensions | null {
  const m = /(\d{2,4}(?:[.,]\d+)?)\s*(?:cm)?\s*[x×*]\s*(\d{2,4}(?:[.,]\d+)?)\s*(?:cm)?\s*[x×*]\s*(\d{2,4}(?:[.,]\d+)?)\s*(cm|mm)\b/i.exec(texte)
  if (!m) return null
  const f = m[4].toLowerCase() === 'mm' ? 0.1 : 1
  const [a, b, c] = [m[1], m[2], m[3]].map((x) => Math.round(nombre(x) * f * 10) / 10)
  if ([a, b, c].some((x) => !(x >= 10 && x <= 400))) return null
  return { a, b, c }
}

/** Charge maximale annoncée (« charge max 15 kg », « jusqu'à 20 kg », « 10 kg max »), en kg. */
export function lireCharge(texte: string): number | null {
  const res = [
    /charge\s*(?:max(?:imale|i)?|admissible|utile)?\s*(?:de|:)?\s*(?:jusqu['’]?\s*[àa]\s*)?(\d{1,3}(?:[.,]\d+)?)\s*kg/i,
    /(?:supporte|porte|tient)\s*(?:jusqu['’]?\s*[àa]\s*)?(\d{1,3}(?:[.,]\d+)?)\s*kg/i,
    /jusqu['’]?\s*[àa]\s*(\d{1,3}(?:[.,]\d+)?)\s*kg/i,
    /(\d{1,3}(?:[.,]\d+)?)\s*kg\s*(?:max|maxi|maximum)\b/i,
  ]
  for (const re of res) {
    const m = re.exec(texte)
    if (m) {
      const v = nombre(m[1])
      if (v > 0 && v <= 200) return v
    }
  }
  return null
}

/** Nom court d'un titre Amazon : coupé avant la première virgule ou parenthèse, 80 caractères au plus. */
export function nomCourt(titre: string): string {
  const t = titre.replace(/\s+/g, ' ').trim()
  const coupe = t.split(/\s[,|–-]\s|,\s|\s\(/)[0]
  const base = coupe.length >= 25 ? coupe : t
  if (base.length <= 80) return base
  return base.slice(0, 80).replace(/\s+\S*$/, '') + '…'
}

const texteDe = (a: ArticleTrouve) => [a.titre, ...(a.details ?? [])].join(' · ')

/** L'accessoire convient-il à ce produit principal ? null : impossible à dire (mesure manquante d'un côté). */
export function convient(a: ArticleTrouve, p: Principal, compat: CompatAccessoire): boolean | null {
  if (compat.mode === 'dimensions') {
    const d = lireDimensions(texteDe(a))
    if (!d || !p.longueur_cm || !p.largeur_cm || !p.hauteur_cm) return null
    const [grand, petit] = [Math.max(d.a, d.b), Math.min(d.a, d.b)]
    return grand >= p.longueur_cm + compat.marge_cm && petit >= p.largeur_cm + compat.marge_cm && d.c >= p.hauteur_cm + compat.margeHaut_cm
  }
  const charge = lireCharge(texteDe(a))
  if (charge === null || !p.poids_kg) return null
  return charge >= p.poids_kg * (1 + compat.marge_pct / 100)
}

export type ArticleAffiche = {
  asin: string
  nom: string
  marque: string
  rang: number | null
  dimensions: Dimensions | null
  charge: number | null
  image: string | null
  prix: number | null
  /** Produits principaux qui y entrent (mesures publiées des deux côtés). */
  compatibles: Principal[]
  /** Le titre cite une marque des produits principaux. */
  marquesCitees: string[]
}

const echappe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Articles d'une rubrique, du plus vendu au moins vendu, avec photo et prix seulement si le relevé a moins de 24 h. */
export function articlesRubrique(r: RubriqueAccessoires, releve: ReleveAccessoires | null, principaux: Principal[], maintenant: number): ArticleAffiche[] {
  if (!releve) return []
  const frais = maintenant - Date.parse(releve.releve) <= DUREE_MAX_MS
  const marques = [...new Set(principaux.map((p) => p.marque))]
  return (releve.rubriques[r.id] ?? [])
    .map((a) => {
      const t = texteDe(a)
      const pr = frais ? releve.produits[a.asin] : undefined
      return {
        asin: a.asin,
        nom: nomCourt(a.titre),
        marque: a.marque,
        rang: a.rang ?? null,
        dimensions: lireDimensions(t),
        charge: lireCharge(t),
        image: pr?.image ?? null,
        prix: pr?.prix ?? null,
        compatibles: r.compat ? principaux.filter((p) => convient(a, p, r.compat!) === true) : [],
        marquesCitees: marques.filter((m) => new RegExp(`\\b${echappe(m)}\\b`, 'i').test(t)),
      }
    })
    .sort((x, y) => (x.rang ?? 1e9) - (y.rang ?? 1e9))
}

/** Articles d'une page : tous pour le hub, filtrés pour une sous-page. */
export function articlesPage(page: PageAccessoire, tous: ArticleAffiche[], releve: ReleveAccessoires | null, rubrique: RubriqueAccessoires): ArticleAffiche[] {
  const f = page.filtre
  if (!f) return tous
  const brut = new Map((releve?.rubriques[rubrique.id] ?? []).map((a) => [a.asin, texteDe(a)]))
  return tous.filter((a) => {
    if (f.motif && !new RegExp(f.motif, 'i').test(brut.get(a.asin) ?? a.nom)) return false
    if (f.marque && !a.marquesCitees.includes(f.marque) && !a.compatibles.some((p) => p.marque === f.marque)) return false
    return true
  })
}

/** Mots d'une page rédigée (intro, À retenir, sections, FAQ), sans la liste calculée. */
export function motsRediges(p: PageAccessoire): number {
  const textes = [...p.intro, ...p.retenir, ...p.sections.flatMap((s) => [s.h2, ...s.paragraphes, ...(s.liste ?? [])]), ...p.faq.flatMap((q) => [q.q, q.r])]
  return textes.join(' ').split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length
}

/** Page ouverte à Google : assez d'articles à montrer et au moins 500 mots rédigés. */
export const pageIndexable = (r: RubriqueAccessoires, p: PageAccessoire, n: number) => n >= (r.minIndex ?? MIN_INDEX) && motsRediges(p) >= 500

/** Le produit est-il concerné par la page (champ `pour`) ? */
export const concerne = (p: PageAccessoire, x: Principal) => !p.pour || p.pour.valeurs.includes(x.attributs?.[p.pour.champ] as string | number)

export type PageCalculee = { r: RubriqueAccessoires; p: PageAccessoire; hub: boolean; articles: ArticleAffiche[]; indexable: boolean }

/** Toutes les pages d'accessoires d'un site, avec leur liste et leur ouverture à Google (une sous-page suit son hub). */
export function pagesCalculees(acc: AccessoiresSite, principaux: Principal[], maintenant: number): PageCalculee[] {
  const pages = acc.rubriques.flatMap((r) => {
    const tous = articlesRubrique(r, acc.releve, principaux, maintenant)
    return [r.hub, ...r.sousPages].map((p, i) => {
      const articles = articlesPage(p, tous, acc.releve, r).map((a) => (p.pour ? { ...a, compatibles: a.compatibles.filter((x) => concerne(p, x)) } : a))
      return { r, p, hub: i === 0, articles, indexable: pageIndexable(r, p, articles.length) }
    })
  })
  for (const x of pages) if (!x.hub && !pages.find((h) => h.hub && h.r.id === x.r.id)?.indexable) x.indexable = false
  return pages
}
