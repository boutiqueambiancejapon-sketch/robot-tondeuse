// Ordre des boutons marchands (propriétaire, 13/12/2026) : le moins cher d'abord ; à prix égal, l'ordre de
// niches/<site>/partenaires.ts (Quelle TV choisir : Coolblue, 6 %, avant Vanden Borre, 3 %). Amazon.be sans prix en dernier.
import { describe, expect, it, vi } from 'vitest'

vi.stubEnv('NEXT_PUBLIC_SITE', 'tv-be')

describe('ordre des marchands tv-be', () => {
  it('prix égal : Coolblue avant Vanden Borre, quel que soit l’ordre du relevé', async () => {
    const { trierEnseignes } = await import('@/lib/ordre-marchands')
    const l = [
      { marchand: 'Amazon.be', prix: null },
      { marchand: 'Vanden Borre', prix: 999 },
      { marchand: 'Coolblue', prix: 999 },
    ]
    expect(trierEnseignes(l).map((x) => x.marchand)).toEqual(['Coolblue', 'Vanden Borre', 'Amazon.be'])
  })
  it('le moins cher passe d’abord, même s’il paie moins', async () => {
    const { trierEnseignes } = await import('@/lib/ordre-marchands')
    const l = [
      { marchand: 'Coolblue', prix: 1099 },
      { marchand: 'Vanden Borre', prix: 999 },
    ]
    expect(trierEnseignes(l).map((x) => x.marchand)).toEqual(['Vanden Borre', 'Coolblue'])
  })
})
