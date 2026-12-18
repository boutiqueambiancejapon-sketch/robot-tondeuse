import { describe, expect, it } from 'vitest'
import { mediane, pagePrix, quantile, type ModelePrix } from '@/lib/prix'
import { pagePrixC } from '@/lib/gc/prix'
import { prixV2 } from '@/lib/gc/v2'
import { produitsA } from '@/lib/ga/donnees'
import { videoprojecteur } from '@/niches/videoprojecteur'
import { literie } from '@/niches/literie'
import { hubsBudgetC } from '@/lib/gc/donnees'

const m = (id: string, prix: number | null, note: number | null, valeurs: Record<string, unknown> = {}): ModelePrix => ({ id, nom: id.toUpperCase(), prix, note, valeurs })

describe('page « prix d’un … » du moteur (lib/prix.ts)', () => {
  it('médiane et quartiles', () => {
    expect(mediane([3, 1, 2])).toBe(2)
    expect(mediane([1, 2, 3, 4])).toBe(2.5)
    expect(quantile([0, 10], 0.25)).toBe(2.5)
  })
  it('générique : aucun mot de niche, un modèle sans prix ou sans note n’entre dans aucun calcul', () => {
    const tous = [m('a', 100, 6, { l: 500, k: false }), m('b', 300, 7, { l: 1000, k: true }), m('c', 900, 8, { l: 3000, k: true }), m('d', null, 9), m('e', 50, null)]
    const p = pagePrix({}, ['robot', 'robots'], 'robot', tous, [], [{ nom: 'malin', ids: new Set(['b', 'c']) }], [{ max: 200, adresse: '/x-200' }, { max: 500, adresse: '/x-500' }], [{ champ: 'l', titre: 'la lumière médiane', mode: 'mediane' }, { champ: 'k', titre: 'la part de malins', mode: 'part' }], '2026-12-06T02:00:00Z')
    expect(p.slug).toBe('prix-robot')
    expect(p.titre.length).toBeLessThanOrEqual(60)
    expect(p.modeles.map((x) => x.id)).toEqual(['a', 'b', 'c'])
    expect(p.types[0]).toMatchObject({ nom: 'malin', n: 2, mediane: 600 })
    expect(p.tranches.map((t) => t.label)).toEqual(['Moins de 200 €', '200 à 500 €', '500 € et plus'])
    expect(p.tranches.map((t) => t.valeurs[1])).toEqual(['0 %', '100 %', '100 %'])
    expect(p.indexable).toBe(false)
    expect(JSON.stringify(p)).not.toMatch(/vidéoprojecteur|lumens/)
  })
})

describe('Meilleur Vidéoprojecteur : /prix-videoprojecteur', () => {
  const f = videoprojecteur.fiches!
  const c = videoprojecteur.gabaritC!
  const p = pagePrixC(c, f)!
  it('adresse de la carte des intentions, titre sur la requête, pas de concurrence avec « pas cher »', () => {
    expect(p.slug).toBe('prix-videoprojecteur')
    expect(p.titre).toMatch(/^Prix d’un vidéoprojecteur/)
    expect(p.titre.length).toBeLessThanOrEqual(60)
    expect(p.titre).not.toMatch(/pas cher|moins de/i)
    for (const h of hubsBudgetC(c, f)) expect(h.titre.toLowerCase()).not.toMatch(/^prix d/)
  })
  it('chaque prix affiché est le prix du jour du modèle, tri croissant', () => {
    const parId = new Map(produitsA(f).map((x) => [x.p.id, x]))
    for (const x of p.modeles) expect(x.prix).toBe(prixV2(f, parId.get(x.id)!.p))
    for (let i = 1; i < p.modeles.length; i++) expect(p.modeles[i]!.prix!).toBeGreaterThanOrEqual(p.modeles[i - 1]!.prix!)
  })
  it('types demandés : portable, 4K, laser, ultra courte focale', () => {
    expect(p.types.map((t) => t.nom)).toEqual(expect.arrayContaining(['portable', '4K', 'laser', 'ultra courte focale']))
    for (const t of p.types) expect(t.adresse).toMatch(/^\/videoprojecteur-/)
  })
})

describe('Quel matelas choisir : /prix-matelas (règles et taille commune)', () => {
  const f = literie.fiches!
  const c = literie.gabaritC!
  const p = pagePrixC(c, f)!
  const cat = new Map(f.catalogue.map((x) => [x.id, x]))
  it('matelas adulte seulement, chacun au prix relevé en 140 × 190', () => {
    expect(p.slug).toBe('prix-matelas')
    expect(p.modeles.length).toBeGreaterThan(0)
    for (const x of p.modeles) {
      const q = cat.get(x.id)!
      expect(q.caracteristiques.famille).toBe('matelas')
      expect(q.caracteristiques.public).toBe('adulte')
      expect(x.prix).toBe(q.prix_tailles!['140x190']!.prix)
    }
  })
  it('tableau par taille : prix relevé dans la taille de la ligne, taille commune absente du « En bref »', () => {
    const cles: Record<string, string> = { '90 × 190': '90x190', '140 × 200': '140x200', '160 × 200': '160x200', '180 × 200': '180x200', '140 × 190': '140x190' }
    for (const t of p.types) {
      const k = cles[t.nom]!
      expect(t.min.prix).toBe(cat.get(t.min.id)!.prix_tailles![k]!.prix)
      expect(t.max.prix).toBe(cat.get(t.max.id)!.prix_tailles![k]!.prix)
    }
    expect(p.retenir.filter((r) => r.startsWith('140 × 190'))).toHaveLength(0)
    expect(p.titreTypes).toMatch(/taille/)
    const qs = p.faq.map((x) => x.q.replace(/\s+/g, ' '))
    expect(new Set(qs).size).toBe(qs.length)
  })
})
