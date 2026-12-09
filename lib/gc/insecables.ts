/**
 * Espaces insécables à l'affichage (09/12/2026) : « 4 297 € » se coupait en fin de ligne à 390 px. Le texte source garde
 * des espaces normales ; on soude ici les milliers (espace fine insécable) et le nombre à son unité (espace insécable).
 */
const UNITES = '€|%|cm|mm|kg|m|nuits?|ans?|mois|jours?|signes|modèles?'

export function insecables(t: string): string {
  return t
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
    .replace(new RegExp(`(\\d) (?=(?:${UNITES})(?![\\p{L}]))`, 'gu'), '$1 ')
}
