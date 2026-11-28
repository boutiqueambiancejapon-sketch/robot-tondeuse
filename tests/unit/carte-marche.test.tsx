import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CarteMarche } from '@/components/v2/gabarits/CarteMarche'
import { CADRE, echelles, etiquettes, type PointMarche } from '@/lib/modele/carte-marche'
import { mieuxEtMoinsCher, pointsRobots, sourcePrix } from '@/lib/carte-marche-robots'
import { CATALOGUE } from '@/lib/radar-fiche'
import { noteObjective } from '@/lib/note-objective'

const pts: PointMarche[] = [
  { id: 'a', nom: 'Marque A1', court: 'A1', prix: 600, note: 6.2, vedette: true, etiquette: true },
  { id: 'b', nom: 'Marque B2', court: 'B2', prix: 1200, note: 7.5, vedette: true, etiquette: true, provisoire: true },
  { id: 'c', nom: 'Marque C3', court: 'C3', prix: 1210, note: 7.5, vedette: true, etiquette: true },
  { id: 'd', nom: 'Autre D', prix: 6500, note: 4.1 },
]

describe('carte du marché : calculs', () => {
  it('garde tous les points dans le cadre et des graduations rondes espacées', () => {
    const e = echelles(pts)!
    for (const p of pts) {
      expect(e.x(p.prix)).toBeGreaterThanOrEqual(CADRE.l)
      expect(e.x(p.prix)).toBeLessThanOrEqual(CADRE.w - CADRE.r)
      expect(e.y(p.note)).toBeGreaterThanOrEqual(CADRE.t)
      expect(e.y(p.note)).toBeLessThanOrEqual(CADRE.h - CADRE.b)
    }
    expect(e.noteMin).toBe(4)
    expect(e.gradY[0]).toBe(10)
    e.gradX.slice(1).forEach((v, i) => expect(e.x(v) - e.x(e.gradX[i])).toBeGreaterThanOrEqual(46))
  })
  it('refuse une carte à un seul point', () => {
    expect(echelles([pts[0]])).toBeNull()
  })
  it('place les étiquettes de 2 points voisins sans les superposer', () => {
    const t = etiquettes(pts, echelles(pts)!)
    expect(t).toHaveLength(3)
    const boite = (e: (typeof t)[number]) => {
      const w = e.texte.length * 6.6
      return { x0: e.ancre === 'start' ? e.x : e.x - w, x1: e.ancre === 'start' ? e.x + w : e.x, y: e.y }
    }
    const [b, c] = [boite(t[1]), boite(t[2])]
    expect(b.x0 < c.x1 && c.x0 < b.x1 && Math.abs(b.y - c.y) < 14).toBe(false)
  })
})

describe('carte du marché : rendu', () => {
  it('dessine un point par produit, un cercle vide pour la note provisoire, et un tableau de secours', () => {
    const html = renderToStaticMarkup(<CarteMarche points={pts} vedettes="robots de test" autres="robots" source="Prix de test." />)
    expect(html.match(/class="g-carte__pt/g)).toHaveLength(3)
    expect(html.match(/g-carte__pt--vide/g)).toHaveLength(1)
    expect(html.match(/class="g-carte__autre"/g)).toHaveLength(1)
    expect(html).toContain('Voir les chiffres de la carte')
    expect(html).toContain('7,5/10 *')
    expect(html).toContain('aria-label="Carte du marché : 3 robots de test parmi 4 produits')
  })
  it('ne montre rien avec moins de 2 produits en couleur', () => {
    expect(renderToStaticMarkup(<CarteMarche points={pts.slice(2)} vedettes="x" autres="y" source="" />)).toBe('')
  })
})

describe('carte du marché : robots de la base', () => {
  it("n'invente aucun point : prix public, note et robot vendu obligatoires", () => {
    const gamme = CATALOGUE.filter((r) => r.marque === 'Kress')
    const p = pointsRobots(gamme, CATALOGUE)
    for (const x of p) {
      const r = CATALOGUE.find((c) => c.id === x.id)!
      expect(r.arrete).toBeFalsy()
      expect(x.prix).toBe(r.prix_eur)
      expect(x.note).toBe(noteObjective(r).note)
      expect(x.vedette).toBe(r.marque === 'Kress')
    }
    expect(p.filter((x) => x.vedette).length).toBeGreaterThan(1)
    expect(sourcePrix(gamme)).toMatch(/^Prix publics des marques, lus (le|du) /)
  })
  it('nomme le mieux noté et le moins cher de la marque', () => {
    const gamme = CATALOGUE.filter((r) => r.marque === 'Stiga')
    const ids = mieuxEtMoinsCher(gamme)
    expect(ids.length).toBeGreaterThanOrEqual(1)
    expect(ids.length).toBeLessThanOrEqual(2)
  })
})
