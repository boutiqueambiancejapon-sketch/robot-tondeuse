// Garde-fou (propriétaire, 14/12/2026) : chaque carte du carrousel de l'accueil porte un bouton marchand /go/
// « Voir chez <le moins cher> », rel sponsored, en plus du lien vers la fiche ; sans offre, pas de bouton vide.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Carrousel } from '@/components/gc/Carrousel'
import type { CarteDonnees } from '@/components/gc/Carte'

const carte = (id: string, offres: CarteDonnees['offres']): CarteDonnees => ({ id, href: `/tv/${id}`, marque: 'Marque', modele: id, nom: id, specs: '55 pouces', image: null, offres, attrs: {} })
const offre = (marchand: string, prix: number | null, go: string) => ({ marchand, prix, go, date: '2026-12-14', heure: null }) as unknown as CarteDonnees['offres'][number]

describe('carrousel : bouton marchand sur chaque carte', () => {
  it('met un bouton /go/ sponsorisé vers la première enseigne avec prix, et garde le lien vers la fiche', () => {
    const html = renderToStaticMarkup(<Carrousel titre="t" cartes={[carte('a', [offre('Coolblue', 459, '/go/abc'), offre('Vanden Borre', 499, '/go/def')])]} />)
    expect(html).toMatch(/<a class="btn btn-achat cc-btn" rel="sponsored nofollow noopener" target="_blank" href="\/go\/abc">Voir chez Coolblue<\/a>/)
    expect(html).toContain('href="/tv/a"')
  })
  it("n'affiche aucun bouton sans offre", () => {
    const html = renderToStaticMarkup(<Carrousel titre="t" cartes={[carte('b', [])]} />)
    expect(html).not.toContain('cc-btn')
  })
})
