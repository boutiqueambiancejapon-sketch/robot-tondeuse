import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { SITES } from '@/niches'
import { Carte } from '@/components/gc/Carte'
import PHOTOS from '@/niches/literie/photos-produits.json'

// Photos produits des marchands (accord du propriétaire, 08/12/2026) : webp servis par le site, ≤ 120 Ko, 800 px de
// large au plus, jamais une image à slogan ou à badge (« Élu N°1 », bannières « main_slider », « Slide1 »).
const s = SITES.literie!
const P = s.gabaritC!.profil!
const cat = s.fiches!.catalogue
const photos = PHOTOS as Record<string, { src: string; marchand: string; largeur: number; hauteur: number; origine: string }>

describe('photos produits literie', () => {
  it('chaque photo vise un modèle du catalogue, un fichier léger, le bon marchand', () => {
    expect(Object.keys(photos).length).toBeGreaterThan(100)
    for (const [id, ph] of Object.entries(photos)) {
      const p = cat.find((x) => x.id === id)
      expect(p, id).toBeTruthy()
      expect(ph.marchand, id).toBe(p!.offres![0].marchand)
      const fichier = path.join(process.cwd(), 'public', ph.src)
      expect(fs.existsSync(fichier), fichier).toBe(true)
      expect(fs.statSync(fichier).size, id).toBeLessThanOrEqual(120 * 1024)
      expect(ph.largeur, id).toBeLessThanOrEqual(800)
      expect(ph.origine, id).not.toMatch(/numero-1|main_slider|Slide1|LEBONSUR/)
    }
  })
  it('le profil donne la photo, Doolit Dual compris (09/12)', () => {
    expect(P.photoProduit!(cat.find((x) => x.id === 'lm-simmons-sw1')!)?.marchand).toBe('lematelas.fr')
    expect(P.photoProduit!(cat.find((x) => x.id === 'doolit-dual')!)?.marchand).toBe('Doolit')
  })
  it('carte : texte alternatif = nom du produit, crédit « Photo : marchand »', () => {
    const html = renderToStaticMarkup(<Carte d={{ id: 'a', href: '/a', marque: 'M', modele: 'X', nom: 'M X', specs: '', image: { src: '/x.webp', source: 'Doolit', credit: true }, offres: [], attrs: {} }} />)
    expect(html).toContain('alt="M X"')
    expect(html).toContain('Photo : Doolit')
    const amazon = renderToStaticMarkup(<Carte d={{ id: 'a', href: '/a', marque: 'M', modele: 'X', nom: 'M X', specs: '', image: { src: '/x.webp', source: 'Amazon' }, offres: [], attrs: {} }} />)
    expect(amazon).not.toContain('photo-credit')
  })
})
