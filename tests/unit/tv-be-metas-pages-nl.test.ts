// Quelle TV choisir (nl) : titres 60-70 et descriptions 150-160 sur toutes les pages servies (13/12/2026).
import { expect, it } from 'vitest'
it('toutes les pages nl dans les fourchettes', async () => {
  process.env.NEXT_PUBLIC_SITE = 'tv-be'
  process.env.NEXT_PUBLIC_LANGUE = 'nl'
  const { siteActif } = await import('@/niches')
  const { produitsA } = await import('@/lib/ga/donnees')
  const { metasTv } = await import('@/niches/tv-be/metas')
  const { JUMELLES } = await import('@/niches/tv-be/adresses')
  const f = siteActif.fiches!
  const pages = [...JUMELLES.map((j) => ({ chemin: j[1] })), ...produitsA(f).map((x) => ({ chemin: x.href, produit: x.p }))]
  let ko = 0
  for (const p of pages) {
    const m = metasTv({ ...p, f })
    if (!m) continue
    const bad = m.titre.length < 60 || m.titre.length > 70 || m.description.length < 150 || m.description.length > 160
    if (bad) { ko++; console.log('KO', p.chemin, m.titre.length, m.titre, '|', m.description.length) }
  }
  expect(ko).toBe(0)
}, 120000)
