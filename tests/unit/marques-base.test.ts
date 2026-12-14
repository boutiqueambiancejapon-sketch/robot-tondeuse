import { describe, expect, it } from 'vitest'
import base from '@/data/robots-tondeuses.json'
import { niche } from '@/niche.config'
import type { RobotBase } from '@/lib/avis-base'
import { faceAuMarche, gamme, LOTS_MARQUES, marqueIndexable, marquesPubliees, meilleur, MIN_MODELES, parTranche, slugMarque } from '@/lib/marques-base'
import { mauvaisChoixMarque, questionsMarque, reponse, titreMarque } from '@/lib/marques-base-texte'

const B = base as unknown as RobotBase[]
const r = (o: Partial<RobotBase>): RobotBase =>
  ({ id: 'x', marque: 'Test', modele: 'X', surface_m2: 1000, pente_pct: 40, guidage: 'rtk', connectivite: ['wifi'], bruit_db: 60, autonomie_min: 90, prix_eur: 1000, sans_fil: true, ...o }) as RobotBase

describe('pages marque de la base', () => {
  it('adresse sans accent ni espace', () => {
    expect(slugMarque('Segway Navimow')).toBe('robot-tondeuse-segway-navimow')
    expect(titreMarque('Kress')).toBe('Robot tondeuse Kress : avis et gamme')
    expect(titreMarque('Kress', 7)).toBe('Robot tondeuse Kress : 7 modèles, lequel choisir ?')
  })

  it('chaque marque publiée a au moins 3 modèles et aucune page /choisir', () => {
    const avecPage = niche.categories.map((c) => c.label)
    for (const m of marquesPubliees()) {
      expect(gamme(m, B).length).toBeGreaterThanOrEqual(MIN_MODELES)
      expect(avecPage).not.toContain(m)
    }
    expect(LOTS_MARQUES.every((l) => l.marques.length <= 10)).toBe(true)
  })

  it('noindex sans 3 robots notés (Ambrogio : pas de prix public)', () => {
    expect(marqueIndexable(gamme('Ambrogio', B)).ok).toBe(false)
    expect(marqueIndexable(gamme('Kress', B)).ok).toBe(true)
    expect(marqueIndexable([r({}), r({ id: 'y' })]).ok).toBe(false)
  })

  it('le meilleur est le mieux noté, tranches sans case vide', () => {
    const l = gamme('Stiga', B)
    expect(meilleur(l)?.marque).toBe('Stiga')
    const t = parTranche(l)
    expect(t.every((x) => x.nombre > 0)).toBe(true)
    expect(t.reduce((s, x) => s + x.nombre, 0)).toBe(l.length)
  })

  it('face au marché : la marque est exclue des « autres »', () => {
    const a = [r({ id: 'a', prix_eur: 1000 }), r({ id: 'b', prix_eur: 3000 })]
    const autres = [r({ id: 'c', marque: 'Autre', prix_eur: 500 })]
    const e = faceAuMarche(a, [...a, ...autres])
    expect(e[0].marque).toBe('2\u202f000 €')
    expect(e[0].autres).toBe('500 €')
  })

  it('aucun essai affirmé, un anti-conseil, une réponse chiffrée', () => {
    for (const m of marquesPubliees()) {
      const l = gamme(m, B)
      const textes = [...reponse(m, l), ...questionsMarque(m, l, faceAuMarche(l, B), []).flatMap((q) => [q.q, q.a])].join(' ')
      expect(textes).not.toMatch(/testé|notre test|nous avons essayé|j’ai essayé/i)
      expect(textes).toMatch(/n’a essayé aucun|Non\./)
      expect(mauvaisChoixMarque(m, l).length).toBeGreaterThan(0)
      expect(reponse(m, l)[0]).toMatch(/\d/)
    }
  })
})
