import 'server-only'
/**
 * Contenu de la fenêtre « Plus d'infos » de /robots-tondeuses, servi en un seul fichier JSON (lu au premier clic) pour garder
 * la page légère : radar du robot contre 2 rivaux de la même famille de guidage, 6 caractéristiques avec leur source,
 * « pour qui / pas pour qui » tirés des chiffres de la base. Rien d'essayé, rien d'inventé.
 */
import { mauvaisChoix } from '@/lib/avis-base-texte'
import { texteGuidage, type RobotBase } from '@/lib/avis-base'
import { SEUIL_SILENCE } from '@/lib/collection-robots'
import { dateFr } from '@/lib/fiche-note'
import { concurrentsParDefaut } from '@/lib/radar'
import { CATALOGUE } from '@/lib/radar-fiche'
import type { DetailCollection, DonneesDetails, Specification } from '@/lib/collection-page'
import { AXES, cartesRobots, enCarte, robotsCollection } from './collection-robots'

export type DetailRobot = DetailCollection
export type DonneesCollectionRobots = DonneesDetails

const nf = new Intl.NumberFormat('fr-FR')

/** « fiche officielle Husqvarna (husqvarna.com), lue le 28 novembre 2026 » ; un fichier sur un CDN : « tableau technique officiel ». */
export function sourceDe(r: RobotBase): string | null {
  const s = r.sources?.[0]
  if (!s) return null
  const h = new URL(s.url).hostname.replace(/^www\./, '')
  const quoi = /cdn|shopify/.test(h) ? `tableau technique officiel ${r.marque}` : `fiche officielle ${r.marque} (${h})`
  return `${quoi}, lue le ${dateFr(s.lu_le)}`
}

export function specsDe(r: RobotBase): Specification[] {
  const nonPublie = 'non publié'
  return [
    { label: 'Surface maximale', valeur: r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : nonPublie },
    { label: 'Pente maximale', valeur: r.pente_pct ? `${r.pente_pct} %` : nonPublie },
    { label: 'Guidage', valeur: r.guidage ? texteGuidage(r.guidage) : nonPublie },
    { label: 'Bruit', valeur: r.bruit_db ? `${r.bruit_db} dB(A)` : nonPublie },
    { label: 'Autonomie', valeur: r.autonomie_min ? `${r.autonomie_min} min` : nonPublie },
    {
      label: 'Prix public',
      valeur: r.prix_eur && r.prix_lu_le ? `${nf.format(r.prix_eur)} €, ${r.prix_source ?? r.marque}, lu le ${dateFr(r.prix_lu_le)}` : nonPublie,
    },
  ]
}

/** Pour qui : seulement ce que les chiffres publiés disent. */
export function pourQuiDe(r: RobotBase): string[] {
  const l: string[] = []
  if (r.surface_m2) l.push(`une pelouse jusqu’à ${nf.format(r.surface_m2)} m², la surface maximale annoncée par ${r.marque}`)
  if (r.pente_pct && r.pente_pct >= 45) l.push(`un terrain en pente jusqu’à ${r.pente_pct} %${r.transmission === '4rm' ? ', avec ses 4 roues motrices' : ''}`)
  if (r.guidage !== 'fil') l.push(`qui ne veut pas enterrer de câble : guidage par ${texteGuidage(r.guidage)}`)
  if (r.bruit_db && r.bruit_db <= SEUIL_SILENCE) l.push(`des voisins proches : ${r.bruit_db} dB(A) annoncés`)
  if ((r.connectivite ?? []).includes('4g')) l.push('un jardin isolé : la 4G localise le robot en cas de vol')
  return l
}

export function pasPourQuiDe(r: RobotBase): string[] {
  const l = mauvaisChoix(r)
  if (r.bruit_db && r.bruit_db >= 65) l.push(`des voisins très proches : ${r.bruit_db} dB(A) annoncés, parmi les plus bruyants de la base`)
  if (!r.pente_pct) l.push(`un terrain en pente : ${r.marque} ne publie pas la pente maximale`)
  return l
}

export function donneesCollectionRobots(): DonneesCollectionRobots {
  const robots = robotsCollection().filter(enCarte)
  const cartes = new Map(cartesRobots().map((c) => [c.id, c]))
  const detail = (r: RobotBase): DetailRobot => {
    const c = cartes.get(r.id)!
    return {
      id: r.id,
      nom: c.nom,
      note: c.note,
      serie: c.serie,
      rivaux: concurrentsParDefaut(r, robots, 2).map((x) => x.id),
      specs: specsDe(r),
      source: sourceDe(r),
      pourQui: pourQuiDe(r),
      pasPourQui: pasPourQuiDe(r),
      achat: c.achat,
      prix: c.prix,
      ...(c.href ? { avis: c.href } : {}),
    }
  }
  // Le radar classe chaque robot parmi toute la base (arrêtés compris), comme sur les cartes.
  return { axes: AXES, total: CATALOGUE.length, robots: Object.fromEntries(robots.map((r) => [r.id, detail(r)])) }
}
