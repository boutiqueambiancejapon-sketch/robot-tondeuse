// Garde-fou (14/12/2026) : une carte réponse écrite dans un MDX ne doit jamais disparaître en silence. carteReponseDe
// renvoie null si un texte dépasse LIMITES_CARTE (la source NL de /tv-kijkafstand faisait 43 signes pour 40) : la page
// sortait alors sans image. Ce test parcourt tous les MDX des niches et exige que chaque carte déclarée soit lisible.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { expect, it } from 'vitest'
import { carteReponseDe, LIMITES_CARTE } from '@/lib/gc/carte-reponse'

function mdx(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n)
    if (statSync(p).isDirectory()) return n === 'node_modules' ? [] : mdx(p)
    return n.endsWith('.mdx') ? [p] : []
  })
}

it('chaque carteReponse des MDX des niches respecte les limites', () => {
  const ko: string[] = []
  for (const f of mdx(path.join(process.cwd(), 'niches'))) {
    const c = matter(readFileSync(f, 'utf8')).data.carteReponse
    if (c === undefined) continue
    if (!carteReponseDe(c)) {
      const longs = Object.entries(LIMITES_CARTE)
        .filter(([k, max]) => typeof c?.[k] === 'string' && (c[k] as string).length > max)
        .map(([k, max]) => `${k} ${(c[k] as string).length}/${max}`)
      ko.push(`${path.relative(process.cwd(), f)} : ${longs.join(', ') || 'champ manquant'}`)
    }
  }
  expect(ko).toEqual([])
})
