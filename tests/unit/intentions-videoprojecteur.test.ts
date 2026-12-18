/**
 * Zéro cannibalisation (propriétaire, 06/12/2026) : niches/videoprojecteur/intentions.json attribue chaque requête cible
 * à UNE seule adresse, et chaque adresse existe. Plus les règles du blog à thèmes et des duels.
 */
import { pagePrixC } from '@/lib/gc/prix'
import { describe, expect, it } from 'vitest'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { SITES } from '@/niches'
import intentions from '@/niches/videoprojecteur/intentions.json'
import { produitsA } from '@/lib/ga/donnees'
import { adresseMarqueC, slugsRacineC } from '@/lib/gc/donnees'
import { adresseDuel, duelsServis, texteDuel } from '@/lib/gc/duels'
import { themesServis } from '@/lib/gc/themes'
import { guidesDe } from '@/lib/gc/guides'

const site = SITES.videoprojecteur
const f = site.fiches!
const c = site.gabaritC!
const dossier = path.join(process.cwd(), 'niches', 'videoprojecteur', 'articles')
const guides = guidesDe(dossier)
type Intention = { requete: string; adresse: string; type: string; paire?: string[]; famille?: string; statut?: string }
const liste = intentions.intentions as Intention[]
/** Requête normalisée : minuscules, sans accents ni ponctuation, espaces simples. */
const norme = (q: string) => q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

describe('carte des intentions de Meilleur Vidéoprojecteur', () => {
  it('deux pages ne visent jamais la même requête', () => {
    const vues = new Map<string, string>()
    for (const i of liste) {
      const q = norme(i.requete)
      const deja = vues.get(q)
      if (deja) expect(`${q} → ${deja}`).toBe(`${q} → ${i.adresse}`)
      vues.set(q, i.adresse)
    }
  })
  it('le test attrape un doublon', () => {
    const doublon = [...liste, { ...liste[0], adresse: '/autre-page' }]
    const parRequete = new Map<string, Set<string>>()
    for (const i of doublon) parRequete.set(norme(i.requete), new Set([...(parRequete.get(norme(i.requete)) ?? []), i.adresse]))
    expect([...parRequete.values()].some((s) => s.size > 1)).toBe(true)
  })
  it('chaque adresse visée est servie par le site', () => {
    const servies = new Set([
      ...slugsRacineC(c, f).map((s) => `/${s}`),
      ...produitsA(f).map((x) => x.href),
      ...guides.map((g) => `/guides/${g.slug}`),
      ...duelsServis(c, f).map((s) => adresseDuel(s.d)),
      ...c.marques.map((m) => adresseMarqueC(c, m.id)),
      ...(pagePrixC(c, f)?.modeles.length ? [`/${pagePrixC(c, f)!.slug}`] : []),
      // Pages d'accessoires (lib/accessoires) : servies dès le code, en noindex tant que le relevé est maigre.
      ...(site.accessoires?.rubriques ?? []).flatMap((r) => [r.hub, ...r.sousPages]).map((p) => `/${p.slug}`),
    ])
    // Un duel peut sortir du site la nuit où un de ses modèles perd sa note (prix plus relevé) : il doit alors viser deux modèles du catalogue.
    const ids = new Set(f.catalogue.map((p) => p.id))
    // Une variante de requête vers le même duel n'a pas de « paire » : on prend celle de la ligne principale.
    const paireDe = (i: Intention) => i.paire ?? liste.find((x) => x.adresse === i.adresse && x.paire)?.paire
    for (const i of liste) if (i.type === 'duel' && !servies.has(i.adresse)) expect(paireDe(i)?.every((x) => ids.has(x)), i.adresse).toBe(true)
    // Une ligne « a-produire » de la matrice (scripts/mots-cles/intentions.mjs) vise une page qui reste à écrire.
    // Page marque : servie selon les relevés du jour (une marque sort la nuit où son dernier modèle quitte le relevé Amazon,
    // Lyncast le 17/12/2026) ; règle du 13/12 : jamais de test sur les données du jour.
    for (const i of liste) if (i.type !== 'duel' && i.type !== 'marque' && i.statut !== 'a-produire') expect(servies, i.adresse).toContain(i.adresse)
  })
  it('chaque guide publié vise au moins une requête', () => {
    const visees = new Set(liste.map((i) => i.adresse))
    for (const g of guides) expect(visees, g.slug).toContain(`/guides/${g.slug}`)
  })
  it('un hub garde sa requête « meilleur vidéoprojecteur X » : aucun article ne la vise', () => {
    for (const i of liste) if (i.type === 'article') expect(norme(i.requete)).not.toMatch(/^meilleur videoprojecteur/)
  })
})

describe('blog à thèmes', () => {
  it('chaque guide a un thème du site, et aucun slug de thème n’est celui d’un article', () => {
    const themes = (c.guides?.themes ?? []).map((t) => t.slug)
    expect(themes).toEqual(['choisir', 'installer', 'comprendre', 'comparer', 'usages'])
    for (const g of guides) expect(themes, g.slug).toContain(g.theme)
    for (const g of guides) expect(themes).not.toContain(g.slug)
  })
  it('un thème sans article ni duel n’est pas servi', () => {
    const servis = themesServis(c, guides, []).map((t) => t.t.slug)
    for (const t of c.guides?.themes ?? []) if (!guides.some((g) => g.theme === t.slug)) expect(servis).not.toContain(t.slug)
  })
  it('les articles du dossier ont tous un frontmatter theme', () => {
    for (const fichier of fs.readdirSync(dossier).filter((x) => x.endsWith('.mdx'))) expect(matter(fs.readFileSync(path.join(dossier, fichier), 'utf8')).data.theme, fichier).toBeTruthy()
  })
})

describe('duels X ou Y', () => {
  const duels = duelsServis(c, f)
  it('toutes les paires de la carte sont servies, entre deux modèles notés', () => {
    const servis = new Set(duels.map((s) => adresseDuel(s.d)))
    const paireDe = (i: Intention) => i.paire ?? liste.find((x) => x.adresse === i.adresse && x.paire)?.paire
    for (const i of liste.filter((x) => x.type === 'duel' && !servis.has(x.adresse))) expect(paireDe(i)?.some((x) => produitsA(f).find((y) => y.p.id === x)?.note.note === null), i.adresse).toBe(true)
    expect(duels.length).toBeGreaterThanOrEqual(5)
    for (const s of duels) {
      expect(s.a.note.note).not.toBeNull()
      expect(s.b.note.note).not.toBeNull()
    }
  })
  it('aucune paire en double, dans un sens ou dans l’autre', () => {
    const cles = duels.map((s) => [s.d.a, s.d.b].sort().join('|'))
    expect(new Set(cles).size).toBe(cles.length)
  })
  it('texte calculé : verdict, tableau, aucun mot interdit, indexable seulement à 500 mots', () => {
    for (const s of duels) {
      const t = texteDuel(f, s)
      expect(t.lignes.length).toBeGreaterThan(8)
      expect(t.indexable).toBe(t.mots >= 500)
      const tout = JSON.stringify([t.h1, t.chapo, t.bref, t.sections])
      expect(tout).not.toMatch(/testé|notre test|nous avons essayé|—/i)
      expect(t.titre.length).toBeLessThanOrEqual(60)
    }
  })
})
