import { describe, expect, it } from 'vitest'
import { decompte, jeuPrixEnseignes, type LignePrix } from '@/lib/gc/prix-enseignes'

// Jeu figé (règle, jamais les prix du jour).
const o = (marchand: string, prix: number | null, date = '2026-12-18') => ({ marchand, prix, date })
const L = (nom: string, a: number | null, b: number | null): LignePrix => ({ nom, href: `/tv/${nom}`, offres: [o('A', a), o('B', b)] })
const lignes = [L('m1', 100, 100), L('m2', 500, 600), L('m3', 900, 700), L('m4', 300, 320), L('m5', 250, null), L('m6', 1000, 1000.4)]

describe('écarts de prix entre deux enseignes', () => {
  it('compte seulement les modèles vendus dans les deux enseignes, écart de moins de 1 € = même prix', () => {
    expect(decompte(lignes)).toEqual({ a: 'A', b: 'B', total: 5, egal: 2, moinsA: 2, moinsB: 1 })
  })

  it('classe les plus gros écarts et dit où le modèle est moins cher', () => {
    const j = jeuPrixEnseignes(lignes, { site: 'Site', sujet: 'TV' })!
    expect(j.lignes.map((l) => l[0])).toEqual(['m3', 'm2', 'm4'])
    expect(j.lignes[0]![4]).toBe('B')
    expect(j.lignes[1]![4]).toBe('A')
    expect(j.description).toContain('5 modèles vendus dans les deux enseignes : 2 au même prix')
    expect(j.date).toBe('2026-12-18')
  })

  it('pas de tableau sous 3 écarts', () => {
    expect(jeuPrixEnseignes([L('m1', 100, 100), L('m2', 500, 600), L('m3', 900, 700)], { site: 'S', sujet: 'TV' })).toBeNull()
  })
})
