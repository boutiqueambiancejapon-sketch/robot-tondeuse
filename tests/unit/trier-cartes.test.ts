import { describe, expect, it } from 'vitest'
import { trierCartes } from '@/components/gc/Boutique'
import type { CarteDonnees } from '@/components/gc/Carte'

// Recette du 13/12/2026 : la liste affichait « Prix croissant » sans être triée (la moins chère, 309 €, n'était pas en tête).
const c = (id: string, prixv: string): CarteDonnees => ({ id, href: null, marque: 'M', modele: id, nom: id, specs: '', image: null, offres: [], attrs: { prixv } })

describe('trierCartes', () => {
  const cartes = [c('a', '899'), c('b', ''), c('c', '309'), c('d', '1499')]
  it('« Prix croissant » : la moins chère en tête, sans prix en fin de liste', () => {
    expect(trierCartes(cartes, 'prixv:asc').map((x) => x.id)).toEqual(['c', 'a', 'd', 'b'])
  })
  it('« Prix décroissant » : la plus chère en tête', () => {
    expect(trierCartes(cartes, 'prixv:desc').map((x) => x.id)).toEqual(['d', 'a', 'c', 'b'])
  })
  it('autre tri par défaut (note) : ordre de la page inchangé', () => {
    expect(trierCartes(cartes, 'note:desc').map((x) => x.id)).toEqual(['a', 'b', 'c', 'd'])
  })
})
