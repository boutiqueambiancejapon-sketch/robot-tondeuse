// Quel Robot Tondeuse : titres 50-65 (depuis le 18/12/2026, avant 60-70) et descriptions 150-160 des pages construites par le moteur (15/12/2026) :
// fiches et gammes /avis-<id>, pages marque, collection /robots-tondeuses et index /marques. Les articles MDX gardent
// leurs métas écrites à la main. Le test vérifie la règle, jamais les données du jour.
import { writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { BASE, gammeDe, robotDe, slugsAvisBase } from '@/lib/server/avis-base'
import { marqueDe, slugsMarqueBase } from '@/lib/server/marques-base'
import { gamme } from '@/lib/marques-base'
import { metaCollectionQrt, metaFicheQrt, metaGammeQrt, metaIndexMarquesQrt, metaMarqueQrt } from '@/lib/metas-qrt'
import * as F from '@/niches/robot-tondeuse/metas'

const dans = (s: string, a: number, b: number) => s.length >= a && s.length <= b

describe('métas QRT du moteur', () => {
  const lignes = [
    ...slugsAvisBase().map((slug) => {
      const g = gammeDe(slug)
      const m = g ? metaGammeQrt(g) : metaFicheQrt(robotDe(slug)!)
      return { slug, ...m! }
    }),
    ...slugsMarqueBase().map((slug) => {
      const m = marqueDe(slug)!
      return { slug, ...metaMarqueQrt(m, gamme(m, BASE))! }
    }),
    { slug: 'robots-tondeuses', ...metaCollectionQrt(80)! },
    { slug: 'marques', ...metaIndexMarquesQrt()! },
  ]
  writeFileSync('/tmp/metas-qrt.json', JSON.stringify(lignes, null, 1))

  it('aucun titre au-delà de 65 signes (Google coupe : règle de l’usine)', () => {
    expect(lignes.filter((l) => l.titre.length > 65).map((l) => `${l.slug} ${l.titre.length} ${l.titre}`)).toEqual([])
  })

  it('chaque page a un titre de 50 à 65 signes et une description de 150 à 160 (3 % de tolérance, jamais hors 45-65 / 135-170)', () => {
    expect(lignes.length).toBeGreaterThan(20)
    const hors = lignes.filter((l) => !dans(l.titre, 50, 65) || !dans(l.description, 150, 160))
    expect(hors.length).toBeLessThanOrEqual(Math.ceil(lignes.length * 0.03))
    expect(lignes.filter((l) => !dans(l.titre, 45, 65) || !dans(l.description, 135, 170)).map((l) => `${l.slug} ${l.titre.length}/${l.description.length}`)).toEqual([])
  })

  it('aucun « testé », « notés sur 10 », année ni « ce qui / ce que » dans un titre', () => {
    for (const l of lignes) expect(l.titre, l.slug).not.toMatch(/test[ée]|not[ée]s sur 10|class[ée]s sur 10|\b20\d\d\b|\bce qu[ei]\b|: comparatif|compar[ée]s/i)
  })

  it('formes sans chiffre écrit en dur', () => {
    const formes = JSON.stringify(F).match(/"(titres|descriptions)":\[[^\]]*\]/g) ?? []
    const enDur = formes.flatMap((f) => f.match(/[^"{]*(\b\d+ (modèles?|robots?)\b|\d[\d  ]* ?(€|m²|%)|\b20\d\d\b|[Tt]op \d+)[^"]*/g) ?? [])
    expect(enDur).toEqual([])
  })
})
