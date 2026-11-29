'use client'
/**
 * CarteMarcheCollection — carte du marché (prix × note) en haut de la page collection, qui suit les filtres :
 * rendue par le serveur avec les filtres de l'adresse, puis mise à jour à chaque choix (cartes gardées annoncées par
 * FiltresRobots, « Mon jardin » compris : cartes-gardees.ts). Dessin : components/v2/gabarits/CarteMarche.
 */
import { useSyncExternalStore } from 'react'
import { CarteMarche } from '@/components/v2/gabarits/CarteMarche'
import { pointsFiltres, type PointCollection } from '@/lib/collection-marche'
import { EVT_FILTRES, gardeesConnues } from './cartes-gardees'

type Props = { points: PointCollection[]; depart: Record<string, string[]>; source: string }

const abonner = (f: () => void) => {
  window.addEventListener(EVT_FILTRES, f)
  return () => window.removeEventListener(EVT_FILTRES, f)
}

export function CarteMarcheCollection({ points, depart, source }: Props) {
  const gardees = useSyncExternalStore(abonner, gardeesConnues, () => null)
  return (
    <CarteMarche
      points={pointsFiltres(points, gardees ?? depart)}
      vedettes="robots de votre sélection"
      autres="robots de la base"
      source={source}
      titre="La carte du marché"
      id="cr-marche"
    />
  )
}
