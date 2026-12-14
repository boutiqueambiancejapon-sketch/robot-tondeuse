// Quelle TV choisir (fr) : titres 60-70 et descriptions 150-160 sur toutes les pages servies (13/12/2026).
import { expect, it } from 'vitest'
it('toutes les pages fr dans les fourchettes', async () => {
  process.env.NEXT_PUBLIC_SITE = 'tv-be'
  process.env.NEXT_PUBLIC_LANGUE = 'fr'
  const { siteActif } = await import('@/niches')
  const { produitsA } = await import('@/lib/ga/donnees')
  const { metasTv } = await import('@/niches/tv-be/metas')
  const { JUMELLES } = await import('@/niches/tv-be/adresses')
  const f = siteActif.fiches!
  const pages = [...JUMELLES.map((j) => ({ chemin: j[0] })), ...produitsA(f).map((x) => ({ chemin: x.href, produit: x.p }))]
  let ko = 0
  for (const p of pages) {
    const m = metasTv({ ...p, f })
    if (!m) continue
    // Un titre ou une description qui contient un prix du jour change de longueur à chaque relevé : marge de 5 signes,
    // pour qu'une baisse de prix ne bloque jamais les mises en ligne de tous les sites (14/12/2026, règle « Tests et mises en ligne »).
    const prix = /\d\s?€/.test(m.titre + m.description) ? 5 : 0
    const bad = m.titre.length < 60 - prix || m.titre.length > 70 + prix || m.description.length < 150 - prix || m.description.length > 160 + prix
    if (bad) { ko++; console.log('KO', p.chemin, m.titre.length, m.titre, '|', m.description.length) }
  }
  expect(ko).toBe(0)
}, 120000)
