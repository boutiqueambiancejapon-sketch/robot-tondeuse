/**
 * lib/gc/prix.ts — page « Prix d'un <produit> » du gabarit C : branche lib/prix.ts sur le catalogue noté, le meilleur
 * prix du jour (Amazon et flux Awin), les hubs d'usage déclarés comme types et les paliers indexables des hubs budget.
 */
import { produitsA } from '@/lib/ga/donnees'
import { pagePrix, type MesurePrix, type ModelePrix, type PagePrix } from '@/lib/prix'
import type { FichesSite } from '@/niches/types'
import { budgetsIndexables, enTaille, listeRecul, listeUsage, reculsServis, tientRegleC, usagesServis } from './donnees'
import type { SiteC } from './types'
import { avecPrix, offresV2 } from './v2'

const memo = new WeakMap<FichesSite, WeakMap<SiteC, PagePrix | null>>()

export function pagePrixC(c: SiteC, f: FichesSite): PagePrix | null {
  const parSite = memo.get(f) ?? new WeakMap<SiteC, PagePrix | null>()
  memo.set(f, parSite)
  if (parSite.has(c)) return parSite.get(c)!
  const p = c.prix
  let page: PagePrix | null = null
  if (p) {
    const mesures: MesurePrix[] = p.mesures.map((m, i) => ({ titre: m.titre, mode: m.mode, unite: m.unite, champ: m.regle ? `@prix-${i}` : m.champ! }))
    const retenus = produitsA(f).filter((x) => (p.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
    const vus = p.taille ? retenus.flatMap((x) => enTaille(x, p.taille!) ?? []) : retenus
    const modeles: ModelePrix[] = vus.map((x) => {
      const o = avecPrix(offresV2(f, x.p))[0]
      const valeurs: Record<string, unknown> = { ...x.p.caracteristiques }
      p.mesures.forEach((m, i) => {
        if (m.regle) valeurs[`@prix-${i}`] = tientRegleC(f, x.p, m.regle)
      })
      return { id: x.p.id, nom: x.nom, note: x.note.note, prix: o?.prix ?? null, valeurs, href: x.href, marchand: o?.marchand ?? null, date: o?.date ?? null }
    })
    // Un type est une page d'usage ou de recul déjà déclarée : même règle, même liste, lien si la page est servie.
    const servis = new Set([...usagesServis(c, f), ...reculsServis(c, f)].map((u) => u.slug))
    const types = p.types.flatMap((t) => {
      const u = c.usages.find((x) => x.slug === t.usage)
      const r = c.reculs.find((x) => x.slug === t.usage)
      const liste = u ? listeUsage(f, u) : r ? listeRecul(f, r) : null
      if (!liste) return []
      // Page de taille : chaque modèle à son prix relevé dans cette taille, pas au prix de la page.
      const propres = u?.taille ? liste.map((x) => ({ id: x.p.id, nom: x.nom, note: x.note.note, prix: avecPrix(offresV2(f, x.p))[0]?.prix ?? null, valeurs: {}, href: x.href })) : undefined
      return [{ nom: t.nom, adresse: servis.has(t.usage) ? `/${t.usage}` : undefined, ids: new Set(liste.map((x) => x.p.id)), ...(propres ? { modeles: propres } : {}) }]
    })
    const paliers = budgetsIndexables(c, f).map((u) => ({ max: u.budget!, adresse: `/${u.slug}` }))
    const autres = (f.autresAmazon ?? []).map((x) => ({ id: x.asin, nom: x.nom, note: null, prix: x.prix, valeurs: {} }))
    page = pagePrix(p, c.produit, c.budgets?.slug ?? c.classement.slug, modeles, autres, types, paliers, mesures, f.heures?.Amazon ?? null)
  }
  parSite.set(c, page)
  return page
}
