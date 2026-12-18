/**
 * Passage de QRT au gabarit C (lot 2, 18/12/2026) : la base convertie garde, robot par robot, la note sur 10, l'indice
 * de confiance et les manques de lib/note-objective.ts. Une note qui bouge au changement de gabarit serait une note
 * « ajustée » : interdit.
 */
import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import hebergees from '@/niches/robot-tondeuse/photos-hebergees.json'
import { noteObjective } from '@/lib/note-objective'
import { noterProduit } from '@/lib/modele/note'
import { robots } from '@/niches/robot-tondeuse/catalogue'
import { baremeQrt, caracteristiquesQrt, fichesQrt, produitQrt } from '@/niches/robot-tondeuse/fiches-c'

describe('QRT au format du gabarit C', () => {
  it('garde la note, la confiance et les manques de chaque robot', () => {
    const ecarts = robots.flatMap((r) => {
      const avant = noteObjective(r)
      const apres = noterProduit(produitQrt(r), baremeQrt)
      const ok = avant.note === apres.note && avant.confiance === apres.confiance && avant.manques.join('|') === apres.manques.join('|')
      return ok ? [] : [`${r.id} : ${avant.note}/${avant.confiance} → ${apres.note}/${apres.confiance} (${apres.manques.join(', ')})`]
    })
    expect(ecarts).toEqual([])
    expect(robots.filter((r) => noteObjective(r).note !== null).length).toBeGreaterThan(100)
  })

  it('garde le texte de chaque critère noté', () => {
    for (const r of robots.slice(0, 40)) {
      const avant = noteObjective(r).criteres
      const apres = noterProduit(produitQrt(r), baremeQrt).criteres
      expect(apres.map((c) => [c.id, c.points, c.texte])).toEqual(avant.map((c) => [c.id, c.points, c.texte]))
    }
  })

  it('ne prend jamais le prix public de la marque pour un prix du jour', () => {
    const f = fichesQrt()
    expect(f.catalogue).toHaveLength(robots.length)
    // Prix du jour Amazon : seulement celui du relevé daté (lib/amazon-etat.ts), avec sa source et sa date (19/12/2026).
    expect(f.catalogue.every((p) => p.prix_eur === null || (p.prix_source === 'Amazon' && Boolean(p.prix_lu_le) && Boolean(p.asin)))).toBe(true)
    // Sans ASIN : la recherche Amazon du modèle, comme l'ancien rendu.
    expect(f.catalogue.filter((p) => !p.asin && !p.amazonRecherche).every((p) => robots.find((r) => r.id === p.id)?.asin)).toBe(true)
    for (const p of f.catalogue) for (const o of p.offres ?? []) expect(o.prix > 0 && Boolean(o.date) && !o.url.startsWith('/go/')).toBe(true)
  })

  it('déclare chaque caractéristique remplie', () => {
    const ids = new Set(caracteristiquesQrt.map((c) => c.id))
    for (const p of fichesQrt().catalogue) for (const k of Object.keys(p.caracteristiques)) expect(ids.has(k)).toBe(true)
  })

  it('connaît toutes les photos hébergées (public/images/produits)', () => {
    const fichiers = readdirSync('public/images/produits').filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)).sort()
    expect([...hebergees].sort()).toEqual(fichiers)
  })
})
