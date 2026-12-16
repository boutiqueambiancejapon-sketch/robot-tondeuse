// Meilleur Vidéoprojecteur : titres 60-70 et descriptions 150-160 (P655, 14/12/2026), activés le 15/12/2026.
// Pages couvertes par le moteur lib/gc/metas-auto.ts : accueil, classement, piliers, marques, facettes, budgets, reculs,
// fiches, et depuis le 16/12/2026 duels, promos, Black Friday, cadeau, prix, /guides, thèmes et liste Amazon.
// Seuls les guides MDX (/guides/<article>, métas écrites à la main par le rédacteur) restent exclus.
import { expect, it } from 'vitest'
import { verifieMetas } from './metas-auto-outil'

const HORS_MOTEUR = /^\/guides\/(?!comparer$)/

it('videoprojecteur : métas dans les fourchettes sur les pages du moteur', async () => {
  const r = await verifieMetas('videoprojecteur')
  const garde = (l: string[]) => l.filter((x) => !HORS_MOTEUR.test(x.split(' ')[0]))
  expect(r.pages).toBeGreaterThan(20)
  expect(garde(r.horsBornes)).toEqual([])
  expect(garde(r.hors).length).toBeLessThanOrEqual(Math.ceil(r.pages * 0.03))
  expect(r.chiffresEnDur).toEqual([])
}, 180000)
