import { describe, expect, it } from 'vitest'
import { avecOffres, type ReleveOffres } from '@/lib/offres-niche'
import { enseignes, meilleurPrix } from '@/lib/gc/enseignes'
import corr from '@/niches/videoprojecteur/correspondances.json'
import brut from '@/niches/videoprojecteur/catalogue.json'
import type { ProduitCatalogue } from '@/niches/types'

const base = { id: 'a', marque: 'M', modele: 'X', categorie: 'c', caracteristiques: {}, prix_eur: null, prix_lu_le: null, prix_source: null, asin: 'B0AAAAAAAA', sources: [] } as ProduitCatalogue
const releve: ReleveOffres = { releve: '2026-12-02T08:00Z', produits: { a: { fnac: { prix: 1200, url: 'https://www.awin1.com/pclick.php?p=1', date: '2026-12-02', image: 'https://static.fnac-static.com/x.jpg' } } } }
const t = Date.parse('2026-12-02T12:00Z')

describe('offres Fnac et Cdiscount (flux Awin)', () => {
  it('meilleur prix entre Amazon et Fnac, liens par /go/', () => {
    const [p] = avecOffres([{ ...base, prix_eur: 1300, prix_lu_le: '2026-12-02' }], releve, t, true)
    expect(meilleurPrix(p)).toMatchObject({ marchand: 'Fnac', prix: 1200 })
    for (const e of enseignes(p)) expect(e.go).toMatch(/^\/go\//)
    expect(enseignes(p).map((e) => e.marchand)).toEqual(['Fnac', 'Amazon'])
  })
  it('Amazon passe devant à prix égal', () => {
    const [p] = avecOffres([{ ...base, prix_eur: 1200, prix_lu_le: '2026-12-02' }], releve, t, true)
    expect(meilleurPrix(p)?.marchand).toBe('Amazon')
  })
  it('photo du marchand seulement sans photo Amazon', () => {
    expect(avecOffres([base], releve, t, true)[0]).toMatchObject({ image: 'https://static.fnac-static.com/x.jpg', imageSource: 'Fnac' })
    expect(avecOffres([{ ...base, image: 'https://m.media-amazon.com/a.jpg' }], releve, t, true)[0].imageSource).toBe('Amazon')
  })
  it('offre de plus de 3 jours ignorée ; sans aucune offre : pas en vente', () => {
    const [p] = avecOffres([base], releve, Date.parse('2026-12-06T12:00Z'), true)
    expect(p.offres).toEqual([])
    expect(p.horsVente).toBe(true)
    expect(meilleurPrix(p)).toBeNull()
  })
  it('relevé Amazon trop vieux : jamais « pas en vente » (on ne sait pas)', () => {
    expect(avecOffres([base], { releve: releve.releve, produits: {} }, t, false)[0].horsVente).toBe(false)
  })
  it('chaque correspondance vise un produit du catalogue, EAN à 8 ou 13 chiffres', () => {
    const ids = new Set((brut as ProduitCatalogue[]).map((p) => p.id))
    for (const [k, v] of Object.entries(corr)) {
      if (k.startsWith('_')) continue
      expect(ids.has(k)).toBe(true)
      for (const e of (v as { eans: string[] }).eans) expect(e).toMatch(/^\d{8}$|^\d{13}$/)
    }
  })
})
