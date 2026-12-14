// Prix lus au rendu (docs/usine/prix-au-rendu.md, 14/12/2026) : un nouveau relevé posé sur le disque change les prix
// servis sans reconstruction. Règle vérifiée sur une copie des fichiers dans un dossier temporaire, jamais sur les prix du jour.
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { DELAI_RELECTURE_MS, lireJsonVivant, oublierDonneesVivantes } from '@/lib/donnees-vivantes'
import '@/niches' // ordre de chargement du moteur (niches/index avant la niche)
import { fichesTvBe } from '@/niches/tv-be'

type Offre = { prix: number; url: string; date: string }
type Releve = { releve: string; produits: Record<string, Record<string, Offre>> }

let racine = ''
const ecrire = (chemin: string, valeur: unknown, t: number) => {
  const abs = join(racine, chemin)
  writeFileSync(abs, JSON.stringify(valeur))
  utimesSync(abs, t / 1000, t / 1000)
}

beforeAll(() => {
  racine = mkdtempSync(join(tmpdir(), 'prix-au-rendu-'))
  mkdirSync(join(racine, 'niches/tv-be'), { recursive: true })
  for (const f of ['catalogue.json', 'offres.json']) cpSync(join('niches/tv-be', f), join(racine, 'niches/tv-be', f))
  // Relevé daté de l'heure des tests : la règle ne dépend jamais de l'âge du relevé du jour.
  const f = join(racine, 'niches/tv-be/offres.json')
  const r = JSON.parse(readFileSync(f, 'utf8')) as Releve
  writeFileSync(f, JSON.stringify({ ...r, releve: new Date(Number(process.env.CATALOGUE_MAINTENANT) || Date.now()).toISOString() }))
  process.env.DONNEES_RACINE = racine
  oublierDonneesVivantes()
})
afterAll(() => {
  delete process.env.DONNEES_RACINE
  oublierDonneesVivantes()
  rmSync(racine, { recursive: true, force: true })
})

describe('lireJsonVivant', () => {
  it('fichier absent : la copie de la construction', () => {
    const repli = { a: 1 }
    expect(lireJsonVivant('absent.json', repli)).toBe(repli)
  })
  it('même objet tant que le fichier ne change pas, nouveau contenu après un relevé', () => {
    const t0 = Date.now()
    ecrire('essai.json', { prix: 100 }, t0 - 10_000)
    const a = lireJsonVivant<{ prix: number }>('essai.json', { prix: 0 }, t0)
    expect(a.prix).toBe(100)
    expect(lireJsonVivant('essai.json', { prix: 0 }, t0 + 2 * DELAI_RELECTURE_MS)).toBe(a)
    ecrire('essai.json', { prix: 90 }, t0)
    // Avant le délai de relecture : on garde la lecture ; après : le nouveau relevé.
    expect(lireJsonVivant('essai.json', { prix: 0 }, t0 + 2 * DELAI_RELECTURE_MS + 1)).toBe(a)
    expect(lireJsonVivant<{ prix: number }>('essai.json', { prix: 0 }, t0 + 4 * DELAI_RELECTURE_MS).prix).toBe(90)
  })
})

describe('tv-be : fiches suivant le relevé sans reconstruction', () => {
  it('un prix changé sur le disque est servi, un modèle inconnu de la construction ne l’est pas', () => {
    const t0 = Number(process.env.CATALOGUE_MAINTENANT) || Date.now()
    const avant = fichesTvBe(t0)
    const p = avant.catalogue.find((x) => (x.offres?.length ?? 0) >= 1)
    if (!p) throw new Error('aucun modèle avec offre dans la copie du relevé')
    expect(fichesTvBe(t0)).toBe(avant) // même relevé, même heure : mêmes fiches (mémos du moteur gardés)

    const r = JSON.parse(readFileSync(join(racine, 'niches/tv-be/offres.json'), 'utf8')) as Releve
    const m = Object.keys(r.produits[p.id])[0]
    const nouveau = r.produits[p.id][m].prix + 123
    r.produits[p.id][m].prix = nouveau
    const cat = JSON.parse(readFileSync(join(racine, 'niches/tv-be/catalogue.json'), 'utf8')) as { id: string }[]
    cat.push({ ...cat.find((x) => x.id === p.id)!, id: 'modele-ajoute-apres-construction' })
    r.produits['modele-ajoute-apres-construction'] = r.produits[p.id]
    ecrire('niches/tv-be/offres.json', r, Date.now() + 5_000)
    ecrire('niches/tv-be/catalogue.json', cat, Date.now() + 5_000)
    oublierDonneesVivantes()

    const apres = fichesTvBe(t0)
    expect(apres).not.toBe(avant)
    const q = apres.catalogue.find((x) => x.id === p.id)!
    expect(q.offres!.map((o) => o.prix)).toContain(nouveau)
    expect(apres.catalogue.some((x) => x.id === 'modele-ajoute-apres-construction')).toBe(false)
  })
})
