// Paliers de prix naturels d'une niche (propriétaire, 06/12/2026 : « tous les paliers naturels, 100, 200, 300, 500, 800,
// 1 000, 1 500, 2 000 € »). Partagé par le site (lib/budgets.ts) et par le générateur d'intentions (intentions.mjs).

/** Échelle commune : une niche ne garde que les paliers où ses prix tombent. */
export const PALIERS_NATURELS = [100, 200, 300, 500, 800, 1000, 1500, 2000, 3000, 5000]

/**
 * Paliers d'une niche. prixNotes : prix du jour des modèles notés ; prixTous : tous les prix (notés et Amazon sans note).
 * Un palier est gardé s'il contient au moins un modèle et s'il change la liste par rapport au palier précédent.
 * On s'arrête au premier palier qui contient tous les modèles notés ; ce palier-là n'est pas gardé, car il répète le
 * classement général.
 */
export function paliersNaturels(prixNotes, prixTous) {
  const tous = prixTous.filter((p) => typeof p === 'number')
  const notes = prixNotes.filter((p) => typeof p === 'number')
  if (!tous.length) return []
  const plafond = notes.length ? Math.max(...notes) : Math.max(...tous)
  const out = []
  let avant = -1
  for (const max of PALIERS_NATURELS) {
    const n = tous.filter((p) => p < max).length
    if (notes.length && notes.every((p) => p < max)) break
    if (n > 0 && n !== avant) out.push(max)
    avant = n
    if (max > plafond) break
  }
  return out
}
