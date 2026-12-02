import { describe, expect, it } from 'vitest'
import { getAllStandaloneArticles } from '@/lib/articles'
import { libellesCourts } from '@/components/v2/gamme/VariantesGamme'
import { cartesRobots } from '@/lib/server/collection-robots'
import { hrefRobot, slugsAvisBase } from '@/lib/server/avis-base'

describe('cartes vers la page de gamme (propriétaire, 29/11/2026)', () => {
  const pages = getAllStandaloneArticles().filter((a) => Array.isArray(a.base) && a.base.length > 1)

  it('une version d’une gamme à plusieurs versions mène à sa page, sur son ancre #v=<id>', () => {
    expect(pages.length).toBeGreaterThan(0)
    for (const a of pages)
      for (const id of a.base as string[]) {
        const h = hrefRobot(id) as string
        // Un avis propre à la version passe avant la page de gamme.
        if (h.split('#')[0] === `/${a.slug}`) expect(h).toBe(`/${a.slug}#v=${id}`)
        else expect(h).not.toContain('#')
      }
  })

  it('le Luba 3 AWD 3000, fusionné dans la gamme le 30/11, et le 5000 vont sur la page de gamme', () => {
    expect(hrefRobot('mammotion-luba-3-awd-3000')).toBe('/avis-mammotion-luba-3-awd#v=mammotion-luba-3-awd-3000')
    expect(hrefRobot('mammotion-luba-3-awd-5000')).toBe('/avis-mammotion-luba-3-awd#v=mammotion-luba-3-awd-5000')
  })

  it('aucune carte ne mène vers une page absente', () => {
    // Pages de gamme MDX et pages de gamme générées depuis la base (lot 3, 30/11/2026).
    const slugs = new Set([...getAllStandaloneArticles().map((a) => a.slug), ...slugsAvisBase()])
    for (const c of cartesRobots().filter((x) => x.href?.includes('#'))) expect(slugs.has(c.href!.slice(1).split('#')[0])).toBe(true)
  })

  it('libellés courts des pastilles', () => {
    expect(libellesCourts(['Navimow X420', 'Navimow X430', 'Navimow X450'])).toEqual(['X420', 'X430', 'X450'])
    expect(libellesCourts(['LUBA 3 AWD 3000', 'LUBA 3 AWD 1500'])).toEqual(['3000', '1500'])
    expect(libellesCourts(['A', 'A'])).toEqual(['A', 'A'])
  })
})
