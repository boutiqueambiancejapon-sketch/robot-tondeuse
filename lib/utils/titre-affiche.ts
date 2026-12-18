import { h1Court } from '@/lib/gc/h1'

/**
 * Titre affiché dans la page (H1) d'un article.
 * Champ facultatif `h1` de l'en-tête MDX : un titre court (environ 30 signes) pour tenir
 * en 2 à 3 lignes à 390 px. Le `title` reste pour Google, l'onglet et les données structurées.
 */
export function titreAffiche(meta: { title: string; h1?: unknown }): string {
  // Règle du 18/12/2026 (lib/gc/h1.ts) : 55 signes au plus, dérivé du titre à défaut de `h1`, année du jour.
  return h1Court(meta.title, typeof meta.h1 === 'string' ? meta.h1 : null)
}
