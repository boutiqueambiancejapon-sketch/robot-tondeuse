import 'server-only'
/**
 * Données de la page /robots-tondeuses : une carte par robot en vente ou non (robots arrêtés exclus), prête pour le rendu
 * serveur, et les détails de la fenêtre « Plus d'infos » (lus par le navigateur dans /robots-tondeuses/donnees).
 * Achat : la fiche Amazon (ASIN connu) ou le relevé Cdiscount/Fnac du flux Awin ; sinon « hors stock » (propriétaire, 28/11/2026).
 */
import type { Achat, CarteCollection, PrixCarte } from '@/lib/collection-page'
import type { RobotBase } from '@/lib/avis-base'
import { clesRobot, groupesRobots, kebab, type GroupeFiltre } from '@/lib/collection-robots'
import { offresDatees } from '@/lib/fiche-note'
import { offresQrt, parReleves, photosAmazonQrt } from '@/lib/releves-qrt'
import { affiliateHref } from '@/lib/utils/affiliate'
import { BASE, hrefsRobots } from '@/lib/server/avis-base'
import { marquesIndexables } from '@/lib/server/marques-base'
import { slugMarque } from '@/lib/marques-base'
import { aUneSourcePhoto, produitGabarit } from '@/lib/server/photos-produits'
import { AXES_QRT, type AxeRadar, type SerieGenerique } from '@/lib/modele/radar'
import { nomRobot } from '@/lib/radar'
import { pointsRobots, sourcePrix } from '@/lib/carte-marche-robots'
import type { PointCollection } from '@/lib/collection-marche'

export type { Achat, PrixCarte } from '@/lib/collection-page'
export type CarteRobot = CarteCollection

const nf = new Intl.NumberFormat('fr-FR')
const GUIDE: Record<string, string> = { rtk: 'GPS RTK', lidar: 'LiDAR', vision: 'caméra', fil: 'câble' }

/** Robots de la page : tous ceux de la base, sauf les modèles arrêtés. */
export const robotsCollection = (): RobotBase[] => BASE.filter((r) => !r.arrete)

/**
 * Offre du bouton : le relevé Awin daté le moins cher (son prix est affiché à côté, même marchand), sinon la fiche Amazon
 * (sans prix : Amazon interdit d'afficher un prix vieux de plus de 24 h). Prix et bouton ne mélangent jamais deux marchands.
 */
export function achatDe(r: RobotBase): Achat | null {
  const o = offresDatees(r)
  const choisie = o.find((x) => x.prix && x.date) ?? o.find((x) => x.marchand === 'Amazon')
  return choisie ? { marchand: choisie.marchand, url: affiliateHref(choisie.url), prix: choisie.prix, date: choisie.date } : null
}

export function prixDe(r: RobotBase): PrixCarte | null {
  const d = offresDatees(r).find((x) => x.prix && x.date)
  if (d) return { montant: d.prix as number, date: d.date as string, source: `${d.marchand}, relevé` }
  if (r.prix_eur && r.prix_lu_le) return { montant: r.prix_eur, date: r.prix_lu_le, source: `prix public ${r.marque}` }
  return null
}

/** Toutes les cartes, photo ou non (détails de la fenêtre, carte du marché). Recalculées à chaque nouveau relevé
 *  (prix lus au rendu, lib/releves-qrt.ts), une fois par processus sinon. */
const cartesParReleve = parReleves(() => [offresQrt(), photosAmazonQrt()], () => calculerCartes())
export function toutesCartesRobots(): CarteRobot[] {
  return cartesParReleve()
}

/** Robots montrés en carte : seulement ceux qui ont une photo (hébergée ou Amazon). Propriétaire, 30/11/2026. */
export const enCarte = (r: RobotBase) => aUneSourcePhoto(r)

/** Cartes de la grille, du menu et des comptes de la page : les robots sans photo n'y sont pas. */
export function cartesRobots(): CarteRobot[] {
  const ids = new Set(robotsCollection().filter(enCarte).map((r) => r.id))
  return toutesCartesRobots().filter((c) => ids.has(c.id))
}

/** Robots sans photo ni fiche Amazon : courte liste « autres modèles » en bas de la collection, vers leur fiche. */
export function autresModeles(): { id: string; nom: string; marque: string; href?: string }[] {
  const avis = hrefsRobots(robotsCollection().map((r) => r.id))
  return robotsCollection()
    .filter((r) => !enCarte(r))
    .map((r) => ({ id: r.id, nom: nomRobot(r), marque: r.marque, href: avis.get(r.id) }))
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
}

function calculerCartes(): CarteRobot[] {
  const avis = hrefsRobots(robotsCollection().map((r) => r.id))
  return robotsCollection().map((r) => {
    const g = produitGabarit(r)
    const prix = prixDe(r)
    const meta = [r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : null, r.pente_pct ? `${r.pente_pct} %` : null, r.guidage.split('+').map((x) => GUIDE[x] ?? x).join(' + ')]
    return {
      id: r.id,
      nom: nomRobot(r),
      marque: r.marque,
      href: avis.get(r.id),
      photo: g.photo ?? null,
      note: g.note,
      serie: g.radar?.serie as SerieGenerique,
      achat: achatDe(r),
      prix,
      meta: meta.filter(Boolean).join(' · '),
      cles: clesRobot(r, prix?.montant ?? null),
      tri: { note: g.note, prix: prix?.montant ?? null, surface: r.surface_m2, nom: nomRobot(r) },
      pente: r.pente_pct ?? null,
    }
  })
}

/** Filtres de la grille : calculés sur les robots en carte, pour qu'aucune case ne mène à une grille vide. */
export const groupes = (): GroupeFiltre[] => groupesRobots(robotsCollection().filter(enCarte))
export const AXES: AxeRadar[] = AXES_QRT

/**
 * Filtres qui ont déjà leur page publiée et indexée : classements et guides du site, pages marque de la base.
 * Les adresses sont vérifiées par tests/collection-robots.test.ts (article présent, pas de renvoi).
 */
export const PAGES_ARTICLES: Record<string, string> = {
  'surface:jusqua-500': '/quel-robot-tondeuse-pour-petit-jardin',
  'surface:500-1000': '/quel-robot-tondeuse-jardin-500-1000-m2-moyen',
  'surface:plus-2000': '/meilleur-robot-tondeuse-grand-terrain',
  'budget:moins-500': '/meilleur-robot-tondeuse-moins-500-euros-2026',
  'budget:moins-1000': '/meilleur-robot-tondeuse-moins-1000-euros-2026',
  'budget:moins-1500': '/meilleur-robot-tondeuse-moins-1500-euros-2026',
  'guidage:rtk': '/meilleur-robot-tondeuse-rtk-top-5-2026',
  'guidage:lidar': '/robot-tondeuse-lidar-top-5-2026',
  'guidage:fil': '/meilleur-robot-tondeuse-filaire-cable-peripherique-top-6-2026',
  'bruit:silencieux': '/robot-tondeuse-silencieux-top-6-2026',
}

export function pagesPubliees(): Record<string, string> {
  const t = { ...PAGES_ARTICLES }
  const indexees = new Set(marquesIndexables().map((m) => m.slug))
  for (const m of new Set(robotsCollection().filter(enCarte).map((r) => r.marque))) if (indexees.has(slugMarque(m))) t[`marque:${kebab(m)}`] = `/${slugMarque(m)}`
  return t
}

/** Points de la carte du marché : tous les robots de la page qui ont un prix public et une note, avec leurs clés de filtre. */
export function pointsCollection(): { points: PointCollection[]; source: string } {
  const cartes = new Map(cartesRobots().map((c) => [c.id, c]))
  const robots = robotsCollection().filter(enCarte)
  const points = pointsRobots(robots, robots, { href: (id) => cartes.get(id)?.href }).map((p) => ({ ...p, cles: cartes.get(p.id)?.cles ?? [] }))
  return { points, source: sourcePrix(robots) }
}
