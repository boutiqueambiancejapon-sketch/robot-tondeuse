import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getAllStandaloneArticles } from '@/lib/articles'
import { menuV3 } from '@/lib/server/menu-v3'
import { cartesRobots } from '@/lib/server/collection-robots'
import { slugsAccessoires } from '@/lib/accessoires/pages'

const m = menuV3()
const liens = m.onglets.flatMap((o) => [...(o.carte ? [{ href: o.carte.href }] : []), ...o.groupes.flatMap((g) => g.liens)])

describe('menu du site (MenuV3)', () => {
  it('quatre onglets, aucun lien vide ni ancre #', () => {
    expect(m.onglets.map((o) => o.label)).toEqual(['Robots tondeuses', 'Autoportées', 'Robots de piscine', 'Le Mag’'])
    for (const l of liens) expect(l.href, l.href).toMatch(/^\/[^#]*$/)
  })

  it('la recherche du menu ne propose aucune ancre #', () => {
    for (const l of m.index) expect(l.href, l.href).toMatch(/^\/[^#]*$/)
    expect(m.index.some((l) => l.label.includes('X430'))).toBe(true)
  })

  it('chaque page visée existe, sans renvoi', () => {
    const articles = new Set(getAllStandaloneArticles().map((a) => a.slug))
    const config = readFileSync('next.config.ts', 'utf8')
    for (const { href } of liens) {
      const chemin = href.split('?')[0]
      const route = `app/(site)${chemin}/page.tsx`
      const pageMarque = chemin.startsWith('/robot-tondeuse-') && !articles.has(chemin.slice(1))
      const piscine = chemin.startsWith('/robot-piscine/') && existsSync(`content/articles${chemin}.mdx`)
      // Pages accessoires (abris…) : générées par la route commune, au menu seulement une fois indexables.
      const accessoire = slugsAccessoires().includes(chemin.slice(1))
      expect(existsSync(route) || articles.has(chemin.slice(1)) || pageMarque || piscine || accessoire, href).toBe(true)
      expect(new RegExp(`source:\\s*'${chemin}'`).test(config), `renvoi ${chemin}`).toBe(false)
    }
  })

  it('les nombres sont comptés dans la base de la page collection', () => {
    const cartes = cartesRobots()
    expect(m.onglets[0].carte?.titre).toBe(`Le classement, ${cartes.length} robots comparés`)
    const silence = m.onglets[0].groupes.find((g) => g.titre === 'Besoin')!.liens[0]
    expect(silence.n).toBe(cartes.filter((c) => c.cles.includes('bruit:silencieux')).length)
    for (const l of liens) if ('n' in l && l.n !== undefined) expect(l.n, l.href).toBeGreaterThan(0)
  })
})
