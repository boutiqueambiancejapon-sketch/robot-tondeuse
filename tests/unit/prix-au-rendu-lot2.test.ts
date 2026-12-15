// Prix lus au rendu, lot 2 (docs/usine/prix-au-rendu.md, 15/12/2026) : vidéoprojecteur et literie. Un relevé posé sur le
// disque change les prix servis sans reconstruction. Règle vérifiée sur une copie des fichiers dans un dossier temporaire,
// jamais sur les prix du jour.
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { oublierDonneesVivantes } from '@/lib/donnees-vivantes'
import '@/niches' // ordre de chargement du moteur (niches/index avant la niche)
import { fichesVideoprojecteur } from '@/niches/videoprojecteur'
import { accessoires } from '@/niches/videoprojecteur/accessoires'
import { fichesLiterie } from '@/niches/literie'

type Offre = { prix: number; url: string; date: string }
type Releve = { releve: string; produits: Record<string, Record<string, Offre>> }
type Produit = { id: string; offres?: { prix: number }[] }

let racine = ''
const lire = <T,>(chemin: string) => JSON.parse(readFileSync(join(racine, chemin), 'utf8')) as T
const ecrire = (chemin: string, valeur: unknown, t: number) => {
  const abs = join(racine, chemin)
  writeFileSync(abs, JSON.stringify(valeur))
  utimesSync(abs, t / 1000, t / 1000)
}
const t0 = () => Number(process.env.CATALOGUE_MAINTENANT) || Date.now()

beforeAll(() => {
  racine = mkdtempSync(join(tmpdir(), 'prix-au-rendu-lot2-'))
  for (const d of ['niches/videoprojecteur', 'niches/literie']) mkdirSync(join(racine, d), { recursive: true })
  for (const f of ['offres.json', 'amazon.json', 'historique-prix.json']) cpSync(join('niches/videoprojecteur', f), join(racine, 'niches/videoprojecteur', f))
  cpSync('niches/literie/catalogue.json', join(racine, 'niches/literie/catalogue.json'))
  // Relevé Fnac/Cdiscount daté de l'heure des tests : la règle ne dépend jamais de l'âge du relevé du jour.
  const r = lire<Releve>('niches/videoprojecteur/offres.json')
  ecrire('niches/videoprojecteur/offres.json', { ...r, releve: new Date(t0()).toISOString() }, Date.now() - 60_000)
  process.env.DONNEES_RACINE = racine
  oublierDonneesVivantes()
})
afterAll(() => {
  delete process.env.DONNEES_RACINE
  oublierDonneesVivantes()
  rmSync(racine, { recursive: true, force: true })
})

describe('vidéoprojecteur : fiches suivant le relevé sans reconstruction', () => {
  it('un prix Fnac/Cdiscount changé sur le disque est servi ; les modèles restent ceux de la construction', () => {
    const avant = fichesVideoprojecteur(t0())
    expect(fichesVideoprojecteur(t0())).toBe(avant) // même relevé, même heure : mêmes fiches (mémos du moteur gardés)
    const r = lire<Releve>('niches/videoprojecteur/offres.json')
    const id = Object.keys(r.produits).find((k) => avant.catalogue.some((p) => p.id === k) && Object.keys(r.produits[k]).length)
    if (!id) throw new Error('aucun modèle du catalogue dans la copie du relevé')
    const m = Object.keys(r.produits[id])[0]
    const nouveau = r.produits[id][m].prix + 123
    r.produits[id][m].prix = nouveau
    r.produits['modele-ajoute-apres-construction'] = r.produits[id]
    ecrire('niches/videoprojecteur/offres.json', r, Date.now() + 5_000)
    oublierDonneesVivantes()

    const apres = fichesVideoprojecteur(t0())
    expect(apres).not.toBe(avant)
    expect(apres.catalogue.find((p) => p.id === id)!.offres!.map((o) => o.prix)).toContain(nouveau)
    expect(apres.catalogue.map((p) => p.id)).toEqual(avant.catalogue.map((p) => p.id))
  })

  it('accessoires : le relevé Amazon est relu sur le disque', () => {
    const a = lire<{ accessoires?: { releve: string } }>('niches/videoprojecteur/amazon.json')
    if (!a.accessoires) return // pas de rubrique accessoires dans ce relevé : rien à vérifier
    ecrire('niches/videoprojecteur/amazon.json', { ...a, accessoires: { ...a.accessoires, releve: '2099-01-01T00:00:00.000Z' } }, Date.now() + 10_000)
    oublierDonneesVivantes()
    expect(accessoires.releve?.releve).toBe('2099-01-01T00:00:00.000Z')
  })
})

describe('literie : catalogue suivant le relevé sans reconstruction', () => {
  it('un prix changé sur le disque est servi, un lit inconnu de la construction ne l’est pas', () => {
    const avant = fichesLiterie()
    expect(fichesLiterie()).toBe(avant)
    const cat = lire<Produit[]>('niches/literie/catalogue.json')
    const p = cat.find((x) => (x.offres?.length ?? 0) >= 1)
    if (!p) throw new Error('aucun produit avec offre dans la copie du catalogue')
    const nouveau = p.offres![0].prix + 123
    p.offres![0].prix = nouveau
    cat.push({ ...p, id: 'lit-ajoute-apres-construction' })
    ecrire('niches/literie/catalogue.json', cat, Date.now() + 5_000)
    oublierDonneesVivantes()

    const apres = fichesLiterie()
    expect(apres).not.toBe(avant)
    expect(apres.catalogue.find((x) => x.id === p.id)!.offres!.map((o) => o.prix)).toContain(nouveau)
    expect(apres.catalogue.some((x) => x.id === 'lit-ajoute-apres-construction')).toBe(false)
  })
})
