/**
 * lib/collection-marche.ts — carte du marché de la page collection : les robots gardés par les filtres en couleur,
 * le reste de la base en gris, le nom écrit sur le mieux noté et le moins cher de la sélection. Fonctions pures.
 */
import type { PointMarche } from './modele/carte-marche'
import { garde } from './collection-robots'

export type PointCollection = PointMarche & { cles: string[] }

/** `garder` : filtres de l'adresse (rendu serveur) ou liste des ids gardés par le navigateur (filtres et « Mon jardin »). */
export function pointsFiltres(points: PointCollection[], garder: Record<string, string[]> | string[]): PointMarche[] {
  const ok = Array.isArray(garder) ? ((ids: Set<string>) => (p: PointCollection) => ids.has(p.id))(new Set(garder)) : (p: PointCollection) => garde(p.cles, garder)
  const v = points.filter(ok)
  const mieux = [...v].sort((a, b) => b.note - a.note || a.prix - b.prix)[0]
  const moins = [...v].sort((a, b) => a.prix - b.prix || b.note - a.note)[0]
  const noms = new Set([mieux?.id, moins?.id])
  const gardes = new Set(v.map((p) => p.id))
  return points.map(({ cles: _cles, ...p }) => {
    const vedette = gardes.has(p.id)
    return { ...p, vedette, etiquette: vedette && noms.has(p.id), href: vedette ? p.href : undefined }
  })
}
