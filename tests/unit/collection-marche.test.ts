import { describe, expect, it } from 'vitest'
import { pointsFiltres, type PointCollection } from '@/lib/collection-marche'
import { pointsCollection } from '@/lib/server/collection-robots'

const p = (id: string, prix: number, note: number, cles: string[]): PointCollection => ({ id, nom: id, prix, note, cles, vedette: true, href: `/avis-${id}` })

describe('carte du marché de /robots-tondeuses', () => {
  it('les robots filtrés en couleur, le reste en gris sans lien ; noms sur le mieux noté et le moins cher', () => {
    const pts = [p('a', 900, 7, ['marque:worx']), p('b', 2000, 9, ['marque:worx']), p('c', 1500, 8, ['marque:kress']), p('d', 1200, 6, ['marque:worx'])]
    const r = pointsFiltres(pts, { marque: ['worx'] })
    expect(r.filter((x) => x.vedette).map((x) => x.id)).toEqual(['a', 'b', 'd'])
    expect(r.filter((x) => x.etiquette).map((x) => x.id).sort()).toEqual(['a', 'b'])
    expect(r.find((x) => x.id === 'c')).toMatchObject({ vedette: false, etiquette: false, href: undefined })
    expect(r.every((x) => !('cles' in x))).toBe(true)
  })

  it('sans filtre, tous les robots qui ont un prix public et une note ont leur point', () => {
    const { points, source } = pointsCollection()
    expect(points.length).toBeGreaterThan(80) // robots en carte seulement (photo), consigne du 30/11/2026
    expect(pointsFiltres(points, {}).every((x) => x.vedette)).toBe(true)
    expect(points.every((x) => x.cles.length > 0)).toBe(true)
    expect(source).toMatch(/^Prix publics des marques/)
  })
})
