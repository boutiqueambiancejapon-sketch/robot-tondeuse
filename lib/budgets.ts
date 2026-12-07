/**
 * lib/budgets.ts — hubs par budget de tout site produit (propriétaire, 06/12/2026 : « un moteur qui refait le même style
 * d'une niche à l'autre »). La niche déclare son produit, ses caractéristiques phares et, si elle veut, des paliers avec
 * une adresse gardée ou du texte rédigé en complément. Le moteur ajoute seul tous les paliers naturels de la niche
 * (PALIERS_NATURELS), puis calcule pour chacun l'adresse, le titre, la méta, l'intro, les sections et la FAQ depuis le
 * catalogue et le relevé des prix. Indépendant du gabarit : lib/gc et lib/ga le lisent de la même façon.
 * Rien d'inventé : une valeur non publiée n'est jamais citée, un prix sans relevé n'entre dans aucun palier.
 */
import { PALIERS_NATURELS, paliersNaturels } from '@/scripts/mots-cles/paliers.mjs'
import { euros, noteFr } from '@/lib/ga/format'

export { PALIERS_NATURELS }
export type SectionB = { h2: string; p: string[] }
export type FaqB = { q: string; r: string }

/** Caractéristique comparée d'un palier à l'autre. titre : fin de la question « Sous 500 €, lequel a … ? ». */
export type AtoutBudget = { champ: string; titre: string; unite?: string; sens?: 'plus' | 'moins'; /** champ texte ajouté après la valeur (« ISO »). */ complement?: string }

/** Palier déclaré par la niche : tout est facultatif sauf le plafond ; le texte rédigé s'ajoute au texte calculé. */
export type PalierBudget = {
  max: number
  requete?: string
  slug?: string
  titre?: string
  description?: string
  court?: string
  tuile?: string
  ancre?: string
  sections?: SectionB[]
  faq?: FaqB[]
  /** Recherches par mois de la requête (Semrush, facultatif) : sert seulement à départager deux paliers jumeaux. */
  volume?: number
}

export type BudgetsNiche = {
  /** Nom du produit au singulier et au pluriel (« vidéoprojecteur », « vidéoprojecteurs »). */
  un: string
  des: string
  /** Début des adresses (« videoprojecteur » → /videoprojecteur-moins-de-300-euros). */
  slug: string
  atouts: AtoutBudget[]
  paliers?: PalierBudget[]
  /** Texte du bloc des modèles Amazon sans note (gabarit C) ; un texte commun sinon. */
  texteAmazon?: string
}

/** Modèle vu par le générateur, quel que soit le gabarit. */
export type ModeleBudget = { id: string; nom: string; note: number | null; prix: number | null; valeurs: Record<string, unknown> }

export type HubBudget = Required<Pick<PalierBudget, 'max' | 'requete' | 'slug' | 'titre' | 'description' | 'court' | 'tuile'>> & {
  ancre?: string
  intro: string
  sections: SectionB[]
  faq: FaqB[]
  /** Modèles notés sous le palier, mieux notés d'abord. */
  notes: ModeleBudget[]
  /** Modèles sans note vendus sous le palier (grille Amazon), comptés seulement. */
  autres: number
  indexable: boolean
  /**
   * Palier jumeau gardé à l'index (règle anti-doublon du propriétaire, 06/12/2026) : deux paliers qui listent
   * exactement les mêmes modèles notés ne s'indexent pas tous les deux. Présent seulement sur celui qui passe en noindex.
   */
  jumeau?: { max: number; slug: string }
}

/** Un palier s'indexe à partir de 3 modèles notés (règle du 06/12/2026). */
export const MIN_NOTES_BUDGET = 3
const TITRE_MAX = 65
const DESC_MAX = 158

const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const jour = (iso: string | null) => (iso ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(iso)) : null)
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null)
const cle = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const sous = (xs: ModeleBudget[], max: number) => xs.filter((x) => x.prix !== null && x.prix < max)
const parNote = (xs: ModeleBudget[]) => xs.filter((x) => x.note !== null).sort((a, b) => b.note! - a.note! || a.prix! - b.prix!)
const parPrix = (xs: ModeleBudget[]) => [...xs].sort((a, b) => a.prix! - b.prix!)
/** Article élidé devant une voyelle : « le TCL A1s », « l’Epson EH-TW7100 ». */
const voy = (n: string) => /^[aeiouyhàâéèêîïôûAEIOUYHÉÈ]/.test(n)
export const le = (n: string) => (voy(n) ? `l’${n}` : `le ${n}`)
const au = (n: string) => (voy(n) ? `à l’${n}` : `au ${n}`)
const nb = (n: number, m = 'un') => (n === 1 ? m : String(n))
const liste = (xs: string[]) => (xs.length < 2 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`)

export function valeurAtout(a: AtoutBudget, x: ModeleBudget): string | null {
  const v = num(x.valeurs[a.champ])
  if (v === null) return null
  const c = a.complement && typeof x.valeurs[a.complement] === 'string' ? ` ${x.valeurs[a.complement] as string}` : ''
  return `${v.toLocaleString('fr-FR')}${a.unite ? ` ${a.unite}` : ''}${c}`
}

/** Paliers d'une niche : déclarés, plus les paliers naturels tirés des prix (catalogue noté et modèles Amazon). */
export function paliersNiche(b: BudgetsNiche, notes: ModeleBudget[], autres: ModeleBudget[]): PalierBudget[] {
  const declares = new Map((b.paliers ?? []).map((p) => [p.max, p]))
  const prixNotes = notes.filter((x) => x.note !== null && x.prix !== null).map((x) => x.prix!)
  const prixTous = [...notes, ...autres].filter((x) => x.prix !== null).map((x) => x.prix!)
  const auto = paliersNaturels(prixNotes, prixTous) as number[]
  return [...new Set([...auto, ...declares.keys()])].sort((x, y) => x - y).map((max) => declares.get(max) ?? { max })
}

type Contexte = { b: BudgetsNiche; notes: ModeleBudget[]; autres: ModeleBudget[]; releve: string | null; paliers: PalierBudget[] }

function sectionsCalculees(k: Contexte, p: PalierBudget): SectionB[] {
  const { b } = k
  const X = euros(p.max)
  const ici = parNote(sous(k.notes, p.max))
  const quand = jour(k.releve)
  const s: SectionB[] = []
  const top = ici[0]
  if (top) {
    const suite = ici.slice(1, 3).map((x) => `${le(x.nom)} (${noteFr(x.note!)}/10, ${euros(x.prix!)})`)
    const a0 = b.atouts.map((a) => valeurAtout(a, top)).find(Boolean)
    s.push({ h2: `Quel ${b.un} à moins de ${X} choisir ?`, p: [`${maj(le(top.nom))}, noté ${noteFr(top.note!)}/10 d’après sa fiche officielle, à ${euros(top.prix!)}${quand ? ` au relevé du ${quand}` : ''}.${a0 ? ` Il annonce ${a0}.` : ''}`, ...(suite.length ? [`Derrière lui : ${liste(suite)}.`] : [])] })
  } else {
    const premier = parPrix(k.notes.filter((x) => x.note !== null && x.prix !== null && x.prix >= p.max))[0]
    s.push({ h2: `Pourquoi aucun ${b.un} noté sous ${X} ?`, p: [`Le site note un modèle après avoir lu sa fiche officielle. Sous ${X}, aucun modèle de ce type n’a encore de note${quand ? ` au relevé du ${quand}` : ''}.`, ...(premier ? [`Le premier modèle noté au-dessus coûte ${euros(premier.prix!)} : ${le(premier.nom)}, ${noteFr(premier.note!)}/10.`] : [])] })
  }
  for (const a of b.atouts.slice(0, 2)) {
    const avec = ici.map((x) => ({ x, v: num(x.valeurs[a.champ]) })).filter((y): y is { x: ModeleBudget; v: number } => y.v !== null).sort((y, z) => (a.sens === 'moins' ? y.v - z.v : z.v - y.v))
    if (avec.length < 2) continue
    const [m, d] = [avec[0]!, avec[avec.length - 1]!]
    if (m.v === d.v) continue
    const sans = ici.length - avec.length
    s.push({ h2: `Sous ${X}, lequel a ${a.titre} ?`, p: [`${maj(le(m.x.nom))} : ${valeurAtout(a, m.x)}. À l’autre bout, ${le(d.x.nom)} annonce ${valeurAtout(a, d.x)}.`, sans ? `${maj(nb(sans))} modèle${sans > 1 ? 's' : ''} de la liste ne publie${sans > 1 ? 'nt' : ''} pas ce chiffre : ${sans > 1 ? 'ils ne sont' : 'il n’est'} pas comparé${sans > 1 ? 's' : ''} ici.` : `Les ${avec.length} modèles notés de la liste publient ce chiffre.`] })
  }
  const prix = parPrix(sous(k.notes.filter((x) => x.note !== null), p.max))
  if (prix.length >= 2) {
    const bord = prix.filter((x) => x.prix! >= p.max * 0.95)
    s.push({ h2: `Combien coûtent les ${b.des} notés à moins de ${X} ?`, p: [`De ${euros(prix[0]!.prix!)} pour ${le(prix[0]!.nom)} à ${euros(prix[prix.length - 1]!.prix!)} pour ${le(prix[prix.length - 1]!.nom)}${quand ? `, au relevé du ${quand}` : ''}.`, bord.length ? `${maj(liste(bord.map((x) => `${le(x.nom)} (${euros(x.prix!)})`)))} ${bord.length > 1 ? 'sont' : 'est'} à moins de 5 % du plafond : une hausse de prix ${bord.length > 1 ? 'les' : 'le'} fait sortir de la liste.` : 'Chaque carte donne le prix du jour et l’heure du relevé.'] })
  }
  const i = k.paliers.findIndex((x) => x.max === p.max)
  const suivant = k.paliers[i + 1]
  if (suivant) {
    const Y = euros(suivant.max)
    const ajout = parNote(k.notes.filter((x) => x.note !== null && x.prix !== null && x.prix >= p.max && x.prix < suivant.max))
    if (ajout.length) {
      const m = ajout[0]!
      s.push({ h2: `Que gagne-t-on à monter jusqu’à ${Y} ?`, p: [`${maj(nb(ajout.length))} modèle${ajout.length > 1 ? 's' : ''} noté${ajout.length > 1 ? 's' : ''} de plus${ajout.length > 1 ? `, dont ${le(m.nom)}` : ` : ${le(m.nom)}`}, ${noteFr(m.note!)}/10 à ${euros(m.prix!)}${top ? `, contre ${noteFr(top.note!)}/10 pour ${le(top.nom)}` : ''}.`, `${ajout.length > 1 ? 'Ils sont' : 'Il est'} sur la page des ${b.des} à moins de ${Y}, en lien plus bas.`] })
    } else {
      const premier = parPrix(k.notes.filter((x) => x.note !== null && x.prix !== null && x.prix >= p.max))[0]
      s.push({ h2: `Que gagne-t-on à monter jusqu’à ${Y} ?`, p: [`Rien parmi les modèles notés : aucun ne coûte entre ${X} et ${Y}.${premier ? ` Le premier au-dessus est ${le(premier.nom)}, à ${euros(premier.prix!)}.` : ''}`] })
    }
  }
  const avant = k.paliers[i - 1]
  if (avant && top) {
    const bas = parNote(sous(k.notes, avant.max))[0]
    if (bas && bas.id !== top.id) s.push({ h2: `Faut-il rester sous ${euros(avant.max)} ?`, p: [`Sous ${euros(avant.max)}, le mieux noté est ${le(bas.nom)} : ${noteFr(bas.note!)}/10 à ${euros(bas.prix!)}. Vous gardez ${euros(Math.round(top.prix! - bas.prix!))} par rapport ${au(top.nom)}, ${top.note! - bas.note! < 0.1 ? 'pour la même note' : `pour ${noteFr(top.note! - bas.note!)} point${top.note! - bas.note! >= 2 ? 's' : ''} de note en moins`}.`] })
  }
  return s
}

function faqCalculee(k: Contexte, p: PalierBudget, nbAutres: number, meilleur: boolean): FaqB[] {
  const { b } = k
  const X = euros(p.max)
  const ici = parNote(sous(k.notes, p.max))
  const quand = jour(k.releve)
  const total = k.notes.filter((x) => x.note !== null).length
  const faq: FaqB[] = []
  if (meilleur && ici[0]) faq.push({ q: `Quel est le meilleur ${b.un} à moins de ${X} ?`, r: `${maj(le(ici[0].nom))}, noté ${noteFr(ici[0].note!)}/10 d’après sa fiche officielle, à ${euros(ici[0].prix!)} au dernier relevé.` })
  faq.push({ q: `Combien de ${b.des} notés coûtent moins de ${X} ?`, r: `${ici.length ? `${ici.length} sur ${total}` : `Aucun sur ${total}`}${quand ? ` au relevé du ${quand}` : ''}.${nbAutres ? ` Amazon en vend ${nbAutres}${ici.length ? ` autre${nbAutres > 1 ? 's' : ''}` : ''} sous ce prix, sans note : le site n’a pas encore lu leur fiche officielle.` : ''}` })
  faq.push({ q: `Pourquoi un modèle quitte-t-il la liste des ${b.des} à moins de ${X} ?`, r: `Parce que son prix du jour repasse au-dessus de ${X}. La liste suit le dernier relevé des prix : un modèle en promotion peut y entrer pour quelques jours, puis en sortir.` })
  return faq
}

/** Ajoute les textes rédigés après les textes calculés, sans répéter une question déjà posée. */
function fusion<T>(calc: T[], main: T[] | undefined, q: (t: T) => string): T[] {
  const vues = new Set((main ?? []).map((t) => cle(q(t))))
  return [...calc.filter((t) => !vues.has(cle(q(t)))), ...(main ?? [])]
}

/** Plafond « rond » d'abord (1 000 avant 800, 2 000 avant 1 500) : les internautes cherchent surtout les chiffres ronds. */
const rondeur = (max: number) => ((i) => (i < 0 ? 9 : i))([1000, 500, 100].findIndex((d) => max % d === 0))

/**
 * Règle anti-doublon (propriétaire, 06/12/2026) : parmi les paliers indexables qui listent exactement les mêmes
 * modèles notés, un seul reste indexé, le plus cherché (volume déclaré par la niche), sinon le plafond le plus rond,
 * sinon le plus haut. Les autres passent en noindex jusqu'à ce que le catalogue les sépare.
 */
export function departagerJumeaux(hubs: HubBudget[], volumes: Map<number, number>): HubBudget[] {
  const groupes = new Map<string, HubBudget[]>()
  for (const h of hubs) {
    if (!h.indexable) continue
    const k = h.notes.map((x) => x.id).sort().join('|')
    groupes.set(k, [...(groupes.get(k) ?? []), h])
  }
  const perdants = new Map<number, HubBudget>()
  for (const g of groupes.values()) {
    if (g.length < 2) continue
    const v = (h: HubBudget) => volumes.get(h.max) ?? -1
    const garde = [...g].sort((a, b) => v(b) - v(a) || rondeur(a.max) - rondeur(b.max) || b.max - a.max)[0]!
    for (const h of g) if (h !== garde) perdants.set(h.max, garde)
  }
  return hubs.map((h) => {
    const g = perdants.get(h.max)
    return g ? { ...h, indexable: false, jumeau: { max: g.max, slug: g.slug } } : h
  })
}

/**
 * Hubs par budget d'une niche. notes : modèles du catalogue (notés ou non) avec leur prix du jour ; autres : modèles
 * Amazon sans fiche ; releve : date ISO du relevé des prix. meilleur : ajoute « Quel est le meilleur … ? » à la FAQ
 * (le gabarit C la calcule déjà dans la FAQ de chaque hub).
 */
export function hubsBudget(b: BudgetsNiche, notes: ModeleBudget[], autres: ModeleBudget[], releve: string | null, meilleur = true): HubBudget[] {
  const paliers = paliersNiche(b, notes, autres)
  const k: Contexte = { b, notes, autres, releve, paliers }
  const slugDe = (p: PalierBudget) => p.slug ?? `${b.slug}-moins-de-${p.max}-euros`
  const volumes = new Map(paliers.filter((p) => p.volume !== undefined).map((p) => [p.max, p.volume!]))
  return departagerJumeaux(paliers.map((p): HubBudget => {
    const X = euros(p.max)
    const ici = parNote(sous(notes, p.max))
    const nbAutres = sous(autres, p.max).length
    const quand = jour(releve)
    // Titre : requête + vrai chiffre du jour (jamais « : comparatif », formule interdite le 07/12/2026).
    const prixMin = parPrix(ici)[0]?.prix ?? null
    const titres = [
      ici.length >= 2 && prixMin !== null && `Meilleur ${b.un} à moins de ${X} : ${ici.length} modèles dès ${euros(prixMin)}`,
      ici.length >= 2 && `Meilleur ${b.un} à moins de ${X} : ${ici.length} modèles`,
    ].filter((t): t is string => Boolean(t))
    const long = titres.find((t) => t.length <= TITRE_MAX) ?? null
    const fin = 'Note sur 10, prix du jour et écart avec le budget suivant.'
    const desc = (k: number) => `${maj(b.des)} à moins de ${X} : ${liste(ici.slice(0, k).map((x) => x.nom))}. ${fin}`
    const nNoms = [3, 2, 1].find((n) => desc(n).length <= DESC_MAX)
    const description = p.description ?? (ici.length ? (nNoms ? desc(nNoms) : `${maj(b.des)} à moins de ${X} : ${ici.length} modèles notés. ${fin}`) : `${maj(b.des)} à moins de ${X} : les modèles vendus sur Amazon et le premier modèle noté au-dessus de ce prix.`)
    const prixIci = parPrix(ici)
    const intro = ici.length
      ? `${quand ? `Au relevé du ${quand}, ` : ''}${ici.length > 1 ? `${ici.length} ${b.des} notés coûtent moins de ${X}, de ${euros(prixIci[0]!.prix!)} à ${euros(prixIci[prixIci.length - 1]!.prix!)}. Le mieux noté est ${le(ici[0]!.nom)} (${noteFr(ici[0]!.note!)}/10).` : `un seul ${b.un} noté coûte moins de ${X} : ${le(ici[0]!.nom)} (${noteFr(ici[0]!.note!)}/10).`}${nbAutres ? ` Sous la liste, ${nbAutres} autre${nbAutres > 1 ? 's' : ''} modèle${nbAutres > 1 ? 's' : ''} vendu${nbAutres > 1 ? 's' : ''} sur Amazon, sans note.` : ''}`
      : `Aucun ${b.un} noté ne coûte moins de ${X}${quand ? ` au relevé du ${quand}` : ''}.${nbAutres ? ` Amazon en vend ${nbAutres} sous ce prix : ils sont listés plus bas, sans note.` : ''}`
    return {
      max: p.max,
      requete: p.requete ?? `meilleur ${b.un} moins de ${p.max} euros`,
      slug: slugDe(p),
      titre: p.titre ?? long ?? `Meilleur ${b.un} à moins de ${X}`,
      description,
      court: p.court ?? `Moins de ${X}`,
      tuile: p.tuile ?? (ici.length ? `${ici.length} modèle${ici.length > 1 ? 's' : ''} noté${ici.length > 1 ? 's' : ''}` : 'Modèles Amazon'),
      ...(p.ancre !== undefined ? { ancre: p.ancre } : {}),
      intro,
      sections: fusion(sectionsCalculees(k, p), p.sections, (t) => t.h2),
      faq: fusion(faqCalculee(k, p, nbAutres, meilleur), p.faq, (t) => t.q),
      notes: ici,
      autres: nbAutres,
      indexable: ici.length >= MIN_NOTES_BUDGET,
    }
  }), volumes)
}
