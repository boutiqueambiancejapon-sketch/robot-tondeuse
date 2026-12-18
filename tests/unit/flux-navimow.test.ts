// Flux Awin Navimow (13/12/2026) : règles du relevé sur des lignes figées, jamais sur les prix du jour.
import { describe, expect, it } from 'vitest'
import { lireCsv, modeleNavimow, prixDuJour, releverNavimow, robotSeul } from '../../scripts/offres-navimow.mjs'
import { motifsCompat } from '@/lib/accessoires-navimow'

const robots = [
  { marque: 'Segway Navimow', modele: 'Navimow i205 AWD' },
  { marque: 'Segway Navimow', modele: 'Navimow i210 LiDAR Pro' },
  { marque: 'Segway Navimow', modele: 'Navimow i220 LiDAR' },
  { marque: 'Segway Navimow', modele: 'Navimow i105E' },
  { marque: 'Segway Navimow', modele: 'Navimow X315' },
]
const ligne = (title: string, price: string, extra: Record<string, string> = {}) => ({
  title, price, brand: 'Navimow', advertiser_name: 'Navimow FR', availability: 'in_stock', condition: 'new',
  aw_deep_link: `https://www.awin1.com/cread.php?awinmid=123746&ued=${encodeURIComponent(title)}`, mpn: title.slice(0, 8), id: title, sale_price: '', ...extra,
})

describe('flux Navimow', () => {
  it('lit le modèle dans la variante Shopify', () => {
    expect(modeleNavimow('Navimow i2 AWD robot tondeuse - Navimow i205 AWD | 500 m²')).toBe('i205 awd')
    expect(modeleNavimow('Segway Navimow i105 Robot Tondeuse｜500 ㎡ - i108e Robot Tondeuse｜800 ㎡')).toBe('i108e')
    expect(modeleNavimow('Navimow i2 LiDAR Pro robot tondeuse - Navimow i210 LiDAR Pro | 1000 m²')).toBe('i210 lidar pro')
    expect(modeleNavimow('Navimow X315 Robot Tondeuse｜1500m²')).toBe('x315')
  })

  it('écarte packs, garages, kits, reconditionnés et pièces', () => {
    expect(robotSeul('Navimow i2 AWD robot tondeuse - Navimow i205 AWD | Pack Sérénité Annuel')).toBe(false)
    expect(robotSeul('Navimow i2 LiDAR robot tondeuse avec Garage - Navimow i215 LiDAR | 1500 m²')).toBe(false)
    expect(robotSeul('Navimow i205 AWD + Kits de Lames Plus (lot de 2)')).toBe(false)
    expect(robotSeul('Navimow i105E robot tondeuse (95% Remis à neuf)')).toBe(false)
    expect(robotSeul('Navimow Batterie (10Ah) pour i220 LiDAR/i220 LiDAR Pro/X350')).toBe(false)
    expect(robotSeul('Navimow X3 robot tondeuse - Navimow X315 | 1500 m²')).toBe(true)
  })

  it('garde le prix soldé seulement dans sa période', () => {
    const now = new Date('2026-12-18T12:00:00Z')
    expect(prixDuJour({ price: '999.00 EUR', sale_price: '899.00 EUR', sale_price_effective_date: '' }, now)).toBe(899)
    expect(prixDuJour({ price: '999.00 EUR', sale_price: '899.00 EUR', sale_price_effective_date: '2026-11-01T00:00Z/2026-11-30T23:59Z' }, now)).toBe(999)
    expect(prixDuJour({ price: '999.00 EUR', sale_price: '' }, now)).toBe(999)
  })

  it('range robots sous la clé du nom et accessoires à part ; ruptures et garanties écartées', () => {
    const lignes = [
      ligne('Navimow i2 AWD robot tondeuse - Navimow i205 AWD | 500 m²', '899.00 EUR'),
      ligne('Navimow i2 AWD robot tondeuse - Navimow i205 AWD | Pack Sérénité Annuel', '999.00 EUR'),
      ligne('Navimow X315 Robot Tondeuse｜1500m²', '1699.00 EUR'),
      ligne('Navimow X3 robot tondeuse - Navimow X315 | 1500 m²', '1699.00 EUR'),
      ligne('Navimow i2 LiDAR robot tondeuse - Navimow i220 LiDAR | 2000 m²', '1599.00 EUR', { availability: 'out_of_stock' }),
      ligne('Navimow Batterie (10Ah) pour i220 LiDAR/i220 LiDAR Pro/H230/X350/X420', '399.99 EUR'),
      ligne('Seel 4-Year Product Protection Plan for Navimow i205 AWD - 142.99 / 4 Years', '142.99 EUR'),
      ligne('Navimow X4 robot tondeuse - Navimow X420 | 2000 m²', '2499.00 EUR'),
    ]
    const { offres, sansFiche } = releverNavimow(lignes, robots, '2026-12-18', new Date('2026-12-18T12:00:00Z'))
    const o = offres as Record<string, { navimow: { prix: number; date: string } }>
    expect(o['nom:segway navimow i205 awd'].navimow.prix).toBe(899)
    expect(o['nom:segway navimow x315'].navimow.date).toBe('2026-12-18')
    expect(o['nom:segway navimow i220 lidar']).toBeUndefined()
    const acc = Object.keys(offres).filter((k) => k.startsWith('acc:navimow:'))
    expect(acc).toHaveLength(1)
    expect(sansFiche).toEqual(['x420'])
  })

  it('lit un CSV à guillemets et BOM', () => {
    const l = lireCsv('﻿title,price\n"Garage S, noir","149.00 EUR"\n')
    expect(l).toEqual([{ title: 'Garage S, noir', price: '149.00 EUR' }])
  })

  it('compatibilité des pièces : modèle ou série, sans confondre LiDAR et LiDAR Pro', () => {
    const ok = (modele: string, texte: string) => motifsCompat(modele).some((re) => re.test(texte))
    expect(ok('Navimow i205 AWD', 'i205 awd i206 awd')).toBe(true)
    expect(ok('Navimow i205 AWD', 'i2 awd i1 series')).toBe(true)
    expect(ok('Navimow i220 LiDAR', 'i220 lidar pro')).toBe(false)
    expect(ok('Navimow i220 LiDAR Pro', 'i220 lidar i220 lidar pro h230')).toBe(true)
    expect(ok('Navimow X315', 'x3 x4 series')).toBe(true)
    expect(ok('Navimow X420', 'x3 series')).toBe(false)
    expect(ok('Navimow i105E', 'i105 i108 i205 awd')).toBe(true)
  })
})
