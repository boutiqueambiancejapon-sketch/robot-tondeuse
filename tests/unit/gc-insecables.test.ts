import { describe, expect, it } from 'vitest'
import { insecables } from '@/lib/gc/insecables'

describe('insecables', () => {
  it('soude les milliers et le nombre à son unité', () => {
    expect(insecables('de 719 € à 4 297 € dans cette liste')).toBe('de 719 € à 4 297 € dans cette liste')
    expect(insecables('100 nuits d’essai, 1 090 €')).toBe('100 nuits d’essai, 1 090 €')
  })
  it('soude le nombre au mot suivant et les groupes « 4 sur 10 », « 60 à 90 » (propriétaire, 09/12)', () => {
    expect(insecables('Quel matelas choisir ? 5 questions avant d’acheter')).toBe('Quel matelas choisir\u202f? 5\u00a0questions avant d’acheter')
    expect(insecables('Quel lit cabane choisir pour un enfant ?')).toBe('Quel lit cabane choisir pour un enfant\u202f?')
    expect(insecables('les 3 meilleurs')).toBe('les 3\u00a0meilleurs')
    expect(insecables('noté 4 sur 10, de 60 à 90 kg')).toBe('noté 4\u00a0sur\u00a010, de 60\u00a0à\u00a090\u00a0kg')
  })
  it('laisse les mots sans nombre et les tailles collées', () => {
    expect(insecables('Meilleur matelas bébé')).toBe('Meilleur matelas bébé')
    expect(insecables('180x200')).toBe('180x200')
  })
})
