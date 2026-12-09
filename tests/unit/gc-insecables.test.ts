import { describe, expect, it } from 'vitest'
import { insecables } from '@/lib/gc/insecables'

describe('insecables', () => {
  it('soude les milliers et le nombre à son unité', () => {
    expect(insecables('de 719 € à 4 297 € dans cette liste')).toBe('de 719 € à 4 297 € dans cette liste')
    expect(insecables('100 nuits d’essai, 1 090 €')).toBe('100 nuits d’essai, 1 090 €')
  })
  it('ne touche ni aux tailles ni aux mots qui commencent comme une unité', () => {
    expect(insecables('Un matelas 180x200 coûte')).toBe('Un matelas 180x200 coûte')
    expect(insecables('en 2026 marque')).toBe('en 2026 marque')
    expect(insecables('les 3 meilleurs')).toBe('les 3 meilleurs')
  })
})
