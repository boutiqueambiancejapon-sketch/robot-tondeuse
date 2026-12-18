/**
 * lib/gc/h1.ts — H1 court des articles, guides et duels du gabarit C (retour du propriétaire, 18/12/2026).
 * Le H1 est distinct du titre Google (`title`, métas d'Inès inchangées) : champ `h1` du frontmatter, sinon dérivé du
 * titre (partie avant les deux-points, « A vs B » devient « A ou B ? »). Année écrite en dur remplacée par l'année du
 * jour au rendu (règle des années automatiques). Test tests/unit/gc-h1.test.ts : aucun H1 au-delà de H1_MAX, toutes niches.
 */
import { currentYear } from '@/lib/utils/year'

export const H1_MAX = 55

/** Années 2023 à 2039 écrites seules (pas dans un nombre ni une référence produit). */
const ANNEE = /(?<![\d\w-])20(2[3-9]|3\d)(?![\d\w-])/g

export const anneeDuJour = (s: string, annee = currentYear()) => s.replace(ANNEE, String(annee))

/** « A vs B » (tout le texte) devient « A ou B ? ». */
function duel(s: string): string {
  const m = s.match(/^(.+?)\s+(?:vs\.?|versus|contre)\s+(.+?)\s*\??$/i)
  return m ? `${m[1]} ou ${m[2]} ?` : s
}

/** Partie avant le premier « : » (titre de rubrique), en gardant la question entière si elle vient d'abord. */
function avantDeuxPoints(s: string): string {
  const q = s.search(/\s\?/)
  const dp = s.search(/\s?:\s/)
  if (q > 0 && (dp < 0 || q < dp)) return `${s.slice(0, q)} ?`
  return dp > 0 ? s.slice(0, dp) : s
}

/** H1 affiché : `h1` du frontmatter s'il existe, sinon dérivé du titre. */
export function h1Court(title: string, h1?: string | null, annee = currentYear()): string {
  if (h1 && h1.trim()) return anneeDuJour(h1.trim(), annee)
  const t = title.trim()
  if (t.length <= H1_MAX && !/\s(?:vs\.?|versus)\s/i.test(t)) return anneeDuJour(t, annee)
  return anneeDuJour(duel(avantDeuxPoints(t).trim()), annee)
}
