import { describe, expect, it } from 'vitest'
import { au, caracteristiques, descriptionGamme, du, gammesPubliees, Le, le, idsPublies, indexable, LOTS, MAX_PAR_LOT, nbSourcees, redirectionsGammes, slugAvis, titreAvis, titreGamme, type RobotBase } from '@/lib/avis-base'
import { forcesLimites, mauvaisChoix, questions } from '@/lib/avis-base-texte'
import { getAllStandaloneArticles } from '@/lib/articles'
import { avisBaseIndexables, BASE, gammeDe, hrefRobot, slugsAvisBase } from '@/lib/server/avis-base'
import { introGamme, questionsGamme } from '@/lib/avis-gamme-texte'

const robot = (id: string) => BASE.find((r) => r.id === id) as RobotBase

describe('lots des avis de la base', () => {
  it('chaque lot a 10 robots au plus, tous dans la base, sans doublon', () => {
    const tous = LOTS.flatMap((l) => l.ids)
    expect(new Set(tous).size).toBe(tous.length)
    for (const l of LOTS) {
      expect(l.ids.length + (l.gammes?.length ?? 0)).toBeLessThanOrEqual(MAX_PAR_LOT)
      for (const id of l.ids) expect(robot(id), id).toBeTruthy()
    }
  })

  it("aucun robot d'un lot n'a déjà un avis MDX, aucune adresse n'est déjà prise", () => {
    const articles = getAllStandaloneArticles()
    const bases = new Set(articles.flatMap((a) => (a.base === undefined ? [] : Array.isArray(a.base) ? a.base : [a.base])))
    const slugs = new Set(articles.map((a) => a.slug))
    for (const id of LOTS.flatMap((l) => l.ids)) {
      expect(bases.has(id), id).toBe(false)
      expect(slugs.has(slugAvis(id)), id).toBe(false)
    }
    expect(slugsAvisBase().length).toBe(idsPublies().length + gammesPubliees().length)
  })

  it('les lots 1 et 2 sont indexables en entier : 8 caractéristiques sourcées, une note, 2 rivaux', () => {
    const ids = LOTS.slice(0, 2).flatMap((l) => l.ids)
    expect(avisBaseIndexables().length).toBeGreaterThanOrEqual(ids.length)
    for (const id of ids) {
      expect(nbSourcees(robot(id)), id).toBeGreaterThanOrEqual(8)
      expect(indexable(robot(id), BASE).ok, id).toBe(true)
    }
  })
  it('lot 2 : une seule page par gamme, aucun robot déjà publié dans le lot 1', () => {
    const l1 = new Set(LOTS[0].ids)
    expect(LOTS[1].ids.filter((id) => l1.has(id))).toEqual([])
    expect(new Set(LOTS[1].ids).size).toBe(LOTS[1].ids.length)
  })
})

describe('pages de gamme (propriétaire, 29/11/2026 : une page par gamme)', () => {
  const gammes = gammesPubliees()
  it('une version n’est que dans une gamme ; toutes les versions sont dans la base', () => {
    const ids = gammes.flatMap((g) => g.ids)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(robot(id), id).toBeTruthy()
  })
  it('une version passée dans une gamme mène à la page de gamme sur son ancre, et son ancienne adresse y renvoie', () => {
    for (const g of gammes) {
      expect(gammeDe(slugAvis(g.id))?.robots.length, g.id).toBe(g.ids.length)
      for (const id of g.ids) expect(hrefRobot(id)).toBe(`/avis-${g.id}#v=${id}`)
      expect(slugsAvisBase()).not.toContain(slugAvis(g.ids[1]))
    }
    expect(redirectionsGammes()).toContainEqual({ source: '/avis-kress-kr285e', destination: '/avis-kress-eyepilot-4x4-rtk' })
  })
  it('lots 3 et 4 : chaque page de gamme est indexable, titre de 60 signes au plus, question « quelle version »', () => {
    for (const g of gammes) {
      const rs = g.ids.map(robot)
      expect(indexable(rs[0], BASE).ok, g.id).toBe(true)
      expect(titreGamme(g.nom, rs).length).toBeLessThanOrEqual(60)
      expect(questionsGamme(g.nom, rs)[0].q).toBe(`Quelle version ${du(g.nom)} choisir ?`)
    }
    expect(avisBaseIndexables().map((x) => x.slug)).toContain('avis-mammotion-yuka')
    expect(avisBaseIndexables().map((x) => x.slug)).toContain('avis-ecovacs-goat-a1600')
    expect(redirectionsGammes()).toContainEqual({ source: '/avis-husqvarna-automower-405ve-nera', destination: '/avis-husqvarna-automower-410ve-nera' })
  })
  it('élision devant une voyelle, jamais devant un h aspiré ni un Y', () => {
    expect(du('Ecovacs GOAT A1600')).toBe('de l’Ecovacs GOAT A1600')
    expect(Le('Automower 305E')).toBe('L’Automower 305E')
    expect(au('Husqvarna Automower 312V')).toBe('au Husqvarna Automower 312V')
    expect(le('YUKA 1000')).toBe('le YUKA 1000')
  })
})

describe('règle d’indexation', () => {
  const r = robot('husqvarna-automower-435x-awd-nera')
  it('sans prix public : noindex', () => {
    expect(indexable({ ...r, prix_eur: null }, BASE).ok).toBe(false)
  })
  it('moins de 8 caractéristiques : noindex', () => {
    const maigre = { ...r, ip: null, poids_kg: null, zones_max: null, largeur_coupe_cm: null, hauteur_coupe_mm: null, transmission: null }
    expect(nbSourcees(maigre)).toBeLessThan(8)
    expect(indexable(maigre, BASE).ok).toBe(false)
  })
  it('sans source : aucune caractéristique comptée', () => {
    expect(nbSourcees({ ...r, sources: [] })).toBe(0)
  })
})

describe('textes', () => {
  it('titres de 60 signes au plus, commencent par « Avis », sans année', () => {
    for (const r of BASE) {
      const t = titreAvis(r)
      expect(t.length, t).toBeLessThanOrEqual(60)
      expect(t.startsWith('Avis ')).toBe(true)
      expect(t).not.toMatch(/\(?\b20[2-3]\d\b\)?$|\(20\d\d\)/)
      // « SILENO pro 500 m² : 500 m² » (lot 6) : la surface ne sort qu'une fois.
      expect((t.match(/m²/g) ?? []).length, t).toBeLessThanOrEqual(1)
    }
  })

  it('une valeur absente n’apparaît pas dans le tableau', () => {
    const r = robot('kress-kr285e')
    expect(r.autonomie_min).toBeNull()
    expect(caracteristiques(r).some((c) => c.label === 'Autonomie annoncée')).toBe(false)
  })

  it('au moins une limite et un mauvais choix par robot du lot ; jamais d’essai affirmé', () => {
    for (const id of LOTS.flatMap((l) => l.ids)) {
      const r = robot(id)
      const { forces, limites } = forcesLimites(r, BASE)
      expect(limites.length, id).toBeGreaterThan(0)
      expect(mauvaisChoix(r).length, id).toBeGreaterThan(0)
      const texte = JSON.stringify([forces, limites, mauvaisChoix(r), questions(r, [])])
      expect(texte).not.toMatch(/testé|notre test|nous avons|j'ai|j’ai/i)
    }
  })

  it('lot 5 : un prix connu pour une seule version reste attaché à elle (Aspire R4 sans prix public)', () => {
    const aspire = ['husqvarna-automower-aspire-r6v', 'husqvarna-automower-aspire-r4'].map(robot)
    const plat = (t: string) => t.replace(/[\u00a0\u202f]/g, ' ')
    const intro = plat(introGamme('Husqvarna Automower Aspire', aspire).join(' '))
    expect(intro).toContain('1 099 € en prix public de la marque pour l’Automower Aspire R6V')
    expect(intro).toContain('sans prix public pour l’autre')
    expect(plat(descriptionGamme('Husqvarna Automower Aspire', aspire))).toContain('1 099 € prix public pour l’Automower Aspire R6V')
  })
})
