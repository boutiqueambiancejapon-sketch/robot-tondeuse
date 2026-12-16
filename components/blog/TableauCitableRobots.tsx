/**
 * <TableauCitable surface="800" /> ou <TableauCitable ids="mova-lidax-ultra-800,…" /> dans un article MDX de QRT :
 * tableau « source citable » (16/12/2026) tiré de la base data/robots-tondeuses.json (fiches officielles lues et prix
 * normal relevé sur la boutique de la marque, chacun daté). Rien n'est écrit à la main : la date vient des données.
 */
import catalogue from '@/data/robots-tondeuses.json'
import { SourceCitable } from '@/components/citable/SourceCitable'
import type { JeuCitable } from '@/lib/citable'

type Robot = {
  id: string
  marque: string
  modele: string
  surface_m2: number | null
  pente_pct: number | null
  guidage: string
  bruit_db: number | null
  largeur_coupe_cm: number | null
  autonomie_min: number | null
  prix_eur: number | null
  prix_lu_le: string | null
  sources: { lu_le?: string }[]
}

const GUIDAGE: Record<string, string> = { rtk: 'RTK', lidar: 'LiDAR', vision: 'caméra', fil: 'câble périphérique' }
const guidage = (g: string) => g.split('+').map((x) => GUIDAGE[x] ?? x).join(' + ')
const nb = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
const euros = (n: number) => `${nb.format(n)} €`

/** Robots choisis par ids (ordre gardé) ou par surface annoncée exacte (du moins cher au plus cher) ; prix relevé requis. */
export function robotsCitables({ ids, surface }: { ids?: string; surface?: string }): Robot[] {
  const base = catalogue as unknown as Robot[]
  const avecPrix = (r: Robot | undefined): r is Robot => Boolean(r && r.prix_eur && r.prix_lu_le)
  if (ids)
    return ids
      .split(',')
      .map((id) => base.find((r) => r.id === id.trim()))
      .filter(avecPrix)
  const s = Number(surface)
  if (!s) return []
  return base.filter((r) => r.surface_m2 === s && avecPrix(r)).sort((a, b) => (a.prix_eur as number) - (b.prix_eur as number))
}

export function jeuRobots(robots: Robot[], titre: string): JeuCitable | null {
  if (robots.length < 3) return null
  const dates = robots.flatMap((r) => [r.prix_lu_le, ...r.sources.map((s) => s.lu_le)]).filter((d): d is string => Boolean(d)).sort()
  return {
    titre,
    description:
      'Surface, pente, guidage et bruit lus sur les fiches officielles des fabricants ; prix normal relevé sur la boutique de chaque marque, hors remise. Base de Quel Robot Tondeuse.',
    date: dates[dates.length - 1]!,
    debut: dates[0],
    colonnes: ['Robot', 'Guidage', 'Surface annoncée', 'Pente max', 'Bruit', 'Coupe', 'Autonomie', 'Prix normal'],
    lignes: robots.map((r) => [
      `${r.marque} ${r.modele}`,
      guidage(r.guidage),
      r.surface_m2 ? `${nb.format(r.surface_m2)} m²` : 'non publiée',
      r.pente_pct ? `${r.pente_pct} %` : 'non publiée',
      r.bruit_db ? `${r.bruit_db} dB` : 'non publié',
      euros(r.prix_eur as number),
    ]),
  }
}

export function TableauCitableRobots({ ids, surface, titre, chemin }: { ids?: string; surface?: string; titre?: string; chemin: string }) {
  const robots = robotsCitables({ ids, surface })
  const jeu = jeuRobots(robots, titre ?? (surface ? `Robots tondeuses annoncés pour ${nb.format(Number(surface))} m² : fiches et prix` : 'Robots tondeuses comparés : fiches et prix'))
  if (!jeu) return null
  return <SourceCitable jeu={jeu} chemin={chemin} />
}
