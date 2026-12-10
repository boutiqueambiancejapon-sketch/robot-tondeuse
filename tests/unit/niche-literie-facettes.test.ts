/** Pages facettes du site literie en « Meilleur … » (propriétaire, 09/12/2026) : title, H1 « Meilleur … », premier H2 en question, requête dans l'intro. */
import { describe, expect, it } from 'vitest'
import { SITES } from '@/niches'
import { budgetsServis, listeUsage, usagesServis } from '@/lib/gc/donnees'
import { h1Facette, questionFacette, titreFacette } from '@/lib/gc/facettes'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'

const site = (SITES as unknown as Record<string, { gabaritC: SiteC; fiches: FichesSite }>).literie
const c = site.gabaritC
const f = site.fiches
const toutes = [...usagesServis(c, f), ...budgetsServis(c, f)]

describe('facettes literie', () => {
  it('chaque facette a sa requête, reprise telle quelle dans l’intro', () => {
    expect(toutes.length).toBeGreaterThan(15)
    for (const u of toutes) {
      expect(u.requete, u.slug).toBeTruthy()
      expect(u.intro.toLowerCase(), u.slug).toContain(u.requete!.toLowerCase())
    }
  })
  it('title « Meilleur <requête> : … », 65 signes au plus, sans formule interdite', () => {
    for (const u of toutes) {
      const t = titreFacette(u.requete!, f, listeUsage(f, u), 'Quel matelas choisir')
      expect(t.startsWith(`Meilleur ${u.requete}`), t).toBe(true)
      expect(t.length, t).toBeLessThanOrEqual(65)
      expect(t).not.toMatch(/comparatif|\(20\d\d\)|sur 10/i)
    }
    const t = titreFacette('matelas 180x200', f, listeUsage(f, c.usages.find((u) => u.slug === 'matelas-180x200')!), 'Quel matelas choisir')
    expect(t).toMatch(/^Meilleur matelas 180x200 : \d+ modèles de [\d\s]+ à [\d\s]+ €/)
  })
  it('H1 « Meilleur <requête> » et premier H2 en question (10/12/2026)', () => {
    for (const u of toutes) {
      expect(h1Facette(u)).toBe(`Meilleur ${u.requete}`)
      const q = questionFacette(u)
      expect(q, u.slug).toMatch(/^(Quel|Quelle|Berceau ou cododo)\b.*\?$/)
      expect(q!.length, q!).toBeLessThanOrEqual(70)
      expect(q).not.toMatch(/\d+ modèles/)
    }
    expect(questionFacette(toutes.find((u) => u.slug === 'lit-cabane')!)).toBe('Quel lit cabane choisir pour un enfant ?')
  })
})
