/**
 * QRT au gabarit C (lot 4, 18/12/2026) : adresse de la fiche de chaque robot (avis MDX, page /avis-<id> ou ancre de version
 * d'une gamme), lue sans accès aux fichiers par niches/robot-tondeuse/fiches-c.ts dans adresses-fiches.json. Ce test la
 * compare à la règle du site en ligne (lib/server/avis-base.ts, hrefsRobots). Liste périmée après un nouveau lot d'avis :
 * MAJ=1 npx vitest run tests/unit/qrt-gc-adresses.test.ts la réécrit.
 */
import { writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { hrefsRobots } from '@/lib/server/avis-base'
import { robots } from '@/niches/robot-tondeuse/catalogue'
import adresses from '@/niches/robot-tondeuse/adresses-fiches.json'

describe('QRT au gabarit C : adresse des fiches', () => {
  it('suit la règle du site en ligne', () => {
    const attendu = Object.fromEntries([...hrefsRobots(robots.map((r) => r.id))].filter((e): e is [string, string] => Boolean(e[1])).sort())
    if (process.env.MAJ === '1') writeFileSync('niches/robot-tondeuse/adresses-fiches.json', JSON.stringify(attendu, null, 1) + '\n')
    else expect(adresses).toEqual(attendu)
  })
})
