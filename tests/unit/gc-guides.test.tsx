import path from 'path'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FaqGuide } from '@/components/gc/pages/GuideParties'
import { dossierGuides, guideDe, guidesDe, guidesLies, jsonLdGuide, produitPousse, texteFaq } from '@/lib/gc/guides'
import { extractToc } from '@/lib/toc'
import { SITES } from '@/niches'

const DOSSIER = path.join(process.cwd(), 'tests/fixtures/gc-articles')
const ctx = { siteUrl: 'https://exemple.fr', siteName: 'Site Exemple' }

describe('guides du gabarit C (niches/<site>/articles)', () => {
  it('lit le dossier du site, sans les brouillons, dates normalisées', () => {
    const tous = guidesDe(DOSSIER)
    expect(tous.map((g) => g.slug)).toEqual(['guide-test'])
    expect(tous[0].publishedAt).toBe('2026-12-01')
    expect(tous[0].produits).toEqual(['id-inexistant'])
    expect(guideDe(DOSSIER, 'guide-test')?.meta.chapo).toBe('Chapô de test sous le titre.')
    expect(guideDe(DOSSIER, '../guide-test')).toBeNull()
    expect(guidesLies(tous, 'guide-test')).toEqual([])
  })

  it('ne lit jamais content/articles de QRT', () => {
    expect(dossierGuides('videoprojecteur')).toBe(path.join(process.cwd(), 'niches/videoprojecteur/articles'))
    expect(guidesDe(path.join(process.cwd(), 'niches/inexistant/articles'))).toEqual([])
  })

  it('sommaire : les H2 du corps, ancres sans accents', () => {
    const g = guideDe(DOSSIER, 'guide-test')!
    expect(extractToc(g.content)).toEqual([
      { id: 'premiere-partie', text: 'Première partie' },
      { id: 'deuxieme-partie-avec-accents', text: 'Deuxième partie, avec accents' },
    ])
  })

  it('FAQ : JSON-LD FAQPage identique au texte affiché', () => {
    const g = guideDe(DOSSIER, 'guide-test')!.meta
    const faq = jsonLdGuide(g, ctx).find((j) => j['@type'] === 'FAQPage') as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
    const { container } = render(<FaqGuide faq={g.faq ?? []} />)
    const affiche = [...container.querySelectorAll('details')].map((d) => ({ q: d.querySelector('summary')?.textContent, a: d.querySelector('p')?.textContent }))
    expect(affiche).toEqual(faq.mainEntity.map((m) => ({ q: m.name, a: m.acceptedAnswer.text })))
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe('Réponse avec du gras et un lien.')
    expect(texteFaq('**a** et __b__')).toBe('a et b')
  })

  it('JSON-LD Article et BreadcrumbList', () => {
    const g = guideDe(DOSSIER, 'guide-test')!.meta
    const [article, ariane] = jsonLdGuide(g, ctx)
    expect(article).toMatchObject({
      '@type': 'Article',
      headline: 'Guide de test',
      datePublished: '2026-12-01',
      dateModified: '2026-12-03',
      url: 'https://exemple.fr/guides/guide-test',
      author: { '@type': 'Organization', name: 'Site Exemple' },
    })
    expect(ariane).toMatchObject({ '@type': 'BreadcrumbList' })
    expect((ariane.itemListElement as { item: string }[]).map((i) => i.item)).toEqual(['https://exemple.fr', 'https://exemple.fr/guides', 'https://exemple.fr/guides/guide-test'])
    expect(jsonLdGuide({ ...g, faq: [] }, ctx)).toHaveLength(2)
  })

  it('achat poussé : un produit noté avec un prix relevé et un lien /go/, sinon rien', () => {
    const f = SITES.videoprojecteur.fiches!
    const r = produitPousse(f, ['id-inexistant'])
    if (r) {
      expect(r.x.note.note).not.toBeNull()
      expect(r.offre.prix).not.toBeNull()
      expect(r.offre.go.startsWith('/go/')).toBe(true)
    }
  })
})
