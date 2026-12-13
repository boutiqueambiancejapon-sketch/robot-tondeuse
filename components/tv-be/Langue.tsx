'use client'
/**
 * Bouton FR | NL de Quelle TV choisir / Welke tv kiezen : mène à la jumelle de la page dans l'autre langue
 * (niches/tv-be/adresses.ts), ou à l'accueil de l'autre site si la page n'y est pas rédigée.
 * NEXT_PUBLIC_AUTRE_LANGUE_URL : adresse de l'autre site (préproduction sslip.io) ; sinon le vrai domaine.
 */
import { usePathname } from 'next/navigation'
import { DOMAINES, jumelle } from '@/niches/tv-be/adresses'
import { langueActive } from '@/lib/i18n/langue'

export function Langue() {
  const chemin = usePathname() ?? '/'
  const l = langueActive()
  const autre = l === 'fr' ? 'nl' : 'fr'
  const base = process.env.NEXT_PUBLIC_AUTRE_LANGUE_URL ?? `https://${DOMAINES[autre]}`
  const cible = jumelle(chemin.replace(/\/$/, '') || '/', l) ?? '/'
  return (
    <a className="tv-langue" href={`${base}${cible}`} hrefLang={autre === 'nl' ? 'nl-BE' : 'fr-BE'} lang={autre === 'nl' ? 'nl-BE' : 'fr-BE'}>
      {autre === 'nl' ? 'NL' : 'FR'}
      <span className="sr-only">{autre === 'nl' ? ' Nederlands' : ' Français'}</span>
    </a>
  )
}
