/**
 * lib/gc/promos.ts — pages transactionnelles du gabarit C (accord du propriétaire, 11/12/2026) :
 * « Promo + marque » (/promo-<marque>, couvre aussi deals, offre flash et code promo), « Black Friday + marque »
 * (/black-friday-<marque>, adresse sans année réutilisée chaque année), hub /black-friday-<produit> et
 * « Idée cadeau » (/idee-cadeau-<produit>). Même logique que les pages promos de QRT (gabarit A), rendue commune :
 * rien d'inventé. Une baisse n'est « vraie » que si le prix du jour passe nettement sous le prix habituel relevé par le
 * site ; aucun code promo n'est publié (le site n'en relève pas) ; aucun stock ni délai.
 *
 * Historique : niches/<site>/historique-prix.json (Fnac et Cdiscount, une ligne par jour, scripts/gc/historique-niche.mjs).
 * Amazon n'a pas d'historique : son prix n'est gardé que 24 h (règle du Partenariat, lib/ga/amazon.ts).
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { euros, noteFr } from '@/lib/ga/format'
import type { LigneHistorique } from '@/lib/deals-detection'
import type { FichesSite } from '@/niches/types'
import type { CarteReponse } from './carte-reponse'
import { budgetsServis, listeUsage, produitsMarqueC } from './donnees'
import type { FaqC, SectionC, SiteC } from './types'
import { avecPrix, chez, offresV2, type OffreV2 } from './v2'

/** Baisse retenue : au moins 5 % sous le prix habituel (médiane des jours relevés avant). */
export const BAISSE_MIN = 0.05
/** Jours relevés exigés avant de parler de baisse (même seuil que les alertes, lib/alertes/regles.ts). */
export const JOURS_MIN_SUIVI = 7
/** Période du prix habituel : les 30 jours qui précèdent le relevé du jour. */
export const JOURS_PERIODE = 30
/** Une page marque (promo ou Black Friday) s'indexe à partir de 3 modèles notés de la marque. */
export const MIN_NOTES_MARQUE = 3

const JOUR_MS = 86_400_000
const versJour = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / JOUR_MS
const isoDe = (j: number) => new Date(j * JOUR_MS).toISOString().slice(0, 10)
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
/** « 2 décembre 2026 ». */
export const dateLongue = (iso: string) => `${+iso.slice(8, 10) === 1 ? '1er' : +iso.slice(8, 10)} ${MOIS[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`
/** « vendredi 26 novembre 2027 ». */
export const dateJour = (iso: string) => `${JOURS[new Date(`${iso}T12:00:00Z`).getUTCDay()]} ${dateLongue(iso)}`
const mediane = (xs: number[]) => {
  const t = [...xs].sort((a, b) => a - b)
  const m = Math.floor(t.length / 2)
  return t.length % 2 ? t[m]! : (t[m - 1]! + t[m]!) / 2
}
const arrondi = (n: number) => Math.round(n * 100) / 100
/** Nom affiché d'un marchand de l'historique (« fnac » → « Fnac ») : aucun marchand écrit en dur, ils viennent des relevés. */
export const nomMarchand = (m: string) => (m ? `${m[0]!.toUpperCase()}${m.slice(1)}` : m)
/** Marchands présents dans un historique de prix, noms affichés, ordre alphabétique. */
export const marchandsSuivis = (h: LigneHistorique[]) => [...new Set(h.map((l) => nomMarchand(l.marchand)))].sort()
/** « a, b et c ». */
export const etFr = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}` : (xs[0] ?? ''))
/** « à la Fnac et chez Cdiscount » : les marchands suivis par le site, avec leur préposition. */
export const chezSuivis = (h: LigneHistorique[]) => etFr(marchandsSuivis(h).map(chez)) || 'chez les marchands suivis'

// ── Calendrier ───────────────────────────────────────────────────────────────────────────────────────────────────
/** Black Friday d'une année : le lendemain du 4e jeudi de novembre (Thanksgiving) ; Cyber Monday : 3 jours après. */
export function blackFriday(annee: number): { annee: number; date: string; cyberMonday: string; semaine: [string, string] } {
  const premier = new Date(Date.UTC(annee, 10, 1)).getUTCDay()
  const jeudi = 1 + ((4 - premier + 7) % 7) + 21
  const bf = versJour(`${annee}-11-${String(jeudi + 1).padStart(2, '0')}`)
  // Semaine du Black Friday, telle que le site la relève : du lundi qui précède au Cyber Monday compris.
  return { annee, date: isoDe(bf), cyberMonday: isoDe(bf + 3), semaine: [isoDe(bf - 4), isoDe(bf + 3)] }
}
/** Prochain Black Friday (celui de l'année si le Cyber Monday n'est pas passé) et le dernier passé. */
export function calendrierBF(jour: string) {
  const a = +jour.slice(0, 4)
  const cette = blackFriday(a)
  const prochain = versJour(jour) <= versJour(cette.cyberMonday) ? cette : blackFriday(a + 1)
  const dernier = prochain.annee === a ? blackFriday(a - 1) : cette
  return { prochain, dernier }
}
/** Saison du Black Friday : du 1er septembre au Cyber Monday (contenu mis en avant). */
export const enSaisonBF = (jour: string) => {
  const { prochain } = calendrierBF(jour)
  return versJour(jour) >= versJour(`${prochain.annee}-09-01`) && versJour(jour) <= versJour(prochain.cyberMonday)
}

// ── Suivi des prix ───────────────────────────────────────────────────────────────────────────────────────────────
/** Meilleur prix Fnac/Cdiscount de chaque jour pour un modèle : [jour, prix, marchand], du plus ancien au plus récent. */
export function serieJour(h: LigneHistorique[], id: string): { jour: string; prix: number; marchand: string }[] {
  const parJour = new Map<string, { jour: string; prix: number; marchand: string }>()
  for (const l of h) {
    if (l.cle !== id || !(l.prix > 0)) continue
    const j = l.quand.slice(0, 10)
    const a = parJour.get(j)
    if (!a || l.prix < a.prix) parJour.set(j, { jour: j, prix: l.prix, marchand: l.marchand })
  }
  return [...parJour.values()].sort((a, b) => a.jour.localeCompare(b.jour))
}

export type Suivi = {
  /** Jours relevés avant le jour de référence (au plus 30). */
  jours: number
  depuis: string
  habituel: number
  plusBas: { prix: number; jour: string; marchand: string }
  /** Prix Fnac/Cdiscount du jour de référence, s'il a été relevé ce jour-là. */
  duJour: { prix: number; marchand: string } | null
  /** Baisse du jour face au prix habituel (0,08 = 8 %), si elle passe le seuil ; sinon null. */
  baisse: number | null
}

/** Suivi d'un modèle au jour `jour` : prix habituel (médiane) des 30 jours précédents, jour même exclu. */
export function suiviDe(h: LigneHistorique[], id: string, jour: string): Suivi | null {
  const fin = versJour(jour)
  const serie = serieJour(h, id)
  const avant = serie.filter((x) => versJour(x.jour) < fin && versJour(x.jour) >= fin - JOURS_PERIODE)
  if (!avant.length) return null
  const habituel = arrondi(mediane(avant.map((x) => x.prix)))
  const bas = avant.reduce((m, x) => (x.prix < m.prix ? x : m), avant[0]!)
  const ce = serie.find((x) => x.jour === jour) ?? null
  const ecart = ce ? (habituel - ce.prix) / habituel : 0
  const baisse = ce && avant.length >= JOURS_MIN_SUIVI && ecart >= BAISSE_MIN - 1e-9 ? ecart : null
  return { jours: avant.length, depuis: avant[0]!.jour, habituel, plusBas: { prix: bas.prix, jour: bas.jour, marchand: bas.marchand }, duJour: ce ? { prix: ce.prix, marchand: ce.marchand } : null, baisse }
}

/** Plus bas prix relevé pendant la semaine d'un Black Friday, ou null si le site ne suivait pas encore les prix. */
export function prixBF(h: LigneHistorique[], id: string, bf: { semaine: [string, string] }): { prix: number; jour: string; marchand: string } | null {
  const [a, b] = bf.semaine.map(versJour) as [number, number]
  const s = serieJour(h, id).filter((x) => versJour(x.jour) >= a && versJour(x.jour) <= b)
  return s.length ? s.reduce((m, x) => (x.prix < m.prix ? x : m), s[0]!) : null
}

export type LignePromo = { x: ProduitA; offre: OffreV2 | null; suivi: Suivi | null; bf: { prix: number; jour: string; marchand: string } | null }

/** Jour de référence : le dernier relevé Fnac/Cdiscount (heure du flux), sinon le dernier jour de l'historique. */
export const jourReference = (f: FichesSite) =>
  (marchandsSuivis(f.historique ?? []).map((m) => f.heures?.[m]).find(Boolean) ?? (f.historique ?? []).map((l) => l.quand).sort().pop() ?? new Date().toISOString()).slice(0, 10)
/** Premier jour de l'historique des prix du site. */
export const debutSuivi = (f: FichesSite) => (f.historique ?? []).map((l) => l.quand.slice(0, 10)).sort()[0] ?? null

export function lignesPromo(f: FichesSite, items: ProduitA[]): LignePromo[] {
  const h = f.historique ?? []
  const jour = jourReference(f)
  const { dernier } = calendrierBF(jour)
  return items
    .map((x) => ({ x, offre: avecPrix(offresV2(f, x.p))[0] ?? null, suivi: suiviDe(h, x.p.id, jour), bf: prixBF(h, x.p.id, dernier) }))
    .sort((a, b) => (b.suivi?.baisse ?? 0) - (a.suivi?.baisse ?? 0) || (b.x.note.note ?? 0) - (a.x.note.note ?? 0))
}

// ── Pages ────────────────────────────────────────────────────────────────────────────────────────────────────────
export type PromosSiteC = NonNullable<SiteC['promos']>
export type PagePromoC = {
  type: 'promo' | 'bf-marque' | 'bf' | 'cadeau'
  slug: string
  /** Balise de titre (≤ 65 signes) et H1. */
  title: string
  h1: string
  /** Premier H2, en question. */
  question: string
  description: string
  chapo: string
  reponse: string
  retenir: string[]
  marque: { id: string; nom: string } | null
  items: ProduitA[]
  lignes: LignePromo[]
  sections: SectionC[]
  faq: FaqC[]
  carte: CarteReponse
  indexable: boolean
}

const notes = (xs: ProduitA[]) => xs.filter((x) => x.note.note !== null)
const pluriel = (n: number, un: string, des = `${un}s`) => `${n} ${n > 1 ? des : un}`
const ou = (o: OffreV2) => `${chez(o.marchand)}, relevé le ${dateLongue(o.date ?? '').replace(/ \d{4}$/, '')}`

export const slugPromo = (id: string) => `promo-${id}`
export const slugBFMarque = (id: string) => `black-friday-${id}`
export const slugBF = (c: SiteC) => `black-friday-${c.budgets?.slug ?? c.classement.slug}`
export const slugCadeau = (c: SiteC) => `idee-cadeau-${c.budgets?.slug ?? c.classement.slug}`

/** Marques avec une page promo : déclarées par la niche et au moins un modèle noté. */
export const marquesPromo = (c: SiteC, f: FichesSite) =>
  (c.promos?.marques ?? []).flatMap((id) => {
    const m = c.marques.find((x) => x.id === id)
    return m && notes(produitsMarqueC(f, m.nom)).length ? [m] : []
  })

/** Ce qui est commun aux pages promo et Black Friday d'une marque : texte sur les baisses du jour. */
function bilanJour(f: FichesSite, l: LignePromo[], sujet: string) {
  const jour = jourReference(f)
  const debut = debutSuivi(f)
  const baisses = l.filter((x) => x.suivi?.baisse)
  const prix = l.filter((x) => x.offre).sort((a, b) => a.offre!.prix! - b.offre!.prix!)
  const suivis = l.filter((x) => x.suivi)
  const joursMax = Math.max(0, ...suivis.map((x) => x.suivi!.jours))
  const phraseBaisses = baisses.length
    ? `${pluriel(baisses.length, 'vraie baisse')} le ${dateLongue(jour)} : ${baisses.map((x) => `${x.x.nom} à ${euros(x.suivi!.duJour!.prix)} ${chez(nomMarchand(x.suivi!.duJour!.marchand))}, ${Math.round(x.suivi!.baisse! * 100)} % sous son prix habituel de ${euros(x.suivi!.habituel)}`).join(' ; ')}.`
    : joursMax < JOURS_MIN_SUIVI
      ? `Aucune baisse annoncée le ${dateLongue(jour)} : le site ne compare un prix qu’après ${JOURS_MIN_SUIVI} jours de relevés, et il en a ${joursMax}${debut ? ` depuis le ${dateLongue(debut)}` : ''}.`
      : `Aucune vraie baisse ${sujet} le ${dateLongue(jour)} : aucun prix du jour ne passe ${Math.round(BAISSE_MIN * 100)} % sous son prix habituel.`
  return { jour, debut, baisses, prix, suivis, joursMax, phraseBaisses }
}

const faqCode = (sujet: string): FaqC => ({
  q: `Existe-t-il un code promo ${sujet} ?`,
  r: `Le site ne publie aucun code promo : il n’en relève pas et ne peut pas les vérifier. Il publie les prix du jour relevés chez les marchands, et compare chacun à son prix habituel.`,
})
const faqVraie = (): FaqC => ({
  q: 'Comment savoir si une promo est une vraie baisse ?',
  r: `Comparez le prix du jour au prix payé les semaines précédentes, pas au prix barré du vendeur. Le site retient une baisse quand le prix passe au moins ${Math.round(BAISSE_MIN * 100)} % sous la médiane des prix relevés sur les ${JOURS_PERIODE} jours précédents, avec au moins ${JOURS_MIN_SUIVI} jours de relevés.`,
})

export function pagePromoMarque(c: SiteC, f: FichesSite, id: string): PagePromoC | null {
  const m = marquesPromo(c, f).find((x) => x.id === id)
  if (!m) return null
  const [un, des] = c.produit
  const items = produitsMarqueC(f, m.nom)
  const l = lignesPromo(f, items)
  const b = bilanJour(f, l, m.nom)
  const n = notes(items).length
  const moins = b.prix[0]
  const marchands = [...new Set(b.prix.map((x) => x.offre!.marchand))]
  const meilleurChez = marchands.map((mc) => ({ mc, n: b.prix.filter((x) => x.offre!.marchand === mc).length })).sort((a, z) => z.n - a.n)[0]
  const bf = calendrierBF(b.jour).prochain
  const sujet = `${un} ${m.nom}`
  const title = `Promo ${m.nom} : ${pluriel(items.length, un, des)} et leur vrai prix`
  const reponse = moins
    ? `${b.phraseBaisses} Le moins cher ce jour : ${moins.x.nom} à ${euros(moins.offre!.prix!)} ${ou(moins.offre!)}.`
    : b.phraseBaisses
  const sections: SectionC[] = [
    {
      h2: `Offre flash ${m.nom} : comment repérer une vraie baisse ?`,
      p: [
        `Une offre flash ou un « deal » ${m.nom} affiche souvent un prix barré choisi par le vendeur. Le site compare plutôt le prix du jour à la médiane des prix qu’il a relevés lui-même ${chezSuivis(f.historique ?? [])} sur les ${JOURS_PERIODE} jours précédents.`,
        `Une baisse n’est retenue qu’à partir de ${Math.round(BAISSE_MIN * 100)} % sous ce prix habituel, et après ${JOURS_MIN_SUIVI} jours de relevés. Le prix Amazon est affiché le jour même mais n’entre pas dans l’historique : les règles du Partenariat Amazon limitent sa conservation à 24 heures.`,
      ],
    },
    {
      h2: `Code promo ${m.nom} : que trouve-t-on ?`,
      p: [
        `Aucun code promo ${m.nom} n’est publié ici : le site ne relève pas les codes et ne peut pas vérifier qu’un code marche sur un ${un}. Ce qui compte au moment de payer reste le prix final, livraison comprise, à comparer d’un marchand à l’autre dans le tableau ci-dessus.`,
      ],
    },
    {
      h2: `Quand les ${des} ${m.nom} baissent-ils ?`,
      p: [
        `Les grandes promotions de l’année tombent autour du Black Friday : le prochain a lieu le ${dateJour(bf.date)}, suivi du Cyber Monday le ${dateJour(bf.cyberMonday)}. Le site garde les prix relevés pendant cette semaine pour les comparer l’année suivante.`,
      ],
    },
  ]
  const faq: FaqC[] = [
    faqCode(m.nom),
    ...(moins ? [{ q: `Quel ${sujet} est le moins cher aujourd’hui ?`, r: `${moins.x.nom}, à ${euros(moins.offre!.prix!)} ${ou(moins.offre!)}${moins.x.note.note !== null ? `, noté ${noteFr(moins.x.note.note)}/10 par le site` : ''}.` }] : []),
    { q: `Où acheter un ${sujet} au meilleur prix ?`, r: meilleurChez ? `Le ${dateLongue(b.jour)}, le meilleur prix des ${des} ${m.nom} suivis se trouve le plus souvent ${chez(meilleurChez.mc)} (${pluriel(meilleurChez.n, 'modèle')} sur ${b.prix.length}). Le classement change d’un relevé à l’autre : vérifiez le prix du jour sur chaque fiche.` : `Aucun prix du jour n’est relevé pour les ${des} ${m.nom} suivis.` },
    faqVraie(),
    { q: `Comment être prévenu d’une promo ${m.nom} ?`, r: `Chaque fiche propose une alerte prix : vous choisissez le montant, le site prévient quand le prix passe dessous. Désinscription en un clic.` },
  ]
  const retenir = [
    b.phraseBaisses,
    ...(moins ? [`Le moins cher : ${moins.x.nom} à ${euros(moins.offre!.prix!)} ${ou(moins.offre!)}.`] : []),
    `Aucun code promo publié : le site ne relève que des prix.`,
  ]
  return {
    type: 'promo',
    slug: slugPromo(m.id),
    title: title.length <= 65 ? title : `Promo ${m.nom} : le vrai prix de ${pluriel(items.length, un, des)}`.slice(0, 65),
    h1: `Promo ${m.nom}`,
    question: `Où trouver un ${sujet} en promo ?`,
    description: `Promo ${m.nom} : prix du jour des ${pluriel(items.length, un, des)} chez chaque marchand, comparés à leur prix habituel. Sans faux prix barré.`.slice(0, 160),
    chapo: `Voici ${n > 1 ? `les ${n} modèles notés` : 'le modèle noté'} de ${m.nom}, avec le prix relevé ce jour chez chaque marchand. Le tableau le compare au prix payé les semaines d’avant : une offre flash ne compte que si elle passe nettement dessous.`,
    reponse,
    retenir,
    marque: { id: m.id, nom: m.nom },
    items,
    lignes: l,
    sections,
    faq,
    carte: {
      question: `Où trouver un ${sujet} en promo ?`.slice(0, 90),
      reponse: b.baisses.length ? `${pluriel(b.baisses.length, 'vraie baisse')} ce jour` : 'Aucune vraie baisse ce jour',
      detail: moins ? `Le moins cher : ${moins.x.nom} à ${euros(moins.offre!.prix!)}, ${chez(moins.offre!.marchand)}`.slice(0, 110) : `Prix suivis chaque jour ${chezSuivis(f.historique ?? [])}`.slice(0, 110),
      source: `Relevé du ${b.jour.slice(8, 10)}/${b.jour.slice(5, 7)}`,
    },
    indexable: n >= MIN_NOTES_MARQUE,
  }
}

/** Texte « dernier Black Friday » commun aux pages Black Friday : prix relevés si le site suivait déjà, sinon pourquoi. */
function dernierBF(f: FichesSite, l: LignePromo[], dernier: ReturnType<typeof blackFriday>) {
  const avec = l.filter((x) => x.bf)
  const debut = debutSuivi(f)
  if (avec.length) return { avec, phrase: `Pendant la semaine du Black Friday ${dernier.annee} (du ${dateLongue(dernier.semaine[0]).replace(/ \d{4}$/, '')} au ${dateLongue(dernier.semaine[1])}), le site a relevé ${pluriel(avec.length, 'prix', 'prix')} ${chezSuivis(f.historique ?? [])} : ils sont dans le tableau.` }
  return { avec, phrase: debut ? `Le site suit les prix depuis le ${dateLongue(debut)}, après le Black Friday ${dernier.annee} : il n’a relevé aucun prix de ce Black Friday et n’en cite aucun. Les prix du Black Friday ${dernier.annee + 1} seront relevés chaque jour.` : `Le site n’a encore relevé aucun prix de Black Friday.` }
}

export function pageBFMarque(c: SiteC, f: FichesSite, id: string): PagePromoC | null {
  const m = marquesPromo(c, f).find((x) => x.id === id)
  if (!m) return null
  const [un, des] = c.produit
  const items = produitsMarqueC(f, m.nom)
  const l = lignesPromo(f, items)
  const b = bilanJour(f, l, m.nom)
  const { prochain, dernier } = calendrierBF(b.jour)
  const d = dernierBF(f, l, dernier)
  const n = notes(items).length
  const saison = enSaisonBF(b.jour)
  const sujet = `${un} ${m.nom}`
  const sections: SectionC[] = [
    {
      h2: `Que valent les prix ${m.nom} du dernier Black Friday ?`,
      p: [d.phrase, `Un prix de Black Friday ne vaut que face au prix des semaines d’avant : le site compare chaque prix à la médiane des ${JOURS_PERIODE} jours qui précèdent, jamais à un prix barré.`],
    },
    {
      h2: `Faut-il attendre le Black Friday pour un ${sujet} ?`,
      p: [
        saison
          ? `Le Black Friday approche : le ${dateJour(prochain.date)}. Comparez dès maintenant le prix du jour au prix habituel, dans le tableau, pour reconnaître une vraie baisse le jour venu.`
          : `Le prochain Black Friday tombe le ${dateJour(prochain.date)}. D’ici là, une vraie baisse peut arriver n’importe quel jour : le tableau compare chaque prix du jour à son prix habituel.`,
      ],
    },
  ]
  const faq: FaqC[] = [
    { q: `Quand a lieu le Black Friday ${prochain.annee} ?`, r: `Le ${dateJour(prochain.date)}, lendemain de Thanksgiving aux États-Unis. Le Cyber Monday suit le ${dateJour(prochain.cyberMonday)}.` },
    { q: `Le site publie-t-il des offres Black Friday ${m.nom} à l’avance ?`, r: `Non. Le site ne publie que des prix relevés et datés, jamais une offre annoncée avant d’avoir vu le prix chez un marchand.` },
    faqCode(m.nom),
    faqVraie(),
  ]
  return {
    type: 'bf-marque',
    slug: slugBFMarque(m.id),
    title: `Black Friday ${m.nom} : quand acheter un ${un} ?`.length <= 65 ? `Black Friday ${m.nom} : quand acheter un ${un} ?` : `Black Friday ${m.nom} : quand acheter ?`,
    h1: `Black Friday ${m.nom}`,
    question: `Quand a lieu le prochain Black Friday ?`,
    description: `Black Friday ${m.nom} : date du prochain (${dateLongue(prochain.date)}), prix du jour des ${pluriel(items.length, un, des)} et prix habituel relevé par le site.`.slice(0, 160),
    chapo: saison
      ? `La saison des offres ${m.nom} est ouverte. Le site relève chaque jour le prix de ${n > 1 ? `ses ${n} modèles notés` : 'son modèle noté'} pour séparer les vraies baisses des prix barrés gonflés.`
      : `Hors saison, cette page garde le fil des prix ${m.nom} jusqu’au prochain Black Friday : prix du jour, prix habituel et alerte pour ne rien rater.`,
    reponse: `Le prochain Black Friday a lieu le ${dateJour(prochain.date)}, le Cyber Monday le ${dateJour(prochain.cyberMonday)}. ${b.phraseBaisses}`,
    retenir: [`Black Friday ${prochain.annee} : ${dateJour(prochain.date)} ; Cyber Monday : ${dateJour(prochain.cyberMonday)}.`, d.phrase.split(' : ')[0]!.replace(/\.$/, '') + '.', b.phraseBaisses],
    marque: { id: m.id, nom: m.nom },
    items,
    lignes: l,
    sections,
    faq,
    carte: { question: 'Quand a lieu le prochain Black Friday ?', reponse: `Le ${dateJour(prochain.date)}`.slice(0, 60), detail: `Cyber Monday le ${dateLongue(prochain.cyberMonday)}. Prix ${m.nom} relevés chaque jour`.slice(0, 110) },
    indexable: n >= MIN_NOTES_MARQUE,
  }
}

export function pageBF(c: SiteC, f: FichesSite): PagePromoC | null {
  const ms = marquesPromo(c, f)
  if (!ms.length) return null
  const [un, des] = c.produit
  const items = notes(produitsA(f))
  const l = lignesPromo(f, items)
  const b = bilanJour(f, l, '')
  const { prochain, dernier } = calendrierBF(b.jour)
  const d = dernierBF(f, l, dernier)
  const saison = enSaisonBF(b.jour)
  return {
    type: 'bf',
    slug: slugBF(c),
    title: `Black Friday ${un} : ${pluriel(l.filter((x) => x.offre).length, 'prix', 'prix')} suivis chaque jour`.slice(0, 65),
    h1: `Black Friday ${un}`,
    question: `Quand a lieu le prochain Black Friday ?`,
    description: `Black Friday ${un} : date du prochain (${dateLongue(prochain.date)}), prix du jour de ${pluriel(items.length, 'modèle')} notés comparés à leur prix habituel, page par marque.`.slice(0, 160),
    chapo: saison
      ? `Les offres de fin d’année arrivent. Le site relève chaque jour le prix des ${des} qu’il note pour montrer, marque par marque, les baisses qui en sont vraiment.`
      : `Hors saison, cette page dit quand reviennent les offres, garde le fil des prix des ${des} notés et propose une alerte pour la prochaine vraie baisse.`,
    reponse: `Le prochain Black Friday a lieu le ${dateJour(prochain.date)}, le Cyber Monday le ${dateJour(prochain.cyberMonday)}. ${b.phraseBaisses}`,
    retenir: [`Black Friday ${prochain.annee} : ${dateJour(prochain.date)} ; Cyber Monday : ${dateJour(prochain.cyberMonday)}.`, b.phraseBaisses, `Pages par marque : ${ms.map((m) => m.nom).join(', ')}.`],
    marque: null,
    items,
    lignes: l,
    sections: [
      { h2: `Que valent les prix du dernier Black Friday ?`, p: [d.phrase, `Une baisse n’est retenue qu’à ${Math.round(BAISSE_MIN * 100)} % ou plus sous la médiane des prix relevés sur les ${JOURS_PERIODE} jours précédents.`] },
      { h2: `Comment préparer le Black Friday d’un ${un} ?`, p: [`Choisissez le modèle avant la date : ${c.promos?.criteres ?? 'l’usage'} décident du bon ${un}, pas la remise. Notez son prix habituel dans le tableau, puis posez une alerte prix sur sa fiche.`, `Le jour venu, comparez le prix final, livraison comprise, chez chaque marchand.`] },
    ],
    faq: [
      { q: `Quand a lieu le Black Friday ${prochain.annee} ?`, r: `Le ${dateJour(prochain.date)}, lendemain de Thanksgiving aux États-Unis. Le Cyber Monday suit le ${dateJour(prochain.cyberMonday)}.` },
      { q: `Quelles marques de ${des} le site suit-il pour le Black Friday ?`, r: `${ms.map((m) => m.nom).join(', ')} ont chacune leur page, avec le prix du jour de leurs modèles notés. Les autres marques figurent dans le tableau de cette page.` },
      faqVraie(),
      faqCode(un),
    ],
    carte: { question: 'Quand a lieu le prochain Black Friday ?', reponse: `Le ${dateJour(prochain.date)}`.slice(0, 60), detail: `Cyber Monday le ${dateLongue(prochain.cyberMonday)}. ${pluriel(l.filter((x) => x.offre).length, 'prix', 'prix')} suivis chaque jour`.slice(0, 110) },
    indexable: items.length >= 5,
  }
}

// ── Idée cadeau ──────────────────────────────────────────────────────────────────────────────────────────────────
export type GroupeCadeau = { titre: string; phrase: string; question: string; lien?: { href: string; label: string }; items: ProduitA[] }

const prixJour = (f: FichesSite, x: ProduitA) => avecPrix(offresV2(f, x.p))[0]?.prix ?? null
const meilleurs = (f: FichesSite, xs: ProduitA[], max?: number, n = 3) =>
  notes(xs)
    .filter((x) => prixJour(f, x) !== null && (max === undefined || prixJour(f, x)! < max))
    .sort((a, b) => b.note.note! - a.note.note! || prixJour(f, a)! - prixJour(f, b)!)
    .slice(0, n)

export function pageCadeau(c: SiteC, f: FichesSite): (PagePromoC & { budgets: GroupeCadeau[]; profils: GroupeCadeau[] }) | null {
  const k = c.promos?.cadeau
  if (!k) return null
  const [un, des] = c.produit
  const tous = produitsA(f)
  // Tranches exclusives (moins de 300 €, 300 à 500 €, 500 à 1 000 €) : un même modèle n'est pas montré trois fois.
  const avecPrixNote = notes(tous).filter((x) => prixJour(f, x) !== null)
  const budgets: GroupeCadeau[] = k.budgets.flatMap((max, i) => {
    const de = i ? k.budgets[i - 1]! : 0
    const titre = de ? `De ${euros(de).replace(' €', '')} à ${euros(max)}` : `Moins de ${euros(max)}`
    const dans = meilleurs(f, avecPrixNote.filter((x) => prixJour(f, x)! >= de), max)
    const palier = budgetsServis(c, f).find((u) => u.budget === max) ?? null
    const lien = palier ? { href: `/${palier.slug}`, label: `Tous les ${des} à moins de ${euros(max)}` } : undefined
    const question = de ? `Quel ${un} offrir entre ${euros(de).replace(' €', '')} et ${euros(max)} ?` : `Quel ${un} offrir à moins de ${euros(max)} ?`
    if (dans.length) return [{ titre, question, phrase: `${pluriel(dans.length, 'modèle noté', 'modèles notés')} ${de ? `entre ${euros(de)} et ${euros(max)}` : `à moins de ${euros(max)}`} au prix du jour, le mieux noté d’abord.`, lien, items: dans }]
    // Tranche vide : on le dit, et on montre le premier modèle noté au-dessus (jamais un modèle inventé).
    const dessus = avecPrixNote.filter((x) => prixJour(f, x)! >= max).sort((a, z) => prixJour(f, a)! - prixJour(f, z)!)[0]
    return dessus ? [{ titre, question, phrase: `Aucun modèle noté entre ${euros(de)} et ${euros(max)} au prix du jour. Le premier au-dessus : ${dessus.nom}, noté ${noteFr(dessus.note.note!)}/10, à ${euros(prixJour(f, dessus)!)}.`, items: [dessus] }] : []
  })
  const profils: GroupeCadeau[] = k.profils.flatMap((pr) => {
    const u = c.usages.find((x) => x.slug === pr.usage)
    if (!u) return []
    const items = meilleurs(f, listeUsage(f, u))
    return items.length ? [{ titre: pr.nom, question: pr.question, phrase: pr.phrase, lien: { href: `/${u.slug}`, label: pr.lien }, items }] : []
  })
  const all = [...new Map([...budgets, ...profils].flatMap((g) => g.items).map((x) => [x.p.id, x])).values()]
  const plafond = k.budgets[k.budgets.length - 1]!
  const top = meilleurs(f, avecPrixNote, plafond, 1)[0]
  const sommet = meilleurs(f, avecPrixNote, undefined, 1)[0]
  const lu = (x: ProduitA) => `${x.nom} (${noteFr(x.note.note!)}/10, ${euros(prixJour(f, x)!)})`
  const jour = jourReference(f)
  return {
    type: 'cadeau',
    slug: slugCadeau(c),
    title: `Idée cadeau ${un} : ${pluriel(budgets.length, 'budget')} et ${pluriel(profils.length, 'profil')}`,
    h1: `Idée cadeau ${un}`,
    question: `Quel ${un} offrir ?`,
    description: `Idée cadeau ${un} : les mieux notés à moins de ${k.budgets.map((x) => euros(x)).join(', ').replace(/, ([^,]*)$/, ' et $1')}, et pour ${pluriel(profils.length, 'profil')} (${k.motsProfils}). Prix du jour.`.slice(0, 160),
    chapo: `Offrir un ${un}, c’est d’abord deviner la pièce et l’usage de la personne. Cette page part de son profil et de votre budget, puis renvoie vers la fiche complète de chaque modèle.`,
    reponse: top ? `Sous ${euros(plafond)}, le mieux noté au prix du jour est ${lu(top)}.${sommet && sommet.p.id !== top.p.id ? ` Le mieux noté tous prix confondus : ${lu(sommet)}.` : ''} Puis ${pluriel(budgets.length, 'tranche')} de prix et ${pluriel(profils.length, 'profil')}, modèles notés seulement.` : `Les modèles notés par le site, rangés par budget et par profil.`,
    retenir: [...budgets.map((g) => `${g.titre} : ${g.items[0]!.nom} (${noteFr(g.items[0]!.note.note!)}/10, ${euros(prixJour(f, g.items[0]!)!)})${prixJour(f, g.items[0]!)! >= plafond ? ', juste au-dessus' : ''}.`), `Prix relevés le ${dateLongue(jour)} ; délai et stock à vérifier chez le marchand.`],
    marque: null,
    items: all,
    lignes: [],
    sections: [
      k.choisir,
      { h2: `Que vérifier avant d’acheter ?`, p: [`Le délai de livraison et la possibilité d’échange se lisent chez le marchand au moment de payer : le site ne les relève pas. Gardez la facture, elle sert pour la garantie.`] },
    ],
    faq: [
      ...budgets.map((g) => ({ q: g.question, r: `${g.items.length > 1 || prixJour(f, g.items[0]!)! < plafond ? `${lu(g.items[0]!)}, le mieux noté au prix du jour du ${dateLongue(jour)}.` : g.phrase}${g.items.length > 1 ? ` Suivent ${g.items.slice(1).map((x) => x.nom).join(' et ')}.` : ''}` })),
      ...profils.map((g) => ({ q: g.question, r: `${g.items[0]!.nom}, noté ${noteFr(g.items[0]!.note.note!)}/10, à ${euros(prixJour(f, g.items[0]!)!)} au prix du jour. ${g.phrase}` })),
      { q: `Le site indique-t-il le délai de livraison avant Noël ?`, r: `Non : le site relève les prix, pas les stocks ni les délais. Le délai annoncé se lit chez le marchand au moment de payer.` },
    ],
    carte: { question: `Quel ${un} offrir ?`, reponse: sommet ? `${sommet.nom}, le mieux noté`.slice(0, 60) : `Un modèle noté, selon le budget`, detail: sommet ? `${noteFr(sommet.note.note!)}/10 à ${euros(prixJour(f, sommet)!)} ; sous ${euros(plafond)} : ${top ? top.nom : 'aucun modèle noté'}`.slice(0, 110) : `Modèles notés par budget et par profil` },
    indexable: all.length >= 5,
    budgets,
    profils,
  }
}

/** Toutes les pages transactionnelles servies par le site. */
export function pagesPromoC(c: SiteC, f: FichesSite): PagePromoC[] {
  if (!c.promos) return []
  return [
    ...marquesPromo(c, f).flatMap((m) => [pagePromoMarque(c, f, m.id), pageBFMarque(c, f, m.id)]),
    pageBF(c, f),
    pageCadeau(c, f),
  ].filter((x): x is PagePromoC => x !== null)
}
