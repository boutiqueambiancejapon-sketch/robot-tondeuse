import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { describe, expect, it } from 'vitest'
import { anneeDuJour, h1Court, H1_MAX } from '@/lib/gc/h1'
import { SITES } from '@/niches'
import { duelsServis, texteDuel } from '@/lib/gc/duels'

/** Tous les articles et pages MDX des sites (QRT à la racine, gabarit C dans niches/<site>/articles|pages|pages-nl). */
function articles(): { fichier: string; title: string; h1?: string }[] {
  const dossiers = ['content/articles', ...fs.readdirSync('niches').flatMap((n) => ['articles', 'pages', 'pages-nl'].map((d) => path.join('niches', n, d)))]
  return dossiers
    .filter((d) => fs.existsSync(d))
    .flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.mdx')).map((f) => path.join(d, f)))
    .map((fichier) => {
      const { data } = matter(fs.readFileSync(fichier, 'utf8'))
      return { fichier, title: String(data.title ?? ''), h1: typeof data.h1 === 'string' ? data.h1 : undefined }
    })
    .filter((a) => a.title)
}

describe('H1 court (retour du propriétaire, 18/12/2026)', () => {
  it(`aucun H1 d’article, de guide ou de page au-delà de ${H1_MAX} signes, toutes niches`, () => {
    const a = articles()
    expect(a.length).toBeGreaterThan(250)
    const trop = a.map((x) => ({ f: x.fichier, h: h1Court(x.title, x.h1) })).filter((x) => x.h.length > H1_MAX)
    expect(trop).toEqual([])
  })
  it(`aucun H1 de duel calculé au-delà de ${H1_MAX} signes, toutes niches`, () => {
    const h1 = Object.values(SITES).flatMap((s) => (s.gabaritC && s.fiches ? duelsServis(s.gabaritC, s.fiches).map((d) => texteDuel(s.fiches!, d).h1) : []))
    expect(h1.length).toBeGreaterThan(0)
    expect(h1.filter((h) => h.length > H1_MAX)).toEqual([])
  })
  it('dérive le H1 du titre Google : partie avant les deux-points, « vs » devient « ou … ? »', () => {
    expect(h1Court('Dreame A1 Pro vs Mammotion LUBA 3 AWD : quel robot tondeuse LiDAR choisir en 2026 ?')).toBe('Dreame A1 Pro ou Mammotion LUBA 3 AWD ?')
    expect(h1Court('Faut-il tondre la pelouse en hiver ? Dernière tonte, redoux et bonne hauteur')).toBe('Faut-il tondre la pelouse en hiver ?')
    expect(h1Court('Titre long pour Google', ' Titre court ')).toBe('Titre court')
    expect(h1Court('Robot tondeuse : 5 erreurs')).toBe('Robot tondeuse : 5 erreurs')
  })
  it('année écrite en dur remplacée par l’année du jour, jamais une référence produit', () => {
    expect(anneeDuJour('Meilleur robot tondeuse 2026', 2027)).toBe('Meilleur robot tondeuse 2027')
    expect(anneeDuJour('Luba 3 AWD 2025-X et 12026', 2027)).toBe('Luba 3 AWD 2025-X et 12026')
    expect(h1Court('Quel robot en 2025 ?', undefined, 2027)).toBe('Quel robot en 2027 ?')
  })
})
