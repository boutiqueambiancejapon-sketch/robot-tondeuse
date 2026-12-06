import { describe, expect, it } from 'vitest'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { listeRecul, listeUsage, marquesServiesC, produitsMarqueC } from '@/lib/gc/donnees'
import { faqHub, groupesHub } from '@/lib/gc/hub'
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
