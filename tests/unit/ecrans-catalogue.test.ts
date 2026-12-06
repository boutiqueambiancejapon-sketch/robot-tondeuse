import { describe, expect, it } from 'vitest'
import { noterProduit } from '@/lib/modele/note'
import type { ProduitCatalogue } from '@/niches/types'
import brut from '@/niches/videoprojecteur/ecrans/catalogue.json'
import { baremeEcrans } from '@/niches/videoprojecteur/ecrans/bareme'
import { caracteristiquesEcrans } from '@/niches/videoprojecteur/ecrans/caracteristiques'

const ecrans = brut as unknown as ProduitCatalogue[]

describe('rubrique « Écrans et toiles » : catalogue relevé le 06/12/2026', () => {
  it('au moins 10 écrans de marque, identifiants uniques, une source officielle datée chacun', () => {
    expect(ecrans.length).toBeGreaterThanOrEqual(10)
    expect(new Set(ecrans.map((e) => e.id)).size).toBe(ecrans.length)
    for (const e of ecrans) {
      expect(e.sources.length, e.id).toBeGreaterThan(0)
      for (const s of e.sources) expect(s.lu_le).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(e.sources.some((s) => /amazon\./.test(s.url)), e.id).toBe(false)
      if (e.asin) expect(e.asin).toMatch(/^B0[A-Z0-9]{8}$/)
    }
  })
  it('les champs de la note existent ; chaque caractéristique affichée existe sur chaque écran (null si non publiée)', () => {
    for (const e of ecrans) {
      for (const c of baremeEcrans.criteres) expect(c.champ in e.caracteristiques, `${e.id} ${c.champ}`).toBe(true)
      for (const k of caracteristiquesEcrans) expect(k.id in e.caracteristiques, `${e.id} ${k.id}`).toBe(true)
    }
  })
  it('barème sur 10 ; la plupart des écrans ont une note', () => {
    expect(baremeEcrans.criteres.reduce((s, c) => s + c.max, 0)).toBe(10)
    const notes = ecrans.map((e) => noterProduit(e, baremeEcrans).note)
    expect(notes.filter((n) => n !== null).length).toBeGreaterThanOrEqual(10)
  })
  it('sous-rubriques réellement cherchées : anti-lumière et motorisé ont 3 écrans ou plus', () => {
    expect(ecrans.filter((e) => e.caracteristiques.anti_lumiere === 1).length).toBeGreaterThanOrEqual(3)
    expect(ecrans.filter((e) => e.caracteristiques.motorise === 1).length).toBeGreaterThanOrEqual(3)
  })
})
