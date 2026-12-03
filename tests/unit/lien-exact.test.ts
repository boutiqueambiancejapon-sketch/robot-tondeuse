import { describe, expect, it } from 'vitest'
import { citeDans } from '@/lib/lien-exact'

describe('citeDans', () => {
  it('ne confond pas un slug avec un slug plus long', () => {
    expect(citeDans('[Yuka Mini 2](/avis-mammotion-yuka-mini-2)', 'avis-mammotion-yuka')).toBe(false)
  })
  it('trouve le lien exact, avec ou sans ancre', () => {
    expect(citeDans('[Yuka](/avis-mammotion-yuka)', 'avis-mammotion-yuka')).toBe(true)
    expect(citeDans('href="/avis-mammotion-yuka#prix"', 'avis-mammotion-yuka')).toBe(true)
  })
})
