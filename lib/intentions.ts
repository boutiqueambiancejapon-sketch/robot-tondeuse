/**
 * lib/intentions.ts — entités d'une niche pour la matrice d'intentions (propriétaire, 06/12/2026 : « avec les LLM, il y
 * aura une intention pour tout »). Le moteur lit ce que la niche sait déjà (marques et modèles du catalogue, paliers de
 * prix générés, usages et critères déclarés, duels, accessoires de mots-cles.json) avec l'adresse de la page qui
 * répond, et si elle est servie aujourd'hui. scripts/mots-cles/intentions.mjs croise ces entités avec les familles
 * communes (scripts/mots-cles/familles.mjs) et remplit niches/<site>/intentions.json. Gabarits A et C.
 */
import { adresseMarque, collectionsA, duelsServis as duelsA, marquesServies, slugDuel, slugsRacineA } from '@/lib/ga/adresses'
import { budgetsA } from '@/lib/ga/budgets'
import { produitsA } from '@/lib/ga/donnees'
import { adresseMarqueC, budgetIndexable, budgetsServis, hubsBudgetC, marquesServiesC, reculsServis, slugsRacineC, usagesServis } from '@/lib/gc/donnees'
import { adresseDuel, duelsServis as duelsC } from '@/lib/gc/duels'
import { pagePrixC } from '@/lib/gc/prix'
import type { SiteNiche } from '@/niches/types'
import { pagesCalculees } from '@/lib/accessoires/calcul'

type Page = { adresse: string; servie: boolean }
export type EntitesNiche = {
  site: string
  un: string
  des: string
  slug: string
  classement: Page
  guide: Page
  marques: (Page & { nom: string })[]
  modeles: (Page & { nom: string; marque: string; note: number | null })[]
  paliers: (Page & { max: number; requete: string; indexable: boolean })[]
  /** Usages (« pour regarder le sport ») et critères (« 4K », « laser ») : pages déclarées par la niche. */
  usages: (Page & { libelle: string; famille: 'persona' | 'caracteristique' })[]
  caracteristiques: string[]
  duels: (Page & { a: string; b: string })[]
  /** Page « prix d'un … » (lib/prix.ts), si le gabarit la sert. */
  prix?: Page & { indexable: boolean; requetes: string[] }
  /** Pages d'accessoires (lib/accessoires) : servies dès le code, indexables avec assez d'articles relevés. */
  accessoires?: (Page & { indexable: boolean; requetes: string[] })[]
}

/** Pages d'accessoires d'un site et leur état au dernier relevé (sans mesures : seul le nombre d'articles compte ici). */
const accessoiresDe = (s: SiteNiche) => (s.accessoires ? pagesCalculees(s.accessoires, [], Date.now()).map((x) => ({ adresse: `/${x.p.slug}`, servie: true, indexable: x.indexable, requetes: x.p.requetes })) : [])

export function entitesNiche(s: SiteNiche): EntitesNiche | null {
  const f = s.fiches
  if (!f) return null
  const modeles = produitsA(f).map((x) => ({ nom: x.nom, marque: x.p.marque, note: x.note.note, adresse: x.href, servie: true }))
  const caracteristiques = f.caracteristiques.filter((k) => k.unite && k.id !== 'prix_eur' && !/norme|detail|sans_norme/.test(k.id)).map((k) => k.label.toLowerCase())
  if (s.gabaritC) {
    const c = s.gabaritC
    const racine = new Set(slugsRacineC(c, f))
    const servis = new Set(budgetsServis(c, f).map((u) => u.slug))
    const usages = [...usagesServis(c, f), ...reculsServis(c, f)]
    return {
      site: s.id, un: c.produit[0], des: c.produit[1], slug: c.budgets?.slug ?? c.classement.slug,
      classement: { adresse: `/${c.classement.slug}`, servie: true },
      guide: { adresse: `/${c.guide.slug}`, servie: true },
      marques: marquesServiesC(c, f).map((m) => ({ nom: m.nom, adresse: adresseMarqueC(c, m.id), servie: true })),
      modeles,
      paliers: hubsBudgetC(c, f).map((u) => ({ max: u.budget!, requete: c.budgets?.paliers?.find((p) => p.max === u.budget)?.requete ?? `meilleur ${c.produit[0]} moins de ${u.budget} euros`, adresse: `/${u.slug}`, servie: servis.has(u.slug), indexable: servis.has(u.slug) && budgetIndexable(f, u) })),
      usages: usages.map((u) => ({ libelle: (u.sujet ?? u.court).toLowerCase(), famille: (u.sujet ?? '').startsWith('pour') ? 'persona' : 'caracteristique', adresse: `/${u.slug}`, servie: racine.has(u.slug) })),
      caracteristiques,
      duels: duelsC(c, f).map((d) => ({ a: d.a.nom, b: d.b.nom, adresse: adresseDuel(d.d), servie: true })),
      accessoires: accessoiresDe(s),
      ...((px) => (px ? { prix: { adresse: `/${px.slug}`, servie: px.modeles.length > 0, indexable: px.indexable, requetes: px.requetes } } : {}))(pagePrixC(c, f)),
    }
  }
  if (s.gabaritA) {
    const a = s.gabaritA
    const b = a.budgets
    const racine = new Set(slugsRacineA(a, f))
    return {
      site: s.id, un: b?.un ?? s.site.entity, des: b?.des ?? s.site.entities, slug: b?.slug ?? a.classements[0].slug,
      classement: { adresse: `/${a.classements[0].slug}`, servie: true },
      guide: { adresse: `/${a.guide.slug}`, servie: true },
      marques: marquesServies(a, f).map((m) => ({ nom: m.nom, adresse: adresseMarque(a, m.id), servie: true })),
      modeles,
      paliers: budgetsA(a, f).map((h) => ({ max: h.max, requete: h.requete, adresse: `/${h.slug}`, servie: racine.has(h.slug), indexable: h.indexable })),
      usages: collectionsA(f).map((c) => ({ libelle: c.def.label.toLowerCase(), famille: 'caracteristique' as const, adresse: `/${c.categorie}/${c.def.id}`, servie: true })),
      caracteristiques,
      accessoires: accessoiresDe(s),
      duels: duelsA(a, f).map((d) => ({ a: produitsA(f).find((x) => x.p.id === d.a)!.nom, b: produitsA(f).find((x) => x.p.id === d.b)!.nom, adresse: `/${slugDuel(d)}`, servie: true })),
    }
  }
  return null
}
