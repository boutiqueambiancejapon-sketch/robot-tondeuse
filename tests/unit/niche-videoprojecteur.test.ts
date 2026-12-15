import { describe, expect, it } from 'vitest'
import { SITES } from '@/niches'
import brut from '@/niches/videoprojecteur/catalogue.json'
import { produitsA } from '@/lib/ga/donnees'
import { listeRecul, listeUsage, MIN_LISTE, slugsRacineC, tientRegle } from '@/lib/gc/donnees'
import { convient, estUst, imageA, largeurDe, lumensVises, poucesDe, CHOIX_DEFAUT } from '@/lib/gc/salon'
import type { ProduitCatalogue } from '@/niches/types'

const site = SITES.videoprojecteur
const f = site.fiches!
const c = site.gabaritC!
const cat = brut as ProduitCatalogue[]
const v = { ratio_min: 1.2, ratio_max: 1.2, image_min_po: 40, image_max_po: 200, lumens: 3000, latence_ms: 16, definition_px: 3840, fixation_plafond: 'oui' }

describe('niche vidéoprojecteurs', () => {
  it('ouvert à Google (05/12/2026), Amazon, Fnac et Cdiscount, gabarit C sans gabarit A', () => {
    expect(site.indexable).toBe(true)
    expect(site.partenaires.map((p) => p.id)).toEqual(['amazon', 'fnac', 'cdiscount'])
    expect(site.gabaritA).toBeUndefined()
  })
  // Le nombre de modèles et les dates de lecture bougent à chaque ajout : la règle porte sur chaque modèle, pas sur leur compte.
  it('chaque modèle a un id unique, un ASIN et une fiche officielle datée (jamais dans le futur)', () => {
    expect(cat.length).toBeGreaterThan(0)
    expect(new Set(cat.map((p) => p.id)).size).toBe(cat.length)
    const demain = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
    for (const p of cat) {
      expect(p.asin, p.id).toMatch(/^B0[A-Z0-9]{8}$/)
      expect(p.versions?.[0]?.asin, p.id).toBe(p.asin)
      expect(p.sources.length, p.id).toBeGreaterThan(0)
      for (const s of p.sources) {
        expect(s.lu_le, p.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(Number.isNaN(Date.parse(s.lu_le)), p.id).toBe(false)
        expect(s.lu_le <= demain, `${p.id} : ${s.lu_le}`).toBe(true)
      }
    }
  })
  it('Hisense PX3-Pro en triple laser, comme l’écrit Hisense (« laser triple pure », relu le 06/12/2026)', () => {
    expect(cat.find((p) => p.id === 'hisense-px3-pro')?.caracteristiques.source_lumiere).toBe('triple laser')
  })
  it('chaque marque d’un modèle noté a sa fiche de marque dans le gabarit', () => {
    for (const x of produitsA(f)) if (x.note.note !== null) expect(c.marques.map((m) => m.nom)).toContain(x.p.marque)
  })
  it('les lumens sans norme ne comptent pas dans la note', () => {
    for (const p of cat) if (!p.caracteristiques.lumens_norme) expect(p.caracteristiques.lumens).toBeNull()
  })
  it('chaque critère du barème lit une caractéristique du catalogue', () => {
    for (const k of f.bareme.criteres) expect(cat.some((p) => k.champ in p.caracteristiques) || k.champ === 'prix_eur').toBe(true)
  })
  it('aucune note de 10/10 ni « exemple »', () => {
    for (const x of produitsA(f)) expect(x.note.note ?? 0).toBeLessThan(10)
    expect(JSON.stringify(c)).not.toMatch(/exemple|testé|notre test/i)
  })
})

describe('test du salon', () => {
  it('largeur = distance ÷ rapport, 100 pouces = 2,21 m de large', () => {
    expect(largeurDe(100)).toBeCloseTo(2.214, 2)
    expect(poucesDe(2.5)).toBe(113)
    const r = imageA(v, 3)
    expect(r.statut === 'ok' && r.image.pouces).toBe(113)
  })
  it('trop loin ou trop près hors des tailles publiées, inconnu sans rapport', () => {
    expect(imageA({ ...v, image_max_po: 100 }, 5).statut).toBe('loin')
    expect(imageA({ ...v, image_min_po: 80 }, 1).statut).toBe('pres')
    expect(imageA({ ...v, ratio_min: null }, 3).statut).toBe('inconnu')
  })
  it('règle des lumens : 800 pour 100 pouces en pénombre, 500 au moins', () => {
    expect(lumensVises(largeurDe(100), 'penombre')).toBe(800)
    expect(lumensVises(1, 'noir')).toBe(500)
  })
  it('contre le mur : ultra courte focale seulement ; jeux : 20 ms au plus publiés', () => {
    expect(estUst({ ratio_min: 0.25 })).toBe(true)
    expect(convient(v, { ...CHOIX_DEFAUT, pose: 'mur', distance: 0.4 })).toBeNull()
    expect(convient(v, CHOIX_DEFAUT)).not.toBeNull()
    expect(convient({ ...v, latence_ms: null }, { ...CHOIX_DEFAUT, usage: 'jeux' })).toBeNull()
  })
  it('une règle sur une valeur non publiée écarte le modèle', () => {
    expect(tientRegle(cat[0], { champ: 'champ_absent', min: 1, texte: '' })).toBe(false)
  })
  it('chaque page servie liste au moins MIN_LISTE modèles (seuil du code)', () => {
    const slugs = slugsRacineC(c, f)
    // Hubs budget : servis dès un modèle à montrer, mais noindex sous 3 modèles notés (tests/unit/gc-budgets.test.ts).
    for (const u of c.usages) if (u.budget === undefined && slugs.includes(u.slug)) expect(listeUsage(f, u).length, u.slug).toBeGreaterThanOrEqual(MIN_LISTE)
    for (const r of c.reculs) if (slugs.includes(r.slug)) expect(listeRecul(f, r).length, r.slug).toBeGreaterThanOrEqual(MIN_LISTE)
    expect(slugs).toContain('meilleur-videoprojecteur')
  })
})
