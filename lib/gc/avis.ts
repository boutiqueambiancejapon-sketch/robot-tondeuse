/**
 * lib/gc/avis.ts — fiche « page avis » du gabarit C (propriétaire, 07/12/2026) : style boutique, loin des sites MFA.
 * Tout part des chiffres publiés (catalogue daté) comparés aux autres modèles du site et au prix du jour :
 *   - pastilles des points clés, points forts et défauts (rang du modèle parmi ceux qui publient la valeur) ;
 *   - réponse à « Faut-il acheter le … ? » (note, rang, écart de prix avec un modèle mieux noté) ;
 *   - tests publiés par la presse (niches/<site>/presse.json : média, lien, date, une phrase) ; jamais « notre test ».
 * Mots interdits sur la fiche (propriétaire, 07/12) : « verdict », « test chiffré », « analyse », « méthodologie »,
 * « en chiffres », « décryptage », « passé au crible », « sous la loupe » ; le mot « test » n'apparaît que dans la section
 * presse. Contrôle : tests/unit/fiche-avis.test.tsx et scripts/usine/pages-check.mjs (« copy-methode »).
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, noteFr } from '@/lib/ga/format'
import type { FichesSite, TestPresse } from '@/niches/types'
import { est4k, prixV2 } from './v2'
import { profilC, rangC } from './profil'
import { insecables } from './insecables'
import { estNl } from '@/lib/i18n/langue'

const nf = (n: number, d = 0) => n.toLocaleString('fr-FR', { maximumFractionDigits: d })
const VOYELLE = /^[aeiouyàâäéèêëîïôöûüœ]/i

/** Article élidé devant un nom propre : « le XGIMI … », « l’Epson … ». */
export const le = (nom: string) => (VOYELLE.test(nom) ? `l’${nom}` : `le ${nom}`)
export const Le = (nom: string) => (VOYELLE.test(nom) ? `L’${nom}` : `Le ${nom}`)
export const du = (nom: string) => (VOYELLE.test(nom) ? `de l’${nom}` : `du ${nom}`)
export const au = (nom: string) => (VOYELLE.test(nom) ? `à l’${nom}` : `au ${nom}`)

/** Phrases propres à chaque critère chiffré : sens (haut = plus c'est grand, mieux c'est), valeur lisible, rang. */
type Regle = {
  champ: string
  sens: 'haut' | 'bas'
  val: (x: ProduitA, v: number) => string
  premier: string
  rang: (r: number) => string
  dernier: string
  /** Phrase de défaut quand le modèle est dans le dernier quart. */
  defaut: (v: string) => string
}

const REGLES: Regle[] = [
  {
    champ: 'lumens',
    sens: 'haut',
    val: (x, v) => `${nf(v)} lumens ${x.p.caracteristiques.lumens_norme ?? ''}`.trim(),
    premier: 'le plus lumineux',
    rang: (r) => `${r}e plus lumineux`,
    dernier: 'le moins lumineux',
    defaut: (v) => `${v} seulement : il lui faut une pièce sombre pour une grande image`,
  },
  {
    champ: 'latence_ms',
    sens: 'bas',
    val: (_x, v) => `${nf(v, 1)} ms en jeu`,
    premier: 'la latence la plus courte',
    rang: (r) => `${r}e latence la plus courte`,
    dernier: 'la latence la plus longue',
    defaut: (v) => `${v} : les jeux de tir et de course se ressentent`,
  },
  {
    champ: 'son_w',
    sens: 'haut',
    val: (_x, v) => `${nf(v)} W de haut-parleurs`,
    premier: 'le son le plus puissant',
    rang: (r) => `${r}e son le plus puissant`,
    dernier: 'le son le plus faible',
    defaut: (v) => `${v} : prévoyez une barre de son pour les films`,
  },
  {
    champ: 'bruit_db',
    sens: 'bas',
    val: (_x, v) => `${nf(v)} dB annoncés`,
    premier: 'le plus discret',
    rang: (r) => `${r}e plus discret`,
    dernier: 'le plus bruyant',
    defaut: (v) => `${v} : le ventilateur s’entend dans les scènes calmes`,
  },
]

const num = (x: ProduitA, champ: string) => {
  const v = x.p.caracteristiques[champ]
  return typeof v === 'number' ? v : null
}

/** Rang (1 = le meilleur) du modèle sur un champ, parmi les modèles du site qui publient la valeur. */
function rangSur(f: FichesSite, x: ProduitA, champ: string, sens: 'haut' | 'bas', valeur?: (y: ProduitA) => number | null) {
  const lire = valeur ?? ((y: ProduitA) => num(y, champ))
  const v = lire(x)
  if (v === null) return null
  const vals = produitsA(f).map(lire).filter((y): y is number => y !== null)
  const meilleurs = vals.filter((y) => (sens === 'haut' ? y > v : y < v)).length
  const pires = vals.filter((y) => (sens === 'haut' ? y < v : y > v)).length
  return { v, r: meilleurs + 1, n: vals.length, dernier: pires === 0 }
}

export type Points = { forts: string[]; defauts: string[] }

/** Points forts et défauts, chacun appuyé sur un chiffre publié et sur son rang parmi les modèles du site. */
export function pointsC(f: FichesSite, x: ProduitA): Points {
  const P = profilC()
  if (P.points) return P.points(f, x)
  const forts: { t: string; poids: number }[] = []
  const defauts: { t: string; poids: number }[] = []
  const quart = (n: number) => Math.max(1, Math.round(n / 4))
  for (const g of REGLES) {
    const k = rangSur(f, x, g.champ, g.sens)
    if (!k || k.n < 4) continue
    const v = g.val(x, k.v)
    if (k.r <= quart(k.n)) forts.push({ t: `${v}, ${k.r === 1 ? g.premier : g.rang(k.r)} des ${k.n} modèles du site qui le publient`, poids: k.r / k.n })
    else if (k.dernier || k.r > k.n - quart(k.n)) defauts.push({ t: `${g.defaut(v)} (${k.dernier ? g.dernier : `${k.r}e sur ${k.n}`})`, poids: 1 - k.r / k.n })
  }
  const c = x.p.caracteristiques
  if (est4k(x.p)) forts.push({ t: `Image 4K (${String(c.definition ?? '3 840 × 2 160')})`, poids: 0.3 })
  const type = String(c.type ?? '')
  if (c.zoom_optique === 'oui') forts.push({ t: 'Zoom optique : on règle la taille de l’image sans déplacer le projecteur', poids: 0.4 })
  else if (c.zoom_optique === 'non' && type.includes('longue focale')) defauts.push({ t: 'Pas de zoom optique : la taille de l’image se règle en avançant ou en reculant le projecteur', poids: 0.4 })
  if (typeof c.batterie === 'string' && c.batterie) forts.push({ t: `Batterie intégrée (${c.batterie})`, poids: 0.35 })
  if (typeof c.latence_ms !== 'number') defauts.push({ t: `${x.p.marque} ne publie pas la latence : rien ne garantit les jeux rapides`, poids: 0.3 })
  if (typeof c.lumens !== 'number') defauts.push({ t: typeof c.lumens_sans_norme === 'number' ? `${nf(c.lumens_sans_norme)} lumens annoncés sans norme de mesure : difficile à comparer` : 'Luminosité non publiée', poids: 0.5 })

  // Prix : comparé à tous les modèles du site qui ont un prix du jour.
  const kp = rangSur(f, x, 'prix_eur', 'bas', (y) => prixV2(f, y.p))
  if (kp && kp.n >= 4) {
    if (kp.r <= quart(kp.n)) forts.push({ t: `${euros(kp.v)}, ${kp.r === 1 ? 'le moins cher' : `${kp.r}e moins cher`} des ${kp.n} modèles du site`, poids: kp.r / kp.n })
    else if (kp.r > kp.n - quart(kp.n)) defauts.push({ t: `${euros(kp.v)} : ${kp.dernier ? 'le plus cher' : `${kp.n - kp.r + 1}e plus cher`} des ${kp.n} modèles du site`, poids: 1 - kp.r / kp.n })
  }
  const tri = (l: { t: string; poids: number }[]) => [...l].sort((a, b) => a.poids - b.poids).map((y) => y.t)
  return { forts: tri(forts).slice(0, 4), defauts: tri(defauts).slice(0, 3) }
}

/** Groupes insécables d'une phrase de fiche : « 60 à 90 kg », « 160 × 200 », « 5 à 7 sur 10 », « 1 407 € » restent sur une ligne. */
export const insecable = (t: string) => insecables(t)

/** Pastilles du haut de fiche : 5 points clés au plus, tous publiés. */
export function pastillesC(x: ProduitA): string[] {
  const P = profilC()
  if (P.pastilles) return P.pastilles(x)
  const c = x.p.caracteristiques
  const out: string[] = []
  if (typeof c.definition_px === 'number') out.push(est4k(x.p) ? '4K' : c.definition_px >= 1920 ? 'Full HD 1080p' : `${c.definition_px} px de large`)
  if (typeof c.source_lumiere === 'string') out.push(c.source_lumiere.charAt(0).toUpperCase() + c.source_lumiere.slice(1))
  if (typeof c.lumens === 'number') out.push(`${nf(c.lumens)} lumens ${c.lumens_norme ?? ''}`.trim())
  if (typeof c.latence_ms === 'number' && c.latence_ms <= 20) out.push(`${nf(c.latence_ms, 1)} ms en jeu`)
  if (typeof c.batterie === 'string' && c.batterie) out.push('Batterie')
  if (typeof c.systeme === 'string' && c.systeme) out.push(c.systeme)
  return out.slice(0, 5)
}

/** Ligne sous le H1 : « D’après la fiche XGIMI et 4 tests de la presse ». */
export function sourceLigneC(x: ProduitA, presse: TestPresse[]): string | null {
  // Sources tirées des flux des marchands (Quelle TV choisir) : on le dit, jamais « la fiche <marque> ».
  const flux = x.p.sources.length > 0 && x.p.sources.every((s) => s.marchand || /flux|feed/i.test(s.label))
  if (estNl()) return flux ? `Volgens de productfiches van ${x.p.sources.map((s) => s.label.replace(/^Productfiche\s+|\s*\(Awin.*$/gi, '')).join(' en ')}` : x.p.sources.length ? `Volgens de fiche van ${x.p.marque}` : null
  const fiche = !x.p.sources.length ? null : flux ? `les fiches ${x.p.sources.map((s) => s.label.replace(/^Fiche\s+|\s*\(flux.*$/gi, '')).join(' et ')}` : `la fiche ${x.p.marque}`
  const tests = presse.length ? `${presse.length} test${presse.length > 1 ? 's' : ''} de la presse` : null
  if (fiche && tests) return `D’après ${fiche} et ${tests}`
  if (fiche || tests) return `D’après ${fiche ?? tests}`
  return null
}

/** Tests publiés par la presse pour ce modèle (3 à 5), du plus récent au plus ancien. */
export const presseC = (f: FichesSite, x: ProduitA): TestPresse[] =>
  [...(f.presse?.[x.p.id] ?? [])].sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? ''))).slice(0, 5)

/** Date de publication lisible (« 12/03/2025 » ou « mars 2025 »). */
export const datePresse = (d: string | null) => {
  if (!d) return null
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return dateFr(d)
  const [a, m] = d.split('-')
  return m ? `${new Date(Number(a), Number(m) - 1, 1).toLocaleDateString('fr-FR', { month: 'long' })} ${a}` : a
}

/** Ce que x apporte de plus que y, d'après les fiches : règles du profil, sinon les points forts que y n'a pas. */
export function ecartC(f: FichesSite, x: ProduitA, y: ProduitA): string[] {
  const P = profilC()
  if (P.ecart) return P.ecart(f, x, y)
  const autres = new Set(pointsC(f, y).forts.map((t) => t.split(',')[0]))
  return pointsC(f, x).forts.map((t) => t.split(',')[0]).filter((t) => !autres.has(t) && !/€/.test(t))
}

export type Achat = { intro: string; comparaison: string | null }

/** « Faut-il acheter le … ? » : note et rang, puis le prix face au modèle mieux noté et moins cher, s'il existe. */
export function fautAcheterC(f: FichesSite, x: ProduitA): Achat {
  const A = profilC().achat
  if (A) return A(f, x)
  const prix = prixV2(f, x.p)
  const r = rangC(f, x, produitsA(f))
  const notes = r.pairs
  const intro =
    x.note.note !== null
      ? `${Le(x.nom)} est noté ${noteFr(x.note.note)}/10 sur le site${r.rang ? `, ${r.rang === 1 ? '1er' : `${r.rang}e`} des ${r.n} ${r.nom}` : ''}${prix !== null ? `, pour ${euros(prix)} au prix du jour` : ''}.`
      : `${Le(x.nom)} n’a pas de note : ${x.p.sources.length && x.p.sources.every((s) => /catalogue/i.test(s.label)) ? 'le site n’a pas encore lu sa fiche produit, seulement la page catalogue du marchand' : `${x.p.marque} publie trop peu de chiffres pour le comparer aux autres`}.${prix !== null ? ` Il coûte ${euros(prix)} au prix du jour.` : ''}`
  if (prix === null || x.note.note === null) return { intro, comparaison: null }
  const mieux = notes
    .filter((y) => y.p.id !== x.p.id && (y.note.note as number) >= (x.note.note as number))
    .map((y) => ({ y, p: prixV2(f, y.p) }))
    .filter((z): z is { y: ProduitA; p: number } => z.p !== null && z.p < prix - 50)
    .sort((a, b) => a.p - b.p)[0]
  if (mieux) {
    const ecart = euros(Math.round(prix - mieux.p))
    const plus = ecartC(f, x, mieux.y)
    const debut = `Le moins cher des modèles aussi bien notés, ${le(mieux.y.nom)} (${noteFr(mieux.y.note.note as number)}/10), coûte ${ecart} de moins.`
    return {
      intro,
      comparaison: plus.length
        ? `${debut} Pour cet écart, ${le(x.nom)} apporte d’après les fiches : ${plus.slice(0, 3).join(', ')}. Sans ce besoin, le moins cher suffit.`
        : `${debut} Les fiches ne montrent rien de plus pour ce prix : le moins cher, aussi bien noté, est le meilleur choix.`,
    }
  }
  return { intro, comparaison: `Aucun modèle aussi bien noté ne coûte moins cher sur le site : à ce prix, c’est le meilleur rapport entre la note et le prix.` }
}
