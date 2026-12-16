import { describe, expect, it } from 'vitest'
import { codeIntegrer, datasetJsonLd, mentionReleve, phraseCiter, tableauHtml, tableauTexte, type JeuCitable } from '@/lib/citable'
import { jeuRobots, robotsCitables } from '@/components/blog/TableauCitableRobots'

const jeu: JeuCitable = { titre: 'Prix <relevés>', description: 'd', date: '2026-12-16', debut: '2026-12-14', colonnes: ['Modèle', 'Prix'], lignes: [['A & B', '10 €']] }
const c = { site: 'Site', url: 'https://exemple.fr/page', langue: 'fr' as const }

describe('bloc source citable', () => {
  it('copie le tableau en HTML échappé avec la source et un lien normal', () => {
    const h = tableauHtml(jeu, c)
    expect(h).toContain('<td>A &amp; B</td>')
    expect(h).toContain('<caption>Prix &lt;relevés&gt;</caption>')
    expect(h).toContain('<a href="https://exemple.fr/page">Site</a>')
    expect(h).not.toMatch(/nofollow/)
  })
  it('copie le texte avec la ligne Source et la période relevée', () => {
    const t = tableauTexte(jeu, c)
    expect(t).toContain('Source : Site, https://exemple.fr/page')
    expect(t).toContain('Données relevées du 14/12/2026 au 16/12/2026')
    expect(codeIntegrer(jeu, c)).toMatch(/^<figure/)
    expect(phraseCiter(jeu, c)).toContain('mis à jour le 16/12/2026')
  })
  it('libellés néerlandais', () => {
    expect(mentionReleve({ date: '2026-12-16' }, 'nl')).toBe('Gegevens verzameld op 16-12-2026')
    expect(tableauTexte(jeu, { ...c, langue: 'nl' })).toContain('Bron: Site')
  })
  it('Dataset complet en CC BY 4.0', () => {
    const d = datasetJsonLd(jeu, { ...c, siteUrl: 'https://exemple.fr' })
    expect(d['@type']).toBe('Dataset')
    expect(d.license).toBe('https://creativecommons.org/licenses/by/4.0/')
    expect(d.dateModified).toBe('2026-12-16')
    expect(d.creator.name).toBe('Site')
  })
  it('QRT : la date vient de la base, jamais du MDX, et les robots sans prix sont écartés', () => {
    const r = robotsCitables({ surface: '800' })
    r.forEach((x) => expect(x.prix_eur).toBeTruthy())
    const j = jeuRobots(r, 't')
    if (j) expect(j.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(jeuRobots(r.slice(0, 2), 't')).toBeNull()
  })
})
