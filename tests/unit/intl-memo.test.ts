// Formateurs Intl gardés (13/12/2026) : un formateur créé à chaque appel garde sa mémoire hors du tas JavaScript ;
// dans le menu de chaque page, il a fait monter la construction de Quelle TV choisir de 5 à plus de 8 Go.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { formateursGardes } from '@/lib/intl-memo'
import { euros, noteFr } from '@/lib/ga/format'
import { prixLangue } from '@/lib/i18n/interface'
import { heureFr } from '@/lib/gc/v2'

describe('formateurs Intl', () => {
  it('10 000 prix et heures ne créent que quelques formateurs', () => {
    for (let i = 0; i < 10_000; i++) {
      euros(i + 0.5)
      euros(i)
      noteFr(i / 7)
      prixLangue(i, 'nl')
      prixLangue(i + 0.25, 'fr')
      heureFr('2026-12-13T12:34:00Z')
    }
    expect(formateursGardes()).toBeLessThanOrEqual(10)
    expect(euros(1899)).toMatch(/^1\s899 €$/)
    expect(heureFr('2026-12-13T12:34:00Z')).toBe('13 h 34')
  })

  it('aucun « new Intl » appelé dans une fonction du moteur (seulement en tête de fichier ou dans lib/intl-memo)', () => {
    const racine = process.cwd()
    const dossiers = ['lib/gc', 'lib/ga', 'lib/i18n', 'components/gc', 'niches']
    const fautes: string[] = []
    const lire = (d: string) => {
      for (const n of readdirSync(d)) {
        const p = path.join(d, n)
        if (statSync(p).isDirectory()) lire(p)
        else if (/\.tsx?$/.test(n))
          readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
            if (l.includes('new Intl.') && !/^(export )?const \w+ = new Intl\./.test(l)) fautes.push(`${path.relative(racine, p)}:${i + 1}`)
          })
      }
    }
    for (const d of dossiers) lire(path.join(racine, d))
    expect(fautes).toEqual([])
  })
})
