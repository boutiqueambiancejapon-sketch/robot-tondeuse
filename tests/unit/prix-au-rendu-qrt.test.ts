// Prix lus au rendu, lot 3 (docs/usine/prix-au-rendu.md, 15/12/2026) : Quel Robot Tondeuse. Un relevé posé sur le disque
// (content/offres/*) change les prix servis sans reconstruction. Règle vérifiée sur une copie des fichiers dans un dossier
// temporaire, jamais sur les prix du jour.
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { oublierDonneesVivantes } from '@/lib/donnees-vivantes'
import { offresQrt, parReleves } from '@/lib/releves-qrt'
import { releves } from '@/lib/offres-releves'
import { histoQrt } from '@/lib/promos-qrt'
import { accessoires } from '@/niches/robot-tondeuse/accessoires'

type Offre = { prix: number; url: string; date: string; nom?: string }
type Offres = Record<string, Record<string, Offre | undefined>>

let racine = ''
const lire = <T,>(chemin: string) => JSON.parse(readFileSync(join(racine, chemin), 'utf8')) as T
const ecrire = (chemin: string, valeur: unknown, t: number) => {
  const abs = join(racine, chemin)
  writeFileSync(abs, JSON.stringify(valeur))
  utimesSync(abs, t / 1000, t / 1000)
}

beforeAll(() => {
  racine = mkdtempSync(join(tmpdir(), 'prix-au-rendu-qrt-'))
  mkdirSync(join(racine, 'content/offres'), { recursive: true })
  for (const f of readdirSync('content/offres')) cpSync(join('content/offres', f), join(racine, 'content/offres', f))
  process.env.DONNEES_RACINE = racine
  oublierDonneesVivantes()
})
afterAll(() => {
  delete process.env.DONNEES_RACINE
  oublierDonneesVivantes()
  rmSync(racine, { recursive: true, force: true })
})

describe('QRT : prix suivant le relevé sans reconstruction', () => {
  it('un prix Cdiscount/Fnac changé sur le disque est servi, historique des promos compris', () => {
    const o = lire<Offres>('content/offres/offres.json')
    const cle = Object.keys(o).find((k) => !k.startsWith('nom:') && Object.values(o[k]).some((x) => x?.prix && x.date))
    if (!cle) throw new Error('aucune offre datée dans la copie du relevé')
    const marchand = Object.keys(o[cle]).find((m) => o[cle][m]?.prix)!
    const avant = releves('', cle)
    const nouveau = o[cle][marchand]!.prix + 123
    o[cle][marchand] = { ...o[cle][marchand]!, prix: nouveau, date: '2099-01-02' }
    ecrire('content/offres/offres.json', o, Date.now() + 5_000)
    oublierDonneesVivantes()

    const apres = releves('', cle)
    expect(apres).not.toBe(avant)
    expect((apres as Record<string, { prix: number } | undefined>)[marchand]?.prix).toBe(nouveau)
    // Lien marchand toujours protégé (/go/…), jamais en clair.
    expect((apres as Record<string, { url: string } | undefined>)[marchand]?.url).toMatch(/^\/go\//)
    expect(histoQrt().some((l) => l.cle === cle && l.marchand === marchand && l.prix === nouveau && l.quand === '2099-01-02')).toBe(true)
  })

  it('même relevé : mêmes objets (les mémos ne recalculent rien)', () => {
    expect(histoQrt()).toBe(histoQrt())
    let n = 0
    const calc = parReleves(() => [offresQrt()], () => ++n)
    calc()
    calc()
    expect(n).toBe(1)
  })

  it('accessoires : le relevé Amazon du soir est relu sur le disque', () => {
    const a = lire<{ accessoires?: { releve: string } }>('content/offres/photos-amazon.json')
    if (!a.accessoires) return // pas de rubrique accessoires dans ce relevé : rien à vérifier
    ecrire('content/offres/photos-amazon.json', { ...a, accessoires: { ...a.accessoires, releve: '2099-01-01T00:00:00.000Z' } }, Date.now() + 10_000)
    oublierDonneesVivantes()
    expect(accessoires.releve?.releve).toBe('2099-01-01T00:00:00.000Z')
  })
})

describe('QRT : plus aucun relevé figé à la construction', () => {
  it("seul lib/releves-qrt.ts importe les relevés de content/offres (prix, historiques, photos Amazon)", () => {
    const vus: string[] = []
    const parcourir = (d: string) => {
      for (const e of readdirSync(d, { withFileTypes: true })) {
        const p = join(d, e.name)
        if (e.isDirectory()) parcourir(p)
        else if (/\.tsx?$/.test(e.name) && /from ['"][^'"]*content\/offres\/(offres|historique-[a-z-]+|photos-amazon)\.json['"]/.test(readFileSync(p, 'utf8'))) vus.push(p)
      }
    }
    for (const d of ['app', 'components', 'lib', 'niches']) parcourir(d)
    expect(vus).toEqual(['lib/releves-qrt.ts'])
  })
})
