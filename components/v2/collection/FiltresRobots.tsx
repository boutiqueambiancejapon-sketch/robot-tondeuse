'use client'
/**
 * FiltresRobots — filtres et tri de /robots-tondeuses, au modèle des sites marchands (propriétaire, 29/11/2026 : « les
 * filtres prennent trop de place »). Ordinateur : une ligne de boutons repliés (Surface ▾ … Plus ▾, Trier ▾). iPhone :
 * un bouton « Filtres (n) » qui ouvre un panneau plein écran, critères en accordéon, « Voir les N robots » en bas.
 * Filtres actifs en étiquettes retirables. Sans JavaScript : formulaire GET (le serveur filtre et trie).
 * Avec JavaScript : chaque choix s'applique tout de suite aux cartes rendues par le serveur (hidden, ordre du DOM),
 * l'adresse suit (replaceState) et le compteur annonce le nombre de résultats.
 */
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { useJardin } from '@/components/v2/jardin/useJardin'
import { juger } from '@/lib/mon-jardin'
import { annoncerGardees } from './cartes-gardees'
import { Deroulant } from './Deroulant'
import { EtiquettesFiltres } from './EtiquettesFiltres'
import { GroupeOptions } from './GroupeOptions'
import { PanneauFiltres } from './PanneauFiltres'
import { TriRobots } from './TriRobots'
import { useBarreFiltres } from './useBarreFiltres'
import { basculer, comparer, compter, filtresActifs, garde, pagePubliee, requete, TRIS, type Filtres, type GroupeFiltre, type Tri } from '@/lib/collection-robots'

type Props = {
  groupes: GroupeFiltre[]
  depart: Filtres
  total: number
  /** Calculés par le serveur pour le premier affichage (et sans JavaScript). */
  nombresDepart: Record<string, number>
  resultatsDepart: number
  publiees: Record<string, string>
  cible: string
  action: string
  /** Tris proposés (le site modèle n'a pas de surface). */
  tris?: { id: Tri; label: string }[]
  /** Nom d'un produit au singulier (« robot », « produit ») ; le pluriel prend un s. */
  mot?: string
  /** Encart « Mon jardin » (QRT), rangé dans son propre bouton replié. */
  jardin?: ReactNode
}
type Carte = { el: HTMLElement; cles: string[]; note: number | null; prix: number | null; surface: number | null; pente: number | null; nom: string }

const num = (s: string | undefined) => (s ? Number(s) : null)
const rien = () => () => {}
const FORM = 'cr-form'
/** Les cartes rendues par le serveur, avec ce qu'il faut pour filtrer et trier sans recharger. */
const lireCartes = (cible: string): Carte[] =>
  [...document.querySelectorAll<HTMLElement>(`#${cible} > [data-k]`)].map((el) => ({
    el,
    cles: (el.dataset.k ?? '').split(' '),
    note: num(el.dataset.note),
    prix: num(el.dataset.prix),
    surface: num(el.dataset.surface),
    pente: num(el.dataset.pente),
    nom: el.querySelector('h3')?.textContent ?? '',
  }))

export function FiltresRobots({ groupes, depart, total, nombresDepart, resultatsDepart, publiees, cible, action, tris = TRIS, mot = 'robot', jardin: encartJardin }: Props) {
  const [f, setF] = useState<Filtres>(depart)
  const barre = useRef<HTMLDivElement>(null)
  // Vrai dans le navigateur, faux dans le HTML du serveur : les cartes sont alors lues une fois dans la page.
  const js = useSyncExternalStore(rien, () => true, () => false)
  const { ouvert, ouvrir, fermer, titrePanneau, bouton } = useBarreFiltres(barre, cible)
  const cartes = useMemo<Carte[]>(() => (js ? lireCartes(cible) : []), [js, cible])

  // « Mon jardin » : case cochée, les robots qui ne conviennent pas sortent aussi de la liste.
  const jardin = useJardin()
  const restantes = useMemo(
    () => cartes.filter((c) => garde(c.cles, f.choix) && !(jardin?.filtre && juger({ surface_m2: c.surface, pente_pct: c.pente }, jardin).verdict === 'non')),
    [cartes, f.choix, jardin],
  )
  const nombres = useMemo(() => (cartes.length ? compter(cartes, f.choix, groupes) : nombresDepart), [cartes, f.choix, groupes, nombresDepart])

  useEffect(() => {
    if (!cartes.length) return
    const grille = document.getElementById(cible)
    const gardees = new Set(restantes.map((c) => c.el))
    for (const c of [...cartes].sort((a, b) => comparer(a, b, f.tri))) {
      c.el.hidden = !gardees.has(c.el)
      grille?.appendChild(c.el)
    }
    history.replaceState(history.state, '', `${action}${requete(f, groupes)}`)
    // La carte du marché (CarteMarcheCollection) suit les mêmes filtres.
    annoncerGardees(restantes.map((c) => c.el.dataset.id ?? ''))
  }, [cartes, restantes, f, groupes, cible, action])

  const choisir = (g: GroupeFiltre, o: string) => setF((x) => ({ ...x, choix: basculer(x.choix, g, o) }))
  const effacer = () => setF((x) => ({ ...x, choix: {} }))
  const n = cartes.length ? restantes.length : resultatsDepart
  const resultats = `${n} ${mot}${n > 1 ? 's' : ''}`
  const page = pagePubliee(f.choix, publiees)
  const actifs = filtresActifs(f)
  const coches = (g: GroupeFiltre) => f.choix[g.id] ?? []
  const options = (g: GroupeFiltre, titre?: boolean) => (
    <GroupeOptions key={g.id} g={g} coches={coches(g)} nombres={nombres} form={FORM} js={js} titre={titre} onBasculer={(o) => choisir(g, o)} />
  )
  const plus = groupes.filter((g) => g.plus)

  return (
    <div className="cr-filtres">
      <div className="cr-barre" ref={barre}>
        <button type="button" ref={bouton} className="cr-ouvrir cr-js" aria-expanded={ouvert} aria-controls="cr-panneau" onClick={ouvrir}>
          Filtres{actifs ? ` (${actifs})` : ''}
        </button>
        <PanneauFiltres ouvert={ouvert} titre={titrePanneau} resultats={resultats} actifs={actifs} onEffacer={effacer} onFermer={fermer}>
          {groupes
            .filter((g) => !g.plus)
            .map((g) => (
              <Deroulant key={g.id} label={g.court ?? g.label} n={coches(g).length}>
                {options(g)}
              </Deroulant>
            ))}
          {plus.length ? (
            <Deroulant label={<>Plus<span className="cr-tel"> de critères</span></>} n={plus.reduce((k, g) => k + coches(g).length, 0)}>
              {plus.map((g) => options(g, true))}
            </Deroulant>
          ) : null}
        </PanneauFiltres>
        {encartJardin ? (
          <Deroulant label="Mon jardin" sorte="liste" className="cr-dd--jardin cr-js">
            {encartJardin}
          </Deroulant>
        ) : null}
        <TriRobots tris={tris} tri={f.tri} form={FORM} onTrier={(tri) => setF((x) => ({ ...x, tri }))} />
        <form id={FORM} method="get" action={action} onSubmit={(e) => e.preventDefault()}>
          <noscript>
            <button type="submit" className="btn g-btn">
              Afficher les {mot}s
            </button>
          </noscript>
        </form>
      </div>
      <EtiquettesFiltres groupes={groupes} choix={f.choix} onRetirer={choisir} />
      <p className="cr-compteur" aria-live="polite">
        {`${resultats} sur ${total}`}
        {actifs ? (
          <button type="button" className="g-ghost cr-js" onClick={effacer}>
            Tout effacer
          </button>
        ) : null}
      </p>
      {page ? (
        <p className="g-note">
          Ce choix a sa page détaillée, avec notre sélection : <Link href={page}>la lire</Link>.
        </p>
      ) : null}
    </div>
  )
}
