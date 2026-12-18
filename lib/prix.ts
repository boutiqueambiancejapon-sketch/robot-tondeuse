/**
 * lib/prix.ts — page « Prix d'un <produit> » de tout site produit (propriétaire, 06/12/2026). Calculée depuis le
 * catalogue noté et le relevé des prix : fourchette et prix médian par type, ce que l'on gagne d'une tranche de prix à
 * la suivante, tableau des modèles notés rangés par prix, prix du marché Amazon (modèles sans note). Le gabarit fournit
 * les modèles, les types (déjà filtrés) et les paliers des hubs budget ; la niche ne déclare que des libellés.
 * Une seule intention : « prix d'un X » (combien ça coûte). « X pas cher » et « X moins de N € » restent aux hubs budget.
 * Rien d'inventé : un modèle sans prix relevé n'entre dans aucun calcul, une valeur non publiée n'est jamais citée.
 */
import { euros, noteFr } from '@/lib/ga/format'
import { le, type FaqB, type ModeleBudget, type SectionB } from '@/lib/budgets'

/** Mesure comparée d'une tranche de prix à l'autre. mediane : valeur numérique ; part : valeur booléenne (vrai/faux). */
export type MesurePrix = { champ: string; titre: string; mode: 'mediane' | 'part'; unite?: string }

/** Déclaration de la niche : libellés et texte rédigé en complément du texte calculé. */
export type PrixNiche = {
  slug?: string
  titre?: string
  description?: string
  /** Requêtes visées (carte des intentions). */
  requetes?: string[]
  sections?: SectionB[]
  faq?: FaqB[]
  /** Taille commune des prix comparés (« en 140 × 190 ») : écrite après le nombre de modèles dans le texte calculé. */
  precision?: string
  /** Intitulé du tableau des types quand ce sont des tailles (« Prix d’un matelas par taille ») et de sa 1re colonne. */
  titreTypes?: string
  colonneTypes?: string
}

export type ModelePrix = ModeleBudget & { href?: string; marchand?: string | null; date?: string | null }
/** modeles : prix propres au type (un prix par taille), sinon ceux de la page filtrés par ids. */
export type TypePrix = { nom: string; adresse?: string; ids: Set<string>; modeles?: ModelePrix[] }
export type PalierPrix = { max: number; adresse: string }

export type LigneType = { nom: string; adresse?: string; n: number; min: ModelePrix; mediane: number; max: ModelePrix }
export type Tranche = { label: string; adresse?: string; de: number; a: number | null; modeles: ModelePrix[]; valeurs: (string | null)[]; meilleur: ModelePrix | null }

export type PagePrix = {
  slug: string
  requetes: string[]
  titre: string
  description: string
  intro: string
  retenir: string[]
  types: LigneType[]
  mesures: MesurePrix[]
  tranches: Tranche[]
  /** Modèles notés avec un prix, du moins cher au plus cher. */
  modeles: ModelePrix[]
  marche: { n: number; mediane: number; q1: number; q3: number } | null
  sections: SectionB[]
  faq: FaqB[]
  indexable: boolean
  titreTypes?: string
  colonneTypes?: string
}

/** La page s'indexe à partir de 5 modèles notés avec un prix (règle 0.4 : au moins 5 entités réelles). */
export const MIN_PRIX = 5
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const jour = (iso: string | null) => (iso ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(iso)) : null)
const arrondi = (n: number) => (n >= 100 ? Math.round(n) : Math.round(n * 100) / 100)

/** Quantile (0 à 1) d'une liste triée, par interpolation linéaire. */
export function quantile(xs: number[], q: number): number {
  const t = [...xs].sort((a, b) => a - b)
  if (!t.length) return NaN
  const i = (t.length - 1) * q
  const b = Math.floor(i)
  return t[b]! + (t[Math.min(b + 1, t.length - 1)]! - t[b]!) * (i - b)
}
export const mediane = (xs: number[]) => quantile(xs, 0.5)

function valeurMesure(m: MesurePrix, xs: ModelePrix[]): string | null {
  if (m.mode === 'part') {
    const connus = xs.filter((x) => typeof x.valeurs[m.champ] === 'boolean')
    if (!connus.length) return null
    return `${Math.round((100 * connus.filter((x) => x.valeurs[m.champ] === true).length) / connus.length)} %`
  }
  const v = xs.map((x) => x.valeurs[m.champ]).filter((y): y is number => typeof y === 'number' && Number.isFinite(y))
  if (!v.length) return null
  return `${Math.round(mediane(v)).toLocaleString('fr-FR')}${m.unite ? ` ${m.unite}` : ''}`
}

/** Tranches entre les paliers des hubs budget : « Moins de 300 € », « 300 à 500 € »…, « Plus de 2 000 € ». */
function tranchesDe(modeles: ModelePrix[], paliers: PalierPrix[], mesures: MesurePrix[]): Tranche[] {
  const bornes = [...paliers].sort((a, b) => a.max - b.max)
  const t: Tranche[] = []
  for (let i = 0; i <= bornes.length; i++) {
    const de = i ? bornes[i - 1]!.max : 0
    const a = bornes[i]?.max ?? null
    const ici = modeles.filter((x) => x.prix! >= de && (a === null || x.prix! < a))
    const label = !de ? `Moins de ${euros(a!)}` : a === null ? `${euros(de)} et plus` : `${euros(de).replace(' €', '')} à ${euros(a)}`
    const meilleur = [...ici].sort((x, y) => y.note! - x.note! || x.prix! - y.prix!)[0] ?? null
    t.push({ label, adresse: bornes[i]?.adresse, de, a, modeles: ici, valeurs: mesures.map((m) => valeurMesure(m, ici)), meilleur })
  }
  return t.filter((x) => x.modeles.length > 0)
}

/** Page « prix » d'une niche. produit : [singulier, pluriel] ; releve : date ISO du relevé des prix. */
export function pagePrix(p: PrixNiche, produit: [string, string], slugProduit: string, tous: ModelePrix[], autres: ModeleBudget[], types: TypePrix[], paliers: PalierPrix[], mesures: MesurePrix[], releve: string | null): PagePrix {
  const [un, des] = produit
  const modeles = tous.filter((x) => x.note !== null && x.prix !== null).sort((a, b) => a.prix! - b.prix! || b.note! - a.note!)
  const prix = modeles.map((x) => x.prix!)
  const quand = jour(releve)
  const med = prix.length ? arrondi(mediane(prix)) : null
  const bas = modeles[0]
  const haut = modeles[modeles.length - 1]
  const lignes: LigneType[] = types.flatMap((t) => {
    const xs = t.modeles
      ? t.modeles.filter((x) => x.note !== null && x.prix !== null).sort((a, b) => a.prix! - b.prix! || b.note! - a.note!)
      : modeles.filter((x) => t.ids.has(x.id))
    return xs.length >= 2 ? [{ nom: t.nom, adresse: t.adresse, n: xs.length, min: xs[0]!, mediane: arrondi(mediane(xs.map((x) => x.prix!))), max: xs[xs.length - 1]! }] : []
  })
  const tranches = tranchesDe(modeles, paliers, mesures)
  const pm = autres.map((x) => x.prix).filter((v): v is number => v !== null)
  const marche = pm.length >= 10 ? { n: pm.length, mediane: arrondi(mediane(pm)), q1: arrondi(quantile(pm, 0.25)), q3: arrondi(quantile(pm, 0.75)) } : null
  const titreLong = `Prix d’un ${un} : combien faut-il compter ?`
  const titre = p.titre ?? (titreLong.length <= 60 ? titreLong : `Prix d’un ${un}`)
  const en = p.precision ? ` ${p.precision}` : ''

  const intro = bas && haut && med !== null
    ? `${quand ? `Au relevé du ${quand}, les` : 'Les'} ${modeles.length} ${des} notés par le site coûtent de ${euros(bas.prix!)} à ${euros(haut.prix!)}${en}. La moitié coûte moins de ${euros(med)} : c’est le prix médian.${marche ? ` Sur Amazon, la moitié des ${marche.n} autres modèles relevés coûte moins de ${euros(marche.mediane)}, sans note.` : ''}`
    : `Aucun ${un} noté n’a de prix relevé pour le moment.`

  const retenir: string[] = []
  if (med !== null && bas && haut) retenir.push(`Prix médian d’un ${un} noté${en} : ${euros(med)}, sur ${modeles.length} modèles de ${euros(bas.prix!)} à ${euros(haut.prix!)}.`)
  // Le type qui est la taille commune de la page redirait la 1re ligne : il reste dans le tableau seulement.
  for (const l of lignes.filter((x) => !p.precision?.endsWith(x.nom))) retenir.push(`${maj(l.nom)} : ${euros(l.min.prix!)} à ${euros(l.max.prix!)}, ${euros(l.mediane)} en prix médian (${l.n} modèles).`)
  if (marche) retenir.push(`Marché Amazon sans note : la moitié des ${marche.n} modèles relevés coûte entre ${euros(marche.q1)} et ${euros(marche.q3)}.`)

  const s: SectionB[] = []
  if (bas && haut && med !== null) {
    const moy = arrondi(prix.reduce((a, b) => a + b, 0) / prix.length)
    s.push({ h2: `Combien coûte un ${un} ?`, p: [`Entre ${euros(bas.prix!)} et ${euros(haut.prix!)}${en} pour les ${modeles.length} modèles notés par le site${quand ? `, au relevé du ${quand}` : ''}. Le moins cher est ${le(bas.nom)} (${noteFr(bas.note!)}/10), le plus cher ${le(haut.nom)} (${noteFr(haut.note!)}/10).`, `Le prix médian est de ${euros(med)} et le prix moyen de ${euros(moy)}. ${moy > med ? 'La moyenne passe au-dessus de la médiane : quelques modèles très chers la tirent vers le haut.' : 'La moyenne reste sous la médiane : quelques modèles très bon marché la tirent vers le bas.'}`] })
  }
  if (lignes.length && !p.titreTypes) s.push({ h2: `Quel prix pour chaque type de ${un} ?`, p: lignes.map((l) => `${maj(l.nom)} : de ${euros(l.min.prix!)} (${l.min.nom}) à ${euros(l.max.prix!)} (${l.max.nom}). Prix médian : ${euros(l.mediane)}, sur ${l.n} modèles notés.`) })
  // Comparaison entre tranches d'au moins 2 modèles : un modèle seul fait une « médiane » qui ne dit rien de sa tranche.
  const pleines = tranches.filter((t) => t.modeles.length >= 2)
  const gains: string[] = []
  for (let i = 1; i < pleines.length; i++) {
    const [a, b] = [pleines[i - 1]!, pleines[i]!]
    const diffs = mesures.flatMap((m, k) => (a.valeurs[k] && b.valeurs[k] && a.valeurs[k] !== b.valeurs[k] ? [`${m.titre} passe de ${a.valeurs[k]} à ${b.valeurs[k]}`] : []))
    if (diffs.length) gains.push(`De « ${a.label.toLowerCase()} » à « ${b.label.toLowerCase()} », ${diffs.join(', ')}.`)
  }
  if (gains.length) s.push({ h2: 'Que gagne-t-on en payant plus cher ?', p: [...gains, 'Valeurs médianes des modèles notés de chaque tranche, d’après leurs fiches officielles. Une tranche de deux ou trois modèles bouge vite : un seul modèle en promotion la change.'] })
  if (marche) s.push({ h2: `Pourquoi tant de ${des} à bas prix sur Amazon ?`, p: [`Sur ${marche.n} modèles vendus sur Amazon et relevés${quand ? ` le ${quand}` : ''}, la moitié coûte moins de ${euros(marche.mediane)}, un quart moins de ${euros(marche.q1)}. Ces modèles n’ont pas de note : le site note un modèle après avoir lu sa fiche officielle, et la plupart n’en ont pas.`, 'Le titre d’une annonce Amazon n’engage pas le fabricant : comparez ces modèles sur des chiffres publiés et normés, pas sur les mots du titre.'] })

  const faq: FaqB[] = []
  if (med !== null) faq.push({ q: `Quel est le prix moyen d’un ${un} ?`, r: `${euros(arrondi(prix.reduce((a, b) => a + b, 0) / prix.length))} en moyenne et ${euros(med)} en prix médian${en}, sur ${modeles.length} ${des} notés${quand ? ` au relevé du ${quand}` : ''}.` })
  for (const l of lignes) faq.push({ q: `Combien coûte un ${un} ${l.nom} ?`, r: `De ${euros(l.min.prix!)} à ${euros(l.max.prix!)} parmi les ${l.n} modèles notés, ${euros(l.mediane)} en prix médian. Le moins cher est ${le(l.min.nom)}.` })
  if (bas) faq.push({ q: `Quel est le ${un} noté le moins cher ?`, r: `${maj(le(bas.nom))}, à ${euros(bas.prix!)}${en}${bas.marchand ? ` ${bas.marchand === 'Amazon' ? 'sur Amazon' : `chez ${bas.marchand}`}` : ''}, noté ${noteFr(bas.note!)}/10.` })
  faq.push({ q: `Pourquoi le prix d’un ${un} change-t-il d’un jour à l’autre ?`, r: 'Les marchands changent leurs prix sans prévenir, surtout pendant les soldes et le Black Friday. Le site relève les prix chaque jour et date chaque relevé.' })

  const fusion = <T,>(calc: T[], main: T[] | undefined, k: (t: T) => string) => {
    // Espaces normalisées : une question rédigée avec une espace insécable avant « ? » remplace bien la question calculée.
    const cle = (t: T) => k(t).replace(/\s+/g, ' ')
    const vues = new Set((main ?? []).map(cle))
    return [...calc.filter((t) => !vues.has(cle(t))), ...(main ?? [])]
  }
  const description = p.description ?? (med !== null ? `Prix d’un ${un} : ${euros(med)} en prix médian, fourchettes par type, gains d’une tranche à l’autre et ${modeles.length} modèles notés rangés par prix.` : `Prix d’un ${un} : fourchettes par type et modèles notés rangés par prix.`)
  return {
    slug: p.slug ?? `prix-${slugProduit}`,
    requetes: p.requetes ?? [`prix ${un}`, `combien coûte un ${un}`],
    titre,
    description: description.length <= 160 ? description : `Prix d’un ${un} : fourchettes par type, prix médian et modèles notés rangés par prix.`,
    intro,
    retenir,
    types: lignes,
    mesures,
    tranches,
    modeles,
    marche,
    sections: fusion(s, p.sections, (t) => t.h2),
    faq: fusion(faq, p.faq, (t) => t.q),
    indexable: modeles.length >= MIN_PRIX,
    ...(p.titreTypes ? { titreTypes: p.titreTypes } : {}),
    ...(p.colonneTypes ? { colonneTypes: p.colonneTypes } : {}),
  }
}
