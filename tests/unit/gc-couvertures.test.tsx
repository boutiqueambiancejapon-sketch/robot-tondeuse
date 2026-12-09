import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import sharp from 'sharp'
import { SITES } from '@/niches'
import { dossierGuides, dossierPages, guidesDe } from '@/lib/gc/guides'
import { carteReponseDe, defautsCarte, groupesPhrase, phraseEnGros, sansVeuve } from '@/lib/gc/carte-reponse'
import { cheminCouverture, couvertureDe } from '@/lib/gc/couvertures'
import { CarteMag } from '@/components/gc/Magazine'

// Couvertures des guides et cartes réponse (propriétaire, 09/12/2026) : jamais une carte de guide sans image,
// une réponse en phrase courte, aucune référence entre parenthèses.
const sitesC = Object.entries(SITES).filter(([, s]) => s.gabaritC && s.fiches)
const RACINE = process.cwd()

describe('carte de guide : jamais un cadre vide', () => {
  const base = { href: '/guides/x', titre: 'Titre', description: 'D', theme: { slug: 't', nom: 'T' } }
  it('sans couverture ni photo : repli dessiné avec la mascotte', () => {
    const html = renderToStaticMarkup(<CarteMag it={base} />)
    expect(html).toMatch(/data-repli="mascotte"/)
    expect(html).toMatch(/<svg[^>]*class="mag-mascotte"/)
  })
  it('avec couverture : image avec texte alternatif et taille déclarée', () => {
    const html = renderToStaticMarkup(<CarteMag it={{ ...base, couverture: { src: '/images/s/guides/x.webp', alt: 'Chambre et Lolo', width: 1200, height: 800 } }} />)
    expect(html).toMatch(/<img[^>]*alt="Chambre et Lolo"/)
    expect(html).toMatch(/width="1200"/)
    expect(html).not.toMatch(/data-repli/)
  })
})

describe.each(sitesC)('couvertures des guides : %s', (id) => {
  const guides = fs.existsSync(dossierGuides(id)) ? guidesDe(dossierGuides(id)).filter((g) => !g.draft) : []
  const registre = path.join(RACINE, 'niches', id, 'couvertures.json')
  const actif = fs.existsSync(registre)
  it.runIf(actif)('chaque guide a sa scène et sa couverture 1200×800, WebP de moins de 150 Ko', async () => {
    for (const g of guides) {
      const c = (g as { couverture?: { scene?: string; pose?: string } }).couverture
      expect(c?.scene, `${g.slug} : couverture.scene manquante`).toBeTruthy()
      expect(c?.pose, `${g.slug} : couverture.pose manquante`).toBeTruthy()
      const couv = couvertureDe(id, g.slug)
      if (!couv) continue // pas encore générée : repli dessiné (alerte du contrôle des sources)
      const f = path.join(RACINE, 'public', cheminCouverture(id, g.slug))
      expect(fs.statSync(f).size, `${g.slug} : plus de 150 Ko`).toBeLessThanOrEqual(150 * 1024)
      const m = await sharp(f).metadata()
      expect([m.format, m.width, m.height], g.slug).toEqual(['webp', couv.width, couv.height])
      expect(couv.alt.length, `${g.slug} : texte alternatif trop court`).toBeGreaterThan(40)
    }
  })
})

describe.each(sitesC)('cartes réponse : %s', (id) => {
  const docs = [dossierGuides(id), dossierPages(id)].filter((d) => fs.existsSync(d)).flatMap((d) => guidesDe(d))
  it('carte lisible : champs valides, phrase, pas de référence entre parenthèses', () => {
    for (const g of docs.filter((x) => x.carteReponse)) {
      const c = carteReponseDe(g.carteReponse)
      expect(c, `${g.slug} : carte réponse invalide (longueurs ?)`).not.toBeNull()
      if (id === 'literie') expect(defautsCarte(c!), g.slug).toEqual([])
    }
  })
})

describe('mise en page de la carte réponse', () => {
  it('un nombre reste avec son unité, un petit mot avec le suivant', () => {
    expect(groupesPhrase('De 4 à 6 sur 10 pour dormir')).toEqual(['De 4 à 6 sur 10', 'pour', 'dormir'])
    expect(sansVeuve('sur le côté à 75 kg ?')).toContain('75 kg ?')
  })
  it('la phrase tient en 3 lignes dans la largeur', () => {
    const r = phraseEnGros('Un matelas ferme, à la taille exacte du lit', 600, 74, 44, 3)
    expect(r.lignes.length).toBeLessThanOrEqual(3)
    expect(r.taille).toBeGreaterThanOrEqual(44)
  })
})
