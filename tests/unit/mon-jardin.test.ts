import { describe, expect, it } from 'vitest'
import { juger as jugerBrut, lireJardin, texteCarte } from '@/lib/mon-jardin'
import { pointsFiltres } from '@/lib/collection-marche'
import { pointsCollection } from '@/lib/server/collection-robots'

const j = { surface: 1000, pente: 35 }
// Espaces fines insécables de Intl remplacées pour lire les attentes.
const juger: typeof jugerBrut = (r, x) => {
  const v = jugerBrut(r, x)
  return { ...v, raison: v.raison.replace(/\u202f/g, ' ') }
}

describe('Mon jardin', () => {
  it('convient avec 20 % de surface et 10 points de pente de marge', () => {
    expect(juger({ surface_m2: 1200, pente_pct: 45 }, j)).toMatchObject({ verdict: 'convient', raison: '1 200 m² annoncés, pente 45 %' })
  })
  it('limite sans la marge, ou pente non publiée', () => {
    expect(juger({ surface_m2: 1000, pente_pct: 50 }, j).verdict).toBe('limite')
    expect(juger({ surface_m2: 3000, pente_pct: 40 }, j)).toMatchObject({ verdict: 'limite', raison: 'pente juste (40 % annoncés)' })
    expect(juger({ surface_m2: 3000, pente_pct: null }, j).raison).toBe('pente non publiée')
  })
  it('ne convient pas : le pire des deux critères l’emporte', () => {
    expect(juger({ surface_m2: 800, pente_pct: 80 }, j)).toMatchObject({ verdict: 'non', raison: 'trop petit (800 m² annoncés)' })
    expect(juger({ surface_m2: 800, pente_pct: 20 }, j).raison).toBe('trop petit (800 m² annoncés), pente trop forte (20 % annoncés)')
  })
  it('texte court des cartes, sans les chiffres déjà affichés', () => {
    expect(texteCarte(jugerBrut({ surface_m2: 3000, pente_pct: 40 }, j))).toBe('Limite : pente juste')
    expect(texteCarte(jugerBrut({ surface_m2: 800, pente_pct: 20 }, j))).toBe('Ne convient pas : trop petit, pente trop forte')
    expect(texteCarte(jugerBrut({ surface_m2: 3000, pente_pct: 80 }, j))).toBe('Convient à votre jardin')
  })
  it('refuse un jardin mal formé', () => {
    expect(lireJardin('{"surface":800,"pente":20}')).toEqual({ surface: 800, pente: 20, filtre: false })
    expect(lireJardin('{"surface":800,"pente":23}')).toBeNull()
    expect(lireJardin('{"surface":-5,"pente":20}')).toBeNull()
    expect(lireJardin('pas du json')).toBeNull()
    expect(lireJardin(null)).toBeNull()
  })
  it('la carte du marché accepte la liste des cartes gardées par le navigateur', () => {
    const { points } = pointsCollection()
    const ids = points.slice(0, 3).map((p) => p.id)
    expect(pointsFiltres(points, ids).filter((p) => p.vedette).map((p) => p.id)).toEqual(ids)
  })
})
