import { describe, expect, it } from 'vitest'
import { blackFriday, calendrierBF, enSaisonBF, pagesPromoC, suiviDe } from '@/lib/gc/promos'
import { carteReponseDe } from '@/lib/gc/carte-reponse'
import { videoprojecteur } from '@/niches/videoprojecteur'

const f = videoprojecteur.fiches!
const c = videoprojecteur.gabaritC!

describe('pages promos du gabarit C : calendrier', () => {
  it('Black Friday = lendemain du 4e jeudi de novembre, Cyber Monday 3 jours après', () => {
    expect(blackFriday(2026)).toMatchObject({ date: '2026-11-27', cyberMonday: '2026-11-30' })
    expect(blackFriday(2027)).toMatchObject({ date: '2027-11-26', cyberMonday: '2027-11-29' })
    expect(blackFriday(2028)).toMatchObject({ date: '2028-11-24', cyberMonday: '2028-11-27' })
  })
  it('prochain et dernier Black Friday, saison de septembre au Cyber Monday', () => {
    expect(calendrierBF('2026-12-11').prochain.annee).toBe(2027)
    expect(calendrierBF('2026-12-11').dernier.annee).toBe(2026)
    expect(calendrierBF('2027-11-29').prochain.annee).toBe(2027)
    expect(enSaisonBF('2027-08-31')).toBe(false)
    expect(enSaisonBF('2027-09-01')).toBe(true)
    expect(enSaisonBF('2027-11-29')).toBe(true)
    expect(enSaisonBF('2027-11-30')).toBe(false)
  })
})

describe('pages promos : une baisse seulement face au prix habituel', () => {
  const h = (prix: number[], debut = 1) => prix.map((p, i) => ({ cle: 'a', marchand: 'fnac', prix: p, quand: `2027-03-${String(debut + i).padStart(2, '0')}` }))
  it('pas de baisse sous 7 jours de relevés', () => {
    expect(suiviDe(h([100, 100, 100, 100, 100, 80]), 'a', '2027-03-06')!.baisse).toBeNull()
  })
  it('baisse de 5 % ou plus sous la médiane', () => {
    const s = suiviDe(h([100, 100, 100, 100, 100, 100, 100, 90]), 'a', '2027-03-08')!
    expect(s.habituel).toBe(100)
    expect(s.baisse).toBeCloseTo(0.1)
    expect(suiviDe(h([100, 100, 100, 100, 100, 100, 100, 97]), 'a', '2027-03-08')!.baisse).toBeNull()
  })
  it('le jour même n’entre pas dans le prix habituel', () => {
    expect(suiviDe(h([100, 100, 100, 100, 100, 100, 100, 50]), 'a', '2027-03-08')!.plusBas.prix).toBe(100)
  })
})

describe('pages promos du vidéoprojecteur', () => {
  const pages = pagesPromoC(c, f)
  it('XGIMI, Epson, BenQ (promo + Black Friday), hub Black Friday et idée cadeau', () => {
    expect(pages.map((p) => p.slug).sort()).toEqual(
      ['black-friday-benq', 'black-friday-epson', 'black-friday-videoprojecteur', 'black-friday-xgimi', 'idee-cadeau-videoprojecteur', 'promo-benq', 'promo-epson', 'promo-xgimi'].sort(),
    )
  })
  it.each(pages.map((p) => [p.slug, p] as const))('%s : title ≤ 65, question, carte valide, texte propre', (_s, p) => {
    expect(p.title.length).toBeLessThanOrEqual(65)
    expect(p.title).not.toMatch(/\(20\d\d\)|sur 10/)
    expect(p.description.length).toBeLessThanOrEqual(160)
    expect(p.question).toMatch(/\?$/)
    expect(carteReponseDe(p.carte)).not.toBeNull()
    const texte = JSON.stringify([p.title, p.h1, p.chapo, p.reponse, p.retenir, p.sections, p.faq, p.carte])
    expect(texte).not.toMatch(/undefined|null|NaN|tondeuse|robot|gazon|matelas/i)
    expect(texte).not.toMatch(/testé|notre test|stock limité|dernières? heures?/i)
    // Le chapô ne répète pas le « En bref ».
    for (const r of p.retenir) expect(p.chapo).not.toContain(r.slice(0, 40))
    expect(p.faq.length).toBeGreaterThanOrEqual(4)
    if (process.env.MONTRE) console.log(`\n${p.slug} [${p.indexable ? 'index' : 'noindex'}]\n  ${p.title}\n  H1 ${p.h1}\n  ${p.chapo}\n  H2 ${p.question}\n  ${p.reponse}\n  ${p.retenir.join('\n  ')}\n  ${p.sections.map((x) => `## ${x.h2}\n    ${x.p.join('\n    ')}`).join('\n  ')}\n  ${p.faq.map((x) => `? ${x.q}\n    ${x.r}`).join('\n  ')}\n  CARTE ${JSON.stringify(p.carte)}`)
  })
  it('promo + marque : H1 « Promo <Marque> » et premier H2 « Où trouver … en promo ? »', () => {
    const p = pages.find((x) => x.slug === 'promo-xgimi')!
    expect(p.h1).toBe('Promo XGIMI')
    expect(p.question).toBe('Où trouver un vidéoprojecteur XGIMI en promo ?')
    expect(p.indexable).toBe(true)
  })
})
