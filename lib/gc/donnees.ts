/**
 * lib/gc/donnees.ts — ce que les pages du gabarit C affichent : produits notés et rangés (lib/ga/donnees.ts, même
 * barème public), listes par usage et par recul, adresses servies. Rien n'est inventé : une règle sur une valeur non
 * publiée écarte le modèle de la liste, jamais l'inverse.
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { idMarque, marquesAutres, type AutreModele } from './autres'
import { estUst, imageA, type ValeursSalon } from './salon'
import { hubsBudget, type ModeleBudget } from '@/lib/budgets'
import { euros } from '@/lib/ga/format'
import type { AmazonHubC, PageReculC, PageUsageC, RegleC, SectionC, SiteC } from './types'
import { lumiereV2, prixV2, typesV2 } from './v2'

const nombre = (p: ProduitCatalogue, c: string) => {
  const v = p.caracteristiques[c]
  return typeof v === 'number' ? v : null
}
const texte = (p: ProduitCatalogue, c: string) => {
  const v = p.caracteristiques[c]
  return typeof v === 'string' ? v : null
}

export const valeursSalon = (p: ProduitCatalogue): ValeursSalon => ({
  ratio_min: nombre(p, 'ratio_min'),
  ratio_max: nombre(p, 'ratio_max'),
  image_min_po: nombre(p, 'image_min_po'),
  image_max_po: nombre(p, 'image_max_po'),
  lumens: nombre(p, 'lumens'),
  latence_ms: nombre(p, 'latence_ms'),
  definition_px: nombre(p, 'definition_px'),
  fixation_plafond: texte(p, 'fixation_plafond'),
})

export function tientRegle(p: ProduitCatalogue, r: RegleC): boolean {
  const v = p.caracteristiques[r.champ]
  if (v === null || v === undefined) return false
  if (r.egal !== undefined) return v === r.egal
  if (r.dans !== undefined) return typeof v === 'string' && r.dans.includes(v)
  if (typeof v !== 'number') return false
  if (r.min !== undefined && v < r.min) return false
  if (r.max !== undefined && v > r.max) return false
  return true
}

/** Produits rangés : notés d'abord (meilleure note), puis sans note. */
export const produitsC = (f: FichesSite): ProduitA[] => produitsA(f)
export const notesC = (f: FichesSite) => produitsA(f).filter((x) => x.note.note !== null)

/** Règle sur un champ calculé (@prix, @type, @lumiere) ou sur une caractéristique publiée. */
export function tientRegleC(f: FichesSite, p: ProduitCatalogue, r: RegleC): boolean {
  if (r.champ === '@type') return r.egal !== undefined && typesV2(p).includes(r.egal)
  if (r.champ === '@lumiere') return r.egal !== undefined && lumiereV2(p) === r.egal
  if (r.champ === '@prix') {
    const v = prixV2(f, p)
    return v !== null && (r.min === undefined || v >= r.min) && (r.max === undefined || v <= r.max)
  }
  return tientRegle(p, r)
}

/** Le modèle vu dans une taille : son offre marchand remplacée par le prix relevé dans cette taille ; null sans ce prix. */
export function enTaille<T extends { p: ProduitCatalogue }>(x: T, taille: string): T | null {
  const t = x.p.prix_tailles?.[taille]
  const o = x.p.offres?.[0]
  if (!t || !o) return null
  return { ...x, p: { ...x.p, prix_eur: null, prix_lu_le: null, offres: [{ ...o, prix: t.prix, detail: t.detail }] } }
}

/**
 * Modèles d'une page d'usage. Lue par le menu et le pied de chaque page (usagesServis) : gardée une fois par site et par
 * page d'usage (13/12/2026), une copie est rendue pour qu'un tri de l'appelant ne touche pas la liste gardée.
 */
const memoUsage = new WeakMap<FichesSite, WeakMap<PageUsageC, ProduitA[]>>()
export const listeUsage = (f: FichesSite, u: PageUsageC): ProduitA[] => {
  let m = memoUsage.get(f)
  if (!m) memoUsage.set(f, (m = new WeakMap()))
  let l = m.get(u)
  if (!l) {
    const tous = produitsA(f).filter((x) => u.regles.every((r) => tientRegleC(f, x.p, r)))
    const t = u.taille
    l = t ? tous.map((x) => enTaille(x, t)).filter((x): x is ProduitA => x !== null) : tous
    m.set(u, l)
  }
  return [...l]
}

/** Modèles Amazon hors classement d'un hub : mêmes champs que les filtres de la page « autres », plus vendus d'abord. */
export const autresHub = (f: FichesSite, a: AmazonHubC): AutreModele[] =>
  (f.autresAmazon ?? [])
    .filter((x) => (!a.format || x.format === a.format) && (!a.definition || x.definition === a.definition) && (!a.courteFocale || x.courteFocale) && (a.prixSous === undefined || (x.prix !== null && x.prix < a.prixSous)))
    .sort((x, y) => (x.rang ?? Infinity) - (y.rang ?? Infinity))

/** Adresse d'un filtre de la liste générale (« type=ust ») : la page qui le remplace, sinon l'ancre de la liste. */
export function adresseFiltreC(c: SiteC, f: FichesSite, ancre: string): string {
  const page = [...usagesServis(c, f), ...budgetsIndexables(c, f), ...reculsServis(c, f)].find((x) => x.ancre === ancre)
  return page ? `/${page.slug}` : `/${c.classement.slug}#${ancre}`
}

/** Image de 80 pouces ou plus à l'une des distances qui décident (et pose tenue). */
export const IMAGE_MIN_RECUL = 80
export function dansRecul(p: ProduitCatalogue, r: PageReculC): boolean {
  const v = valeursSalon(p)
  if (r.pose === 'mur' ? !estUst(v) : estUst(v)) return false
  if (r.pose === 'plafond' && v.fixation_plafond !== 'oui') return false
  return r.decide.some((d) => {
    const i = imageA(v, d)
    return i.statut === 'ok' && i.image.pouces >= IMAGE_MIN_RECUL
  })
}
export const listeRecul = (f: FichesSite, r: PageReculC) => produitsA(f).filter((x) => dansRecul(x.p, r))

export const adresseMarqueC = (c: SiteC, id: string) => `${c.prefixeMarque}${id}${c.suffixeMarque ?? ''}`
export const produitsMarqueC = (f: FichesSite, nom: string) => produitsA(f).filter((x) => x.p.marque === nom)

/** Autres modèles sur Amazon d'une marque (lib/gc/autres.ts), sans note. */
export const autresMarqueC = (f: FichesSite, id: string): AutreModele[] => (f.autresAmazon ?? []).filter((x) => x.marqueId === idMarque(id))
/** Une marque absente du classement n'a sa page qu'avec 3 modèles ou plus sur Amazon. */
export const MIN_AUTRES_MARQUE = 3

export type MarqueServieC = { id: string; nom: string; intro: string; texte?: SectionC[]; titre?: string; description?: string; notes: number; autres: number; nouvelle: boolean }

/** Marques servies : celles du site (au moins un modèle noté ou vendu sur Amazon), puis les marques trouvées sur Amazon. */
export function marquesServiesC(c: SiteC, f: FichesSite): MarqueServieC[] {
  const site = c.marques
    .map((m) => ({ ...m, notes: produitsMarqueC(f, m.nom).length, autres: autresMarqueC(f, m.id).length, nouvelle: false }))
    .filter((m) => m.notes + m.autres > 0)
  const pris = new Set([...c.marques.map((m) => idMarque(m.id)), ...c.usages.map((u) => u.slug), ...hubsBudgetC(c, f).map((u) => u.slug), ...c.reculs.map((r) => r.slug)])
  const jour = (f.autresAmazon ?? [])[0]?.date
  const nouvelles = marquesAutres(f.autresAmazon ?? [])
    .filter((m) => m.n >= MIN_AUTRES_MARQUE && !pris.has(m.id) && !pris.has(adresseMarqueC(c, m.id).slice(1)))
    .map((m) => ({
      id: m.id,
      nom: m.nom,
      intro: `${m.n} ${c.produit[1]} ${m.nom} vendus sur Amazon.fr, avec leur photo et leur prix relevé le ${jour ? jour.split('-').reverse().join('/') : 'jour même'}. Aucun n’a de note : le site note un modèle seulement après avoir lu sa fiche officielle.`,
      notes: 0,
      autres: m.n,
      nouvelle: true,
    }))
  return [...site, ...nouvelles]
}

/** Une page de liste ne s'ouvre qu'avec 3 modèles ou plus (sinon, ni adresse ni lien). */
export const MIN_LISTE = 3
export const usagesServis = (c: SiteC, f: FichesSite) => c.usages.filter((u) => listeUsage(f, u).length >= MIN_LISTE)

// ── Hubs par budget (propriétaire, 06/12/2026 : une page par palier « moins de X € ») ─────────────────────────────
/** Modèles notés d'un hub : c'est ce nombre qui décide de l'indexation d'un palier. */
export const notesUsage = (f: FichesSite, u: PageUsageC) => listeUsage(f, u).filter((x) => x.note.note !== null)
/** Paliers servis, du moins cher au plus cher : au moins un modèle de la liste ou un modèle Amazon à montrer. */
// Les paliers ne s'écrivent plus à la main (propriétaire, 06/12/2026) : lib/budgets.ts les génère depuis `c.budgets`
// et le catalogue ; ici, chaque hub devient une page d'usage (règle @prix, bloc Amazon du palier). Calcul repris sur
// chaque page (menu, pied, fiche) : gardé une fois par site et par relevé.
const memoBudgets = new WeakMap<FichesSite, WeakMap<SiteC, { servis: PageUsageC[]; notes: Map<string, number> }>>()
const TEXTE_AMAZON = 'Ils n’ont pas de note : le site n’a pas encore lu leur fiche officielle. Vérifiez les chiffres sur la fiche du fabricant avant d’acheter.'

/** Hubs par budget générés pour un site du gabarit C, du moins cher au plus cher (servis ou non). */
export function hubsBudgetC(c: SiteC, f: FichesSite): PageUsageC[] {
  const b = c.budgets
  if (!b) return []
  const dans = (p: ProduitCatalogue) => (b.regles ?? []).every((r) => tientRegleC(f, p, r))
  const modeles: ModeleBudget[] = produitsA(f).filter((x) => dans(x.p)).map((x) => ({ id: x.p.id, nom: x.nom, note: x.note.note, prix: prixV2(f, x.p), valeurs: x.p.caracteristiques }))
  const autres: ModeleBudget[] = (f.autresAmazon ?? []).map((x) => ({ id: x.asin, nom: x.nom, note: null, prix: x.prix, valeurs: {} }))
  // Palier qui remplace un filtre de la liste générale (« #budget=b1 ») : déclaré par la niche avec `ancre`. Les paliers
  // plus bas renvoient vers ce filtre pour voir plus de modèles Amazon.
  const aFiltre = b.paliers?.find((p) => p.ancre)
  return hubsBudget(b, modeles, autres, f.heures?.Amazon ?? null, false).map((h): PageUsageC => {
    const X = euros(h.max)
    const filtre = aFiltre !== undefined && h.max < aFiltre.max
    return {
      slug: h.slug,
      budget: h.max,
      court: h.court,
      sujet: `à moins de ${X}`,
      tuile: h.tuile,
      titre: h.titre,
      description: h.description,
      intro: h.intro,
      ...(h.ancre !== undefined ? { ancre: h.ancre } : {}),
      regles: [{ champ: '@prix', max: h.max - 0.01, texte: `prix du jour sous ${X}, au dernier relevé` }, ...(b.regles ?? [])],
      amazon: { prixSous: h.max, titre: `Les autres ${b.des} à moins de ${X} sur Amazon`, texte: b.texteAmazon ?? TEXTE_AMAZON, ancre: filtre ? aFiltre.ancre! : '', ...(h.max !== aFiltre?.max ? { lien: filtre ? `Voir les modèles Amazon jusqu’à ${euros(aFiltre.max)}` : 'Voir tous les modèles vendus sur Amazon' } : {}) },
      // Question du premier H2 si le titre du palier est en « Meilleur … » (10/12/2026) ; la facette la reprend.
      quel: `Quel ${b.un} choisir à moins de ${X} ?`,
      sections: h.sections,
      faq: h.faq,
      ...(b.perimetre ? { perimetre: b.perimetre.replace('{X}', X) } : {}),
      ...(h.jumeau ? { jumeau: h.jumeau } : {}),
      ...(b.meilleur ? facetteBudget(b.un, b.des, X, h.intro) : {}),
    }
  })
}

/**
 * Palier en facette (propriétaire 09/12/2026) : requête « matelas à moins de 500 € » pour le title et le H1, et l'intro
 * qui la contient telle quelle (« 6 matelas à moins de 800 € sont notés ici, de 299 € à 742,90 €. »).
 */
function facetteBudget(un: string, des: string, X: string, intro: string): Pick<PageUsageC, 'requete' | 'quel' | 'intro'> {
  const texte = intro
    .replace(`${des} notés coûtent moins de ${X}`, `${des} à moins de ${X} sont notés ici`)
    .replace(`un seul ${un} noté coûte moins de ${X}`, `un seul ${un} à moins de ${X} est noté ici`)
  return { requete: `${un} à moins de ${X}`, quel: `Quel ${un} choisir à moins de ${X} ?`, intro: texte.charAt(0).toUpperCase() + texte.slice(1) }
}

function budgetsDe(c: SiteC, f: FichesSite) {
  const parSite = memoBudgets.get(f) ?? new WeakMap()
  memoBudgets.set(f, parSite)
  let m = parSite.get(c)
  if (!m) {
    const servis = hubsBudgetC(c, f).filter((u) => listeUsage(f, u).length > 0 || (u.amazon !== undefined && autresHub(f, u.amazon).length > 0))
    m = { servis, notes: new Map(servis.map((u) => [u.slug, notesUsage(f, u).length])) }
    parSite.set(c, m)
  }
  return m
}
export const budgetsServis = (c: SiteC, f: FichesSite) => budgetsDe(c, f).servis
/** Un palier s'indexe (plan du site, menu) à partir de 3 modèles notés ; en dessous, noindex. */
export const budgetIndexable = (f: FichesSite, u: PageUsageC) => !u.jumeau && notesUsage(f, u).length >= MIN_LISTE
export const budgetsIndexables = (c: SiteC, f: FichesSite) => budgetsDe(c, f).servis.filter((u) => !u.jumeau && budgetsDe(c, f).notes.get(u.slug)! >= MIN_LISTE)
/** Palier indexable le plus bas strictement au-dessus d'un prix (« Autres vidéoprojecteurs à moins de 1 500 € »). */
export const budgetAuDessus = (c: SiteC, f: FichesSite, prix: number | null) => (prix === null ? undefined : budgetsIndexables(c, f).find((u) => prix < u.budget!))
/**
 * Lien écrit par la niche (menu, pied) vers un palier budget : un palier jumeau renvoie vers le palier gardé à l'index,
 * un palier en noindex disparaît (null). Les autres liens passent tels quels.
 */
export function lienBudgetC<L extends { href: string; label: string }>(c: SiteC, f: FichesSite, l: L): L | null {
  // Calculs gardés par site et par relevé (budgetsDe) : ce lien est lu sur chaque page (menu et pied).
  const m = budgetsDe(c, f)
  const u = m.servis.find((x) => `/${x.slug}` === l.href)
  if (!u || (!u.jumeau && m.notes.get(u.slug)! >= MIN_LISTE)) return l
  const g = u.jumeau ? m.servis.find((x) => x.slug === u.jumeau!.slug) : undefined
  return g ? { ...l, href: `/${g.slug}`, label: g.court } : null
}
/** Adresses des paliers en noindex : hors plan du site. */
export const budgetsMincesC = (c: SiteC, f: FichesSite) => budgetsServis(c, f).filter((u) => !budgetIndexable(f, u)).map((u) => u.slug)
/** Sous-hub (`parent`) : indexé à partir de 3 modèles notés, comme un palier ; une page sans parent reste indexée. */
export const usageIndexable = (f: FichesSite, u: PageUsageC) => !u.parent || u.dejaIndexe === true || notesUsage(f, u).length >= MIN_LISTE
/** Adresses des sous-hubs en noindex : hors plan du site. */
export const usagesMincesC = (c: SiteC, f: FichesSite) => usagesServis(c, f).filter((u) => !usageIndexable(f, u)).map((u) => u.slug)
/** Sous-hubs servis d'une page (pastilles en tête de la parente et des sœurs). */
export const sousHubsC = (c: SiteC, f: FichesSite, parent: string) => usagesServis(c, f).filter((u) => u.parent === parent)
export const reculsServis = (c: SiteC, f: FichesSite) => c.reculs.filter((r) => listeRecul(f, r).length >= MIN_LISTE)

export function slugsRacineC(c: SiteC, f: FichesSite): string[] {
  return [
    c.classement.slug,
    c.guide.slug,
    c.indexMarques.slug,
    ...((f.autresAmazon ?? []).length ? [c.autres.slug] : []),
    ...usagesServis(c, f).map((u) => u.slug),
    ...budgetsServis(c, f).map((u) => u.slug),
    ...reculsServis(c, f).map((r) => r.slug),
    ...marquesServiesC(c, f).map((m) => adresseMarqueC(c, m.id).slice(1)),
  ]
}

/** Pages marque sans modèle noté : hors plan du site et en noindex (règle des 500 mots du moteur, 05/12/2026). */
export const marquesMincesC = (c: SiteC, f: FichesSite) => marquesServiesC(c, f).filter((m) => !m.notes).map((m) => adresseMarqueC(c, m.id).slice(1))
