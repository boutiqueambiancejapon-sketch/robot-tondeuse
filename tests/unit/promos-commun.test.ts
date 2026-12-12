/** Garde-fou (relecture du 11/12/2026) : aucun texte de niche ni marchand écrit en dur dans le code commun des promos. */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const code = (f: string) =>
  readFileSync(f, 'utf8')
    .split('\n')
    .filter((l) => !/^\s*(\*|\/\*\*|\/\/)/.test(l))
    .join('\n')

describe('promos communes', () => {
  for (const f of ['lib/gc/promos.ts', 'components/gc/pages/Promos.tsx']) {
    it(`${f} : ni texte de niche ni marchand en dur`, () => {
      const c = code(f)
      for (const mot of ['salon', 'distance du mur', 'films', 'recul', 'vidéoprojecteur', 'matelas', 'robot', 'Fnac', 'Cdiscount', 'Amazon du jour']) expect(c, mot).not.toContain(mot)
    })
    it(`${f} : pas de phrase de coulisses dans « En bref »`, () => {
      expect(code(f)).not.toMatch(/suivis? (chaque jour )?depuis le/)
    })
  }
})
