/** Ajustement des titres et descriptions à une fourchette de signes (niches/tv-be/metas.ts, lib/gc/metas-auto.ts). Fonctions pures, sans import. */
export const TITRE: [number, number] = [60, 70]
export const DESCRIPTION: [number, number] = [150, 160]

/**
 * Variantes d'une forme : « [morceau] » est facultatif. D'abord la forme pleine, puis un morceau retiré, puis deux, etc.
 * (6 morceaux au plus par forme : 64 variantes).
 */
function variantes(f: string): string[] {
  const morceaux = [...f.matchAll(/\[[^\]]*\]/g)].map((m) => m[0])
  const n = Math.min(morceaux.length, 6)
  const masques = [...Array(1 << n).keys()].sort((a, b) => bits(a) - bits(b))
  return masques.map((m) => {
    let i = -1
    return f
      .replace(/\[[^\]]*\]/g, (x) => {
        i++
        return i < n && m & (1 << i) ? '' : x.slice(1, -1)
      })
      .replace(/\s{2,}/g, ' ')
      .replace(/\s([,.])/g, '$1')
  })
}
const bits = (m: number) => m.toString(2).replace(/0/g, '').length

/** Première variante dans la fourchette (formes dans l'ordre, puis avec une fin) ; sinon la plus proche. */
export function ajuste(formes: string[], [min, max]: [number, number], fins: string[]): string {
  const essais: string[] = []
  for (const f of formes) essais.push(...variantes(f))
  for (const f of formes) for (const v of variantes(f)) essais.push(...fins.map((x) => v + x))
  const bon = essais.find((t) => t.length >= min && t.length <= max)
  if (bon) return bon
  const ecart = (t: string) => (t.length < min ? min - t.length : t.length > max ? t.length - max : 0)
  return [...essais].sort((a, b) => ecart(a) - ecart(b))[0]
}
