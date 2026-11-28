/**
 * CarteArticle — carte du marché (prix × note) des classements QRT : les robots cités par l'article en couleur, les 3 premiers
 * placés nommés, le reste de la base en gris. Rien si moins de 2 robots cités ont un prix public et une note.
 */
import { CarteMarche } from '@/components/v2/gabarits/CarteMarche'
import { pointsRobots, sourcePrix } from '@/lib/carte-marche-robots'
import type { ProduitCite } from '@/lib/produits-cites'
import type { RobotCatalogue } from '@/lib/radar'
import { CATALOGUE } from '@/lib/radar-fiche'
import { hrefRobot } from '@/lib/server/avis-base'
import { robotCite } from './PodiumArticle'

export function CarteArticle({ produits }: { produits: ProduitCite[] }) {
  const cites = produits.map(robotCite).filter((r): r is RobotCatalogue => !!r)
  const points = pointsRobots(cites, CATALOGUE, { etiquettes: cites.map((r) => r.id), href: hrefRobot })
  return <CarteMarche points={points} vedettes="robots de l’article" autres="robots de notre base" source={sourcePrix(cites)} />
}
