import { describe, expect, it } from 'vitest'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { adresseFiltreC, autresHub, budgetsIndexables, hubsBudgetC, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, reculsServis, tientRegleC, usagesServis } from '@/lib/gc/donnees'
import { est4k, lumiereV2, prixV2, typesV2 } from '@/lib/gc/v2'
import { faqHub, groupesHub, reponseListe } from '@/lib/gc/hub'
import { videoprojecteur } from '@/niches/videoprojecteur'

const f = videoprojecteur.fiches!
const c = videoprojecteur.gabaritC!

describe('hubs du gabarit C : filtres et FAQ', () => {
  const listes: [string, ProduitA[], string][] = [
    ['classement', produitsA(f), ''],
    ...c.usages.map((u): [string, ProduitA[], string] => [u.slug, listeUsage(f, u), u.sujet ?? '']),
    ...c.reculs.map((r): [string, ProduitA[], string] => [r.slug, listeRecul(f, r), r.sujet ?? '']),
    ...marquesServiesC(c, f).filter((m) => m.notes).map((m): [string, ProduitA[], string] => [m.id, produitsMarqueC(f, m.nom), m.nom]),
  ]
  it.each(listes)('%s : FAQ calculée propre, filtres utiles', (_s, items, sujet) => {
    expect(_s === 'classement' || sujet.length > 0).toBe(true)
    const faq = faqHub(f, items, sujet, c.produit)
    const texte = faq.map((x) => `${x.q} ${x.r}`).join(' ')
    expect(texte).not.toMatch(/undefined|null|NaN|—|–/)
    if (items.length >= 2) expect(faq.length).toBeGreaterThanOrEqual(2)
    for (const g of groupesHub(f, items)) expect(g.items.length).toBeGreaterThanOrEqual(2)
    if (process.env.MONTRE) console.log(_s, faq.map((x) => `\n  ${x.q}\n    ${x.r}`).join(''))
  })
})

describe('hubs vidéoprojecteur du 06/12/2026 : vraies pages à la place des filtres #…', () => {
  const usage = (slug: string) => [...c.usages, ...hubsBudgetC(c, f)].find((u) => u.slug === slug)!
  it('4K, portable, laser et moins de 800 € : règles calculées tenues par chaque modèle', () => {
    for (const x of listeUsage(f, usage('videoprojecteur-4k'))) expect(est4k(x.p)).toBe(true)
    for (const x of listeUsage(f, usage('videoprojecteur-portable'))) expect(typesV2(x.p)).toContain('portable')
    for (const x of listeUsage(f, usage('videoprojecteur-laser'))) expect(lumiereV2(x.p)).toBe('laser')
    for (const x of listeUsage(f, usage('videoprojecteur-pas-cher'))) expect(prixV2(f, x.p)!).toBeLessThan(800)
    expect(listeUsage(f, usage('videoprojecteur-4k')).length).toBe(produitsA(f).filter((x) => est4k(x.p)).length)
  })
  it('un prix absent écarte le modèle de la page « moins de 800 € »', () => {
    const r = { champ: '@prix', max: 799.99, texte: '' }
    for (const x of produitsA(f)) expect(tientRegleC(f, x.p, r)).toBe(prixV2(f, x.p) !== null && prixV2(f, x.p)! <= 799.99)
  })
  it('une ancre de filtre mène à sa page servie, sinon reste une ancre de la liste', () => {
    const servis = new Set([...usagesServis(c, f), ...budgetsIndexables(c, f), ...reculsServis(c, f)].map((x) => x.ancre).filter(Boolean))
    for (const a of ['type=ust', 'type=portable', 'image=4k', 'lumiere=laser', 'budget=b1', 'type=cf']) expect(adresseFiltreC(c, f, a)).toBe(servis.has(a) ? `/${[...c.usages, ...hubsBudgetC(c, f), ...c.reculs].find((x) => x.ancre === a)!.slug}` : `/meilleur-videoprojecteur#${a}`)
    expect(adresseFiltreC(c, f, 'lum=l3000')).toBe('/meilleur-videoprojecteur#lum=l3000')
  })
  it('une ancre par page, un titre de 60 caractères au plus, aucune adresse en double', () => {
    const pages = [...c.usages, ...c.reculs]
    const ancres = pages.map((x) => x.ancre).filter(Boolean)
    expect(new Set(ancres).size).toBe(ancres.length)
    expect(new Set(pages.map((x) => x.slug)).size).toBe(pages.length)
    expect(new Set(pages.map((x) => x.titre)).size).toBe(pages.length)
    for (const x of pages) expect(x.titre.length).toBeLessThanOrEqual(60)
    expect(pages.map((x) => x.slug)).not.toContain('videoprojecteur-films')
    expect(pages.map((x) => x.slug)).not.toContain('videoprojecteur-moins-de-1-metre')
  })
  it('le menu du site ne pointe plus vers des filtres #… de la liste', () => {
    for (const l of c.nav) expect(l.href).not.toContain('#')
  })
  it('modèles Amazon d’un hub : filtre tenu, plus vendus d’abord', () => {
    const a = autresHub(f, { format: 'Portable', titre: '', texte: '', ancre: '' })
    for (const x of a) expect(x.format).toBe('Portable')
    const b = autresHub(f, { prixSous: 800, titre: '', texte: '', ancre: '' })
    for (const x of b) expect(x.prix!).toBeLessThan(800)
    const rangs = a.map((x) => x.rang ?? Infinity)
    expect(rangs).toEqual([...rangs].sort((x, y) => x - y))
  })
})

describe('réponse calculée en tête du classement et des hubs', () => {
  it('nomme le mieux noté, sa note et le suivant, sans trou', () => {
    const r = reponseListe(f, produitsA(f), '', c.produit)
    expect(r).toMatch(/^Le .+ est le mieux noté des \d+ vidéoprojecteurs du site : \d+(,\d)?\/10/)
    expect(r).not.toMatch(/undefined|null|NaN|\s{2}/)
  })
  it.each(c.usages.filter((u) => u.reponse).map((u) => [u.slug, u] as const))('%s : réponse propre', (_s, u) => {
    const r = reponseListe(f, listeUsage(f, u), u.reponse!, c.produit)
    expect(r).toContain(`vidéoprojecteurs ${u.reponse} du site`)
    expect(r).not.toMatch(/undefined|null|NaN/)
  })
  it('liste vide : aucune phrase', () => expect(reponseListe(f, [], '', c.produit)).toBe(''))
})
