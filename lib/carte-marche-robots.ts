/**
 * Points de la carte du marché pour les robots de la base QRT (data/robots-tondeuses.json) : prix public de la marque et
 * note du barème public. Un robot sans prix public, sans note ou arrêté n'a pas de point (on ne l'invente pas).
 */
import type { PointMarche } from '@/lib/modele/carte-marche'
import { noteObjective } from '@/lib/note-objective'
import { dateFr } from '@/lib/fiche-note'
import { nomRobot, type RobotCatalogue } from '@/lib/radar'

type Options = {
  /** Ids des robots dont le nom est écrit sur la carte, dans l'ordre (3 au plus gardés). */
  etiquettes?: string[]
  href?: (id: string) => string | undefined
}

/** Nom écrit sur la carte : 18 signes au plus, coupé au mot (« EyePilot 4×4 RTKⁿ… »). */
export function court(modele: string, max = 18): string {
  if (modele.length <= max) return modele
  let t = ''
  for (const m of modele.split(' ')) {
    if ((t ? `${t} ${m}` : m).length > max - 1) break
    t = t ? `${t} ${m}` : m
  }
  return `${t || modele.slice(0, max - 1)}…`
}

const placable = (r: RobotCatalogue) => !r.arrete && !!r.prix_eur && noteObjective(r).note !== null

function point(r: RobotCatalogue, vedette: boolean, o: Options): PointMarche {
  const n = noteObjective(r)
  return {
    id: r.id,
    nom: nomRobot(r),
    court: court(r.modele),
    prix: r.prix_eur as number,
    note: n.note as number,
    provisoire: n.confiance < 100,
    vedette,
    etiquette: vedette && (o.etiquettes ?? []).includes(r.id),
    href: vedette ? o.href?.(r.id) : undefined,
  }
}

export function pointsRobots(vedettes: RobotCatalogue[], tous: RobotCatalogue[], o: Options = {}): PointMarche[] {
  const ids = new Set(vedettes.map((r) => r.id))
  const v = vedettes.filter((r, i) => placable(r) && vedettes.findIndex((x) => x.id === r.id) === i)
  // Les noms vont aux 3 premiers robots de la liste qui ont vraiment un point (un robot sans prix public ne prend pas la place).
  const ordre = (o.etiquettes ?? []).filter((id) => v.some((r) => r.id === id)).slice(0, 3)
  const opts = { ...o, etiquettes: ordre }
  v.sort((a, b) => (ordre.includes(a.id) ? ordre.indexOf(a.id) : 99) - (ordre.includes(b.id) ? ordre.indexOf(b.id) : 99))
  return [...tous.filter((r) => !ids.has(r.id) && placable(r)).map((r) => point(r, false, opts)), ...v.map((r) => point(r, true, opts))]
}

/** « Prix publics des marques, lus du 20 novembre au 28 novembre 2026. » d'après les robots en couleur. */
export function sourcePrix(vedettes: RobotCatalogue[]): string {
  const dates = vedettes.filter(placable).map((r) => r.prix_lu_le).filter((d): d is string => !!d).sort()
  if (!dates.length) return 'Prix publics des marques.'
  const [a, b] = [dates[0], dates[dates.length - 1]]
  return a === b ? `Prix publics des marques, lus le ${dateFr(a)}.` : `Prix publics des marques, lus du ${dateFr(a)} au ${dateFr(b)}.`
}

/** Noms écrits sur une carte de marque : le mieux noté et le moins cher (parmi les robots qui ont un point). */
export function mieuxEtMoinsCher(l: RobotCatalogue[]): string[] {
  const ok = l.filter(placable)
  const note = (r: RobotCatalogue) => noteObjective(r).note ?? 0
  const mieux = [...ok].sort((a, b) => note(b) - note(a) || (a.prix_eur ?? 0) - (b.prix_eur ?? 0))[0]
  const moins = [...ok].sort((a, b) => (a.prix_eur ?? 0) - (b.prix_eur ?? 0))[0]
  return [...new Set([mieux?.id, moins?.id].filter((x): x is string => !!x))]
}
