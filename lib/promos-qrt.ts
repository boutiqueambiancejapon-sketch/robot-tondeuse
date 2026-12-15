/**
 * lib/promos-qrt.ts — pages « Promo + marque » et « Idée cadeau » de Quel Robot Tondeuse (gabarit A, 12/12/2026).
 * Même règle que le gabarit C (lib/gc/promos.ts, dont on reprend les calculs) : une baisse n'est « vraie » qu'à 5 % ou
 * plus sous la médiane des prix relevés les 30 jours précédents, avec 7 jours de relevés au moins. Aucun code promo,
 * stock ni délai. Robots : la base notée (prix du jour = meilleur relevé toutes enseignes, comme l'alerte prix).
 * Historique : content/offres/historique-fnac-cdiscount.json (scripts/gc/historique-niche.mjs robot-tondeuse).
 * Black Friday + marque (13/12/2026) : /black-friday-<marque>, adresse sans année, comme le gabarit C, pour chaque marque
 * d'au moins MIN_NOTES_MARQUE robots notés ; l'ancienne page /black-friday-robot-tondeuse/<marque> y renvoie (301).
 */
import { historiqueFnacCdiscountQrt, offresQrt, parReleves, photosAmazonQrt } from '@/lib/releves-qrt'
import type { LigneHistorique } from '@/lib/deals-detection'
import { BASE } from '@/lib/server/avis-base'
import type { PrixAlerte, ProduitAlerte } from '@/lib/server/alertes/produits'
import { offresDatees } from '@/lib/fiche-note'
import { toGo } from '@/lib/go'
import { noteObjective } from '@/lib/note-objective'
import { releveAmazonValide } from '@/lib/photos-produits'
import { nomRobot } from '@/lib/radar'
import { hrefsRobots } from '@/lib/server/avis-base'
import { photoProduit } from '@/lib/server/photos-produits'
import { addAffiliateTag } from '@/lib/utils/affiliate'
import { cleNom } from '@/lib/offres-releves'
import { getBrandRobots, getPromoBrand } from '@/lib/promos'
import { BAISSE_MIN, calendrierBF, chezSuivis, dateJour, dateLongue, enSaisonBF, JOURS_MIN_SUIVI, MIN_NOTES_MARQUE, prixBF, suiviDe, type Suivi } from '@/lib/gc/promos'
import type { CarteReponse } from '@/lib/gc/carte-reponse'
import { chez } from '@/lib/gc/v2'
import type { RobotCatalogue } from '@/lib/radar'

/** Historique + relevé du jour (content/offres/offres.json, deux fois par jour) : le prix du jour compte toujours,
 *  même si l'historique n'a pas encore été complété par le relevé. Une ligne par (clé, marchand, jour).
 *  Lu au rendu (lib/releves-qrt.ts, lot 3 du 15/12/2026) : recalculé à chaque nouveau relevé, sans reconstruction. */
export const histoQrt = parReleves(() => [historiqueFnacCdiscountQrt(), offresQrt()], (): LigneHistorique[] => {
  const m = new Map((historiqueFnacCdiscountQrt() as LigneHistorique[]).map((l) => [`${l.cle}|${l.marchand}|${l.quand}`, l]))
  for (const [cle, parMarchand] of Object.entries(offresQrt() as Record<string, Record<string, { prix?: number; date?: string } | undefined>>)) {
    for (const [marchand, o] of Object.entries(parMarchand)) {
      if (o?.date && typeof o.prix === 'number' && o.prix > 0) m.set(`${cle}|${marchand}|${o.date.slice(0, 10)}`, { cle, marchand, prix: o.prix, quand: o.date.slice(0, 10) })
    }
  }
  return [...m.values()]
})

/** Lancement progressif (propriétaire, 12/12/2026) : les marques haut de gamme d'abord ; la suite est dans la file du rédacteur QRT. */
export const MARQUES_PROMO_QRT = ['Mammotion', 'Segway Navimow', 'Husqvarna']

const kebab = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const slugPromoQrt = (marque: string) => `promo-${kebab(marque)}`
export const SLUG_CADEAU_QRT = 'idee-cadeau-robot-tondeuse'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
export const eur = (n: number) => `${nf.format(n)} €`
const noteFr = (n: number) => n.toFixed(1).replace('.', ',')
const pluriel = (n: number, un: string, des = `${un}s`) => `${n} ${n > 1 ? des : un}`
const court = (iso: string) => dateLongue(iso).replace(/ \d{4}$/, '')

export type RobotPromo = {
  p: ProduitAlerte & { note: number }
  r: RobotCatalogue
  suivi: Suivi | null
  bf: { prix: number; jour: string; marchand: string } | null
}

/** Jour de référence : le dernier jour de l'historique Fnac/Cdiscount. */
export const jourRefQrt = () => histoQrt().reduce((m, l) => (l.quand > m ? l.quand : m), '').slice(0, 10) || new Date().toISOString().slice(0, 10)
const cles = parReleves(() => [histoQrt()], () => new Set(histoQrt().map((l) => l.cle)))
const cleDe = (id: string, nom: string) => (cles().has(id) ? id : `nom:${cleNom(nom)}`)

/**
 * Robots notés, avec une fiche sur le site, et leur suivi de prix. Même prix que l'alerte (lib/server/alertes/produits.ts :
 * meilleur relevé du jour, Amazon de moins de 24 h compris), mais sans la fiche complète de chaque robot : celle-ci
 * prend plus de 40 s pour toute la base et faisait dépasser 60 s aux pages pendant la construction. Gardé 10 minutes.
 */
let memo: { t: number; l: RobotPromo[]; s: unknown[] } | null = null
export function robotsNotes(): RobotPromo[] {
  const maintenant = Date.now()
  // Gardé 10 minutes, et jamais au-delà d'un nouveau relevé (prix lus au rendu).
  const sources = [histoQrt(), photosAmazonQrt(), offresQrt()]
  if (memo && maintenant - memo.t < 600_000 && sources.every((x, i) => x === memo!.s[i])) return memo.l
  const jour = jourRefQrt()
  const { dernier } = calendrierBF(jour)
  const rel = photosAmazonQrt() as { releve: string; produits: Record<string, { prix?: number }> }
  const amazonFrais = releveAmazonValide(rel.releve, maintenant)
  // hrefsRobots lit les avis une seule fois (hrefRobot les relit à chaque robot : 50 s pour la base).
  const hrefs = hrefsRobots(BASE.map((r) => r.id))
  const l = BASE.flatMap((r): RobotPromo[] => {
    const note = noteObjective(r).note
    if (note === null || r.arrete) return []
    const href = hrefs.get(r.id)
    if (!href) return []
    const offres: PrixAlerte[] = offresDatees(r)
      .filter((o) => o.prix && o.date)
      .map((o) => ({ prix: o.prix as number, marchand: o.marchand, go: toGo(o.url), date: (o.date as string).slice(0, 10) }))
    const a = rel.produits[r.id]
    if (amazonFrais && a?.prix && r.asin) offres.push({ prix: a.prix, marchand: 'Amazon', go: toGo(addAffiliateTag(`https://www.amazon.fr/dp/${r.asin}`)), date: rel.releve.slice(0, 10) })
    offres.sort((x, y) => x.prix - y.prix)
    const nom = nomRobot(r)
    const p: ProduitAlerte & { note: number } = { id: r.id, nom, href, note, categorie: 'robots', marque: r.marque ?? null, meilleur: offres[0] ?? null, photo: photoProduit(r.id)?.src ?? null }
    const cle = cleDe(r.id, nom)
    return [{ p, r, suivi: suiviDe(histoQrt(), cle, jour), bf: prixBF(histoQrt(), cle, dernier) }]
  })
  memo = { t: maintenant, l, s: sources }
  return l
}

const parBaisseEtNote = (a: RobotPromo, b: RobotPromo) => (b.suivi?.baisse ?? 0) - (a.suivi?.baisse ?? 0) || b.p.note - a.p.note
const ou = (x: RobotPromo) => `${chez(x.p.meilleur!.marchand)}, relevé le ${court(x.p.meilleur!.date)}`

export type FaqQrt = { q: string; a: string }
export type SectionQrt = { h2: string; p: string[] }
export type PagePromoQrt = {
  type: 'promo' | 'bf'
  slug: string
  marque: string
  title: string
  h1: string
  question: string
  description: string
  chapo: string
  reponse: string
  retenir: string[]
  robots: RobotPromo[]
  sections: SectionQrt[]
  faq: FaqQrt[]
  carte: CarteReponse
  indexable: boolean
  liens: { href: string; label: string }[]
}

export function pagePromoQrt(marque: string): PagePromoQrt | null {
  if (!MARQUES_PROMO_QRT.includes(marque)) return null
  const robots = robotsNotes().filter((x) => x.p.marque === marque).sort(parBaisseEtNote)
  if (!robots.length) return null
  const jour = jourRefQrt()
  const n = robots.length
  const baisses = robots.filter((x) => x.suivi?.baisse)
  const avecPrix = robots.filter((x) => x.p.meilleur).sort((a, b) => a.p.meilleur!.prix - b.p.meilleur!.prix)
  const moins = avecPrix[0]
  const suivis = robots.filter((x) => x.suivi)
  const joursMax = Math.max(0, ...suivis.map((x) => x.suivi!.jours))
  const marchands = chezSuivis(histoQrt())
  const bf = calendrierBF(jour)
  const brand = getPromoBrand(kebab(marque))
  const phraseBaisses = baisses.length
    ? `${pluriel(baisses.length, 'vraie baisse')} le ${dateLongue(jour)} : ${baisses.map((x) => `${x.p.nom} à ${eur(x.suivi!.duJour!.prix)}, ${Math.round(x.suivi!.baisse! * 100)} % sous son prix habituel de ${eur(x.suivi!.habituel)}`).join(' ; ')}.`
    : !suivis.length
      ? `Pas de baisse vérifiable le ${dateLongue(jour)} : les robots ${marque} notés ne sont pas vendus ${marchands}, où les prix sont relevés chaque jour.`
      : joursMax < JOURS_MIN_SUIVI
        ? `Aucune baisse annoncée le ${dateLongue(jour)} : il faut ${JOURS_MIN_SUIVI} jours de relevés pour comparer, et le site en a ${joursMax}.`
        : `Aucune vraie baisse ${marque} le ${dateLongue(jour)} : aucun prix du jour ne passe ${Math.round(BAISSE_MIN * 100)} % sous son prix habituel.`
  const sujet = `robot tondeuse ${marque}`
  const title = `Promo ${marque} : ${pluriel(n, 'robot tondeuse', 'robots tondeuses')} au vrai prix`
  const liens = [
    { href: `/robots-tondeuses?marque=${kebab(marque)}`, label: `Tous les robots ${marque}` },
    ...(hrefBFQrt(marque) ? [{ href: hrefBFQrt(marque)!, label: `Black Friday ${marque}` }] : []),
    ...(brand ? [{ href: `/code-promo/${brand.slug}`, label: `Code promo ${marque}` }] : []),
    { href: `/${SLUG_CADEAU_QRT}`, label: 'Idée cadeau' },
    { href: '/deals', label: 'Bons plans' },
  ]
  return {
    type: 'promo',
    slug: slugPromoQrt(marque),
    marque,
    title: title.length <= 65 ? title : `Promo ${marque} : ${pluriel(n, 'robot')} au vrai prix`,
    h1: `Promo ${marque}`,
    question: `Où trouver un ${sujet} en promo ?`,
    description: `Promo ${marque} : prix du jour des ${pluriel(n, 'robot tondeuse noté', 'robots tondeuses notés')}, comparé à leur prix habituel relevé chaque jour. Sans faux prix barré.`.slice(0, 160),
    chapo: `Voici ${n > 1 ? `les ${n} robots tondeuses notés` : 'le robot tondeuse noté'} de ${marque}, avec le meilleur prix relevé ce jour. Le tableau le compare au prix payé les semaines d’avant : une offre flash ne compte que si elle passe nettement dessous.`,
    reponse: moins ? `${phraseBaisses} Le moins cher ce jour : ${moins.p.nom} à ${eur(moins.p.meilleur!.prix)} ${ou(moins)}.` : phraseBaisses,
    retenir: [
      ...(suivis.length ? [phraseBaisses] : []),
      ...(moins ? [`Le moins cher : ${moins.p.nom} à ${eur(moins.p.meilleur!.prix)} ${ou(moins)}.`] : []),
      `Le mieux noté : ${robots.slice().sort((a, b) => b.p.note - a.p.note)[0]!.p.nom}, ${noteFr(robots.slice().sort((a, b) => b.p.note - a.p.note)[0]!.p.note)}/10.`,
    ],
    robots,
    sections: [
      {
        h2: `Offre flash ${marque} : comment repérer une vraie baisse ?`,
        p: [
          `Une offre flash ${marque} affiche souvent un prix barré choisi par le vendeur. Le site compare plutôt le prix du jour à la médiane des prix qu’il a relevés lui-même ${marchands} sur les 30 jours précédents.`,
          `Une baisse n’est retenue qu’à partir de ${Math.round(BAISSE_MIN * 100)} % sous ce prix habituel, et après ${JOURS_MIN_SUIVI} jours de relevés.`,
        ],
      },
      {
        h2: `Quand les robots ${marque} baissent-ils ?`,
        p: [
          `Les plus fortes baisses tombent en fin de saison, de septembre à novembre, puis autour du Black Friday : le prochain a lieu le ${dateJour(bf.prochain.date)}. Au printemps, la demande remonte et les prix aussi.`,
        ],
      },
    ],
    faq: [
      ...(moins ? [{ q: `Quel ${sujet} est le moins cher aujourd’hui ?`, a: `${moins.p.nom}, à ${eur(moins.p.meilleur!.prix)} ${ou(moins)}, noté ${noteFr(moins.p.note)}/10 par le site.` }] : []),
      { q: `Existe-t-il un code promo ${marque} ?`, a: brand ? `Les codes annoncés par ${marque} et leur date de contrôle sont sur la page « Code promo ${marque} ». Cette page-ci compare les prix du jour au prix habituel.` : `Le site ne publie aucun code qu’il n’a pas vu fonctionner. Il compare les prix du jour au prix habituel.` },
      { q: 'Comment savoir si une promo est une vraie baisse ?', a: `Comparez le prix du jour au prix payé les semaines précédentes. Le site retient une baisse quand le prix passe au moins ${Math.round(BAISSE_MIN * 100)} % sous la médiane des prix relevés sur les 30 jours précédents, avec au moins ${JOURS_MIN_SUIVI} jours de relevés.` },
      { q: `Comment être prévenu d’une promo ${marque} ?`, a: `Chaque fiche propose une alerte prix : vous choisissez le montant, le site prévient quand le prix passe dessous. Désinscription en un clic.` },
    ],
    carte: {
      question: `Où trouver un ${sujet} en promo ?`.slice(0, 90),
      reponse: baisses.length ? `${pluriel(baisses.length, 'vraie baisse')} ce jour` : 'Aucune vraie baisse ce jour',
      // Image figée à la construction : aucun prix (un prix Amazon ne se garde que 24 h), la note seulement.
      detail: (() => { const t = robots.slice().sort((a, b) => b.p.note - a.p.note)[0]!; return `Le mieux noté : ${t.p.nom}, ${noteFr(t.p.note)}/10`.slice(0, 110) })(),
      source: `Relevé du ${jour.slice(8, 10)}/${jour.slice(5, 7)}`,
    },
    indexable: n >= MIN_NOTES_MARQUE,
    liens,
  }
}

export const pagesPromoQrt = () => MARQUES_PROMO_QRT.map(pagePromoQrt).filter((x): x is PagePromoQrt => x !== null)

// ── Black Friday + marque (13/12/2026) ───────────────────────────────────────────────────────────────────────────
export const slugBFQrt = (marque: string) => `black-friday-${kebab(marque)}`
export const kebabMarque = kebab
/** Marques d'au moins MIN_NOTES_MARQUE robots notés (seuil d'indexation du gabarit C) : elles ont leur page Black Friday. */
export function marquesBFQrt(): string[] {
  const n = new Map<string, number>()
  for (const x of robotsNotes()) if (x.p.marque) n.set(x.p.marque, (n.get(x.p.marque) ?? 0) + 1)
  return [...n].filter(([, k]) => k >= MIN_NOTES_MARQUE).map(([m]) => m).sort((a, b) => a.localeCompare(b, 'fr'))
}
const BF_ANCIENNE = '/black-friday-robot-tondeuse'
/** Page Black Friday d'une marque : la nouvelle adresse si elle est indexable, sinon l'ancienne page si elle existe. */
export function hrefBFQrt(marque: string): string | null {
  if (marquesBFQrt().includes(marque)) return `/${slugBFQrt(marque)}`
  const b = getPromoBrand(kebab(marque))
  return b && getBrandRobots(b).length ? `${BF_ANCIENNE}/${b.slug}` : null
}

export function pageBFQrt(marque: string): PagePromoQrt | null {
  if (!marquesBFQrt().includes(marque)) return null
  const robots = robotsNotes().filter((x) => x.p.marque === marque).sort(parBaisseEtNote)
  const jour = jourRefQrt()
  const n = robots.length
  const { prochain, dernier } = calendrierBF(jour)
  const saison = enSaisonBF(jour)
  const marchands = chezSuivis(histoQrt())
  const baisses = robots.filter((x) => x.suivi?.baisse)
  const suivis = robots.filter((x) => x.suivi)
  const joursMax = Math.max(0, ...suivis.map((x) => x.suivi!.jours))
  const avecBF = robots.filter((x) => x.bf)
  const debut = histoQrt().reduce((m, l) => (!m || l.quand < m ? l.quand : m), '').slice(0, 10)
  const moins = robots.filter((x) => x.p.meilleur).sort((a, b) => a.p.meilleur!.prix - b.p.meilleur!.prix)[0]
  const top = robots.slice().sort((a, b) => b.p.note - a.p.note)[0]!
  const brand = getPromoBrand(kebab(marque))
  const phraseBaisses = baisses.length
    ? `${pluriel(baisses.length, 'vraie baisse')} ${marque} le ${dateLongue(jour)} : ${baisses.map((x) => `${x.p.nom} à ${eur(x.suivi!.duJour!.prix)}, ${Math.round(x.suivi!.baisse! * 100)} % sous son prix habituel`).join(' ; ')}.`
    : !suivis.length
      ? `Aucune baisse ${marque} vérifiable le ${dateLongue(jour)} : ses robots notés ne sont pas vendus ${marchands}, où les prix sont relevés chaque jour.`
      : joursMax < JOURS_MIN_SUIVI
        ? `Aucune baisse ${marque} annoncée le ${dateLongue(jour)} : il faut ${JOURS_MIN_SUIVI} jours de relevés pour comparer, et le site en a ${joursMax}.`
        : `Aucune vraie baisse ${marque} le ${dateLongue(jour)} : aucun prix du jour ne passe ${Math.round(BAISSE_MIN * 100)} % sous son prix habituel.`
  const phraseDernier = avecBF.length
    ? `Pendant la semaine du Black Friday ${dernier.annee} (du ${court(dernier.semaine[0])} au ${dateLongue(dernier.semaine[1])}), le site a relevé le prix de ${pluriel(avecBF.length, 'robot')} ${marque} ${marchands} : ils sont dans le tableau.`
    : debut
      ? `Le site suit les prix depuis le ${dateLongue(debut)} : il n’a relevé aucun prix ${marque} pendant le Black Friday ${dernier.annee} et n’en cite aucun.`
      : `Le site n’a encore relevé aucun prix de Black Friday.`
  const sujet = `robot tondeuse ${marque}`
  const t1 = `Black Friday ${marque} : quand acheter un robot tondeuse ?`
  const liens = [
    ...(pagePromoQrt(marque)?.indexable ? [{ href: `/${slugPromoQrt(marque)}`, label: `Promo ${marque}` }] : []),
    ...(brand ? [{ href: `/code-promo/${brand.slug}`, label: `Code promo ${marque}` }] : []),
    { href: BF_ANCIENNE, label: 'Black Friday toutes marques' },
    { href: '/deals', label: 'Bons plans' },
  ]
  return {
    type: 'bf',
    slug: slugBFQrt(marque),
    marque,
    title: t1.length <= 65 ? t1 : `Black Friday ${marque} : quand acheter ?`,
    h1: `Black Friday ${marque}`,
    question: `Quand acheter un ${sujet} au Black Friday ?`,
    description: `Black Friday ${marque} : le prochain tombe le ${dateLongue(prochain.date)}. Prix du jour de ${pluriel(n, 'robot noté', 'robots notés')}, face au prix habituel relevé chaque jour.`.slice(0, 160),
    chapo: saison
      ? `La saison des offres ${marque} est ouverte. Le site relève chaque jour le prix de ${n > 1 ? `ses ${n} robots tondeuses notés` : 'son robot tondeuse noté'} pour séparer les vraies baisses des prix barrés gonflés.`
      : `Hors saison, cette page garde le fil des prix ${marque} jusqu’au prochain Black Friday : prix du jour, prix habituel et alerte pour ne pas rater la prochaine vraie baisse.`,
    reponse: `Le prochain Black Friday a lieu le ${dateJour(prochain.date)}, le Cyber Monday le ${dateJour(prochain.cyberMonday)}. ${phraseBaisses}${moins ? ` Le moins cher ce jour : ${moins.p.nom} à ${eur(moins.p.meilleur!.prix)} ${ou(moins)}.` : ''}`,
    retenir: [
      `Black Friday ${prochain.annee} : ${dateJour(prochain.date)} ; Cyber Monday : ${dateJour(prochain.cyberMonday)}.`,
      phraseBaisses,
      `Le mieux noté : ${top.p.nom}, ${noteFr(top.p.note)}/10.`,
    ],
    robots,
    sections: [
      {
        h2: `Que valent les prix ${marque} du dernier Black Friday ?`,
        p: [phraseDernier, `Un prix de Black Friday ne vaut que face au prix des semaines d’avant : le site compare chaque prix à la médiane des 30 jours qui précèdent, jamais à un prix barré.`],
      },
      {
        h2: `Faut-il attendre le Black Friday pour un ${sujet} ?`,
        p: [
          saison
            ? `Le Black Friday approche : le ${dateJour(prochain.date)}. Comparez dès maintenant le prix du jour au prix habituel, dans le tableau, pour reconnaître une vraie baisse le jour venu.`
            : `Le prochain Black Friday tombe le ${dateJour(prochain.date)}. Un robot tondeuse sert surtout d’avril à octobre : acheté en fin d’hiver, il est installé avant la pousse. Une vraie baisse peut arriver n’importe quel jour, le tableau la signale.`,
        ],
      },
    ],
    faq: [
      { q: `Quand a lieu le Black Friday ${prochain.annee} ?`, a: `Le ${dateJour(prochain.date)}, lendemain de Thanksgiving aux États-Unis. Le Cyber Monday suit le ${dateJour(prochain.cyberMonday)}.` },
      { q: `Le site publie-t-il des offres Black Friday ${marque} à l’avance ?`, a: `Non. Le site ne publie que des prix relevés et datés, jamais une offre annoncée avant d’avoir vu le prix chez un marchand.` },
      { q: `Existe-t-il un code promo ${marque} pour le Black Friday ?`, a: brand ? `Les codes annoncés par ${marque} et leur date de contrôle sont sur la page « Code promo ${marque} ». Le site ne publie aucun code qu’il n’a pas vu.` : `Le site ne publie aucun code qu’il n’a pas vu fonctionner. Il compare les prix du jour au prix habituel.` },
      { q: 'Comment savoir si une promo est une vraie baisse ?', a: `Comparez le prix du jour au prix payé les semaines précédentes. Le site retient une baisse quand le prix passe au moins ${Math.round(BAISSE_MIN * 100)} % sous la médiane des prix relevés sur les 30 jours précédents, avec au moins ${JOURS_MIN_SUIVI} jours de relevés.` },
    ],
    carte: {
      question: `Quand a lieu le prochain Black Friday ?`,
      reponse: `Le ${dateJour(prochain.date)}`.slice(0, 60),
      detail: `Cyber Monday le ${dateLongue(prochain.cyberMonday)}. Prix ${marque} relevés chaque jour`.slice(0, 110),
      source: `Relevé du ${jour.slice(8, 10)}/${jour.slice(5, 7)}`,
    },
    indexable: n >= MIN_NOTES_MARQUE,
    liens,
  }
}
export const pagesBFQrt = () => marquesBFQrt().map(pageBFQrt).filter((x): x is PagePromoQrt => x !== null)

// ── Idée cadeau ──────────────────────────────────────────────────────────────────────────────────────────────────
/** Tranches de prix exclusives : un même robot n'est pas montré trois fois. Priorité aux robots chers (propriétaire, 18/11). */
const BUDGETS = [1000, 2000, 3500]
type Profil = { titre: string; question: string; phrase: string; garde: (r: RobotCatalogue) => boolean }
const PROFILS: Profil[] = [
  { titre: 'Pour un petit jardin', question: 'Quel robot tondeuse offrir pour un petit jardin ?', phrase: 'Jusqu’à 600 m² annoncés par la marque : un robot compact suffit, inutile de payer la surface en trop.', garde: (r) => (r.surface_m2 ?? 0) > 0 && (r.surface_m2 ?? 0) <= 600 },
  { titre: 'Pour un grand terrain', question: 'Quel robot tondeuse offrir pour un grand terrain ?', phrase: 'Plus de 1 500 m² annoncés : batterie, largeur de coupe et gestion des zones comptent plus que le prix.', garde: (r) => (r.surface_m2 ?? 0) > 1500 },
  { titre: 'Sans câble à enterrer', question: 'Quel robot tondeuse sans fil périphérique offrir ?', phrase: 'Guidage par satellite (RTK), caméra ou laser : pas de câble à poser autour de la pelouse, une installation plus simple à offrir.', garde: (r) => Boolean(r.sans_fil) },
]
export type GroupeCadeauQrt = { titre: string; question: string; phrase: string; robots: RobotPromo[] }

const meilleurs = (l: RobotPromo[], n = 3) => l.slice().sort((a, b) => b.p.note - a.p.note || a.p.meilleur!.prix - b.p.meilleur!.prix).slice(0, n)

export function pageCadeauQrt() {
  const tous = robotsNotes().filter((x) => x.p.meilleur)
  const prix = (x: RobotPromo) => x.p.meilleur!.prix
  const budgets: GroupeCadeauQrt[] = BUDGETS.flatMap((max, i) => {
    const de = i ? BUDGETS[i - 1]! : 0
    const titre = de ? `De ${eur(de).replace(' €', '')} à ${eur(max)}` : `Moins de ${eur(max)}`
    const dans = meilleurs(tous.filter((x) => prix(x) >= de && prix(x) < max))
    const question = de ? `Quel robot tondeuse offrir entre ${eur(de).replace(' €', '')} et ${eur(max)} ?` : `Quel robot tondeuse offrir à moins de ${eur(max)} ?`
    return dans.length ? [{ titre, question, phrase: `${pluriel(dans.length, 'robot noté', 'robots notés')} ${de ? `entre ${eur(de)} et ${eur(max)}` : `à moins de ${eur(max)}`} au prix du jour, le mieux noté d’abord.`, robots: dans }] : []
  })
  // Un robot n'apparaît que dans un profil (les grands robots sans fil rempliraient sinon deux profils à l'identique).
  const vus = new Set<string>()
  const profils: GroupeCadeauQrt[] = PROFILS.flatMap((pr) => {
    const robots = meilleurs(tous.filter((x) => pr.garde(x.r) && !vus.has(x.p.id)))
    robots.forEach((x) => vus.add(x.p.id))
    return robots.length ? [{ titre: pr.titre, question: pr.question, phrase: pr.phrase, robots }] : []
  })
  const plafond = BUDGETS[BUDGETS.length - 1]!
  const top = meilleurs(tous.filter((x) => prix(x) < plafond), 1)[0]
  const sommet = meilleurs(tous, 1)[0]
  const lu = (x: RobotPromo) => `${x.p.nom} (${noteFr(x.p.note)}/10, ${eur(prix(x))})`
  const jour = jourRefQrt()
  const n = new Set([...budgets, ...profils].flatMap((g) => g.robots.map((x) => x.p.id))).size
  return {
    slug: SLUG_CADEAU_QRT,
    title: `Idée cadeau robot tondeuse : ${pluriel(budgets.length, 'budget')} et ${pluriel(profils.length, 'jardin')}`,
    h1: 'Idée cadeau robot tondeuse',
    question: 'Quel robot tondeuse offrir ?',
    description: `Idée cadeau robot tondeuse : les mieux notés à moins de ${BUDGETS.map(eur).join(', ').replace(/, ([^,]*)$/, ' et $1')}, pour un petit jardin, un grand terrain ou sans câble. Prix du jour.`.slice(0, 160),
    chapo: 'Un robot tondeuse se choisit d’après le jardin de la personne : sa surface, sa pente, et la place pour un câble. Partez de votre budget ou de son terrain, puis ouvrez la fiche complète de chaque modèle.',
    reponse: top ? `Sous ${eur(plafond)}, le mieux noté au prix du jour est ${lu(top)}.${sommet && sommet.p.id !== top.p.id ? ` Le mieux noté tous prix confondus : ${lu(sommet)}.` : ''}` : 'Les robots notés par le site, rangés par budget et par jardin.',
    retenir: [...budgets.map((g) => `${g.titre} : ${lu(g.robots[0]!)}.`), `Prix relevés le ${dateLongue(jour)} ; délai de livraison à vérifier chez le marchand.`],
    budgets,
    profils,
    sections: [
      {
        h2: 'Que savoir du jardin avant d’offrir un robot tondeuse ?',
        p: [
          'Trois chiffres suffisent : la surface de pelouse, la pente la plus forte et la largeur du passage le plus étroit. Un robot annoncé pour une surface plus petite que le jardin tond sans fin et s’use vite.',
          'Si vous ne connaissez pas le terrain, un modèle sans câble périphérique évite la pose d’un fil autour de la pelouse ; il demande en revanche un bon signal satellite ou une bordure bien visible.',
        ],
      },
      { h2: 'Que vérifier avant d’acheter ?', p: ['Le délai de livraison et la possibilité d’échange se lisent chez le marchand au moment de payer : le site ne les relève pas. Gardez la facture, elle sert pour la garantie.'] },
    ] as SectionQrt[],
    faq: [
      ...budgets.map((g) => ({ q: g.question, a: `${lu(g.robots[0]!)}, le mieux noté au prix du jour du ${dateLongue(jour)}.${g.robots.length > 1 ? ` Suivent ${g.robots.slice(1).map((x) => x.p.nom).join(' et ')}.` : ''}` })),
      ...profils.map((g) => ({ q: g.question, a: `${g.robots[0]!.p.nom}, noté ${noteFr(g.robots[0]!.p.note)}/10, à ${eur(prix(g.robots[0]!))} au prix du jour. ${g.phrase}` })),
      { q: 'Le site indique-t-il le délai de livraison avant Noël ?', a: 'Non : le site relève les prix, pas les stocks ni les délais. Le délai annoncé se lit chez le marchand au moment de payer.' },
    ] as FaqQrt[],
    carte: {
      question: 'Quel robot tondeuse offrir ?',
      reponse: sommet ? `${sommet.p.nom}, le mieux noté`.slice(0, 60) : 'Un robot noté, selon le budget',
      // Image figée à la construction : aucun prix (un prix Amazon ne se garde que 24 h).
      detail: sommet ? `Noté ${noteFr(sommet.p.note)}/10 ; ${pluriel(budgets.length, 'budget')} et ${pluriel(profils.length, 'jardin')} sur la page`.slice(0, 110) : 'Robots notés par budget et par jardin',
      source: `Relevé du ${jour.slice(8, 10)}/${jour.slice(5, 7)}`,
    } as CarteReponse,
    indexable: n >= 5,
  }
}

/** Cartes réponse des pages promos QRT (route /img/reponse). */
export const cartesPromosQrt = () => [
  ...[...pagesPromoQrt(), ...pagesBFQrt()].map((p) => ({ slug: p.slug, chemin: `/${p.slug}`, carte: p.carte })),
  ((c) => ({ slug: c.slug, chemin: `/${c.slug}`, carte: c.carte }))(pageCadeauQrt()),
]
