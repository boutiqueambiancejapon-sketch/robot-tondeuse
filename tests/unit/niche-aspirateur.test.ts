import { describe, expect, it } from 'vitest'
import { SITES } from '@/niches'
import { dansCollection } from '@/lib/modele/collection'
import { noterProduit } from '@/lib/modele/note'

const site = SITES['robot-aspirateur']
const f = site.fiches!

describe('niche robots aspirateurs laveurs', () => {
  it('reste hors index et sur Amazon seulement', () => {
    expect(site.indexable).toBe(false)
    expect(site.partenaires.map((p) => p.id)).toEqual(['amazon'])
  })
  it('chaque critère du barème lit une caractéristique déclarée, total 10 points', () => {
    const ids = f.caracteristiques.map((c) => c.id)
    for (const c of f.bareme.criteres) expect(ids).toContain(c.champ)
    expect(f.bareme.criteres.reduce((a, c) => a + c.max, 0)).toBe(10)
  })
  it('chaque robot a une source officielle datée, et un prix a toujours sa source et sa date', () => {
    for (const p of f.catalogue) {
      expect(p.sources.length).toBeGreaterThan(0)
      for (const s of p.sources) expect(s.lu_le).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      if (p.prix_eur !== null) expect(p.prix_source && p.prix_lu_le).toBeTruthy()
      expect(p.caracteristiques.prix_eur).toBe(p.prix_eur)
      expect(p.exemple).toBeUndefined()
    }
  })
  it('chaque collection ouvre avec 4 robots ou plus', () => {
    for (const c of f.collections) expect(f.catalogue.filter((p) => dansCollection(p, c)).length).toBeGreaterThanOrEqual(4)
  })
  it('pas de note sous 60 % de points connus (Deebot X9 Pro Omni : 4 points sur 10 publiés)', () => {
    const x9 = f.catalogue.find((p) => p.id === 'ecovacs-deebot-x9-pro-omni')!
    expect(noterProduit(x9, f.bareme).note).toBeNull()
  })
})
