// Quelle TV choisir : ajustement des titres (60-70) et descriptions (150-160) écrits par la niche (13/12/2026).
import { describe, expect, it } from 'vitest'
import { ajuste, DESCRIPTION, TITRE } from '@/niches/tv-be/ajuste'

describe('ajuste', () => {
  it('garde la première forme qui tombe dans la fourchette', () => {
    expect(ajuste(['court', 'x'.repeat(64), 'y'.repeat(66)], TITRE, [])).toBe('x'.repeat(64))
  })
  it('complète une forme trop courte avec une fin', () => {
    const t = ajuste(['a'.repeat(45)], TITRE, [' | Quelle TV choisir'])
    expect(t.length).toBeGreaterThanOrEqual(60)
    expect(t.length).toBeLessThanOrEqual(70)
  })
  it('retire un morceau facultatif entre crochets si la forme est trop longue', () => {
    const d = ajuste([`${'b'.repeat(150)}[ morceau en trop ici]`], DESCRIPTION, [])
    expect(d).toBe('b'.repeat(150))
  })
})
