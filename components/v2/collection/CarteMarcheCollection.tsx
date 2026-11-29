'use client'
/**
 * CarteMarcheCollection — carte du marché (prix × note) en haut de la page collection, qui suit les filtres :
 * rendue par le serveur avec les filtres de l'adresse, puis mise à jour à chaque choix (évènement « cr-filtres »
 * envoyé par FiltresRobots). Dessin : components/v2/gabarits/CarteMarche.
 */
import { useEffect, useState } from 'react'
import { CarteMarche } from '@/components/v2/gabarits/CarteMarche'
import { pointsFiltres, type PointCollection } from '@/lib/collection-marche'

type Props = { points: PointCollection[]; depart: Record<string, string>; source: string }

export function CarteMarcheCollection({ points, depart, source }: Props) {
  const [choix, setChoix] = useState(depart)
  useEffect(() => {
    const suivre = (e: Event) => setChoix((e as CustomEvent<Record<string, string>>).detail)
    window.addEventListener('cr-filtres', suivre)
    return () => window.removeEventListener('cr-filtres', suivre)
  }, [])
  return (
    <CarteMarche
      points={pointsFiltres(points, choix)}
      vedettes="robots de votre sélection"
      autres="robots de la base"
      source={source}
      titre="La carte du marché"
      id="cr-marche"
    />
  )
}
