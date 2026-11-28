/**
 * DuelArticle — haut des duels de Quel Robot Tondeuse (« …-vs-… ») au gabarit commun validé le 28/11/2026 :
 * radar à 2 tracés et tableau des seules différences, pour les 2 premiers robots de l'article trouvés dans
 * data/robots-tondeuses.json (même correspondance que le podium : id de la fiche ou nom exact, jamais devinée).
 * Le verdict reste celui de l'article ; adresses inchangées. Rien n'est affiché s'il manque un des deux robots.
 */
import { RadarSuperpose } from '@/components/v2/gabarits/RadarSuperpose'
import { TableauDifferences } from '@/components/v2/gabarits/TableauDifferences'
import { AXES_QRT, differences, versGenerique } from '@/lib/modele/radar'
import { noteFr, noteObjective } from '@/lib/note-objective'
import { slugFiche } from '@/lib/notes-fiches'
import type { ProduitCite } from '@/lib/produits-cites'
import { serieRadar, type RobotCatalogue } from '@/lib/radar'
import { CATALOGUE } from '@/lib/radar-fiche'

/** Duels de modèles : « <a>-vs-<b>-comparatif » (les duels de marques et « robot ou thermique » n'ont pas ce bloc). */
export const estDuelArticle = (slug: string) => /-vs-.+-comparatif$/.test(slug)

const robotCite = (p: ProduitCite) => {
  const id = slugFiche(p.name)
  return CATALOGUE.find((r) => r.id === id || `${r.marque} ${r.modele}`.toLowerCase() === p.name.toLowerCase())
}

/** Un côté de l'adresse (« yuka-mini-2-1000 ») désigne un robot si tous ses mots sont dans l'id du robot. */
const designe = (cote: string, r: RobotCatalogue) => {
  const mots = new Set(r.id.split('-'))
  return cote.split('-').every((m) => mots.has(m))
}

/**
 * Les 2 robots du duel : pour chaque côté de l'adresse, le premier robot cité par l'article (encarts) qu'il désigne.
 * Il en manque un, ou c'est le même : null, pas de bloc (jamais un robot qui n'est pas celui du titre).
 */
export function robotsDuDuel(slug: string, produits: ProduitCite[]): [RobotCatalogue, RobotCatalogue] | null {
  if (!estDuelArticle(slug)) return null
  const [a, b] = slug.replace(/-comparatif$/, '').split('-vs-')
  const cites = produits.map(robotCite).filter((r): r is RobotCatalogue => Boolean(r))
  const ra = cites.find((r) => designe(a, r))
  const rb = cites.find((r) => r !== ra && designe(b, r))
  return ra && rb ? [ra, rb] : null
}

const GUIDAGE: Record<string, string> = { fil: 'câble', rtk: 'RTK', lidar: 'LiDAR', vision: 'caméra', netrtk: 'NetRTK' }
const guidage = (g: string) => g.split('+').map((x) => GUIDAGE[x] ?? x).join(' + ')

export function DuelArticle({ robots }: { robots: [RobotCatalogue, RobotCatalogue] }) {
  const series = robots.map((r) => versGenerique(serieRadar(r, CATALOGUE)))
  const notes = robots.map((r) => noteObjective(r).note)
  const lignes = differences(AXES_QRT, series, [
    { label: 'Guidage', valeurs: robots.map((r) => guidage(r.guidage)) },
    { label: 'Note sur 10 (barème public)', valeurs: notes.map((n) => (n !== null ? `${noteFr(n)}/10` : null)) },
  ])
  return (
    <section className="g-sec radar-sec" aria-labelledby="duel-cote">
      <h2 id="duel-cote" className="g-h2">
        Côte à côte
      </h2>
      <RadarSuperpose axes={AXES_QRT} series={series} total={CATALOGUE.length} />
      <h3 className="g-h3">Ce qui les sépare</h3>
      <TableauDifferences noms={series.map((s) => s.nom)} lignes={lignes} />
    </section>
  )
}
