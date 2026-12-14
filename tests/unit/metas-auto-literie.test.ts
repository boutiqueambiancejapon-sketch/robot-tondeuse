// Quel matelas choisir : titres 60-70 et descriptions 150-160 sur toutes les pages du plan du site (P655, 14/12/2026).
// La règle, pas les données du jour : la fourchette doit tenir sur (presque) toutes les pages quels que soient les prix
// relevés ; une page hors fourchette de peu est tolérée (nom de modèle très long), jamais hors des bornes larges.
import { expect, it } from 'vitest'
import { verifieMetas } from './metas-auto-outil'

it('literie : métas dans les fourchettes sur toutes les pages', async () => {
  const r = await verifieMetas('literie')
  expect(r.pages).toBeGreaterThan(20)
  expect(r.horsBornes).toEqual([])
  expect(r.hors.length).toBeLessThanOrEqual(Math.ceil(r.pages * 0.03))
  expect(r.chiffresEnDur).toEqual([])
}, 180000)
