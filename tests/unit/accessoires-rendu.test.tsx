/**
 * Rendu des pages et du tableau de la catégorie « accessoires » avec un relevé Amazon simulé (le vrai arrive la nuit) :
 * cartes avec photo, prix daté et bouton par /go/, ligne des robots qui conviennent, tableau des mesures.
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { pagesCalculees } from '@/lib/accessoires/calcul'
import type { Principal, ReleveAccessoires } from '@/lib/accessoires/types'
import { PageAccessoire } from '@/components/accessoires/PageAccessoire'
import { accessoires } from '@/niches/robot-tondeuse/accessoires'

const img = 'https://m.media-amazon.com/images/I/abc._SL500_.jpg'
const releve: ReleveAccessoires = {
  version: 1, trouve: '2026-12-06T20:10Z', releve: '2026-12-06T20:10Z',
  rubriques: { abris: [
    { asin: 'B0AAAAAAA1', titre: 'Abri pour robot tondeuse universel en métal 100 x 80 x 50 cm', marque: 'Exemple', rang: 4 },
    { asin: 'B0AAAAAAA2', titre: 'Garage robot tondeuse bois avec porte 70 x 55 x 35 cm', marque: 'Bois & Co', rang: 9 },
    { asin: 'B0AAAAAAA3', titre: 'Abri robot tondeuse pour Husqvarna Automower', marque: 'X', rang: 12 },
    { asin: 'B0AAAAAAA4', titre: 'Toit de protection robot tondeuse 90 x 70 x 45 cm', marque: 'Y', rang: 30 },
  ] },
  produits: { B0AAAAAAA1: { image: img, prix: 89.9 }, B0AAAAAAA2: { image: img, prix: 129 }, B0AAAAAAA3: { image: null, prix: null }, B0AAAAAAA4: { image: img, prix: 59 } },
}
const robots: Principal[] = [
  { id: 'husqvarna-automower-305', nom: 'Husqvarna Automower 305', marque: 'Husqvarna', href: '/avis-husqvarna-automower-305', longueur_cm: 57, largeur_cm: 43, hauteur_cm: 25, source: { label: 'Fiche', url: 'https://x', lu_le: '2026-12-06' } },
  { id: 'segway-navimow-x420', nom: 'Segway Navimow X420', marque: 'Segway', href: '/avis-segway-navimow-x4', longueur_cm: 85, largeur_cm: 61, hauteur_cm: 35.1 },
]

describe('page d’accessoires avec un relevé', () => {
  const pages = pagesCalculees({ ...accessoires, releve }, robots, Date.parse('2026-12-07T06:00Z'))
  const hub = pages.find((x) => x.hub)!
  const html = renderToStaticMarkup(<PageAccessoire s={hub} soeurs={pages} principaux={robots} jour={releve.releve} jsonLd={[]} />)
  it('ouvre le hub à 4 articles et liste les cartes par rang', () => {
    expect(hub.indexable).toBe(true)
    expect(html.match(/class="acc-carte"/g)?.length).toBe(4)
    expect(html).toContain('/go/')
    expect(html).toMatch(/89,90\s€/)
  })
  it('nomme les robots qui entrent, d’après les mesures', () => {
    expect(html).toContain('Assez grand pour')
    expect(hub.articles[0].compatibles.map((p) => p.id)).toEqual(['husqvarna-automower-305', 'segway-navimow-x420'])
    expect(hub.articles.find((a) => a.asin === 'B0AAAAAAA2')!.compatibles.map((p) => p.id)).toEqual(['husqvarna-automower-305'])
  })
  it('tableau des mesures et aucun lien sortant hors /go/', () => {
    expect(html).toContain('57 × 43 × 25 cm')
    expect(html).not.toMatch(/href="https?:\/\//)
  })
  it('sous-pages filtrées : bois et Husqvarna', () => {
    expect(pages.find((x) => x.p.slug === 'abri-robot-tondeuse-bois')!.articles.map((a) => a.asin)).toEqual(['B0AAAAAAA2'])
    expect(pages.find((x) => x.p.slug === 'abri-robot-tondeuse-husqvarna')!.articles.map((a) => a.asin)).toEqual(['B0AAAAAAA1', 'B0AAAAAAA2', 'B0AAAAAAA3', 'B0AAAAAAA4'])
  })
})
