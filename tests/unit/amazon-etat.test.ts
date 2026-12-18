import { describe, expect, it } from 'vitest'
import { asinDeUrl, etatDansReleve, SEUIL_SANS_PRIX } from '@/lib/amazon-etat'
import { compterSansPrix } from '../../scripts/lib/photos-amazon.mjs'

const MAINTENANT = Date.parse('2026-12-18T08:00Z')
const rel = {
  releve: '2026-12-17T20:10Z',
  produits: { luba: { asin: 'B0GN6J68V4', prix: 2899 }, yuka: { asin: 'B0FJFW87T4' }, goat: { asin: 'B0DRFY1BDV' } },
  sansPrixAmazon: { B0FJFW87T4: 27, B0DRFY1BDV: SEUIL_SANS_PRIX - 1 },
}

describe('ligne Amazon : prix du dernier relevé seulement', () => {
  it("lit l'ASIN des adresses Amazon", () => {
    expect(asinDeUrl('https://www.amazon.fr/dp/B0GN6J68V4?tag=x')).toBe('B0GN6J68V4')
    expect(asinDeUrl('https://www.amazon.fr/Mammotion-LUBA-5000/dp/B0GR8MRCYC/')).toBe('B0GR8MRCYC')
    expect(asinDeUrl('https://www.amazon.fr/s?k=luba')).toBeNull()
    expect(asinDeUrl('https://www.husqvarna.com/fr/robots-tondeuses/automower-450x-nera/')).toBeNull()
  })
  it('prix et date du relevé de moins de 24 h', () => {
    expect(etatDansReleve(rel, 'B0GN6J68V4', MAINTENANT)).toMatchObject({ prix: 2899, date: '2026-12-17', horsStock: false })
  })
  it('relevé de plus de 24 h : aucun prix', () => {
    expect(etatDansReleve(rel, 'B0GN6J68V4', Date.parse('2026-12-19T21:00Z'))).toMatchObject({ prix: null, date: null, horsStock: false })
  })
  it('hors stock à partir de 7 relevés sans prix, pas avant', () => {
    expect(etatDansReleve(rel, 'B0FJFW87T4', MAINTENANT)).toMatchObject({ prix: null, horsStock: true })
    expect(etatDansReleve(rel, 'B0DRFY1BDV', MAINTENANT)).toMatchObject({ prix: null, horsStock: false })
  })
  it('ASIN inconnu : « Voir le prix »', () => {
    expect(etatDansReleve(rel, null, MAINTENANT)).toMatchObject({ prix: null, horsStock: false })
  })
})

describe('compteur du relevé de nuit', () => {
  it('remet à zéro avec un prix, ajoute 1 sans prix, garde le compte si le paquet a échoué', () => {
    const avant = { A: 3, B: 6, C: 2 }
    const parAsin = { A: { image: 'x', prix: 10 }, B: { image: 'x' } }
    const out = compterSansPrix(['A', 'B', 'C', 'D'], parAsin, new Set(['A', 'B', 'D']), avant)
    expect(out).toEqual({ B: 7, C: 2, D: 1 })
  })
})
