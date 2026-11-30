/**
 * Garde-fou de la consigne du propriétaire du 30/11/2026, « aucun produit sans photo » : une carte de la collection
 * /robots-tondeuses, du menu ou d'un podium de classement a toujours une source de photo (fichier hébergé, image de
 * l'encart ou fiche Amazon dont la photo vient du relevé du soir). Les robots sans photo restent listés sous la grille.
 */
import { readdirSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getAllStandaloneArticles, getStandaloneArticle } from '@/lib/articles'
import { produitsCites } from '@/lib/produits-cites'
import { aPhotoPodium, estClassementArticle, robotCite } from '@/components/blog/PodiumArticle'
import { autresModeles, cartesRobots, robotsCollection } from '@/lib/server/collection-robots'
import { donneesCollectionRobots } from '@/lib/server/collection-robots-details'

const hebergees = new Set(readdirSync(path.join(process.cwd(), 'public/images/produits')).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)))
const parId = new Map(robotsCollection().map((r) => [r.id, r]))
const sourcePhoto = (id: string) => hebergees.has(id) || Boolean(parId.get(id)?.asin)

describe('aucun produit sans photo', () => {
  it('chaque carte de /robots-tondeuses a une photo (hébergée ou Amazon)', () => {
    const sans = cartesRobots().filter((c) => !sourcePhoto(c.id)).map((c) => c.id)
    expect(sans).toEqual([])
  })

  it('les robots sans photo sont dans la liste du bas, et nulle part en double', () => {
    const cartes = new Set(cartesRobots().map((c) => c.id))
    const autres = autresModeles()
    expect(autres.every((a) => !cartes.has(a.id) && !sourcePhoto(a.id))).toBe(true)
    expect(cartes.size + autres.length).toBe(robotsCollection().length)
  })

  it('la fenêtre « Plus d’infos » ne propose que des robots en carte', () => {
    const cartes = new Set(cartesRobots().map((c) => c.id))
    const d = donneesCollectionRobots()
    for (const [id, r] of Object.entries(d.robots)) {
      expect(cartes.has(id)).toBe(true)
      expect(r.rivaux.every((x) => cartes.has(x))).toBe(true)
    }
  })

  it('chaque marche des podiums de classement a une photo', () => {
    const fautes: string[] = []
    for (const meta of getAllStandaloneArticles().filter((a) => estClassementArticle(a.slug))) {
      const a = getStandaloneArticle(meta.slug)
      if (!a) continue
      const podium = produitsCites(a.content).filter(aPhotoPodium).slice(0, 3)
      for (const p of podium) {
        const r = robotCite(p)
        if (!p.image && !(r && sourcePhoto(r.id))) fautes.push(`${meta.slug} : ${p.name}`)
      }
    }
    expect(fautes).toEqual([])
  })

  it('un produit sans image et absent de la base ne monte pas sur le podium', () => {
    expect(aPhotoPodium({ name: 'Robot inconnu 9000', url: 'https://www.amazon.fr/dp/B000000000' })).toBe(false)
    expect(aPhotoPodium({ name: 'Robot inconnu 9000', url: '#', image: '/images/produits/x.webp' })).toBe(true)
  })
})
