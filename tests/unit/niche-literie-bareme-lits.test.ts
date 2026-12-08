/** Barème des lits (niches/literie/lits.ts) : règles vérifiées sur tout le catalogue du jour, pas sur un modèle précis. */
import { describe, expect, it } from 'vitest'
import { literie } from '@/niches/literie'
import { noterProduit } from '@/lib/modele/note'
import { ageMin, deriverLit, ficheLue, litEnHauteur, normeApplicable, taillesCourantes } from '@/niches/literie/lits'
import type { ProduitCatalogue } from '@/niches/types'

const f = literie.fiches!
const lits = f.catalogue.filter((p) => p.categorie === 'lits')
const DECLARES = ['lit_norme', 'lit_age', 'lit_hauteurs', 'lit_label_bois', 'lit_usages']

describe('barème des lits', () => {
  it('note chaque lit sur 10 ou le laisse sans note, jamais hors bornes', () => {
    expect(lits.length).toBeGreaterThan(0)
    for (const p of lits) {
      const n = noterProduit(p, f.bareme)
      if (n.note === null) continue
      expect(n.note).toBeGreaterThanOrEqual(0)
      expect(n.note).toBeLessThanOrEqual(10)
      expect(n.confiance).toBeGreaterThanOrEqual(70)
    }
  })
  it('ne note jamais un lit dont la fiche n’a pas été lue, et n’y écrit jamais 0 pour une absence', () => {
    for (const p of lits.filter((x) => !ficheLue(x))) {
      expect(noterProduit(p, f.bareme).note).toBeNull()
      for (const k of DECLARES) expect(p.caracteristiques[k]).not.toBe(0)
    }
  })
  it('sort du calcul les critères sans objet', () => {
    for (const p of lits) {
      const ids = noterProduit(p, f.bareme).criteres.map((c) => c.id)
      expect(ids.includes('norme')).toBe(normeApplicable(p))
      expect(ids.includes('age')).toBe(p.caracteristiques.public !== 'adulte')
    }
  })
  it('ajoute les sources des normes aux seules fiches concernées', () => {
    for (const p of lits) {
      const officielle = p.sources.some((s) => /entreprises\.gouv\.fr|sante\.fr/.test(s.url))
      expect(officielle).toBe(normeApplicable(p) && ficheLue(p))
    }
    for (const p of f.catalogue.filter((x) => x.categorie !== 'lits')) expect(p.sources.some((s) => /entreprises\.gouv\.fr/.test(s.url))).toBe(false)
  })
  it('laisse les matelas et sommiers au barème du site', () => {
    const sans = { ...f.bareme, parCategorie: undefined }
    for (const p of f.catalogue.filter((x) => x.categorie !== 'lits')) expect(noterProduit(p, f.bareme)).toEqual(noterProduit(p, sans))
  })
  it('lit en hauteur annoncé avant 6 ans : âge à 0', () => {
    const p = { ...lits[0], modele: 'Superposé test', sources: [{ label: 'fiche test', url: 'x', lu_le: '2026-12-08' }], caracteristiques: { ...lits[0].caracteristiques, type_lit: 'superpose', public: 'enfant', age: 'dès 4 ans' } } as ProduitCatalogue
    expect(litEnHauteur(p)).toBe(true)
    expect(deriverLit(p, taillesCourantes(f.catalogue)).lit_age).toBe(0)
  })
  it('lit les âges et les tailles courantes', () => {
    expect(ageMin('dès la naissance')).toBe(0)
    expect(ageMin('déconseillé aux enfants de moins de 4 ans')).toBe(4)
    expect(ageMin('')).toBeNull()
    const t = taillesCourantes(f.catalogue)
    expect(t.has('90×190')).toBe(true)
    expect(t.has('80×160')).toBe(false)
  })
})
