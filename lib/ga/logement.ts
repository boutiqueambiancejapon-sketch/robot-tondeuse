/**
 * lib/ga/logement.ts — « mon logement » du gabarit A : chaque réponse est une règle publique sur une caractéristique
 * publiée (niches/<site>/gabarit-a.ts). Fonctions pures, utilisées côté serveur et dans le navigateur.
 * Verdict : « convient » si toutes les règles sont tenues sur des valeurs publiées ; « limite » si une valeur manque ;
 * « non » si une règle n'est pas tenue. Rien n'est deviné.
 */
import type { QuestionLogement, ReponseLogement } from './types'

export type Verdict = 'convient' | 'limite' | 'non'
export type Choix = Record<string, string>
export type Valeurs = Record<string, number | null>

export function verdictReponse(r: ReponseLogement, v: Valeurs): Verdict {
  if (!r.champ) return 'convient'
  const x = v[r.champ]
  if (x === null || x === undefined) return 'limite'
  if (r.min !== undefined && x < r.min) return 'non'
  if (r.max !== undefined && x > r.max) return 'non'
  return 'convient'
}

export function reponsesChoisies(questions: QuestionLogement[], choix: Choix): ReponseLogement[] {
  return questions.flatMap((q) => q.reponses.filter((r) => r.id === choix[q.id]))
}

export function verdict(questions: QuestionLogement[], choix: Choix, v: Valeurs): Verdict {
  const verdicts = reponsesChoisies(questions, choix).map((r) => verdictReponse(r, v))
  if (verdicts.includes('non')) return 'non'
  return verdicts.includes('limite') ? 'limite' : 'convient'
}

/** Choix par défaut : la première réponse de chaque question (celle qui n'exclut rien). */
export const choixParDefaut = (questions: QuestionLogement[]): Choix => Object.fromEntries(questions.map((q) => [q.id, q.reponses[0]?.id ?? '']))

/** Lecture prudente du choix gardé dans le navigateur : seules les réponses qui existent sont reprises. */
export function choixValide(questions: QuestionLogement[], brut: unknown): Choix {
  const base = choixParDefaut(questions)
  if (!brut || typeof brut !== 'object') return base
  for (const q of questions) {
    const r = (brut as Record<string, unknown>)[q.id]
    if (typeof r === 'string' && q.reponses.some((x) => x.id === r)) base[q.id] = r
  }
  return base
}

export const CLE_LOGEMENT = 'ga-logement'
