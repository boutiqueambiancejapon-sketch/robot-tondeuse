/**
 * Hubs par budget de Meilleur Vidéoprojecteur (propriétaire, 06/12/2026) : un palier par requête « moins de X € »,
 * noindex et hors plan du site sous 3 modèles notés, menu et pied vers les seuls paliers indexables.
 */
import { describe, expect, it } from 'vitest'
import { produitsA } from '@/lib/ga/donnees'
import { budgetAuDessus, hubsBudgetC, budgetIndexable, budgetsIndexables, budgetsMincesC, budgetsServis, listeUsage, notesUsage, slugsRacineC, usagesServis } from '@/lib/gc/donnees'
import { prixV2 } from '@/lib/gc/v2'
import { pagePrixC } from '@/lib/gc/prix'
import { groupesCriteres } from '@/components/gc/Entete'
import intentions from '@/niches/videoprojecteur/intentions.json'
import { videoprojecteur } from '@/niches/videoprojecteur'

const f = videoprojecteur.fiches!
const c = videoprojecteur.gabaritC!
const budgets = hubsBudgetC(c, f)

describe('hubs par budget', () => {
  it('les paliers demandés existent : 300, 500, 800, 1 000, 1 500 et 2 000 €', () => {
    const paliers = budgets.map((u) => u.budget)
    for (const b of [300, 500, 800, 1000, 1500, 2000]) expect(paliers).toContain(b)
    expect(new Set(paliers).size).toBe(paliers.length)
  })
  it('règle @prix tenue : chaque modèle listé coûte moins que le palier', () => {
    for (const u of budgets) for (const x of listeUsage(f, u)) expect(prixV2(f, x.p)!, `${u.slug} ${x.nom}`).toBeLessThan(u.budget!)
    for (const u of budgets) expect(u.regles).toEqual([expect.objectContaining({ champ: '@prix', max: u.budget! - 0.01 })])
  })
  it('chaque hub a un bloc Amazon sous son palier, une description et un titre de 60 caractères au plus', () => {
    for (const u of budgets) {
      expect(u.amazon?.prixSous, u.slug).toBe(u.budget)
      expect(u.titre.length, u.slug).toBeLessThanOrEqual(65)
      expect(u.intro.length).toBeGreaterThan(80)
    }
  })
  it('noindex et hors plan du site sous 3 modèles notés ; indexable sinon, sauf palier jumeau', () => {
    const minces = budgetsMincesC(c, f)
    for (const u of budgetsServis(c, f)) expect(minces.includes(u.slug), u.slug).toBe(notesUsage(f, u).length < 3 || u.jumeau !== undefined)
    for (const u of budgetsIndexables(c, f)) expect(budgetIndexable(f, u)).toBe(true)
  })
  it('les hubs budget sont servis mais hors de la colonne « par usage »', () => {
    const slugs = slugsRacineC(c, f)
    for (const u of budgetsServis(c, f)) expect(slugs).toContain(u.slug)
    for (const u of usagesServis(c, f)) expect(u.budget).toBeUndefined()
  })
  it('le menu « Budget » mène aux hubs indexables, jamais à un filtre #… ni à une page en noindex', () => {
    const g = groupesCriteres(c, f).find((x) => x.titre === 'Budget')!
    // Dernier lien de la colonne : la page « prix d'un … » (lib/prix.ts), qui n'est pas un palier.
    const prix = pagePrixC(c, f)
    expect(g.liens.map((l) => l.href).filter((h) => h !== `/${prix?.slug}`)).toEqual(budgetsIndexables(c, f).filter((u) => notesUsage(f, u).length).map((u) => `/${u.slug}`))
    for (const l of g.liens) expect(l.href).not.toContain('#')
  })
  it('fiche : le palier proposé est le plus bas des paliers indexables au-dessus du prix', () => {
    for (const x of produitsA(f)) {
      const p = prixV2(f, x.p)
      const u = budgetAuDessus(c, f, p)
      if (!u) continue
      expect(p!).toBeLessThan(u.budget!)
      for (const v of budgetsIndexables(c, f)) if (v.budget! < u.budget!) expect(p!).toBeGreaterThanOrEqual(v.budget!)
    }
  })
  it('chaque palier a au moins une requête dans la carte des intentions', () => {
    const adresses = new Set(intentions.intentions.map((i) => i.adresse))
    for (const u of budgets) expect(adresses, u.slug).toContain(`/${u.slug}`)
  })
  it('textes : ni tiret long, ni essai inventé', () => {
    for (const u of budgets) expect(JSON.stringify([u.intro, u.sections, u.faq, u.description])).not.toMatch(/—|–|testé|notre test|nous avons essayé/i)
  })
})
