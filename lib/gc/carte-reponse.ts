/**
 * lib/gc/carte-reponse.ts — carte réponse indexable des guides du gabarit C (règle du propriétaire du 08/12/2026) :
 * les guides de calcul et les pages qui répondent à une question courte ont une image 1200×630 avec la réponse en gros,
 * placée sous le H1, déclarée en ImageObject et dans le plan du site des images, et reprise en image de partage.
 * Frontmatter : `carteReponse: { question, reponse, detail }` (faits du guide, jamais inventés). Fonctions pures.
 */
import { readFileSync } from 'fs'
import path from 'path'

/**
 * Retour du propriétaire (09/12/2026, carte « bébé ») : la réponse est une phrase courte lisible en grand (« Un matelas
 * ferme, à la taille exacte du lit »), pas un mot seul ; une ligne de détail ; la source en petite mention (« Recommandation
 * HAS »), jamais de référence entre parenthèses ; la mascotte occupe un tiers de la carte dans une pose liée au sujet.
 */
export type CarteReponse = { question: string; reponse: string; detail: string; source?: string; pose?: string }

export const CARTE_REPONSE_TAILLE = { width: 1200, height: 630 } as const

/**
 * Deux formats, un seul dessin (propriétaire, 09/12) : large pour le partage et l'ordinateur, 5:4 pour l'iPhone, où la
 * carte large réduite à 358 px rendait la réponse trop grosse et mal coupée (« 5 à 7 sur » puis « 10 » seul).
 */
export type FormatCarte = 'large' | 'carre'
export const FORMATS_CARTE: Record<FormatCarte, { width: number; height: number; pad: number; mascotte: number; question: number; detail: number; pied: number; reponseMax: number; reponseMin: number }> = {
  large: { width: 1200, height: 630, pad: 52, mascotte: 420, question: 32, detail: 28, pied: 22, reponseMax: 74, reponseMin: 44 },
  carre: { width: 1080, height: 864, pad: 60, mascotte: 400, question: 42, detail: 34, pied: 26, reponseMax: 88, reponseMin: 56 },
}
/** Pas de mot seul en fin de texte : les deux derniers mots restent ensemble (« sur le ventre » et non « … le / ventre »). */
export const sansVeuve = (t: string) => t.replace(/(\d) (?=\S)/g, '$1\u00a0').replace(/ (\S+)$/, '\u00a0$1').replace(/ ([?!;:])/g, '\u00a0$1')

const INSECABLE = '\u00a0'
const NOMBRE = /^[\d.,]+$/
const COURT = (m: string) => m.length <= 2 && !NOMBRE.test(m)
/** Largeur d'un texte en « em » pour la police grasse de la réponse (approximation par famille de signes). */
export function largeurEm(t: string): number {
  let w = 0
  for (const ch of t) w += /[\s\u00a0]/.test(ch) ? 0.26 : /[.,;:'’!il1]/.test(ch) ? 0.32 : /[mwMW]/.test(ch) ? 0.88 : /[A-Z]/.test(ch) ? 0.68 : 0.6
  return w
}

/** Longueurs maximales : réponse lisible en grand sur 3 lignes, détail sur 2 lignes au plus, source en mention courte. */
export const LIMITES_CARTE = { question: 90, reponse: 60, detail: 110, source: 40 } as const

/** Carte du frontmatter, ou null si un champ manque, si un texte est trop long ou porte une référence entre parenthèses. */
export function carteReponseDe(x: unknown): CarteReponse | null {
  if (!x || typeof x !== 'object') return null
  const { question, reponse, detail, source, pose } = x as Record<string, unknown>
  if (typeof question !== 'string' || typeof reponse !== 'string' || typeof detail !== 'string') return null
  const L = LIMITES_CARTE
  if (!question.trim() || !reponse.trim() || reponse.length > L.reponse || question.length > L.question || detail.length > L.detail) return null
  if (source !== undefined && (typeof source !== 'string' || source.length > L.source)) return null
  return { question: question.trim(), reponse: reponse.trim(), detail: detail.trim(), ...(typeof source === 'string' && source.trim() ? { source: source.trim() } : {}), ...(typeof pose === 'string' && pose ? { pose } : {}) }
}

/** Défauts de rédaction d'une carte (contrôle des sources) : référence entre parenthèses, réponse d'un seul mot. */
export function defautsCarte(c: CarteReponse): string[] {
  const d: string[] = []
  for (const [k, v] of [['reponse', c.reponse], ['detail', c.detail]] as const) if (/\([^)]*\d{4}[^)]*\)/.test(v)) d.push(`${k} : référence entre parenthèses (mettre la source dans « source »)`)
  if (!/\s/.test(c.reponse.trim())) d.push('reponse : un mot seul ne répond pas, écrire une phrase courte')
  return d
}

/** Unité ou petit mot qui suit un nombre (« 6 ans », « 60 cm », « 7 sur 10 », « 100 nuits ») ; « 10 pour » se coupe. */
const UNITE = (b: string) => { const m = b.replace(/[,.;:!?»]+$/, ''); return m.length <= 3 || /^(nuits?|mois|pouces?|euros?|kilos?|ans?)$/.test(m) }
const COLLE_SUIVANT = (a: string, b: string) => (NOMBRE.test(a) && UNITE(b)) || COURT(a) || (a.replace(/[,.]$/, '').length <= 3 && NOMBRE.test(b)) || /^[«]$/.test(a) || /^[»?!:;]$/.test(b)

/** Groupes d'une phrase de réponse : un nombre reste avec son unité, un petit mot avec le suivant (« à la », « sur 10 »). */
export function groupesPhrase(t: string): string[] {
  const mots = t.trim().split(/\s+/)
  const out = [mots[0]]
  for (let i = 1; i < mots.length; i++) {
    if (COLLE_SUIVANT(mots[i - 1], mots[i])) out[out.length - 1] += `${INSECABLE}${mots[i]}`
    else out.push(mots[i])
  }
  return out
}

/**
 * Lignes et taille d'une phrase en gros : la plus grande taille (≤ max) pour laquelle la coupe au mot tient en `lignesMax`
 * lignes dans `largeur`. `em` corrige la largeur de la police (sérif de titre un peu plus large que la grotesque).
 */
export function phraseEnGros(t: string, largeur: number, max: number, min: number, lignesMax = 3, em = 1): { lignes: string[]; taille: number } {
  const g = groupesPhrase(t)
  const coupe = (taille: number) => {
    const lignes: string[] = []
    for (const m of g) {
      const der = lignes[lignes.length - 1]
      if (der !== undefined && largeurEm(`${der} ${m}`) * em * taille <= largeur) lignes[lignes.length - 1] = `${der} ${m}`
      else lignes.push(m)
    }
    return lignes
  }
  for (let taille = max; taille >= min; taille -= 2) {
    const l = coupe(taille)
    if (l.length <= lignesMax && l.every((x) => largeurEm(x) * em * taille <= largeur)) return { lignes: l, taille }
  }
  return { lignes: coupe(min), taille: min }
}

/** Adresse lisible de l'image : /img/reponse/<slug du guide>.png (large) ou <slug>-carre.png (iPhone). */
export const cheminCarteReponse = (slug: string, format: FormatCarte = 'large') => `/img/reponse/${slug}${format === 'carre' ? '-carre' : ''}.png`

/** Texte alternatif : la question puis la réponse et son détail. */
export const altCarteReponse = (c: CarteReponse) => `${c.question} ${c.reponse}. ${majuscule(c.detail).replace(/\.$/, '')}.${c.source ? ` ${c.source}.` : ''}`
const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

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
