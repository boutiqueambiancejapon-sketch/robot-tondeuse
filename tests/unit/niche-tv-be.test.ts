// Niche tv-be (Quelle TV choisir, Belgique FR + NL) : données du flux, jumelles FR/NL, calcul de recul, libellés.
import { describe, expect, it } from 'vitest'
import catalogue from '@/niches/tv-be/catalogue.json'
import releve from '@/niches/tv-be/offres.json'
import { JUMELLES, hreflangs, jumelle } from '@/niches/tv-be/adresses'
import { fourchettePour, mesuresEcran, taillesConseillees } from '@/niches/tv-be/recul'
import { INTERFACE, prixLangue } from '@/lib/i18n/interface'
import { langueDe } from '@/lib/i18n/langue'

type Offre = { prix: number; url: string; url_nl: string | null; nom: string }
const offres = (releve as { produits: Record<string, Record<string, Offre>> }).produits

describe('catalogue tv-be', () => {
  it('ids uniques, une offre au moins par produit', () => {
    const ids = catalogue.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(Object.keys(offres[id] ?? {}).length).toBeGreaterThan(0)
  })
  it('aucun pack TV + barre de son, aucune année dans les noms affichés', () => {
    for (const p of catalogue) {
      expect(p.modele).not.toMatch(/\+|\(20\d\d\)/)
      for (const o of Object.values(offres[p.id])) expect(o.nom).not.toMatch(/\+|\(20\d\d\)/)
    }
  })
  it('chaque offre a un lien partenaire FR et NL par Awin', () => {
    for (const o of Object.values(offres).flatMap((x) => Object.values(x))) {
      expect(o.url).toMatch(/^https:\/\/www\.awin1\.com\//)
      expect(o.url_nl).toMatch(/^https:\/\/www\.awin1\.com\/cread\.php\?awinmid=\d+&awinaffid=\d+&ued=https%3A%2F%2Fwww\.(coolblue|vandenborre)\.be%2F/)
      expect(decodeURIComponent(o.url_nl!.split('ued=')[1])).not.toContain('/fr/')
    }
  })
  it('deux années d’une même série restent deux produits (LG QNED86 55 pouces)', () => {
    expect(catalogue.filter((p) => p.id.startsWith('lg-qned86-55')).length).toBe(2)
  })
})

describe('jumelles FR / NL', () => {
  it('chaque adresse est unique dans sa langue', () => {
    for (const i of [0, 1]) {
      const a = JUMELLES.map((j) => j[i])
      expect(new Set(a).size).toBe(a.length)
    }
  })
  it('aller-retour et hreflang', () => {
    expect(jumelle('/meilleure-tv', 'fr')).toBe('/beste-tv')
    expect(jumelle('/beste-tv', 'nl')).toBe('/meilleure-tv')
    expect(jumelle('/tv/lg-c6-65', 'nl')).toBe('/tv/lg-c6-65')
    expect(jumelle('/page-non-traduite', 'fr')).toBeNull()
    expect(hreflangs('/tv-65-inch', 'nl')).toEqual({
      'fr-BE': 'https://quelle-tv-choisir.be/tv-65-pouces',
      'nl-BE': 'https://welke-tv-kiezen.be/tv-65-inch',
      'x-default': 'https://quelle-tv-choisir.be/tv-65-pouces',
    })
    expect(jumelle('/tv-samsung', 'fr')).toBe('/samsung-tv')
    expect(hreflangs('/page-non-traduite', 'fr')).toEqual({})
  })
  it('une page prévue mais pas encore rédigée n’a pas de hreflang', () => {
    expect(hreflangs('/tv-ecocheques', 'nl')).toEqual({})
    expect(hreflangs('/tv-eco-cheques', 'fr')).toEqual({})
  })
  it('la page PS5 a sa jumelle (16/12/2026)', () => {
    expect(jumelle('/tv-gaming-ps5', 'fr')).toBe('/gaming-tv-ps5')
    expect(jumelle('/coolblue-of-vanden-borre', 'nl')).toBe('/coolblue-ou-vanden-borre')
    expect(hreflangs('/gaming-tv-ps5', 'nl')['fr-BE']).toBe('https://quelle-tv-choisir.be/tv-gaming-ps5')
  })
  it('la page distance a sa jumelle (14/12/2026)', () => {
    expect(jumelle('/distance-tv-canape', 'fr')).toBe('/tv-kijkafstand')
    expect(hreflangs('/tv-kijkafstand', 'nl')['fr-BE']).toBe('https://quelle-tv-choisir.be/distance-tv-canape')
  })
})

describe('recul et mesures', () => {
  it('2,5 m : de 60 à 82 pouces', () => {
    expect(fourchettePour(2.5)).toEqual([61, 82])
    expect(taillesConseillees(2.5, [43, 55, 65, 75, 85])).toEqual([65, 75])
    expect(taillesConseillees(1, [43, 55, 65])).toEqual([43])
  })
  it('TV 55 pouces : 139,7 cm de diagonale, écran 121,8 × 68,5 cm', () => {
    expect(mesuresEcran(55)).toEqual({ diagonale: 139.7, largeur: 121.8, hauteur: 68.5 })
  })
})

describe('interface bilingue', () => {
  it('chaque libellé existe dans les deux langues', () => {
    for (const [cle, v] of Object.entries(INTERFACE)) {
      expect(v.fr, cle).toBeTruthy()
      expect(v.nl, cle).toBeTruthy()
    }
  })
  it('prix au format belge', () => {
    expect(prixLangue(1499, 'fr')).toBe('1 499 €')
    expect(prixLangue(1499, 'nl')).toBe('€ 1.499')
    expect(prixLangue(742.9, 'fr')).toBe('742,90 €')
  })
  it('langue inconnue refusée', () => {
    expect(langueDe(undefined)).toBe('fr')
    expect(() => langueDe('de')).toThrow()
  })
})
