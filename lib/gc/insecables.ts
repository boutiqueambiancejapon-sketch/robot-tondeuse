/**
 * Espaces insécables à l'affichage (09/12/2026) : « 4 297 € » se coupait en fin de ligne à 390 px, et un nombre restait
 * seul en fin de ligne de titre (« Quel matelas choisir ? 5 » / « questions avant d'acheter »). Le texte source garde
 * des espaces normales ; on soude ici les milliers (espace fine insécable), le nombre au mot qui le suit et les groupes
 * « 60 à 90 », « 4 sur 10 », « 160 × 200 » (espace insécable). Le « ? » ou le « ! » d'une question reste collé
 * au dernier mot (10/12/2026 : « Quel lit cabane choisir pour un enfant / ? » à 390 px).
 */
import { Children, isValidElement, type ReactNode } from 'react'

export function insecables(t: string): string {
  return t
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
    .replace(/(\d) (×|à|sur|x) (?=\d)/g, '$1 $2 ')
    .replace(/(\d) (?=[\p{L}€%°/])/gu, '$1 ')
    .replace(/ (?=[?!:;](\s|$))/g, ' ')
}

/** Même règle sur les enfants texte d'un titre (MDX, composants) ; les éléments imbriqués sont laissés tels quels. */
export function insecablesNoeud(n: ReactNode): ReactNode {
  if (typeof n === 'string') return insecables(n)
  if (Array.isArray(n)) return Children.map(n, (c) => (isValidElement(c) ? c : insecablesNoeud(c)))
  return n
}
