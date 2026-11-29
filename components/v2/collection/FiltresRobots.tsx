'use client'
/**
 * FiltresRobots — filtres et tri de /robots-tondeuses. Sans JavaScript : un formulaire GET (le serveur filtre et trie).
 * Avec JavaScript : chaque choix s'applique tout de suite aux cartes rendues par le serveur (hidden, ordre du DOM),
 * l'adresse suit (?surface=…, replaceState) et le compteur annonce le nombre de résultats.
 */
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useJardin } from '@/components/v2/jardin/useJardin'
import { juger } from '@/lib/mon-jardin'
import { annoncerGardees } from './cartes-gardees'
import { comparer, compter, filtresActifs, garde, pagePubliee, requete, TRIS, type Filtres, type GroupeFiltre, type Tri } from '@/lib/collection-robots'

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
}
type Carte = { el: HTMLElement; cles: string[]; note: number | null; prix: number | null; surface: number | null; pente: number | null; nom: string }

const num = (s: string | undefined) => (s ? Number(s) : null)
const rien = () => () => {}

export function FiltresRobots({ groupes, depart, total, nombresDepart, resultatsDepart, publiees, cible, action, tris = TRIS, mot = 'robot' }: Props) {
  const [f, setF] = useState<Filtres>(depart)
  const panneau = useRef<HTMLDetailsElement>(null)
  // Vrai dans le navigateur, faux dans le HTML du serveur : les cartes sont alors lues une fois dans la page.
  const js = useSyncExternalStore(rien, () => true, () => false)
  const cartes = useMemo<Carte[]>(
    () =>
      js
        ? [...document.querySelectorAll<HTMLElement>(`#${cible} > [data-k]`)].map((el) => ({
            el,
            cles: (el.dataset.k ?? '').split(' '),
            note: num(el.dataset.note),
            prix: num(el.dataset.prix),
            surface: num(el.dataset.surface),
            pente: num(el.dataset.pente),
            nom: el.querySelector('h3')?.textContent ?? '',
          }))
        : [],
    [js, cible],
  )

  useEffect(() => {
    document.documentElement.classList.add('cr-avec-js')
    if (window.matchMedia('(min-width: 900px)').matches && panneau.current) panneau.current.open = true
  }, [])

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

  const choisir = (g: string, o: string) =>
    setF((x) => {
      const choix = { ...x.choix }
      if (o) choix[g] = o
      else delete choix[g]
      return { ...x, choix }
    })
  const n = cartes.length ? restantes.length : resultatsDepart
  const page = pagePubliee(f.choix, publiees)
  const actifs = filtresActifs(f)

  return (
    <div className="cr-filtres">
      <details ref={panneau} className="cr-filtres__panneau">
        <summary>Filtrer et trier{actifs ? ` (${actifs} filtre${actifs > 1 ? 's' : ''})` : ''}</summary>
        <form method="get" action={action} onSubmit={(e) => e.preventDefault()}>
          {groupes.map((g) => (
            <fieldset key={g.id} className="cr-groupe">
              <legend>{g.label}</legend>
              <label className={!f.choix[g.id] ? 'on' : undefined}>
                <input type="radio" name={g.id} value="" checked={!f.choix[g.id]} onChange={() => choisir(g.id, '')} />
                Tous
              </label>
              {g.options.map((o) => {
                const k = nombres[`${g.id}:${o.id}`]
                return (
                  <label key={o.id} className={f.choix[g.id] === o.id ? 'on' : undefined} data-vide={k === 0 ? '' : undefined}>
                    <input type="radio" name={g.id} value={o.id} checked={f.choix[g.id] === o.id} onChange={() => choisir(g.id, o.id)} />
                    {o.label}
                    <em>{k ?? 0}</em>
                  </label>
                )
              })}
            </fieldset>
          ))}
          <label className="cr-tri">
            Trier par
            <select name="tri" value={f.tri} onChange={(e) => setF((x) => ({ ...x, tri: e.target.value as Tri }))}>
              {tris.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <noscript>
            <button type="submit" className="btn g-btn">
              Afficher les robots
            </button>
          </noscript>
        </form>
      </details>
      <p className="cr-compteur" aria-live="polite">
        {`${n} ${mot}${n > 1 ? 's' : ''} sur ${total}`}
        {actifs ? (
          <button type="button" className="g-ghost" onClick={() => setF((x) => ({ ...x, choix: {} }))}>
            Effacer les filtres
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
