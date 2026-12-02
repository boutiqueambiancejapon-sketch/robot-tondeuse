import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { garderArticle, rechercheDue } from '../../scripts/lib/recherche-amazon.mjs'
import { autresModeles, cleModele, definition4kCredible, definitionDe, estPack, formatDe, marqueLisible, nomCourt, nommeUnNote } from '@/lib/gc/autres'

const regles = JSON.parse(readFileSync('niches/videoprojecteur/recherche-amazon.json', 'utf8'))
const img = 'https://m.media-amazon.com/images/I/abc._SL500_.jpg'
const art = (titre: string, prix = 499, noeud: string | null = 'Vidéoprojecteurs') => ({ asin: 'B0TEST0001', titre, image: img, prix, noeud })

describe('recherche Amazon des vidéoprojecteurs', () => {
  it('garde un vidéoprojecteur', () => {
    expect(garderArticle(art('XGIMI Horizon S Max Vidéoprojecteur 4K, 3100 lumens ISO, Dolby Vision'), regles)).toBe(true)
    expect(garderArticle(art('Mini Projecteur Portable WiFi 6 Bluetooth, compatible avec TV Stick, iOS, Android', 89), regles)).toBe(true)
  })
  it('écarte accessoires, reconditionnés et projecteurs de lumière', () => {
    expect(garderArticle(art('Lampe de rechange pour vidéoprojecteur Epson ELPLP96', 99, 'Lampes pour vidéoprojecteurs'), regles)).toBe(false)
    expect(garderArticle(art('Écran de projection 120 pouces pour vidéoprojecteur', 59, null), regles)).toBe(false)
    expect(garderArticle(art('Support plafond universel vidéoprojecteur', 25, null), regles)).toBe(false)
    expect(garderArticle(art('Epson EH-TW7100 vidéoprojecteur (Reconditionné)'), regles)).toBe(false)
    expect(garderArticle(art('Projecteur LED Extérieur 100W IP66', 45, 'Projecteurs d’extérieur'), regles)).toBe(false)
    expect(garderArticle(art('Projecteur ciel étoilé galaxie pour enfants', 39, 'Veilleuses'), regles)).toBe(false)
  })
  it('écarte un article sans photo Amazon ou trop bon marché', () => {
    expect(garderArticle({ ...art('BenQ W2720i vidéoprojecteur'), image: null }, regles)).toBe(false)
    expect(garderArticle(art('Vidéoprojecteur mini', 19), regles)).toBe(false)
  })
  it('relance la recherche après 7 jours', () => {
    const t = Date.parse('2026-12-02T00:00Z')
    expect(rechercheDue(null, t)).toBe(true)
    expect(rechercheDue({ version: 2, trouve: '2026-11-30T00:00Z' }, t)).toBe(false)
    expect(rechercheDue({ version: 2, trouve: '2026-11-20T00:00Z' }, t)).toBe(true)
    expect(rechercheDue({ trouve: '2026-11-30T00:00Z' }, t)).toBe(true)
  })
})

describe('autres modèles sur Amazon', () => {
  it('lit format, définition et nom dans le titre', () => {
    expect(definitionDe('Vidéoprojecteur 4K UHD laser')).toBe('4K')
    expect(definitionDe('Projecteur 1080P natif, 4K supporté')).toBe('Full HD')
    expect(definition4kCredible('4K', 'Mini projecteur 4K', 79)).toBe('Autre')
    expect(definition4kCredible('4K', 'Vidéoprojecteur 4K natif 3840 x 2160', 79)).toBe('4K')
    expect(formatDe('Projecteur portable avec batterie')).toBe('Portable')
    expect(nomCourt('Dangbei Atom Vidéoprojecteur Laser, 1200 lumens ISO, Google TV')).toBe('Dangbei Atom Vidéoprojecteur Laser')
  })
  it('écarte packs, doublons des modèles notés et fiches sans nom', () => {
    const cat = [{ marque: 'BenQ', modele: 'TK710' }, { marque: 'Samsung', modele: 'The Freestyle 2' }, { marque: 'Epson', modele: 'EH-TW7100' }] as never
    expect(nommeUnNote({ asin: 'X', marque: 'BenQ', titre: 'BenQ TK710STi Vidéoprojecteur' }, cat)).toBe(false)
    expect(nommeUnNote({ asin: 'X', marque: 'BenQ', titre: 'BenQ TK710 Vidéoprojecteur laser' }, cat)).toBe(true)
    expect(nommeUnNote({ asin: 'X', marque: 'Samsung', titre: 'SAMSUNG The Freestyle 2nd Gen SP-LFF3CLAXXXH' }, cat)).toBe(true)
    expect(nommeUnNote({ asin: 'X', marque: 'Epson', titre: 'Epson EH-TW7000 | Projecteur 4K' }, cat)).toBe(false)
    expect(estPack('Pack Home Cinéma Anti-Speckle : Valerion Pro2 avec écran motorisé')).toBe(true)
    expect(estPack('XGIMI Vibe One Videoprojecteur Portable Batterie + Toile 70"')).toBe(true)
    expect(estPack('Samsung The Freestyle Projecteur portable écran 100\'\'')).toBe(false)
    expect(marqueLisible('PHILIPS')).toBe('Philips')
    expect(marqueLisible('wowlink')).toBe('Wowlink')
    expect(marqueLisible('Soundcore')).toBe('Nebula')
    expect(nomCourt('[Apps intégrées] Vidéoprojecteur 2026 Upgraded avec WiFi 6')).toBe('Vidéoprojecteur 2026 Upgraded avec WiFi 6')
  })
  it('ne fusionne pas deux modèles voisins', () => {
    const r = { releve: '2026-12-02T08:00Z', produits: { E1: { image: img, prix: 449 }, E2: { image: img, prix: 970 }, W1: { image: img, prix: 154 }, W2: { image: img, prix: 145 } }, autres: { trouve: '2026-12-02T08:00Z', modeles: [
      { asin: 'E1', marque: 'Epson', titre: 'Epson EF-61W, Projecteur Smart TV HD intégrale 1080p, Portable, 700 lumens, Sound by Bose, Google TV' },
      { asin: 'E2', marque: 'Epson', titre: 'Epson EF-72, Projecteur Smart TV 4K Pro-UHD, Portable, 1 000 lumens, Sound by Bose, Google TV' },
      { asin: 'W1', marque: 'Wanbo', titre: 'Wanbo Cube 1 Pro Projecteur Smart avec Android TV & Google Play – Mini projecteur Portable' },
      { asin: 'W2', marque: 'Wanbo', titre: 'Wanbo Cube 1 Pro Projecteur Intelligent avec Android TV & Google Play – Mini projecteur Portable' },
    ] } }
    const l = autresModeles(r, [], Date.parse('2026-12-02T10:00Z'))
    expect(l.map((x) => x.asin).sort()).toEqual(['E1', 'E2', 'W2'])
  })
  it('regroupe les couleurs d’un même modèle', () => {
    expect(cleModele({ asin: 'A', marque: 'Yaber', titre: 'Yaber T2 Projecteur portable (Noir)' })).toBe(cleModele({ asin: 'B', marque: 'YABER', titre: 'Yaber T2 Projecteur portable (Blanc)' }))
  })
  it('montre une fiche par modèle, photo fraîche seulement, hors classement', () => {
    const r = {
      releve: '2026-12-02T08:00Z',
      produits: { A1: { image: img, prix: 300 }, A2: { image: img, prix: 280 }, B1: { image: null, prix: 900 }, C1: { image: img, prix: 1200 } },
      autres: {
        trouve: '2026-12-02T08:00Z',
        modeles: [
          { asin: 'A1', marque: 'Yaber', titre: 'Yaber T2 Projecteur portable, noir' },
          { asin: 'A2', marque: 'Yaber', titre: 'Yaber T2 Projecteur portable, blanc' },
          { asin: 'B1', marque: 'Sony', titre: 'Sony VPL-XW5000ES' },
          { asin: 'C1', marque: 'XGIMI', titre: 'XGIMI Mira' },
        ],
      },
    }
    const cat = [{ asin: 'C1', marque: 'XGIMI', versions: [{ asin: 'C1' }] }] as never
    const liste = autresModeles(r, cat, Date.parse('2026-12-02T10:00Z'))
    expect(liste.map((x) => [x.asin, x.versions])).toEqual([['A2', 2]])
    expect(autresModeles(r, cat, Date.parse('2026-12-04T10:00Z'))).toEqual([])
  })
})
