/** Matrice d'intentions (scripts/mots-cles/intentions.mjs, propriétaire 06/12/2026) : familles × entités, une requête = une page. */
import { describe, expect, it } from 'vitest'
import { SITES } from '@/niches'
import { entitesNiche } from '@/lib/intentions'
import { completer, matrice, norme } from '@/scripts/mots-cles/intentions.mjs'
import vp from '@/niches/videoprojecteur/intentions.json'
import ra from '@/niches/robot-aspirateur/intentions.json'

describe.each(['videoprojecteur', 'robot-aspirateur'])('matrice de %s', (id) => {
  const e = entitesNiche(SITES[id]!)!
  const g = matrice(e, {})
  it('couvre les familles communes', () => {
    const fam = new Set(g.map((x: { famille: string }) => x.famille))
    for (const k of ['meilleur', 'budget', 'prix', 'promo', 'marque', 'avis', 'alternative', 'definition', 'probleme']) expect(fam).toContain(k)
  })
  it('une requête = une page', () => {
    const vues = new Set<string>()
    for (const x of g as { requete: string }[]) {
      expect(vues.has(norme(x.requete)), x.requete).toBe(false)
      vues.add(norme(x.requete))
    }
  })
  it('chaque palier de prix a sa requête et son adresse', () => {
    for (const p of e.paliers) expect(g.some((x: { requete: string; adresse: string }) => x.requete === p.requete && x.adresse === p.adresse)).toBe(true)
  })
  it('la carte écrite ne vise pas deux pages pour une requête', () => {
    const carte = (id === 'videoprojecteur' ? vp : ra).intentions as { requete: string; adresse: string }[]
    const par = new Map<string, string>()
    for (const i of carte) {
      const k = norme(i.requete)
      if (par.has(k)) expect(i.adresse, k).toBe(par.get(k))
      par.set(k, i.adresse)
    }
  })
})

describe('compléter une carte', () => {
  it('garde l’adresse rédigée, sauf pour un palier de prix', () => {
    const carte = [{ requete: 'meilleur x', adresse: '/a', type: 'hub' }, { requete: 'x moins de 100 euros', adresse: '/vieux', type: 'hub' }]
    const gen = [{ requete: 'Meilleur X', adresse: '/b', type: 'hub', famille: 'meilleur', statut: 'servie' }, { requete: 'x moins de 100 euros', adresse: '/x-moins-de-100-euros', type: 'hub', famille: 'budget', statut: 'servie' }]
    const out = completer(carte, gen)
    expect(out).toHaveLength(2)
    expect(out[0].adresse).toBe('/a')
    expect(out[1].adresse).toBe('/x-moins-de-100-euros')
  })
  it('une page à produire déjà traitée par une page rédigée vise cette page', () => {
    const out = completer([{ requete: 'mur ou écran pour x', adresse: '/guides/mur-ou-ecran-x', type: 'article' }], [{ requete: 'écran x', adresse: '/guides/ecran-x', type: 'article', famille: 'accessoire', statut: 'a-produire', terme: 'écran' }])
    expect(out[1]).toMatchObject({ adresse: '/guides/mur-ou-ecran-x', statut: 'servie' })
    expect(out[1].terme).toBeUndefined()
  })
})
