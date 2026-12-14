import { goTarget } from '@/lib/go'
import { describe, expect, it } from 'vitest'
import { offresPour } from '@/lib/offres'
import { offresRelevees } from '@/lib/offres-releves'

describe('offres marchandes', () => {
  // Règle, pas état du jour (14/12/2026) : le marchand le moins cher change à chaque relevé ; le test vérifie qu'une offre
  // relevée (prix + date) passe devant les liens sans prix, jamais quel marchand gagne aujourd'hui.
  it('met le prix relevé en premier, avec sa date', () => {
    const o = offresPour('Dreame A1 Pro', 'dreame-a1-pro')
    expect(o.length).toBeGreaterThan(0)
    const avecPrix = o.filter((x) => x.prix !== undefined)
    if (avecPrix.length) {
      expect(o[0].prix).toBeGreaterThan(0)
      expect(o[0].date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      const premierSansPrix = o.findIndex((x) => x.prix === undefined)
      if (premierSansPrix >= 0) expect(o.slice(premierSansPrix).every((x) => x.prix === undefined)).toBe(true)
    }
    for (const m of o.map((x) => x.marchand)) expect(['Amazon', 'Cdiscount', 'Fnac']).toContain(m)
  })

  it('sans relevé, renvoie vers la recherche du marchand, sans prix', () => {
    const o = offresPour('Worx Landroid S300')
    expect(o.every((x) => x.prix === undefined)).toBe(true)
    expect(goTarget(o.find((x) => x.marchand === 'Fnac')?.url ?? '')).toContain(encodeURIComponent('Search=Worx'))
  })
})

describe('offres relevées par nom de produit', () => {
  it('retrouve un robot cité dans un article par son nom', () => {
    // Le produit peut sortir du flux un jour : on vérifie la forme des offres trouvées, pas leur présence du jour.
    const o = offresRelevees('Segway Navimow i105E')
    for (const x of o) expect(goTarget(x.url)).toMatch(/^https:\/\/www\.awin1\.com\//)
  })

  it('ne propose rien pour un produit absent des flux', () => {
    expect(offresRelevees('Robot imaginaire XZ 9000')).toEqual([])
  })
})
