// Meilleur Vidéoprojecteur : titres 60-70 et descriptions 150-160 (P655, 14/12/2026), activés le 15/12/2026.
// Pages couvertes par le moteur lib/gc/metas-auto.ts : accueil, classement, piliers, marques, facettes, budgets, reculs et
// fiches. Guides, duels, promos, prix et liste Amazon gardent leurs titres d'avant (à brancher au moteur ensuite).
import { expect, it } from 'vitest'
import { verifieMetas } from './metas-auto-outil'

const HORS_MOTEUR = /^\/(guides|comparatif|promo-|black-friday-|idee-cadeau-|prix-|videoprojecteurs-amazon)/

it('videoprojecteur : métas dans les fourchettes sur les pages du moteur', async () => {
  const r = await verifieMetas('videoprojecteur')
  const garde = (l: string[]) => l.filter((x) => !HORS_MOTEUR.test(x.split(' ')[0]))
  expect(r.pages).toBeGreaterThan(20)
  expect(garde(r.horsBornes)).toEqual([])
  expect(garde(r.hors).length).toBeLessThanOrEqual(Math.ceil(r.pages * 0.03))
  expect(r.chiffresEnDur).toEqual([])
}, 180000)
