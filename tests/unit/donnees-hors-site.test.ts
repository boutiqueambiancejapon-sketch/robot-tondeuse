/**
 * Garde-fou du 15/12/2026 : un commit qui ne touche que des relevés et des fichiers « hors-site » (journal d'équipe,
 * tests, docs, scripts des relevés) ne reconstruit aucun site. Reprend la règle de ~/Toutou/deploy/sites/deploy-site.sh
 * (fonction ligne_donnees et boucle SEUL_AUTRES) sur scripts/usine/donnees.conf.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const RACINE = process.cwd()
const LIGNES = readFileSync(join(RACINE, 'scripts/usine/donnees.conf'), 'utf8')
  .split('\n')
  .filter((l) => l.trim() && !l.trim().startsWith('#'))
  .map((l) => l.trim().split(/\s+/) as [string, string, string])
const NICHES = readdirSync(join(RACINE, 'niches')).filter((n) => statSync(join(RACINE, 'niches', n)).isDirectory())

function ligneDonnees(f: string): { niche: string; mode: string } | null {
  for (const [niche, chemin, mode] of LIGNES) {
    if (chemin.endsWith('/*')) {
      const dossier = chemin.slice(0, -1)
      if (!f.startsWith(dossier) || f.slice(dossier.length).includes('/')) continue
    } else if (chemin.endsWith('/')) {
      if (!f.startsWith(chemin)) continue
    } else if (f !== chemin) continue
    return { niche, mode }
  }
  return null
}

/** true si le site de cette niche se reconstruit pour ce lot de fichiers changés. */
function reconstruit(niche: string, fichiers: string[]): boolean {
  const autres = NICHES.filter((n) => n !== niche && n !== '_modele')
  for (const f of fichiers) {
    const d = ligneDonnees(f)
    if (d) {
      if (d.niche !== niche) continue
      if (d.mode === 'rendu') continue
      return true
    }
    const m = /^(niches|public\/images|components)\/([^/]+)\//.exec(f)
    if (!m || !autres.includes(m[2])) return true
  }
  return false
}

const HORS_SITE = LIGNES.filter(([n]) => n === 'hors-site').map(([, c]) => c)

describe('fichiers hors-site de donnees.conf', () => {
  it('« hors-site » n’est la niche d’aucun site', () => {
    expect(NICHES).not.toContain('hors-site')
    expect(HORS_SITE.length).toBeGreaterThan(5)
  })

  it('aucun chemin hors-site n’est lu par le code du site', () => {
    const sources: string[] = []
    const parcourir = (d: string) => {
      for (const n of readdirSync(d)) {
        if (n === 'node_modules' || n.startsWith('.')) continue
        const p = join(d, n)
        if (statSync(p).isDirectory()) parcourir(p)
        else if (/\.(ts|tsx|mjs|js|cjs)$/.test(n)) sources.push(p)
      }
    }
    for (const d of ['app', 'lib', 'components', 'niches', 'packages']) if (existsSync(join(RACINE, d))) parcourir(join(RACINE, d))
    for (const f of ['proxy.ts', 'next.config.ts', 'niche.config.ts']) if (existsSync(join(RACINE, f))) sources.push(join(RACINE, f))
    const fautes: string[] = []
    for (const s of sources) {
      const code = readFileSync(s, 'utf8')
      const appels = code.match(/(?:from\s+|import\(\s*|require\(\s*|readFileSync\(\s*[^'"]*?)['"][^'"]+['"]/g) ?? []
      for (const a of appels) {
        const cible = a.replace(/^.*['"]([^'"]+)['"]$/, '$1').replace(/^@\//, '').replace(/^(\.\.?\/)+/, '')
        for (const h of HORS_SITE) {
          const touche = h.endsWith('/') ? cible.startsWith(h) || cible === h.slice(0, -1) : cible === h || cible.endsWith('/' + h)
          if (touche) fautes.push(`${s.slice(RACINE.length + 1)} → ${cible}`)
        }
      }
    }
    expect(fautes).toEqual([])
  })

  it('le lot du 15/12 à 18 h 29 (relevés TV, photos QRT, journal, test) ne reconstruit pas TV', () => {
    const lot = [
      'content/offres/offres.json',
      'niches/robot-tondeuse/amazon-veille.json',
      'niches/tv-be/catalogue.json',
      'niches/tv-be/offres.json',
      'niches/videoprojecteur/historique-prix.json',
      'niches/videoprojecteur/offres.json',
      'scripts/lib/photos-amazon.mjs',
      'scripts/photos-amazon.mjs',
      'tasks/equipe.md',
      'tasks/journal-equipe.md',
      'tests/unit/photos-produits.test.tsx',
    ]
    expect(reconstruit('tv-be', lot)).toBe(false)
    expect(reconstruit('videoprojecteur', lot)).toBe(false)
    expect(reconstruit('literie', lot)).toBe(false)
  })

  it('le code du site reconstruit toujours', () => {
    expect(reconstruit('tv-be', ['scripts/lib/geo.mjs'])).toBe(true)
    expect(reconstruit('tv-be', ['lib/donnees-vivantes.ts'])).toBe(true)
    expect(reconstruit('tv-be', ['niches/tv-be/pages-nl/tv-kijkafstand.mdx'])).toBe(true)
    expect(reconstruit('tv-be', ['tasks/journal-equipe.md', 'app/layout.tsx'])).toBe(true)
  })
})
