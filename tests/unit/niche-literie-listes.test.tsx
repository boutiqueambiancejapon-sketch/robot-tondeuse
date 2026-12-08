import { describe, expect, it } from 'vitest'
import { SITES } from '@/niches'
import { produitsA } from '@/lib/ga/donnees'
import { listeUsage } from '@/lib/gc/donnees'
import { choixReco, troisListe } from '@/components/gc/HubCro'

// Blocs de conversion des listes literie (08/12/2026) : règles vérifiées sur toutes les pages du jour, pas sur un modèle.
const s = SITES.literie!
const f = s.fiches!
const c = s.gabaritC!
const L = c.profil!.listes!
const tailleDe = (slug: string) => slug.match(/(\d{2,3}x\d{2,3})/)?.[1] ?? null

describe('listes literie', () => {
  it.each(c.usages.map((u) => [u.slug, u] as const))('%s : conseillé, 3 modèles et produits liés honnêtes', (slug, u) => {
    const items = listeUsage(f, u)
    const r = choixReco(f, items)
    if (r) {
      expect(items.map((x) => x.p.id)).toContain(r.x.p.id)
      if (r.eti.startsWith('Le mieux noté')) expect(r.x.note.note!).toBeGreaterThanOrEqual(6)
    }
    for (const x of troisListe(f, items)) expect(items.map((y) => y.p.id)).toContain(x.p.id)
    const comp = L.complement?.({ slug, f, items })
    const t = tailleDe(slug)
    if (comp && t) for (const x of comp.items) expect(x.p.offres?.[0]?.prix, x.p.id).toBe(x.p.prix_tailles?.[t]?.prix)
  })
  it('le lit cabane propose les matelas enfant, le lit bébé les matelas bébé', () => {
    const tous = produitsA(f)
    const u = (sl: string) => c.usages.find((x) => x.slug === sl)!
    const cab = L.complement!({ slug: 'lit-cabane', f, items: listeUsage(f, u('lit-cabane')) })!
    expect(cab.items.every((x) => x.p.caracteristiques.famille === 'matelas' && x.p.caracteristiques.public === 'enfant')).toBe(true)
    const bb = L.complement!({ slug: 'lit-bebe', f, items: listeUsage(f, u('lit-bebe')) })!
    expect(bb.items.every((x) => x.p.caracteristiques.public === 'bebe' && x.p.caracteristiques.famille === 'matelas')).toBe(true)
    expect(tous.length).toBeGreaterThan(100)
  })
})
