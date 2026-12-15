/** Hubs du blog de Quelle TV choisir (15/12/2026) : une page à la racine rangée par `theme` reste à son adresse. */
import { describe, expect, it } from 'vitest'
import { elementsTheme } from '@/lib/gc/themes'
import type { Guide } from '@/lib/gc/guides'

const g = (slug: string, theme?: string, draft = false) => ({ slug, title: slug, description: 'd', publishedAt: '2026-12-15', readingTimeMin: 3, categorie: 'guides', theme, draft }) as unknown as Guide
const t = { slug: 'comparer', nom: 'Comparer', titre: 'T', description: 'D', intro: ['a'] }

describe('thèmes : pages piliers rangées', () => {
  it('liste la page à la racine, le guide sous /guides, ignore brouillons et autres thèmes', () => {
    const items = elementsTheme(t, [g('guide-a', 'comparer')], [], undefined, undefined, [g('qled-ou-oled', 'comparer'), g('brouillon', 'comparer', true), g('quelle-tv-choisir', 'choisir'), g('sans-theme')])
    expect(items.map((i) => i.href)).toEqual(['/guides/guide-a', '/qled-ou-oled'])
  })
  it('les fiches TV ont un thème dans les deux langues', async () => {
    const { readdirSync, readFileSync } = await import('node:fs')
    for (const [d, ok] of [['pages', ['choisir', 'comparer', 'usages', 'installer', 'prix']], ['pages-nl', ['kiezen', 'vergelijken', 'gebruik', 'installeren', 'prijs']]] as const) {
      for (const f of readdirSync(`niches/tv-be/${d}`)) {
        const m = readFileSync(`niches/tv-be/${d}/${f}`, 'utf8').match(/\ntheme: "([a-z]+)"/)
        expect(ok as readonly string[], `${d}/${f}`).toContain(m?.[1])
      }
    }
  })
})
