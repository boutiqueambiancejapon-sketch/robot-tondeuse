/** Maillage interne des pages d'une marque (propriétaire, 13/12/2026) : Black Friday + marque et bloc « Tout sur <Marque> ». */
import { readFileSync } from 'node:fs'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ToutSurMarque } from '@/components/marque/ToutSurMarque'
import { articleHref, getAllArticles, getCategories } from '@/lib/blog'
import { PRODUIT_SLUGS } from '@/lib/comparateur'
import { bonsPlansParMarqueQrt, liensMarqueQrt, marquesArticleQrt } from '@/lib/maillage-qrt'
import { getBlackFridayBrands, PROMO_BRANDS } from '@/lib/promos'
import { marquesBFQrt, pageCadeauQrt, pagesBFQrt, pagesPromoQrt, robotsNotes } from '@/lib/promos-qrt'
import { avisBaseIndexables } from '@/lib/server/avis-base'
import { marquesIndexables } from '@/lib/server/marques-base'
import { STUB_SLUGS } from '@/lib/stub-slugs'

describe('Black Friday + marque (QRT)', () => {
  it('une page par marque d’au moins 3 robots notés, title ≤ 65 signes, adresse sans année, H2 en question', () => {
    const pages = pagesBFQrt()
    expect(pages.length).toBeGreaterThan(0)
    expect(pages.map((p) => p.marque)).toContain('Husqvarna')
    for (const p of pages) {
      expect(robotsNotes().filter((x) => x.p.marque === p.marque).length).toBeGreaterThanOrEqual(3)
      expect(p.title.length, p.title).toBeLessThanOrEqual(65)
      expect(p.slug).not.toMatch(/20\d\d/)
      expect(p.title).not.toMatch(/\(20\d\d\)/)
      expect(p.question.endsWith(' ?'), p.question).toBe(true)
      expect(p.indexable).toBe(true)
      expect(p.faq.some((f) => /code/i.test(f.q))).toBe(true)
    }
  })
})

/** Adresses servies et indexables de QRT (celles que le bloc a le droit de lier). */
function adresses() {
  const s = new Set<string>(['/deals', '/code-promo', '/black-friday-robot-tondeuse', '/robots-tondeuses'])
  for (const a of getAllArticles()) if (!STUB_SLUGS.has(a.slug)) s.add(articleHref(a))
  for (const a of avisBaseIndexables()) s.add(`/${a.slug}`)
  for (const m of marquesIndexables()) s.add(`/${m.slug}`)
  for (const p of PRODUIT_SLUGS) s.add(`/choisir/${p}`)
  for (const c of getCategories()) s.add(`/blog/${c.slug}`)
  for (const p of [...pagesPromoQrt(), ...pagesBFQrt(), pageCadeauQrt()]) if (p.indexable) s.add(`/${p.slug}`)
  for (const b of getBlackFridayBrands()) s.add(`/black-friday-robot-tondeuse/${b.slug}`)
  for (const b of PROMO_BRANDS) s.add(`/code-promo/${b.slug}`)
  return s
}

describe('bloc « Tout sur <Marque> » (QRT)', () => {
  const ok = adresses()
  it('ne lie que des pages servies et indexables, sans doublon', () => {
    for (const m of marquesBFQrt()) {
      const { liens, hubs } = liensMarqueQrt(m)
      const tous = [...liens, ...hubs].map((l) => l.href)
      expect(new Set(tous).size, m).toBe(tous.length)
      for (const h of tous) expect(ok.has(h.split(/[#?]/)[0]!), `${m} → ${h}`).toBe(true)
      expect(liens.some((l) => l.href === `/black-friday-${m.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`), m).toBe(true)
    }
  })
  it('Husqvarna : promo, Black Friday, code promo, collection, guide de gamme, avis, duels et blog', () => {
    const h = liensMarqueQrt('Husqvarna').liens.map((l) => l.href)
    for (const x of ['/promo-husqvarna', '/black-friday-husqvarna', '/code-promo/husqvarna', '/choisir/husqvarna', '/blog/husqvarna']) expect(h).toContain(x)
    expect(h.some((x) => x.includes('guide-gamme'))).toBe(true)
    expect(h.filter((x) => x.startsWith('/avis-')).length).toBe(2)
    expect(h.filter((x) => x.includes('-vs-')).length).toBe(2)
  })
  it('les hubs listent les pages promo et Black Friday de chaque marque', () => {
    const l = bonsPlansParMarqueQrt()
    for (const m of marquesBFQrt()) expect(l.find((x) => x.marque === m)?.liens.some((y) => y.label === 'Black Friday'), m).toBe(true)
    for (const p of pagesPromoQrt().filter((x) => x.indexable)) expect(l.find((x) => x.marque === p.marque)?.liens.some((y) => y.href === `/${p.slug}`)).toBe(true)
    for (const x of l) for (const y of x.liens) expect(ok.has(y.href), y.href).toBe(true)
  })
  it('reconnaît la marque d’un article (avis, guide de gamme, duel de marques, rubrique)', () => {
    expect(marquesArticleQrt('husqvarna-vs-worx-quelle-marque-choisir-2026', 'guide-achat')).toEqual(['Husqvarna', 'Worx'])
    expect(marquesArticleQrt('quel-segway-navimow-choisir-2026-guide-gamme', 'astuces')).toEqual(['Segway Navimow'])
    expect(marquesArticleQrt('avis-mammotion-luba-3-awd', 'mammotion')).toEqual(['Mammotion'])
    expect(marquesArticleQrt('robot-tondeuse-lidar-top-5-2026', 'astuces')).toEqual([])
  })
})

describe('composant commun ToutSurMarque', () => {
  it('jamais de lien vers la page en cours, rien sous deux liens', () => {
    const { container } = render(<ToutSurMarque marque="Marque" actuel="/a" liens={[{ href: '/a', label: 'A' }, { href: '/b', label: 'B' }]} hubs={[{ href: '/c', label: 'C' }]} />)
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(['/b', '/c'])
    expect(container.textContent).toContain('Tout sur Marque')
    const vide = render(<ToutSurMarque marque="M" actuel="/a" liens={[{ href: '/a', label: 'A' }, { href: '/b', label: 'B' }]} />)
    expect(vide.container.innerHTML).toBe('')
  })
  it('code commun sans mot de niche', () => {
    for (const f of ['components/marque/ToutSurMarque.tsx', 'lib/gc/maillage.ts', 'components/gc/ToutSurMarqueC.tsx']) {
      const c = readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(\*|\/\*\*|\/\/)/.test(l)).join('\n')
      for (const mot of ['robot', 'tondeuse', 'vidéoprojecteur', 'matelas', 'Fnac', 'Cdiscount']) expect(c, `${f} : ${mot}`).not.toContain(mot)
    }
  })
})
