/**
 * Catégorie « accessoires » du moteur (mission du propriétaire du 06/12/2026) : lecture des mesures et de la charge,
 * compatibilité, relevé Amazon de nuit (appels simulés), pages des deux sites (500 mots, titres, aucun lien externe),
 * aucun mot d'une niche dans le code commun.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { articlesPage, articlesRubrique, convient, lireCharge, lireDimensions, motsRediges, nomCourt, pageIndexable } from '@/lib/accessoires/calcul'
import type { Principal, ReleveAccessoires, RubriqueAccessoires } from '@/lib/accessoires/types'
import { garderAccessoire, rechercheAccessoiresDue, releverAccessoires } from '../../scripts/lib/accessoires-amazon.mjs'
import { accessoires as acQRT } from '@/niches/robot-tondeuse/accessoires'
import { accessoires as acVP } from '@/niches/videoprojecteur/accessoires'

const img = 'https://m.media-amazon.com/images/I/abc._SL500_.jpg'

describe('mesures lues dans un titre Amazon', () => {
  it('lit trois cotes en cm ou en mm', () => {
    expect(lireDimensions('Abri pour robot tondeuse universel 88 x 70 x 50 cm, toit en métal')).toEqual({ a: 88, b: 70, c: 50 })
    expect(lireDimensions('Garage robot 880×700×500 mm')).toEqual({ a: 88, b: 70, c: 50 })
    expect(lireDimensions('Garage 95,5 x 72 x 48cm')).toEqual({ a: 95.5, b: 72, c: 48 })
  })
  it('ne lit rien sans unité ou hors bornes', () => {
    expect(lireDimensions('Abri robot 2025 modèle 3 x 4')).toBeNull()
    expect(lireDimensions('Garage 1 x 2 x 3 cm')).toBeNull()
  })
  it('lit la charge annoncée', () => {
    expect(lireCharge('Support plafond universel, charge max 15 kg, rotation 360°')).toBe(15)
    expect(lireCharge('Trépied réglable jusqu’à 5 kg')).toBe(5)
    expect(lireCharge('Support mural 10kg max')).toBe(10)
    expect(lireCharge('Support plafond noir')).toBeNull()
  })
  it('raccourcit un titre long', () => {
    expect(nomCourt('Abri robot tondeuse universel en métal, toit incliné pour Husqvarna Worx Gardena 88 x 70 x 50 cm')).toBe('Abri robot tondeuse universel en métal')
    expect(nomCourt('Garage universel pour robot de tonte avec toit incliné et parois - noir').length).toBeLessThanOrEqual(81)
  })
})

describe('compatibilité', () => {
  const robot: Principal = { id: 'r', nom: 'Robot R', marque: 'Marque', href: '/avis-r', longueur_cm: 57, largeur_cm: 43, hauteur_cm: 25 }
  const dim = { mode: 'dimensions', marge_cm: 5, margeHaut_cm: 3 } as const
  it('garde la marge en longueur, largeur et hauteur, dans les deux sens', () => {
    expect(convient({ asin: 'A', titre: 'Abri 62 x 48 x 28 cm', marque: '' }, robot, dim)).toBe(true)
    expect(convient({ asin: 'A', titre: 'Abri 48 x 62 x 28 cm', marque: '' }, robot, dim)).toBe(true)
    expect(convient({ asin: 'A', titre: 'Abri 61 x 48 x 28 cm', marque: '' }, robot, dim)).toBe(false)
    expect(convient({ asin: 'A', titre: 'Abri 62 x 48 x 27 cm', marque: '' }, robot, dim)).toBe(false)
  })
  it('ne conclut rien sans mesure', () => {
    expect(convient({ asin: 'A', titre: 'Abri robot noir', marque: '' }, robot, dim)).toBeNull()
    expect(convient({ asin: 'A', titre: 'Abri 62 x 48 x 28 cm', marque: '' }, { ...robot, hauteur_cm: null }, dim)).toBeNull()
  })
  it('charge : poids plus la marge', () => {
    const p = { ...robot, poids_kg: 6.9 }
    expect(convient({ asin: 'S', titre: 'Support plafond charge max 10 kg', marque: '' }, p, { mode: 'charge', marge_pct: 20 })).toBe(true)
    expect(convient({ asin: 'S', titre: 'Support plafond charge max 8 kg', marque: '' }, p, { mode: 'charge', marge_pct: 20 })).toBe(false)
  })
})

describe('liste d’une rubrique et ouverture à Google', () => {
  const r: RubriqueAccessoires = { id: 'x', un: 'abri', des: 'abris', compat: { mode: 'dimensions', marge_cm: 5, margeHaut_cm: 3 }, surFiche: { titre: 't', lien: 'l' }, hub: { slug: 'h', requetes: [], titre: 'H', description: 'd', court: 'c', intro: ['mot '.repeat(500)], retenir: [], sections: [], faq: [] }, sousPages: [] }
  const releve: ReleveAccessoires = { version: 1, trouve: '2026-12-06T20:10Z', releve: '2026-12-06T20:10Z', rubriques: { x: [{ asin: 'B2', titre: 'Garage bois 90 x 70 x 50 cm', marque: 'M', rang: 20 }, { asin: 'B1', titre: 'Abri métal pour Husqvarna', marque: 'N', rang: 3 }] }, produits: { B1: { image: img, prix: 59.9 }, B2: { image: img, prix: 120 } } }
  const robots: Principal[] = [{ id: 'r', nom: 'R', marque: 'Husqvarna', href: '/r', longueur_cm: 57, largeur_cm: 43, hauteur_cm: 25 }]
  it('trie par rang, garde prix et photo d’un relevé frais, les retire après 24 h', () => {
    const frais = articlesRubrique(r, releve, robots, Date.parse('2026-12-07T08:00Z'))
    expect(frais.map((a) => a.asin)).toEqual(['B1', 'B2'])
    expect(frais[0].prix).toBe(59.9)
    expect(frais[0].marquesCitees).toEqual(['Husqvarna'])
    expect(frais[1].compatibles.map((p) => p.id)).toEqual(['r'])
    const vieux = articlesRubrique(r, releve, robots, Date.parse('2026-12-08T08:00Z'))
    expect(vieux.every((a) => a.prix === null && a.image === null)).toBe(true)
  })
  it('filtre une sous-page par mot ou par marque', () => {
    const tous = articlesRubrique(r, releve, robots, Date.parse('2026-12-07T08:00Z'))
    expect(articlesPage({ ...r.hub, filtre: { motif: 'bois' } }, tous, releve, r).map((a) => a.asin)).toEqual(['B2'])
    expect(articlesPage({ ...r.hub, filtre: { marque: 'Husqvarna' } }, tous, releve, r).map((a) => a.asin)).toEqual(['B1', 'B2'])
  })
  it('noindex sous 4 articles ou sous 500 mots', () => {
    expect(pageIndexable(r, r.hub, 3)).toBe(false)
    expect(pageIndexable(r, r.hub, 4)).toBe(true)
    expect(pageIndexable(r, { ...r.hub, intro: ['court'] }, 10)).toBe(false)
  })
})

describe('relevé de nuit (appels simulés)', () => {
  const silence = { ...console, log: () => {}, error: () => {} }
  const regles = { rubriques: { x: { requetes: ['abri'], pages: [1], garder: 'abri', exclure: 'housse', prixMin: 20 } } }
  const rep = (status: number, json: unknown) => ({ ok: status === 200, status, json: async () => json })
  const item = (asin: string, titre: string, prix: number) => ({ asin, itemInfo: { title: { displayValue: titre }, byLineInfo: { brand: { displayValue: 'M' } }, features: { displayValues: ['Dimensions 88 x 70 x 50 cm'] } }, images: { primary: { large: { url: img } } }, offersV2: { listings: [{ price: { money: { amount: prix } } }] } })
  it('cherche, filtre, relit les prix ; repart sans les puces si l’API les refuse', async () => {
    const appels: string[] = []
    let refus = true
    const appel = async (route: string, corps: { resources: string[] }) => {
      appels.push(route)
      if (route === 'searchItems') {
        if (refus && corps.resources.includes('itemInfo.features')) { refus = false; return rep(400, {}) }
        return rep(200, { searchResult: { items: [item('B1', 'Abri robot tondeuse', 79), item('B2', 'Housse abri robot', 25), item('B3', 'Abri robot', 5)] } })
      }
      return rep(200, { itemsResult: { items: [item('B1', 'Abri robot tondeuse', 82)] } })
    }
    const r = await releverAccessoires({ regles, appel, avant: null, pause: async () => {}, journal: silence })
    expect(r.rubriques.x.map((a: { asin: string }) => a.asin)).toEqual(['B1'])
    expect(r.produits.B1.prix).toBe(82)
    expect(appels).toEqual(['searchItems', 'searchItems', 'getItems'])
  })
  it('garde le relevé précédent si tout échoue', async () => {
    const avant = { version: 1, trouve: new Date().toISOString(), releve: '2026-12-01T00:00Z', rubriques: { x: [{ asin: 'B1', titre: 'Abri', marque: '' }] }, produits: {} }
    const r = await releverAccessoires({ regles, appel: async () => rep(500, {}), avant, pause: async () => {}, journal: silence })
    expect(r.rubriques).toEqual(avant.rubriques)
  })
  it('recherche due : rubrique nouvelle ou plus de 7 jours', () => {
    expect(rechercheAccessoiresDue(null, regles)).toBe(true)
    expect(rechercheAccessoiresDue({ version: 1, trouve: new Date().toISOString(), rubriques: { x: [] } }, regles)).toBe(false)
    expect(rechercheAccessoiresDue({ version: 1, trouve: new Date().toISOString(), rubriques: {} }, regles)).toBe(true)
    expect(rechercheAccessoiresDue({ version: 1, trouve: '2026-11-01T00:00Z', rubriques: { x: [] } }, regles)).toBe(true)
  })
  it('règles des sites : garde un abri et un support, écarte housse, abri à outils et projecteur', () => {
    const qrt = JSON.parse(fs.readFileSync('niches/robot-tondeuse/accessoires/recherche.json', 'utf8')).rubriques.abris
    const vp = JSON.parse(fs.readFileSync('niches/videoprojecteur/accessoires/recherche.json', 'utf8')).rubriques.supports
    const a = (titre: string, prix = 89) => ({ asin: 'B0X', titre, image: img, prix })
    expect(garderAccessoire(a('Abri pour robot tondeuse, garage universel en métal 88 x 70 x 50 cm'), qrt)).toBe(true)
    expect(garderAccessoire(a('Housse de protection pour abri robot tondeuse'), qrt)).toBe(false)
    expect(garderAccessoire(a('Abri à outils en résine 2 m²'), qrt)).toBe(false)
    expect(garderAccessoire(a('Robot tondeuse 1000 m² avec garage', 699), qrt)).toBe(false)
    expect(garderAccessoire(a('Support plafond universel pour vidéoprojecteur, charge max 15 kg', 29), vp)).toBe(true)
    expect(garderAccessoire(a('Vidéoprojecteur 4K WiFi Bluetooth, support 4K, 12000 lumens', 129), vp)).toBe(false)
    expect(garderAccessoire(a('Écran de projection 100 pouces avec support', 59), vp)).toBe(false)
  })
})

describe('pages des sites', () => {
  const pages = [...acQRT.rubriques, ...acVP.rubriques].flatMap((r) => [r.hub, ...r.sousPages])
  it.each(pages.map((p) => [p.slug, p] as const))('%s : 500 mots, titre ≤ 60, aucun lien externe', (_s, p) => {
    expect(motsRediges(p)).toBeGreaterThanOrEqual(500)
    expect((p.seoTitle ?? p.titre).length).toBeLessThanOrEqual(60)
    expect(p.description.length).toBeLessThanOrEqual(170)
    expect(JSON.stringify({ ...p, sources: [] })).not.toMatch(/https?:\/\//)
    expect(p.retenir.length).toBeGreaterThanOrEqual(4)
    expect(p.faq.length).toBeGreaterThanOrEqual(5)
  })
  it('adresses uniques', () => {
    expect(new Set(pages.map((p) => p.slug)).size).toBe(pages.length)
  })
  it('aucune tournure interdite', () => {
    const t = JSON.stringify(pages)
    expect(t).not.toMatch(/test[ée]|notre test|nous avons essay|incroyable|r[ée]volutionnaire|crucial|essentiel|indispensable|incontournable|il convient de|force est de|ce qui |ce que /i)
  })
  it('chaque robot mesuré existe dans la base', () => {
    const base = new Set(JSON.parse(fs.readFileSync('data/robots-tondeuses.json', 'utf8')).map((r: { id: string }) => r.id))
    expect(Object.keys(acQRT.mesures ?? {}).filter((id) => !base.has(id))).toEqual([])
  })
})

describe('aucun texte propre à une niche dans le code commun des accessoires', () => {
  const fichiers = ['lib/accessoires/types.ts', 'lib/accessoires/calcul.ts', 'lib/accessoires/pages.ts', 'scripts/lib/accessoires-amazon.mjs', 'components/accessoires/PageAccessoire.tsx', 'components/accessoires/CarteAccessoire.tsx', 'components/accessoires/TableauMesures.tsx', 'components/accessoires/BlocAccessoires.tsx', 'components/accessoires/routes.tsx']
  it.each(fichiers)('%s', (f) => {
    const code = fs.readFileSync(path.join(process.cwd(), f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    expect(code).not.toMatch(/vid[ée]o|projecteur|lumens?\b|aspirateur|tondeuse|piscine|\babris?\b/i)
  })
})
