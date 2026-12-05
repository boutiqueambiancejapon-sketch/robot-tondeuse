import { describe, expect, it } from 'vitest'
import { produitsA } from '@/lib/ga/donnees'
import { autresMarqueC, marquesServiesC, produitsMarqueC } from '@/lib/gc/donnees'
import { sectionsMarque } from '@/lib/gc/marque-texte'
import { videoprojecteur } from '@/niches/videoprojecteur'

const f = videoprojecteur.fiches!
const c = videoprojecteur.gabaritC!

describe('texte de bas de page des marques (gabarit C)', () => {
  const total = produitsA(f).length
  const marques = marquesServiesC(c, f)
  it.each(marques.map((m) => [m.nom, m] as const))('%s : sections chiffrées, sans trou ni tic', (_n, m) => {
    const s = sectionsMarque(f, m.nom, produitsMarqueC(f, m.nom), autresMarqueC(f, m.id), total)
    const texte = s.flatMap((x) => [x.h2, ...x.p]).join(' ')
    expect(s.length).toBeGreaterThan(0)
    expect(texte).not.toMatch(/undefined|null|NaN|—|–/)
    if (process.env.MOTS) console.log(m.nom, texte.split(/\s+/).length, m.notes, m.autres)
  })
})
