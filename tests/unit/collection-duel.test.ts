import { describe, expect, it } from 'vitest'
import { modele } from '@/niches/_modele'
import { collectionsServies, dansCollection, donneesCollection, MIN_PRODUITS } from '@/lib/modele/collection'
import { adresseDuel, donneesDuel, duelDuSlug, pairesDuel, verdictDuel } from '@/lib/modele/duel'
import { differences, seriesModele } from '@/lib/modele/radar'
import { robotsDuDuel, estDuelArticle } from '@/components/blog/DuelArticle'

const f = modele.fiches!

describe('collection du gabarit commun', () => {
  it('ne sert que les collections d’au moins 4 produits', () => {
    const servies = collectionsServies(f)
    expect(servies.map((c) => c.def.id).sort()).toEqual(['autonomes', 'legers'])
    for (const c of servies) expect(f.catalogue.filter((p) => dansCollection(p, c.def)).length).toBeGreaterThanOrEqual(MIN_PRODUITS)
  })
  it('une valeur non publiée ne fait jamais entrer un produit', () => {
    const g2 = f.catalogue.find((p) => p.id === 'marque-gamma-g2')!
    expect(dansCollection(g2, { id: 'x', label: 'x', champ: 'autonomie_min', max: 999 })).toBe(false)
  })
  it('cartes triées par note, chacune avec son mini-radar, prix médian des seuls prix datés', () => {
    const d = donneesCollection(f, 'produits', f.collections.find((c) => c.id === 'legers')!)
    const notes = d.cartes.map((c) => c.produit.note ?? -1)
    expect(notes).toEqual([...notes].sort((a, b) => b - a))
    expect(d.cartes.every((c) => c.produit.radar?.serie.id === c.produit.id)).toBe(true)
    expect(d.resume.modeles).toBe(4)
    expect(d.resume.prixMedian).toBe(359)
    expect(d.facettes.every((x) => x.nombre > 0 && x.nombre < 4)).toBe(true)
  })
})

describe('duel du gabarit commun', () => {
  it('chaque produit face à ses 2 voisins de prix, adresse dans l’ordre alphabétique', () => {
    const p = pairesDuel(f)
    expect(p.length).toBeGreaterThan(0)
    expect(p.every(([a, b]) => a < b)).toBe(true)
    expect(adresseDuel('z', 'a')).toBe('/a-vs-z')
    expect(duelDuSlug('marque-alpha-a1-vs-marque-gamma-g1', f)?.map((x) => x.id)).toEqual(['marque-alpha-a1', 'marque-gamma-g1'])
    expect(duelDuSlug('marque-gamma-g2-vs-marque-alpha-a1', f)).toBeNull()
  })
  it('tableau des seules différences', () => {
    const s = seriesModele(f, 'produits')
    const a = s.find((x) => x.id === 'marque-alpha-a2')!
    const b = s.find((x) => x.id === 'marque-beta-b2')!
    const lignes = differences([{ cle: 'garantie', label: 'Garantie' }, { cle: 'poids', label: 'Poids' }], [a, b])
    expect(lignes.map((l) => l.label)).toEqual(['Poids'])
  })
  it('verdict tiré des chiffres seulement', () => {
    const v = verdictDuel('A', 'B', [8, 6], [500, 300], [null, null]).map((x) => x.replace(/[\u00a0\u202f]/g, ' '))
    expect(v).toEqual(['Le A a la meilleure note : 8,0/10 contre 6,0/10.', 'Le B coûte 200 € de moins (prix publics datés).'])
    expect(verdictDuel('A', 'B', [null, 6], [null, 300], [null, null])).toEqual([])
    const d = donneesDuel(f, f.catalogue[0], f.catalogue[4])
    expect(d.series).toHaveLength(2)
    expect(d.diff.every((l) => new Set(l.valeurs).size > 1)).toBe(true)
  })
})

describe('duels de QRT', () => {
  it('reconnaît les duels et ne devine aucun robot', () => {
    expect(estDuelArticle('dreame-a2-3000-vs-mammotion-luba-3-awd-3000-comparatif')).toBe(true)
    expect(estDuelArticle('robot-tondeuse-vs-thermique')).toBe(false)
    const cite = (name: string) => ({ name, url: '#' })
    expect(robotsDuDuel('a-vs-b-comparatif', [cite('Robot inconnu X'), cite('Robot inconnu Y')])).toBeNull()
    // L'article cite d'abord un autre robot que ceux du titre : il est ignoré.
    const d = robotsDuDuel('dreame-a2-3000-vs-mammotion-luba-3-awd-3000-comparatif', [cite('Dreame A1 Pro'), cite('Mammotion LUBA 3 AWD 3000'), cite('Dreame A2 3000')])
    expect(d?.map((r) => r.id)).toEqual(['dreame-a2-3000', 'mammotion-luba-3-awd-3000'])
    // Un côté sans robot cité dans la base : pas de bloc.
    expect(robotsDuDuel('dreame-a2-3000-vs-segway-navimow-x4-comparatif', [cite('Dreame A2 3000'), cite('Mammotion LUBA 3 AWD 3000')])).toBeNull()
  })
})
