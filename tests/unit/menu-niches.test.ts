import { describe, expect, it } from 'vitest'
import { FOOTER_V2, MENU_V2 } from '@/lib/menu-v2'
import * as menuModele from '@/niches/_modele/menu'
import * as menuQrt from '@/niches/robot-tondeuse/menu'
import { modele } from '@/niches/_modele'
import { adresseClassement } from '@/lib/modele/classement'
import { adresseCollection, collectionsServies } from '@/lib/modele/collection'
import { adresseFiche } from '@/lib/modele/fiche'

describe('menu lu dans le dossier du site', () => {
  it('Quel Robot Tondeuse garde son menu et son pied de page par défaut', () => {
    expect(MENU_V2).toBe(menuQrt.MENU_V2)
    expect(FOOTER_V2).toBe(menuQrt.FOOTER_V2)
    expect(MENU_V2.map((g) => g.title)).toEqual(['Choisir', 'Lire', 'Prix', 'Calculer'])
    expect(FOOTER_V2).toHaveLength(14)
  })
  it('le menu du modèle ne mène qu’à des pages que le modèle sert', () => {
    const f = modele.fiches!
    const cats = [...new Set(f.catalogue.map((p) => p.categorie))]
    const servies = new Set([
      '/mentions-legales',
      '/confidentialite',
      ...cats.map(adresseClassement),
      ...collectionsServies(f).map((s) => adresseCollection(s.categorie, s.def)),
      ...f.catalogue.map(adresseFiche),
    ])
    const liens = [...menuModele.MENU_V2.flatMap((g) => g.links), ...menuModele.FOOTER_V2].map((l) => l.href)
    expect(liens.length).toBeGreaterThan(0)
    for (const href of liens) expect(servies, href).toContain(href)
  })
})
