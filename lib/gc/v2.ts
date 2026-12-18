/**
 * lib/gc/v2.ts — boutique V2 du gabarit C (préversion validée par le propriétaire le 02/12/2026,
 * /var/www/toutou-maquettes/apercu/videoprojecteur-v2/) : clés des filtres, prix par enseigne avec l'heure du relevé,
 * recul pour 100 pouces, alternatives. Fonctions pures ; rien d'inventé : une valeur absente reste absente.
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import type { Enseigne } from '@/lib/offres-niche'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { enseignes } from './enseignes'
import { largeurDe } from './salon'
import type { AlternativeC } from './profil'
import { estNl } from '@/lib/i18n/langue'
import { formatDate } from '@/lib/intl-memo'

const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : '')

/** Offre affichée : enseigne, prix daté, heure du relevé (heure de Paris), livraison et stock si le flux les donne. */
export type OffreV2 = Enseigne & { heure: string | null }

const PARIS = { timeZone: 'Europe/Paris' } as const
/** « 13 h 00 » à partir d'un relevé ISO. */
export const heureFr = (iso: string) => (estNl() ? `${formatDate('nl-BE', { ...PARIS, hour: '2-digit', minute: '2-digit' }).format(new Date(iso)).replace(':', '.')} u` : formatDate('fr-FR', { ...PARIS, hour: 'numeric', minute: '2-digit' }).format(new Date(iso)).replace(':', ' h '))
/** Jour à Paris (AAAA-MM-JJ) d'un instant ISO. */
export const jourParis = (iso: string) => formatDate('en-CA', { ...PARIS, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso))
/** « 02/12 » (jour et mois) d'une date ISO. */
export const jourFr = (iso: string) => iso.slice(0, 10).split('-').reverse().slice(0, 2).join('/')

export function offresV2(f: FichesSite, p: ProduitCatalogue): OffreV2[] {
  return enseignes(p).map((e) => {
    const h = f.heures?.[e.marchand]
    const memeJour = h && e.date && h.slice(0, 10) === e.date.slice(0, 10)
    // Jour et heure à Paris tous les deux : le relevé de 23 h 09 UTC s'affiche « 15/12 à 0 h 09 », jamais « 14/12 à 0 h 09 ».
    return { ...e, ...(e.prix !== null && memeJour ? { date: jourParis(h), heure: heureFr(h) } : { heure: null }) }
  })
}
export const avecPrix = (o: OffreV2[]) => o.filter((x) => x.prix !== null)

/** « relevé le 02/12 à 13 h 00 » ; sans heure, la date seule. */
export const releveTxt = (o: Enseigne & { heure?: string | null }) => (o.date ? (estNl() ? `gecontroleerd op ${jourFr(o.date)}${o.heure ? ` om ${o.heure}` : ''}` : `relevé le ${jourFr(o.date)}${o.heure ? ` à ${o.heure}` : ''}`) : '')
export const CHEZ: Record<string, string> = { Amazon: 'chez Amazon', Fnac: 'à la Fnac', Cdiscount: 'chez Cdiscount', Navimow: 'chez Navimow' }
export const VOIR: Record<string, string> = { Amazon: 'Voir sur Amazon', Fnac: 'Voir à la Fnac', Cdiscount: 'Voir chez Cdiscount', Navimow: 'Voir chez Navimow' }
export const chez = (m: string) => (estNl() ? `bij ${m}` : CHEZ[m] ?? `chez ${m}`)
export const voir = (m: string) => (estNl() ? `Bekijk bij ${m}` : VOIR[m] ?? `Voir chez ${m}`)

/** « Meilleur prix » seulement si l'écart avec la 2e enseigne fait 1 € ou plus. */
export const plusBas = (o: OffreV2[]) => {
  const p = avecPrix(o)
  return p.length > 1 && (p[1].prix as number) - (p[0].prix as number) >= 1
}

// ── Clés des filtres (data-* des cartes) ─────────────────────────────────────────
export const BUDGETS: [string, string][] = [['b1', 'Moins de 800 €'], ['b2', '800 à 1 500 €'], ['b3', '1 500 à 2 000 €'], ['b4', 'Plus de 2 000 €']]
export const budget = (v: number | null) => (v === null ? '' : v < 800 ? 'b1' : v < 1500 ? 'b2' : v < 2000 ? 'b3' : 'b4')
export const TYPES: [string, string][] = [['cf', 'Courte focale, ultra comprise'], ['ust', 'Ultra courte focale'], ['salon', 'Longue focale (salon)'], ['pied', 'Sur pied orientable'], ['portable', 'Portable']]

export const estCf = (p: ProduitCatalogue) => tx(p, 'type').includes('courte focale')
export const est4k = (p: ProduitCatalogue) => (nb(p, 'definition_px') ?? 0) >= 3840
export function typesV2(p: ProduitCatalogue): string[] {
  const t = tx(p, 'type')
  return [estCf(p) && 'cf', t.includes('ultra') && 'ust', t.includes('longue') && 'salon', t.includes('pied') && 'pied', (t === 'portable' || Boolean(p.caracteristiques.batterie)) && 'portable'].filter(Boolean) as string[]
}
export const lumiereV2 = (p: ProduitCatalogue) => {
  const s = tx(p, 'source_lumiere')
  return s.includes('laser') ? 'laser' : s.includes('LED') ? 'led' : s.includes('lampe') ? 'lampe' : ''
}
export const lumsV2 = (p: ProduitCatalogue) => [['l2000', 2000], ['l3000', 3000]].filter(([, s]) => (nb(p, 'lumens') ?? 0) >= (s as number)).map(([k]) => k as string)
export const slugMarque = (m: string) => m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')

export const lumTxt = (p: ProduitCatalogue) => {
  const l = nb(p, 'lumens')
  return l ? `${l.toLocaleString('fr-FR')} lumens ${tx(p, 'lumens_norme')}`.trim() : 'lumens non publiés'
}
export const specsTxt = (p: ProduitCatalogue) => `${est4k(p) ? '4K' : '1080p'} · ${tx(p, 'source_lumiere') || 'source non publiée'} · ${lumTxt(p)}`

/** Recul pour 100 pouces (2,214 m de large) : plus court et plus long si zoom. */
export function recul100(p: ProduitCatalogue): [number, number] | null {
  const a = nb(p, 'ratio_min')
  if (!a) return null
  const w = largeurDe(100)
  return [w * a, w * (nb(p, 'ratio_max') ?? a)]
}
export const mOuCm = (v: number) => (v >= 1 ? `${v.toFixed(2).replace('.', ',')} m` : `${Math.round(v * 100)} cm`)
export function reculTxt(p: ProduitCatalogue) {
  const r = recul100(p)
  if (!r) return 'Recul non publié'
  return Math.abs(r[0] - r[1]) < 0.01 ? `100 pouces à ${mOuCm(r[0])} du mur` : `100 pouces entre ${mOuCm(r[0])} et ${mOuCm(r[1])} du mur`
}

/** Prix de référence d'un modèle : le meilleur prix daté, sinon null. */
// Prix seul : l'heure du relevé (offresV2) ne sert qu'à l'affichage, pas aux règles @prix appelées des milliers de fois.
export const prixV2 = (_f: FichesSite, p: ProduitCatalogue) => enseignes(p).find((e) => e.prix !== null)?.prix ?? null

/** Alternatives de la fiche : moins chères et bien notées, plus lumineuses ; même famille de recul (courte focale ou non). */
export function alternatives(f: FichesSite, x: ProduitA, A?: AlternativeC) {
  const prix = prixV2(f, x.p)
  const autres = produitsA(f).filter((y) => y.p.id !== x.p.id && prixV2(f, y.p) !== null && (A ? A.meme(y.p, x.p) : estCf(y.p) === estCf(x.p)))
  // Site sans barème (Quelle TV choisir au lancement) : les moins chers les plus proches en prix, sans condition de note.
  const sansNote = f.bareme.criteres.length === 0
  const moins = prix === null ? [] : sansNote
    ? autres.filter((y) => (prixV2(f, y.p) as number) < prix).sort((a, b) => (prixV2(f, b.p) as number) - (prixV2(f, a.p) as number)).slice(0, 3)
    : autres.filter((y) => (prixV2(f, y.p) as number) < prix && (y.note.note ?? 0) >= 6).sort((a, b) => (b.note.note ?? 0) - (a.note.note ?? 0)).slice(0, 3)
  if (A) return { prix, moins, plus: A.liste(f, x, autres) }
  const plus = autres.filter((y) => (nb(y.p, 'lumens') ?? 0) > (nb(x.p, 'lumens') ?? 0)).sort((a, b) => (prixV2(f, a.p) as number) - (prixV2(f, b.p) as number)).slice(0, 3)
  return { prix, moins, plus }
}
export const ecart = (a: number, b: number) => euros(Math.round((a - b) * 100) / 100)
