import { describe, expect, it } from 'vitest'
import { colonne, zone, type Position } from '@/niches/literie/fermete'
import { ecart, geometrie, gravite } from '@/niches/literie/squelette'

describe('squelette du simulateur', () => {
  it('gravité : vert dans la zone, orange à un cran, rouge au-delà', () => {
    expect([0, 1, 2, 5].map(gravite)).toEqual([0, 1, 2, 2])
    expect(ecart(5, [4, 6])).toBe(0)
    expect(ecart(3, [4, 6])).toBe(1)
    expect(ecart(9, [4, 6])).toBe(3)
  })
  it('colonne droite quand elle est alignée, creusée trop mou, taille suspendue trop ferme', () => {
    const z = zone(75, 'cote')
    const y = (n: number) => geometrie('cote', colonne(n, z), ecart(n, z), n, 75).vertebres.map((p) => p[1])
    const al = y(5)
    expect(Math.max(...al) - Math.min(...al)).toBeLessThan(3)
    const mou = y(2)
    expect(mou[7]).toBeGreaterThan(mou[0] + 8)
    const dur = y(9)
    expect(dur[7]).toBeLessThan(dur[0] - 4)
  })
  it('plus lourd et plus souple = plus enfoncé ; mixte dessiné sur le côté', () => {
    const z = zone(75, 'dos')
    const e = (n: number, kg: number) => geometrie('dos', colonne(n, z), ecart(n, z), n, kg).enfoncement
    expect(e(6, 110)).toBeGreaterThan(e(6, 50))
    expect(e(5, 75)).toBeGreaterThan(e(7, 75))
    expect(geometrie('mixte' as Position, 'alignee', 0, 5, 75).posture).toBe('cote')
  })
  it('chemins SVG sans NaN pour toutes les combinaisons', () => {
    for (const p of ['dos', 'cote', 'ventre', 'mixte'] as Position[])
      for (let n = 1; n <= 10; n++)
        for (const kg of [35, 75, 150]) {
          const z = zone(kg, p)
          const g = geometrie(p, colonne(n, z), ecart(n, z), n, kg)
          expect(g.colonne + g.surface).not.toMatch(/NaN|undefined/)
        }
  })
})
