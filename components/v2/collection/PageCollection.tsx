/**
 * PageCollection — gabarit commun de la page collection (QRT : /robots-tondeuses ; site modèle : /<catégorie>) :
 * titre, filtres, grille de cartes rendues par le serveur, aide au choix « si… alors… », questions fréquentes,
 * fenêtre « Plus d'infos » et tiroir Comparer. Les données viennent du serveur de chaque site (lib/collection-page.ts).
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { FaqAccordion } from '@/components/blog/FaqAccordion'
import { PageTitle } from '@/components/v2/PageTitle'
import { comparer, compter, garde, TRIS, type Filtres, type GroupeFiltre, type Tri } from '@/lib/collection-robots'
import type { CarteCollection } from '@/lib/collection-page'
import type { AxeRadar } from '@/lib/modele/radar'
import { CarteRobot } from './CarteRobot'
import { FiltresRobots } from './FiltresRobots'
import { ModaleRobot } from './ModaleRobot'
import { TiroirRobots } from './TiroirRobots'
import type { SourceDetails } from './donnees-client'

export type Branche = { si: string; alors: string; href: string; lien: string }

type Props = {
  h1: string
  crumbs: { href?: string; label: string }[]
  intro: ReactNode
  adresse: string
  cartes: CarteCollection[]
  groupes: GroupeFiltre[]
  filtres: Filtres
  tris?: { id: Tri; label: string }[]
  publiees: Record<string, string>
  axes: AxeRadar[]
  /** Nombre de produits contre lesquels le radar est calculé. */
  total: number
  details: SourceDetails
  arbre: Branche[]
  antiConseil?: string
  faq: { q: string; a: string }[]
  /** Encart « Mon jardin », dans son bouton replié de la barre des filtres (QRT : JardinCollection). */
  jardin?: ReactNode
  /** Carte du marché des produits filtrés, repliée sous les filtres pour que la grille vienne d'abord (QRT : CarteMarcheCollection). */
  marche?: ReactNode
  /** Sous la grille : modèles sans carte (QRT : robots sans photo ni fiche Amazon). */
  autres?: ReactNode
  /** « robot », « produit » : compteur et tiroir. */
  mot?: string
}

export function PageCollection(p: Props) {
  const triees = [...p.cartes].sort((a, b) => comparer(a.tri, b.tri, p.filtres.tri))
  const gardees = triees.filter((c) => garde(c.cles, p.filtres.choix))
  return (
    <>
      <div className="wrap cr">
        <PageTitle title={p.h1} pose="balance" crumbs={p.crumbs} />
        <div className="g-lead">{p.intro}</div>
        <FiltresRobots
          groupes={p.groupes}
          depart={p.filtres}
          total={p.cartes.length}
          nombresDepart={compter(p.cartes, p.filtres.choix, p.groupes)}
          resultatsDepart={gardees.length}
          publiees={p.publiees}
          cible="cr-grille"
          action={p.adresse}
          tris={p.tris ?? TRIS}
          mot={p.mot}
          jardin={p.jardin}
        />
        {p.marche ? (
          <details className="cr-marche">
            <summary>Voir la carte du marché (prix et note)</summary>
            {p.marche}
          </details>
        ) : null}
        {gardees.length === 0 ? <p className="g-note">Aucun modèle ne répond à tous ces filtres : retirez-en un.</p> : null}
        <ul className="cr-grille" id="cr-grille">
          {triees.map((c) => (
            <CarteRobot key={c.id} c={c} axes={p.axes} total={p.total} cache={!garde(c.cles, p.filtres.choix)} />
          ))}
        </ul>
        {p.autres}

        {p.arbre.length ? (
          <section className="g-sec" aria-labelledby="cr-aide">
            <h2 id="cr-aide" className="g-h2">
              Par où commencer ?
            </h2>
            <ul className="cr-arbre">
              {p.arbre.map((b) => (
                <li key={b.href}>
                  <b>Si {b.si.charAt(0).toLowerCase() + b.si.slice(1)}</b>, alors {b.alors} <Link href={`${p.adresse}${b.href}`}>{b.lien}</Link>.
                </li>
              ))}
            </ul>
            {p.antiConseil ? <p className="g-meta">{p.antiConseil}</p> : null}
          </section>
        ) : null}

        <section className="g-sec" aria-labelledby="cr-faq">
          <h2 id="cr-faq" className="g-h2">
            Questions fréquentes
          </h2>
          <FaqAccordion items={p.faq} />
        </section>
      </div>
      <ModaleRobot source={p.details} />
      <TiroirRobots source={p.details} mot={p.mot} />
    </>
  )
}
