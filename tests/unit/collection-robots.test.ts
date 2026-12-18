import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getAllStandaloneArticles } from '@/lib/articles'
import { basculer, clesRobot, comparer, compter, filtresActifs, garde, groupesRobots, lireFiltres, MARQUES_PRINCIPALES, pagePubliee, requete } from '@/lib/collection-robots'
import { achatDe, cartesRobots, enCarte, groupes, PAGES_ARTICLES, pagesPubliees, robotsCollection } from '@/lib/server/collection-robots'
import { donneesCollectionRobots } from '@/lib/server/collection-robots-details'
import { BASE, hrefRobot } from '@/lib/server/avis-base'
import { amazonHorsStock, offresDatees } from '@/lib/fiche-note'

const g = groupesRobots([{ marque: 'Worx' }, { marque: 'Segway Navimow' }])

describe('filtres de /robots-tondeuses', () => {
  it("lit l'adresse et ignore les valeurs inconnues", () => {
    const f = lireFiltres({ surface: '500-1000', budget: 'gratuit', marque: 'segway-navimow', tri: 'prix' }, g)
    expect(f).toEqual({ choix: { surface: ['500-1000'], marque: ['segway-navimow'] }, tri: 'prix' })
    expect(requete(f, g)).toBe('?surface=500-1000&marque=segway-navimow&tri=prix')
    expect(requete(lireFiltres({ tri: 'nimporte' }, g), g)).toBe('')
  })

  it('cases à cocher : plusieurs marques, un seul budget, ordre des options gardé', () => {
    const f = lireFiltres({ marque: ['worx', 'inconnue', 'segway-navimow'], budget: ['moins-500', 'moins-1000'] }, g)
    expect(f.choix).toEqual({ marque: ['segway-navimow', 'worx'], budget: ['moins-500'] })
    expect(requete(f, g)).toBe('?budget=moins-500&marque=segway-navimow&marque=worx')
    expect(filtresActifs(f)).toBe(3)
    const marque = g.find((x) => x.id === 'marque')!
    const budget = g.find((x) => x.id === 'budget')!
    expect(basculer(f.choix, marque, 'worx')).toEqual({ marque: ['segway-navimow'], budget: ['moins-500'] })
    expect(basculer(f.choix, budget, 'moins-1000')).toEqual({ marque: ['segway-navimow', 'worx'], budget: ['moins-1000'] })
    expect(basculer({ budget: ['moins-500'] }, budget, 'moins-500')).toEqual({})
  })

  it('marques : les 6 principales d’abord, les autres derrière « Voir les autres »', () => {
    const gg = groupesRobots([{ marque: 'Kress' }, { marque: 'Ambrogio' }, ...MARQUES_PRINCIPALES.map((marque) => ({ marque }))])
    const m = gg.find((x) => x.id === 'marque')!
    expect(m.visibles).toBe(6)
    expect(m.options.map((o) => o.label)).toEqual([...MARQUES_PRINCIPALES, 'Ambrogio', 'Kress'])
  })

  it('range un robot dans ses tranches (budgets cumulés, pente « au moins »)', () => {
    const r = { id: 'x', marque: 'Worx', modele: 'L', surface_m2: 800, pente_pct: 45, guidage: 'rtk+vision', connectivite: [], bruit_db: 57, autonomie_min: 60, prix_eur: 900 }
    const k = clesRobot(r, 900)
    expect(k).toEqual(expect.arrayContaining(['surface:500-1000', 'budget:moins-1000', 'budget:moins-1500', 'guidage:rtk', 'pente:35', 'pente:45', 'marque:worx', 'bruit:silencieux']))
    expect(k).not.toContain('budget:moins-500')
    expect(k).not.toContain('pente:70')
    expect(clesRobot({ ...r, bruit_db: null }, null).some((x) => x.startsWith('budget:') || x.startsWith('bruit:'))).toBe(false)
  })

  it('compte chaque option avec les autres filtres appliqués', () => {
    const cartes = [{ cles: ['surface:a', 'marque:x'] }, { cles: ['surface:b', 'marque:x'] }, { cles: ['surface:a', 'marque:y'] }]
    const gg = [
      { id: 'surface', label: '', options: [{ id: 'a', label: '' }, { id: 'b', label: '' }] },
      { id: 'marque', label: '', options: [{ id: 'x', label: '' }, { id: 'y', label: '' }] },
    ]
    expect(compter(cartes, { marque: ['x'] }, gg)).toEqual({ 'surface:a': 1, 'surface:b': 1, 'marque:x': 2, 'marque:y': 1 })
    expect(garde(cartes[0].cles, { surface: ['a'], marque: ['x'] })).toBe(true)
    expect(garde(cartes[2].cles, { surface: ['a'], marque: ['x'] })).toBe(false)
    // Deux cases du même groupe : l'une ou l'autre.
    expect(cartes.filter((c) => garde(c.cles, { marque: ['x', 'y'], surface: ['a'] })).length).toBe(2)
  })

  it('trie et met toujours les valeurs absentes à la fin', () => {
    const a = { note: 8, prix: null, surface: 500, nom: 'A' }
    const b = { note: null, prix: 400, surface: 3000, nom: 'B' }
    const c = { note: 6, prix: 900, surface: null, nom: 'C' }
    expect([a, b, c].sort((x, y) => comparer(x, y, 'note')).map((x) => x.nom)).toEqual(['A', 'C', 'B'])
    expect([a, b, c].sort((x, y) => comparer(x, y, 'prix')).map((x) => x.nom)).toEqual(['B', 'C', 'A'])
    expect([a, b, c].sort((x, y) => comparer(x, y, 'surface')).map((x) => x.nom)).toEqual(['B', 'A', 'C'])
  })

  it('un seul filtre publié renvoie vers sa page ; deux filtres, non', () => {
    expect(pagePubliee({ guidage: ['rtk'] }, PAGES_ARTICLES)).toBe('/meilleur-robot-tondeuse-rtk-top-5-2026')
    expect(pagePubliee({ guidage: ['rtk'], bruit: ['silencieux'] }, PAGES_ARTICLES)).toBeNull()
    expect(pagePubliee({ guidage: ['rtk', 'lidar'] }, PAGES_ARTICLES)).toBeNull()
    expect(pagePubliee({ pente: ['45'] }, PAGES_ARTICLES)).toBeNull()
  })
})

describe('données de la page', () => {
  const cartes = cartesRobots()

  // Le nombre de cartes suit le relevé des photos Amazon : on vérifie qui entre, pas combien.
  it('les robots de la base qui ont une photo, sauf les modèles arrêtés (consigne du 30/11/2026)', () => {
    const attendus = BASE.filter((r) => !r.arrete && enCarte(r)).map((r) => r.id)
    expect(cartes.map((c) => c.id).sort()).toEqual([...attendus].sort())
    expect(cartes.length).toBeGreaterThan(0)
    for (const c of cartes) expect(BASE.find((r) => r.id === c.id)?.arrete, c.id).toBeFalsy()
  })

  it('les pages publiées existent, sans renvoi ni noindex', () => {
    const articles = new Map(getAllStandaloneArticles().map((a) => [a.slug, a]))
    const config = readFileSync('next.config.ts', 'utf8')
    for (const href of Object.values(pagesPubliees())) {
      const slug = href.slice(1)
      if (slug.startsWith('robot-tondeuse-') && !articles.has(slug)) continue // page marque de la base, indexable par construction
      expect(articles.has(slug), slug).toBe(true)
      expect(new RegExp(`source:\\s*'${href}'`).test(config), `renvoi ${href}`).toBe(false)
    }
  })

  it("le nom ne mène qu'à une page avis existante ; sinon, aucun lien", () => {
    for (const c of cartes) expect(c.href).toBe(hrefRobot(c.id))
    expect(cartes.some((c) => !c.href)).toBe(true)
  })

  it('bouton marchand seulement via /go/ (Amazon ou flux Awin), sinon hors stock', () => {
    for (const c of cartes) {
      if (c.achat) expect(c.achat.url, c.id).toMatch(/^\/go\//)
      const r = robotsCollection().find((x) => x.id === c.id)!
      // ASIN sans offre Amazon depuis 7 relevés et sans flux : « hors stock » (lib/amazon-etat.ts, 18/12/2026).
      if (r.asin && !amazonHorsStock(r)) expect(c.achat, c.id).not.toBeNull()
      if (amazonHorsStock(r) && !offresDatees(r).length) expect(c.achat, c.id).toBeNull()
      if (c.achat && c.prix && c.achat.marchand !== 'Amazon') expect(c.prix.source.startsWith(c.achat.marchand), c.id).toBe(true)
      // Le bouton prend l'offre relevée la moins chère : son prix = le minimum des offres datées du robot.
      const datees = offresDatees(r).filter((o) => o.prix && o.date)
      if (datees.length) expect(c.achat?.prix, c.id).toBe(Math.min(...datees.map((o) => o.prix as number)))
    }
    // Sans ASIN ni offre du flux, pas de bouton : « hors stock » (toutes les cartes ont un ASIN depuis le 30/11/2026).
    const r0 = robotsCollection()[0]
    expect(achatDe({ ...r0, id: 'robot-sans-offre', marque: 'Inconnue', modele: 'Sans offre', asin: null })).toBeNull()
  })

  it('aucun prix sans date ; chaque filtre de la page trie quelque chose', () => {
    for (const c of cartes) if (c.prix) expect(c.prix.date).toMatch(/^\d{4}-\d{2}-\d{2}/)
    // Filtres lus dans la fiche du robot (surface, guidage, pente, marque, bruit) : chaque case trie quelque chose.
    // Le budget suit le prix du jour : une tranche peut être vide un jour de relevé, la règle porte alors sur le rangement.
    for (const gr of groupes()) {
      if (gr.id === 'budget') continue
      for (const o of gr.options) expect(cartes.some((c) => c.cles.includes(`${gr.id}:${o.id}`)), `${gr.id}:${o.id}`).toBe(true)
    }
    for (const c of cartes) {
      const r = robotsCollection().find((x) => x.id === c.id)!
      expect(c.cles, c.id).toEqual(clesRobot(r, c.prix?.montant ?? null))
      if (!c.prix) expect(c.cles.some((k) => k.startsWith('budget:')), c.id).toBe(false)
    }
  })

  it('la fenêtre « Plus d’infos » a 6 chiffres, 2 rivaux de la même base et aucun lien en clair', () => {
    const d = donneesCollectionRobots()
    expect(Object.keys(d.robots).length).toBe(cartes.length)
    for (const r of Object.values(d.robots)) {
      expect(r.specs).toHaveLength(6)
      expect(r.rivaux).toHaveLength(2)
      for (const x of r.rivaux) expect(d.robots[x], x).toBeTruthy()
    }
    expect(JSON.stringify(d)).not.toMatch(/awin1\.com|amzn\.to|tag=|awinaffid|amazon\.fr/)
  })
})

describe('page collection du site modèle', async () => {
  const { modele } = await import('@/niches/_modele')
  const { cartesModele, detailsModele, groupesModele } = await import('@/lib/modele/collection-page')
  const f = modele.fiches!

  it('une carte par produit de la catégorie, lien vers sa fiche, achat par /go/ ou hors stock', () => {
    const cartes = cartesModele(f, 'produits')
    expect(cartes).toHaveLength(f.catalogue.filter((p) => p.categorie === 'produits').length)
    for (const c of cartes) {
      expect(c.href).toBe(`/produits/${c.id}`)
      if (c.achat) expect(c.achat.url).toMatch(/^\/go\//)
    }
  })

  it('chaque option de filtre garde au moins un produit ; détails avec 6 lignes et 2 rivaux', () => {
    const cartes = cartesModele(f, 'produits')
    for (const g of groupesModele(f, 'produits')) for (const o of g.options) expect(cartes.some((c) => c.cles.includes(`${g.id}:${o.id}`)), `${g.id}:${o.id}`).toBe(true)
    for (const d of Object.values(detailsModele(f, 'produits').robots)) {
      expect(d.specs).toHaveLength(6)
      expect(d.rivaux).toHaveLength(2)
    }
  })
})
