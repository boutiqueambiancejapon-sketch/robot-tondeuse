/**
 * Générateur des hubs par budget (lib/budgets.ts, propriétaire 06/12/2026) : mêmes règles pour toute niche. Données
 * inventées pour le test (niche « grille-pain ») puis les deux sites réels : vidéoprojecteur (gabarit C) et robot
 * aspirateur (gabarit A), sans code propre à la niche.
 */
import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { hubsBudget, le, paliersNiche, type BudgetsNiche, type ModeleBudget } from '@/lib/budgets'
import { budgetsA, budgetsIndexablesA, produitsBudgetA } from '@/lib/ga/budgets'
import { slugsRacineA } from '@/lib/ga/adresses'
import { groupesMenu } from '@/lib/ga/menu'
import { budgetIndexable, budgetsIndexables, budgetsMincesC, budgetsServis, hubsBudgetC, lienBudgetC, notesUsage } from '@/lib/gc/donnees'
import { paliersNaturels } from '@/scripts/mots-cles/paliers.mjs'
import { SITES } from '@/niches'

const BANNIS = /class[ée]s sur 10|mod[èe]les compar[ée]s|rang[ée]s par th[èe]me|testé|notre test|nous avons essayé|—|–|\bce qui\b|\bce que\b/i
const m = (id: string, note: number | null, prix: number | null, puissance: number | null = null): ModeleBudget => ({ id, nom: `Kettle ${id.toUpperCase()}`, note, prix, valeurs: { puissance_w: puissance } })
const niche: BudgetsNiche = { un: 'grille-pain', des: 'grille-pains', slug: 'grille-pain', atouts: [{ champ: 'puissance_w', titre: 'la puissance la plus forte', unite: 'W' }] }
const catalogue = [m('a', 7, 45, 2200), m('b', 6, 79, 1800), m('c', 8, 95, 3000), m('d', 5, 140, null), m('e', 9, 260, 3000), m('f', null, 30)]
const amazon = [m('x', null, 19), m('y', null, 600)]

describe('paliers naturels', () => {
  it('garde les paliers où tombent les prix, et pas celui qui contient tout le classement', () => {
    expect(paliersNaturels([45, 79, 95, 140, 260], [19, 30, 45, 79, 95, 140, 260, 600])).toEqual([100, 200])
    expect(paliersNaturels([199, 299, 499, 1290, 1999, 2399], [60, 199, 299, 499, 1290, 1999, 2399])).toEqual([100, 200, 300, 500, 1500, 2000])
    expect(paliersNaturels([], [])).toEqual([])
  })
  it('un palier déclaré s’ajoute aux paliers naturels', () => {
    expect(paliersNiche({ ...niche, paliers: [{ max: 150, slug: 'grille-pain-pas-cher' }] }, catalogue, amazon).map((p) => p.max)).toEqual([100, 150, 200])
  })
})

describe('hubs générés pour une niche inconnue du moteur', () => {
  const hubs = hubsBudget(niche, catalogue, amazon, '2026-12-06T08:00:00Z')
  const h100 = hubs.find((h) => h.max === 100)!
  it('adresse, requête et titre naturels construits sur la requête', () => {
    expect(h100.slug).toBe('grille-pain-moins-de-100-euros')
    expect(h100.requete).toBe('meilleur grille-pain moins de 100 euros')
    expect(h100.titre).toBe('Meilleur grille-pain à moins de 100 € : 3 modèles dès 45 €')
    for (const h of hubs) expect(h.titre).not.toMatch(/:\s*comparatif|compar[ée]s/i)
    for (const h of hubs) {
      expect(h.titre.length).toBeLessThanOrEqual(65)
      expect(h.description.length).toBeLessThanOrEqual(160)
    }
  })
  it('liste les notés sous le plafond, mieux notés d’abord, compte les modèles Amazon du palier', () => {
    expect(h100.notes.map((x) => x.id)).toEqual(['c', 'a', 'b'])
    expect(h100.autres).toBe(1)
    expect(h100.indexable).toBe(true)
  })
  it('textes calculés : meilleur du palier, atout, écart de prix, palier suivant ; rien d’interdit', () => {
    const t = JSON.stringify(h100)
    expect(t).toContain('Kettle C, noté 8,0/10')
    expect(t).toMatch(/3\s000 W/u)
    expect(t).toContain('De 45 € pour le Kettle A à 95 € pour le Kettle C')
    expect(h100.sections.some((s) => s.h2 === 'Que gagne-t-on à monter jusqu’à 200 € ?')).toBe(true)
    for (const h of hubs) expect(JSON.stringify([h.titre, h.description, h.intro, h.sections, h.faq])).not.toMatch(BANNIS)
  })
  it('un chiffre non publié n’est jamais cité, ni compté comme zéro', () => {
    const h200 = hubs.find((h) => h.max === 200)!
    expect(JSON.stringify(h200.sections)).toContain('1 modèle de la liste ne publie pas ce chiffre'.replace('1', 'Un'))
  })
  it('noindex sous 3 modèles notés', () => {
    const peu = hubsBudget(niche, [m('a', 7, 45), m('b', null, 60)], [], null)
    expect(peu.every((h) => !h.indexable)).toBe(true)
  })
  it('texte rédigé en complément : ajouté après le calcul, sans question en double', () => {
    const avec = hubsBudget({ ...niche, paliers: [{ max: 100, sections: [{ h2: 'Quel grille-pain à moins de 100 € choisir ?', p: ['Texte rédigé.'] }, { h2: 'Inox ou verre ?', p: ['Texte rédigé.'] }], faq: [{ q: 'Une question rédigée ?', r: 'Oui.' }] }] }, catalogue, amazon, null)[0]!
    const h2 = avec.sections.map((s) => s.h2)
    expect(h2.filter((x) => x.startsWith('Quel grille-pain')).length).toBe(1)
    expect(h2[h2.length - 1]).toBe('Inox ou verre ?')
    expect(avec.faq.map((x) => x.q)).toContain('Une question rédigée ?')
  })
  it('deux paliers jumeaux (mêmes modèles notés) : un seul indexé, le plus rond sans volume', () => {
    const h = hubsBudget({ ...niche, paliers: [{ max: 120 }] }, catalogue, amazon, null)
    const [h100, h120] = [h.find((x) => x.max === 100)!, h.find((x) => x.max === 120)!]
    expect(h120.notes.map((x) => x.id)).toEqual(h100.notes.map((x) => x.id))
    expect(h100.indexable).toBe(true)
    expect(h120.indexable).toBe(false)
    expect(h120.jumeau).toEqual({ max: 100, slug: 'grille-pain-moins-de-100-euros' })
    expect(h100.jumeau).toBeUndefined()
  })
  it('jumeaux : le volume déclaré passe avant la rondeur', () => {
    const h = hubsBudget({ ...niche, paliers: [{ max: 120, volume: 50 }, { max: 100, volume: 10 }] }, catalogue, amazon, null)
    expect(h.find((x) => x.max === 120)!.indexable).toBe(true)
    expect(h.find((x) => x.max === 100)!.jumeau?.max).toBe(120)
  })
  it('jumeaux : un palier sous 3 notés ne compte pas, et deux listes différentes restent indexées', () => {
    const h = hubsBudget(niche, catalogue, amazon, null)
    expect(h.filter((x) => x.indexable).map((x) => x.max)).toEqual([100, 200])
    expect(h.some((x) => x.jumeau)).toBe(false)
  })
  it('élision devant une voyelle', () => {
    expect(le('Epson EH-TW7100')).toBe('l’Epson EH-TW7100')
    expect(le('TCL A1s')).toBe('le TCL A1s')
  })
})

describe('vidéoprojecteur : hubs du moteur, adresses de la mission 16 gardées', () => {
  const s = SITES.videoprojecteur
  const hubs = hubsBudgetC(s.gabaritC!, s.fiches!)
  it('paliers jumeaux : un seul à l’index, hors menu et hors plan du site pour l’autre', () => {
    const idx = budgetsIndexables(s.gabaritC!, s.fiches!)
    const cles = idx.map((u) => notesUsage(s.fiches!, u).map((x) => x.p.id).sort().join('|'))
    expect(new Set(cles).size).toBe(cles.length)
    for (const u of hubs.filter((x) => x.jumeau)) {
      expect(budgetIndexable(s.fiches!, u)).toBe(false)
      expect(budgetsMincesC(s.gabaritC!, s.fiches!)).toContain(u.slug)
      expect(idx.map((x) => x.slug)).toContain(u.jumeau!.slug)
    }
  })
  it('lien écrit par la niche vers un palier jumeau : renvoyé vers le palier gardé', () => {
    for (const u of hubs.filter((x) => x.jumeau)) {
      const l = lienBudgetC(s.gabaritC!, s.fiches!, { href: `/${u.slug}`, label: u.court })
      expect(l?.href).toBe(`/${u.jumeau!.slug}`)
    }
    expect(lienBudgetC(s.gabaritC!, s.fiches!, { href: '/guides', label: 'Guides' })?.href).toBe('/guides')
  })
  it('aucun hub budget écrit à la main dans les usages', () => {
    expect(s.gabaritC!.usages.some((u) => u.budget !== undefined)).toBe(false)
  })
  it('adresses du 06/12 toujours générées (si le relevé de prix les remplit)', () => {
    const slugs = hubs.map((h) => h.slug)
    for (const a of ['videoprojecteur-moins-de-300-euros', 'videoprojecteur-moins-de-500-euros', 'videoprojecteur-pas-cher', 'videoprojecteur-moins-de-1500-euros']) expect(slugs).toContain(a)
    expect(budgetsServis(s.gabaritC!, s.fiches!).length).toBeGreaterThan(0)
  })
})

describe('robot aspirateur : la même mécanique, sans code propre', () => {
  const s = SITES['robot-aspirateur']
  const a = s.gabaritA!
  const f = s.fiches!
  const hubs = budgetsA(a, f)
  it('génère ses hubs depuis la seule déclaration du produit et des atouts', () => {
    expect(hubs.length).toBeGreaterThan(0)
    expect(hubs.map((h) => h.slug)).toContain('meilleur-robot-aspirateur-moins-500-euros')
    for (const h of hubs) expect(slugsRacineA(a, f)).toContain(h.slug)
    for (const h of hubs) for (const x of produitsBudgetA(f, h)) expect(x.p.prix_eur!).toBeLessThan(h.max)
  })
  it('paliers jumeaux : jamais deux listes identiques à l’index', () => {
    const cles = budgetsIndexablesA(a, f).map((h) => h.notes.map((x) => x.id).sort().join('|'))
    expect(new Set(cles).size).toBe(cles.length)
  })
  it('menu « Budget » vers les seuls paliers indexables', () => {
    const g = groupesMenu(a, f).find((x) => x.titre === 'Budget')
    expect(g?.liens.map((l) => l.href) ?? []).toEqual(budgetsIndexablesA(a, f).map((h) => `/${h.slug}`))
  })
})

describe('aucun texte propre à une niche dans le code commun', () => {
  const fichiers = ['components/gc/pages/Autres.tsx', 'lib/budgets.ts', 'lib/ga/budgets.ts', 'lib/intentions.ts', 'components/ga/pages/Budget.tsx', 'components/gc/pages/Budgets.tsx', 'components/gc/Magazine.tsx', 'lib/gc/themes.ts', 'scripts/mots-cles/intentions.mjs', 'scripts/mots-cles/paliers.mjs']
  it.each(fichiers)('%s', (f) => {
    const code = fs.readFileSync(path.join(process.cwd(), f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    expect(code).not.toMatch(/vid[ée]o|projecteur|lumens?\b|aspirateur|tondeuse|piscine/i)
  })
})
