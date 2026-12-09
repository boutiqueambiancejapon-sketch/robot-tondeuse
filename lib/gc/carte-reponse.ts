/**
 * lib/gc/carte-reponse.ts — carte réponse indexable des guides du gabarit C (règle du propriétaire du 08/12/2026) :
 * les guides de calcul et les pages qui répondent à une question courte ont une image 1200×630 avec la réponse en gros,
 * placée sous le H1, déclarée en ImageObject et dans le plan du site des images, et reprise en image de partage.
 * Frontmatter : `carteReponse: { question, reponse, detail }` (faits du guide, jamais inventés). Fonctions pures.
 */
import { readFileSync } from 'fs'
import path from 'path'

export type CarteReponse = { question: string; reponse: string; detail: string }

export const CARTE_REPONSE_TAILLE = { width: 1200, height: 630 } as const

/**
 * Deux formats, un seul dessin (propriétaire, 09/12) : large pour le partage et l'ordinateur, 5:4 pour l'iPhone, où la
 * carte large réduite à 358 px rendait la réponse trop grosse et mal coupée (« 5 à 7 sur » puis « 10 » seul).
 */
export type FormatCarte = 'large' | 'carre'
export const FORMATS_CARTE: Record<FormatCarte, { width: number; height: number; pad: number; mascotte: number; question: number; detail: number; pied: number; reponseMax: number }> = {
  large: { width: 1200, height: 630, pad: 60, mascotte: 190, question: 40, detail: 34, pied: 26, reponseMax: 150 },
  carre: { width: 1080, height: 864, pad: 72, mascotte: 230, question: 56, detail: 44, pied: 30, reponseMax: 124 },
}
/** Pas de mot seul en fin de texte : les deux derniers mots restent ensemble (« sur le ventre » et non « … le / ventre »). */
export const sansVeuve = (t: string) => t.replace(/ (\S+)$/, '\u00a0$1').replace(/ ([?!;:])/g, '\u00a0$1')

/** Écart entre la réponse et la mascotte, posées sur la même ligne. */
export const ECART_MASCOTTE = 36

const INSECABLE = '\u00a0'
const NOMBRE = /^[\d.,]+$/
const COURT = (m: string) => m.length <= 2 && !NOMBRE.test(m)

/**
 * Groupes insécables de la réponse : on ne coupe qu'entre un nombre et un mot d'au moins 3 lettres suivi d'un autre
 * nombre (« 5 à 7 | sur 10 »).
 * Toutes les autres espaces collent leurs voisins (« 5 à 7 », « sur 10 », « 2,66 m », « 6 ans »). Sans nombre, on coupe
 * partout sauf après un mot de 1 ou 2 lettres (« La main | ne passe | pas »).
 */
export function groupesReponse(reponse: string): string[] {
  const mots = reponse.trim().split(/\s+/)
  const chiffre = mots.some((m) => NOMBRE.test(m))
  const out: string[] = [mots[0]]
  for (let i = 1; i < mots.length; i++) {
    const a = mots[i - 1]
    const b = mots[i]
    const coupe = chiffre ? NOMBRE.test(a) && b.length >= 3 && !NOMBRE.test(b) && mots.slice(i + 1).some((m) => NOMBRE.test(m)) : !COURT(a)
    if (coupe) out.push(b)
    else out[out.length - 1] += `${INSECABLE}${b}`
  }
  return out
}

/** Largeur d'un texte en « em » pour la police grasse de la réponse (approximation par famille de signes). */
export function largeurEm(t: string): number {
  let w = 0
  for (const ch of t) w += /[\s\u00a0]/.test(ch) ? 0.26 : /[.,;:'’!il1]/.test(ch) ? 0.32 : /[mwMW]/.test(ch) ? 0.88 : /[A-Z]/.test(ch) ? 0.68 : 0.6
  return w
}

/**
 * Lignes et taille de la réponse pour une largeur donnée : une seule ligne si elle tient à 80 % de la taille maximale,
 * sinon deux lignes équilibrées coupées entre deux groupes. La taille s'adapte à la ligne la plus longue.
 */
export function miseEnPageReponse(reponse: string, largeur: number, max: number): { lignes: string[]; taille: number } {
  const g = groupesReponse(reponse)
  const une = g.join(' ')
  const t1 = Math.min(max, largeur / largeurEm(une))
  if (g.length === 1 || t1 >= max * 0.8) return { lignes: [une], taille: Math.floor(t1) }
  let mieux: { lignes: string[]; taille: number } = { lignes: [une], taille: Math.floor(t1) }
  for (let i = 1; i < g.length; i++) {
    const l = [g.slice(0, i).join(' '), g.slice(i).join(' ')]
    const t = Math.min(max, largeur / Math.max(...l.map(largeurEm)))
    if (t > mieux.taille) mieux = { lignes: l, taille: Math.floor(t) }
  }
  return mieux
}

/** Carte du frontmatter, ou null si un champ manque ou si la réponse est trop longue pour se lire en gros. */
export function carteReponseDe(x: unknown): CarteReponse | null {
  if (!x || typeof x !== 'object') return null
  const { question, reponse, detail } = x as Record<string, unknown>
  if (typeof question !== 'string' || typeof reponse !== 'string' || typeof detail !== 'string') return null
  if (!question.trim() || !reponse.trim() || reponse.length > 24 || question.length > 90 || detail.length > 140) return null
  return { question: question.trim(), reponse: reponse.trim(), detail: detail.trim() }
}

/** Adresse lisible de l'image : /img/reponse/<slug du guide>.png (large) ou <slug>-carre.png (iPhone). */
export const cheminCarteReponse = (slug: string, format: FormatCarte = 'large') => `/img/reponse/${slug}${format === 'carre' ? '-carre' : ''}.png`

/** Texte alternatif : la question puis la réponse et son détail. */
export const altCarteReponse = (c: CarteReponse) => `${c.question} ${c.reponse}, ${c.detail}`

/** Couleurs du thème du site (variables --c-* de niches/<site>/theme.css), pour l'image où le CSS n'est pas lu. */
export function paletteSite(site: string): (nom: string) => string {
  let css = ''
  try {
    css = readFileSync(path.join(process.cwd(), 'niches', site, 'theme.css'), 'utf8')
  } catch {
    css = ''
  }
  const vars = new Map([...css.matchAll(/--c-([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))/g)].map((m) => [m[1], m[2]]))
  const defaut: Record<string, string> = { nuit: '#1B1640', blanc: '#FFFFFF', mais: '#FFC53D', 'mais-clair': '#FFE29A', 'sur-nuit': '#CFCBEA', tomate: '#EE4436', menthe: '#17B897' }
  return (nom) => vars.get(nom) ?? defaut[nom] ?? '#000000'
}
