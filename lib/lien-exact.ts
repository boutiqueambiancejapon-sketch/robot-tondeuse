/**
 * Vrai si le texte contient un lien exact vers /<slug>.
 * « /avis-mammotion-yuka-mini-2 » ne compte pas pour « /avis-mammotion-yuka » (bug du 03/12/2026 : l'avis Yuka
 * manquait au bloc « autres robots qui ont une fiche » du classement général).
 */
export function citeDans(contenu: string, slug: string): boolean {
  const s = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`/${s}(?![a-z0-9-])`).test(contenu)
}
