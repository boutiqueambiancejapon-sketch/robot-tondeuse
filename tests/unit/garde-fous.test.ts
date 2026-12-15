/**
 * Garde-fous du moteur produits (propriétaire, 07/12/2026) : le contrôle des pages servies (scripts/usine/pages-check.mjs)
 * reconnaît chaque erreur du cahier des charges ~/docs/erreurs-a-ne-plus-refaire.md, et laisse passer une page saine.
 */
import { describe, expect, it } from 'vitest'
import { controler } from '@/scripts/usine/pages-check.mjs'

const mots = (n: number) => Array.from({ length: n }, (_, i) => `mot${i}`).join(' ')
const page = (titre: string, corps: string, h1 = 'Quel vidéoprojecteur choisir ?') =>
  `<html><head><title>${titre}</title></head><body><header>Site</header><main><h1>${h1}</h1>${corps}</main><footer>Pied</footer></body></html>`
const saine = `<p>${mots(300)}</p><img src="/a.jpg" alt="Photo du modèle A"><p>${mots(300)}</p>`
const regles = (html: string) => (controler(html) as [string, string][]).map((x) => x[0])

describe('pages-check : règles du cahier des charges', () => {
  it('page saine : aucune erreur', () => {
    expect(regles(page('Meilleur vidéoprojecteur 4K : 9 modèles dès 1 149 €', saine))).toEqual([])
  })
  it('titre de plus de 65 signes, « (2026) », « : comparatif », « comparés »', () => {
    expect(regles(page(`Meilleur vidéoprojecteur ${'x'.repeat(60)} 4`, saine))).toContain('titre-long')
    // Sites à métas automatiques (60-70 signes, propriétaire 14/12/2026) : 68 signes passent, 71 non.
    const t68 = `Meilleur vidéoprojecteur ${'x'.repeat(39)} 4 ?`
    expect(t68.length).toBe(68)
    expect((controler(page(t68, saine), 70) as [string, string][]).map((x) => x[0])).not.toContain('titre-long')
    expect((controler(page(`${t68}xxx`, saine), 70) as [string, string][]).map((x) => x[0])).toContain('titre-long')
    for (const t of ['Meilleur vidéoprojecteur (2026) : 9 modèles', 'Vidéoprojecteur à moins de 500 € : comparatif', 'Vidéoprojecteurs 4K : 9 modèles comparés', 'Robot aspirateur : la gamme comparée'])
      expect(regles(page(t, saine))).toContain('titre-formule')
  })
  it('H1 de hub en « : comparatif », « ce qui / ce que » dans le titre ou le H1', () => {
    expect(regles(page('Vidéoprojecteur à moins de 500 € : 4 modèles', saine, 'Meilleur vidéoprojecteur à moins de 500 € : comparatif'))).toContain('h1-formule')
    expect(regles(page('Horaires de tonte : ce que dit la loi en 2026', saine))).toContain('copy-ce-qui-titre')
  })
  it('« notre test », emoji, intertitre-étiquette', () => {
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `${saine}<p>Lors de notre test, il chauffe.</p>`))).toContain('copy-test')
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `${saine}<p>Super ✅</p>`))).toContain('emoji')
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `<h2>Pour qui, et pour qui pas</h2>${saine}`))).toContain('intertitre-etiquette')
  })
  it('3 paragraphes de suite, page indexable sans image, moins de 500 mots', () => {
    const p = `<p>${mots(20)}</p>`
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `${p}${p}${p}<img src="/a.jpg" alt="Photo du modèle A">${mots(500)}`))).toContain('rythme')
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `<p>${mots(600)}</p>`))).toContain('sans-image')
    expect(regles(page('Avis BenQ TK710 : 3 200 lumens', `<p>${mots(100)}</p><img src="/a.jpg" alt="Photo du modèle A">`))).toContain('moins-500-mots')
  })
  it('page en noindex : ni image ni 500 mots exigés', () => {
    const html = page('Votre alerte : 1 modèle suivi', `<p>${mots(20)}</p>`).replace('<head>', '<head><meta name="robots" content="noindex, nofollow">')
    expect(regles(html)).toEqual([])
  })
})
