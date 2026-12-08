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

/** Carte du frontmatter, ou null si un champ manque ou si la réponse est trop longue pour se lire en gros. */
export function carteReponseDe(x: unknown): CarteReponse | null {
  if (!x || typeof x !== 'object') return null
  const { question, reponse, detail } = x as Record<string, unknown>
  if (typeof question !== 'string' || typeof reponse !== 'string' || typeof detail !== 'string') return null
  if (!question.trim() || !reponse.trim() || reponse.length > 24 || question.length > 90 || detail.length > 140) return null
  return { question: question.trim(), reponse: reponse.trim(), detail: detail.trim() }
}

/** Adresse lisible de l'image : /img/reponse/<slug du guide>.png */
export const cheminCarteReponse = (slug: string) => `/img/reponse/${slug}.png`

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
