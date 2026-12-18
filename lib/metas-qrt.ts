/**
 * lib/metas-qrt.ts — titres Google (65 signes au plus, 18/12/2026 ; avant : 60 à 70) et descriptions (150 à 160) des pages de Quel Robot Tondeuse
 * construites par le moteur (mission du 15/12/2026) : fiches et gammes /avis-<id>, pages marque, collection
 * /robots-tondeuses et index /marques. Formes : niches/robot-tondeuse/metas.ts ; moteur : lib/gc/metas-auto.ts.
 * Les articles MDX gardent leur seoTitle et leur description écrits à la main.
 */
import { metaAuto, type MetaC, type VarsMeta } from '@/lib/gc/metas-auto'
import { du, Le, le, prixFr, type RobotBase } from '@/lib/avis-base'
import { noteFr, noteObjective } from '@/lib/note-objective'
import { nomRobot } from '@/lib/radar'
import { niche } from '@/niche.config'
import { COLLECTION, FICHE, GAMME, INDEX_MARQUES, MARQUE } from '@/niches/robot-tondeuse/metas'

const nf = new Intl.NumberFormat('fr-FR')
const m2 = (n: number) => `${nf.format(n)} m²`
const eur = (n: number) => `${prixFr(n)} €`
const bornes = (v: (number | null | undefined)[]) => {
  const l = v.filter((x): x is number => Boolean(x))
  return l.length ? [Math.min(...l), Math.max(...l)] : null
}
const plage = (b: number[] | null, f: (n: number) => string) => (!b ? null : b[0] === b[1] ? f(b[0]) : `${nf.format(b[0])} à ${f(b[1])}`)
const plagePrix = (b: number[] | null) => (!b ? null : b[0] === b[1] ? eur(b[0]) : `de ${prixFr(b[0])} à ${eur(b[1])}`)

const avecSite = (v: VarsMeta): VarsMeta => ({ site: niche.siteName, ...v })
/** Titres de 50 à 65 signes : au-delà, Google coupe (règle de l'usine, 65 au plus ; 30 pages à 66-70 signes en ligne le 18/12/2026). */
const TITRE_QRT: [number, number] = [50, 65]

/** Fiche d'un robot : la note n'entre que si elle est calculée sur tous les critères (confiance 100 %). */
export function metaFicheQrt(r: RobotBase): MetaC | null {
  const nom = nomRobot(r)
  const n = noteObjective(r)
  const vars: VarsMeta = {
    nom,
    nomCourt: r.modele,
    leNom: le(nom),
    LeNom: Le(nom),
    // Le nom porte déjà la surface (« SILENO pro 500 m² ») : ne pas la répéter.
    surface: r.surface_m2 && !/\d\s*m²/.test(r.modele) ? m2(r.surface_m2) : null,
    pente: r.pente_pct ? `${r.pente_pct} %` : null,
    prix: r.prix_eur ? eur(r.prix_eur) : null,
    note: n.note !== null && n.confiance === 100 ? `${noteFr(n.note)}/10` : null,
    guidage: r.sans_fil ? 'sans câble' : 'à câble',
  }
  return metaAuto({ ...FICHE, titre: TITRE_QRT, vars: avecSite(vars), cle: r.id })
}

/** Page d'une gamme : versions, surfaces et prix publics de toutes ses versions. */
export function metaGammeQrt(g: { id: string; nom: string; robots: RobotBase[] }): MetaC | null {
  const p = bornes(g.robots.map((r) => r.prix_eur))
  // Un seul prix connu sur plusieurs versions : il n'est pas attribué à toute la gamme (même règle que descriptionGamme).
  const prixSurs = g.robots.filter((r) => r.prix_eur).length === g.robots.length || (p && p[0] !== p[1])
  const vars: VarsMeta = {
    nom: g.nom,
    duNom: du(g.nom),
    nv: g.robots.length,
    surfaces: plage(bornes(g.robots.map((r) => r.surface_m2)), m2),
    des: prixSurs && p ? eur(p[0]) : null,
    prixGamme: prixSurs ? plagePrix(p) : null,
  }
  return metaAuto({ ...GAMME, titre: TITRE_QRT, vars: avecSite(vars), cle: g.id })
}

/** Page d'une marque. */
export function metaMarqueQrt(marque: string, l: RobotBase[]): MetaC | null {
  const p = bornes(l.map((r) => r.prix_eur))
  const vars: VarsMeta = {
    marque,
    surfaces: plage(bornes(l.map((r) => r.surface_m2)), m2),
    des: p ? eur(p[0]) : null,
    prixGamme: plagePrix(p),
  }
  return metaAuto({ ...MARQUE, titre: TITRE_QRT, vars: avecSite(vars), cle: marque })
}

export const metaCollectionQrt = (n: number) => metaAuto({ titres: [], descriptions: [], niche: COLLECTION, titre: TITRE_QRT, vars: avecSite({ n }), cle: 'robots-tondeuses' })
export const metaIndexMarquesQrt = () => metaAuto({ titres: [], descriptions: [], niche: INDEX_MARQUES, titre: TITRE_QRT, vars: avecSite({}), cle: 'marques' })
