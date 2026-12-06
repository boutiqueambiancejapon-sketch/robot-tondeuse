import path from 'path'
import { describe, expect, it } from 'vitest'
import { produitsA } from '@/lib/ga/donnees'
import { slugsRacineC } from '@/lib/gc/donnees'
import { dossierGuides, guideDe, guidesDe } from '@/lib/gc/guides'
import { videoprojecteur } from '@/niches/videoprojecteur'

// Règles du moteur pour les guides de Meilleur Vidéoprojecteur (mission du 06/12/2026).
const f = videoprojecteur.fiches!
const c = videoprojecteur.gabaritC!
const dossier = dossierGuides('videoprojecteur')
const guides = guidesDe(dossier)
const ids = new Set(produitsA(f).map((x) => x.p.id))
const pages = new Set(['/', ...slugsRacineC(c, f).map((s) => `/${s}`), ...produitsA(f).map((x) => x.href), ...guides.map((g) => `/guides/${g.slug}`), ...(videoprojecteur.accessoires?.rubriques ?? []).flatMap((r) => [r.hub, ...r.sousPages]).map((p) => `/${p.slug}`)])
const mots = (s: string) => s.replace(/[|#*[\]()-]/g, ' ').split(/\s+/).filter((m) => /\p{L}|\d/u.test(m)).length

describe('guides vidéoprojecteur', () => {
  it('au moins 5 guides', () => expect(guides.length).toBeGreaterThanOrEqual(5))
  it.each(guides.map((g) => [g.slug]))('%s : titre court, 900 mots, tableau, FAQ, résumé, produits et liens réels', (slug) => {
    const { meta, content } = guideDe(dossier, slug)!
    expect(meta.title.length).toBeLessThanOrEqual(60)
    expect(meta.title).not.toMatch(/2026/)
    expect(mots(content) + mots((meta.faq ?? []).map((x) => `${x.q} ${x.a}`).join(' '))).toBeGreaterThanOrEqual(900)
    expect(content).toMatch(/^\|.*\|\s*$/m)
    expect((meta.faq ?? []).length).toBeGreaterThanOrEqual(4)
    expect((meta.aiSummary ?? []).length).toBeGreaterThanOrEqual(3)
    for (const id of meta.produits ?? []) expect(ids.has(id), id).toBe(true)
    const liens = [...content.matchAll(/\]\((\/[^)#\s]*)/g)].map((m) => m[1]!)
    expect(liens.some((l) => l === '/meilleur-videoprojecteur' || /^\/videoprojecteur-/.test(l))).toBe(true)
    for (const l of liens) expect(pages.has(l), l).toBe(true)
    expect(content).not.toMatch(/https?:\/\//)
    expect(`${meta.title} ${meta.description} ${content}`).not.toMatch(/[—–]|notre test|nous avons testé|testé par/i)
  })
  it('dossier propre au site', () => expect(dossier).toBe(path.join(process.cwd(), 'niches/videoprojecteur/articles')))
})
