/** Ajustement des titres et descriptions à une fourchette de signes (niches/tv-be/metas.ts). Fonctions pures, sans import. */
export const TITRE: [number, number] = [60, 70]
export const DESCRIPTION: [number, number] = [150, 160]

/** Première forme dans la fourchette ; sinon la même complétée d'une fin, ou raccourcie d'un morceau entre crochets. */
export function ajuste(formes: string[], [min, max]: [number, number], fins: string[]): string {
  const essais: string[] = []
  for (const f of formes) {
    // « [morceau] » : facultatif, retiré si la forme est trop longue.
    const pleine = f.replace(/\[|\]/g, '')
    const courte = f.replace(/\s?\[[^\]]*\]/g, '')
    for (const v of [pleine, courte]) essais.push(v, ...fins.map((x) => v + x))
  }
  const bon = essais.find((t) => t.length >= min && t.length <= max)
  if (bon) return bon
  const ecart = (t: string) => (t.length < min ? min - t.length : t.length > max ? t.length - max : 0)
  return [...essais].sort((a, b) => ecart(a) - ecart(b))[0]
}

