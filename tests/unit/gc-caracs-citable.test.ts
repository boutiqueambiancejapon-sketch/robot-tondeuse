import { describe, expect, it } from 'vitest'
import { jeuCaracs, type LigneCarac } from '@/lib/gc/caracs-citable'

// Jeu figé (règle, jamais les prix du jour).
const L = (nom: string, valeur: string | null, prix: (number | null)[], date: string | null = '2026-12-18'): LigneCarac => ({
  nom,
  href: `/p/${nom}`,
  valeur,
  offres: prix.map((p, i) => ({ marchand: `M${i}`, prix: p, date })),
})
const opts = { titre: 'T', description: 'D', colonne: 'Système' }

describe('caractéristique et prix du jour (source citable)', () => {
  it('garde le prix le plus bas daté, écarte les modèles sans valeur ou sans prix', () => {
    const j = jeuCaracs([L('a', 'Google TV', [500, 450]), L('b', null, [300]), L('c', 'VIDAA', [null]), L('d', 'Tizen', [800]), L('e', 'Google TV', [200], '2026-12-17')], opts)!
    expect(j.lignes.map((l) => l[0])).toEqual(['e', 'a', 'd'])
    expect(j.lignes[1]![3]).toBe('M1')
    expect(j.date).toBe('2026-12-18')
    expect(j.debut).toBe('2026-12-17')
  })

  it('suit l’ordre demandé des valeurs', () => {
    const j = jeuCaracs([L('a', 'Google TV', [500]), L('d', 'Tizen', [800]), L('x', 'Aucun', [100])], { ...opts, ordre: ['Tizen', 'Google TV'] })!
    expect(j.lignes.map((l) => l[0])).toEqual(['d', 'a', 'x'])
  })

  it('pas de tableau sous 3 modèles', () => {
    expect(jeuCaracs([L('a', 'Google TV', [500]), L('d', 'Tizen', [800])], opts)).toBeNull()
  })
})
