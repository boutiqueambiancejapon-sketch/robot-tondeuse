import { describe, expect, it } from 'vitest'
import { produitsA } from '@/lib/ga/donnees'
import { listeUsage } from '@/lib/gc/donnees'
import { prixV2 } from '@/lib/gc/v2'
import { literie } from '@/niches/literie'

const f = literie.fiches!
const c = literie.gabaritC!

// Règle du propriétaire (08/12/2026) : une fiche sans prix relevé dans une taille n'apparaît pas sur la page de cette taille,
// et le prix montré y est celui de la taille. Testé sur tout le catalogue du jour, pas sur un modèle précis.
describe('literie : hubs par taille', () => {
  const parTaille = c.usages.filter((u) => u.taille)
  it('au moins les hubs 140x190 et 160x200 existent', () => {
    expect(parTaille.map((u) => u.slug)).toEqual(expect.arrayContaining(['matelas-140x190', 'matelas-160x200']))
  })
  for (const u of parTaille) {
    it(`${u.slug} : chaque prix est celui de la taille ${u.taille}`, () => {
      const liste = listeUsage(f, u)
      expect(liste.length).toBeGreaterThanOrEqual(3)
      for (const x of liste) {
        const t = x.p.prix_tailles?.[u.taille!]
        expect(t, x.p.id).toBeDefined()
        expect(prixV2(f, x.p), x.p.id).toBe(t!.prix)
        expect(x.p.offres?.[0].detail, x.p.id).toBe(t!.detail)
      }
      const ids = new Set(liste.map((x) => x.p.id))
      for (const x of produitsA(f)) if (!x.p.prix_tailles?.[u.taille!]) expect(ids.has(x.p.id), x.p.id).toBe(false)
    })
  }
})
