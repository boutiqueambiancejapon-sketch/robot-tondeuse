import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { SITES } from '@/niches'
import { produitsA } from '@/lib/ga/donnees'
import { FicheC } from '@/components/gc/pages/Fiche'
import { titreFiche } from '@/lib/gc/titres'
import { le, pointsC } from '@/lib/gc/avis'
import { controlerFaq, MOTS_METHODE } from '@/scripts/usine/regles-fiche.mjs'

// Fiche « page avis » et FAQ en H3 (propriétaire, 07/12/2026) : règles vérifiées sur CHAQUE fiche de chaque site du
// gabarit C, avec le catalogue du jour (pas de modèle précis, il peut sortir du flux).
const sitesC = Object.entries(SITES).filter(([, s]) => s.gabaritC && s.fiches)
const texte = (h: string) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#x27;|&quot;|&amp;/g, (m) => ({ '&nbsp;': ' ', '&#x27;': "'", '&quot;': '"', '&amp;': '&' })[m] as string).replace(/\s+/g, ' ').trim()

describe('élision devant un nom de modèle', () => {
  it('l’Epson, le XGIMI', () => {
    expect(le('Epson EH-LS650B')).toBe('l’Epson EH-LS650B')
    expect(le('XGIMI Mira')).toBe('le XGIMI Mira')
  })
})

describe.each(sitesC)('fiches « avis » : %s', (_site, s) => {
  const f = s.fiches!
  const c = s.gabaritC!
  const tous = produitsA(f)
  const pages = tous.map((x) => ({ x, html: renderToStaticMarkup(<FicheC c={c} f={f} x={x} />) }))

  it('H1 « Avis <modèle> » et ligne des sources sous le titre', () => {
    for (const { x, html } of pages) {
      // Site sans barème ni presse (Quelle TV choisir, recette du 13/12) : aucun avis montré, le H1 ne dit pas « Avis ».
      expect(texte(html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)![0])).toBe(f.bareme.criteres.length ? `Avis ${x.nom}` : `${x.nom} : prix, points forts et défauts`)
      // Sources tirées des flux des marchands (Quelle TV choisir) : « D’après les fiches Coolblue et Vanden Borre ».
      if (x.p.sources.length) expect(html).toMatch(x.p.sources.every((s) => s.marchand || /flux/i.test(s.label)) ? /D’après les fiches / : new RegExp(`D’après la fiche ${x.p.marque}`))
    }
  })

  it('titre Google ≤ 65 signes, une des deux formes, jamais « test »', () => {
    const formes = new Set<string>()
    for (const { x } of pages) {
      const t = titreFiche(f, x, 'Site')
      expect(t.length, t).toBeLessThanOrEqual(65)
      expect(t, t).not.toMatch(/\btest/i)
      if (!f.bareme.criteres.length) expect(t, t).not.toMatch(/\bavis\b/i)
      expect(t.startsWith(`${x.nom} : prix`) || t.startsWith(`${x.nom} : vaut-elle`) || t.startsWith(`Avis ${x.nom}`) || t.startsWith(`${x.nom} : avis`) || t.startsWith(`${x.nom} : vaut-il`) || t.startsWith(`${x.nom} : bon achat`) || t.startsWith(`${x.nom} : quel avis`) || (x.nom.length > 50 && t.startsWith(`Avis ${x.p.modele}`)), t).toBe(true)
      // Règle du 06/12 : un chiffre ou une question, même pour un nom long (« Mon Lit Cabane Lit Dakar Premium Tiroir », 09/12).
      expect(/\d|\?/.test(t), t).toBe(true)
      formes.add(t.includes('?') ? 'question' : 'liste')
    }
    expect(formes.size).toBe(2)
  })

  it('FAQ : questions en H3 dans le résumé, H2 « Questions fréquentes sur… », JSON-LD identique', () => {
    for (const { x, html } of pages) {
      expect(controlerFaq(html), x.nom).toEqual([])
      expect(html).toContain(`Questions fréquentes sur ${le(x.nom)}`)
    }
  })

  it('ni intertitre vide ni phrase de méthode ; « test » seulement dans la section presse', () => {
    for (const { x, html } of pages) {
      for (const m of html.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g)) {
        const h = texte(m[2])
        expect(h.split(' ').length, `${x.nom} : H${m[1]} « ${h} »`).toBeGreaterThan(1)
      }
      const hors = texte(html.replace(/<section[^>]*aria-labelledby="presse"[\s\S]*?<\/section>/, '').replace(/<p class="fh-sources[^"]*">[^<]*<\/p>/, ''))
      expect(MOTS_METHODE.exec(hors)?.[0] ?? null, x.nom).toBeNull()
      expect(/\btests?\b/i.exec(hors)?.[0] ?? null, `${x.nom} : « test » hors presse`).toBeNull()
    }
  })

  it('section presse seulement s’il y a des tests, avec lien et date de lecture', () => {
    for (const { x, html } of pages) {
      const n = f.presse?.[x.p.id]?.length ?? 0
      expect(html.includes('aria-labelledby="presse"'), x.nom).toBe(n > 0)
      if (n) expect(html).toMatch(/Lire le test sur [^<]+<\/a>[^<]*· lu le \d\d\/\d\d\/\d{4}/)
    }
  })

  it('points forts et défauts : au moins un de chaque sur les modèles notés', () => {
    for (const x of tous.filter((y) => y.note.note !== null)) {
      const p = pointsC(f, x)
      expect(p.forts.length + p.defauts.length, x.nom).toBeGreaterThan(0)
    }
  })

  it('tests de presse : lien https, une phrase, lu le, aucun « notre test »', () => {
    for (const [id, l] of Object.entries(f.presse ?? {})) {
      expect(tous.some((x) => x.p.id === id), id).toBe(true)
      for (const t of l) {
        expect(t.url).toMatch(/^https:\/\//)
        expect(t.lu_le).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(t.resume).not.toMatch(MOTS_METHODE)
      }
    }
  })
})

describe('FAQ en H3 dans tout le code (propriétaire, 07/12/2026)', () => {
  it('aucun <summary> ne porte directement une question de FAQ : tout passe par components/faq/Faq.tsx', () => {
    const fautes: string[] = []
    for (const d of ['app', 'components']) {
      for (const f of fs.readdirSync(d, { recursive: true }).map(String).filter((f) => f.endsWith('.tsx'))) {
        const src = fs.readFileSync(path.join(d, f), 'utf8')
        if (/<summary[^>]*>\s*\{[^}]*\b(q|question)\b/.test(src)) fautes.push(`${d}/${f}`)
      }
    }
    expect(fautes).toEqual([])
  })
})

describe('groupes insécables des cartes « Achetez-le si » (propriétaire, 09/12)', () => {
  it('garde ensemble les tailles, poids, prix et fermetés', async () => {
    const { insecable } = await import('@/lib/gc/avis')
    const t = insecable('pesez de 60 à 90 kg ; il existe en 160 × 200 ; conseille 4 à 6 sur 10 ; 1 407 € ; 100 nuits')
    for (const g of ['60\u00a0à\u00a090\u00a0kg', '160\u00a0×\u00a0200', '6\u00a0sur\u00a010', '407\u00a0€', '100\u00a0nuits']) expect(t).toContain(g)
  })
})

// Relecture du propriétaire (09/12/2026) : verdict concret, pas de point fort vague, pas de nombre seul en fin de ligne.
describe.each(sitesC)('fiches « avis », verdict et nombres soudés : %s', (_site, s) => {
  const f = s.fiches!
  const c = s.gabaritC!
  const pages = produitsA(f).map((x) => ({ x, html: renderToStaticMarkup(<FicheC c={c} f={f} x={x} />) }))
  it('jamais « vaut l’écart si ses points forts comptent pour vous » ni « selon le marchand » en point fort', () => {
    for (const { html } of pages) {
      expect(html).not.toMatch(/vaut l’écart si ses points forts/)
      expect(html).not.toMatch(/Retour gratuit selon le marchand/)
    }
  })
  it('H1 et pastilles : aucun nombre suivi d’une espace sécable', () => {
    for (const { html } of pages) {
      const zones = [html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)![0], ...(html.match(/<ul class="(?:pastilles|fh-cles)"[\s\S]*?<\/ul>/g) ?? [])]
      for (const z of zones) expect(z.replace(/<[^>]+>/g, '')).not.toMatch(/\d [\p{L}€]/u)
    }
  })
})
