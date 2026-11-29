'use client'
/**
 * JardinCollection — encart « Mon jardin » de /robots-tondeuses : saisie, case « masquer ce qui ne convient pas »,
 * et verdict écrit sur chaque carte (case .cr-verdict rendue vide par le serveur). Le tri et le masquage des cartes
 * restent dans FiltresRobots, qui lit le même jardin.
 */
import { useEffect } from 'react'
import { juger, texteCarte } from '@/lib/mon-jardin'
import { FormJardin } from './FormJardin'
import { enregistrerJardin, useJardin } from './useJardin'

const num = (s: string | undefined) => (s ? Number(s) : null)

export function JardinCollection({ cible }: { cible: string }) {
  const jardin = useJardin()
  useEffect(() => {
    for (const li of document.querySelectorAll<HTMLElement>(`#${cible} > [data-k]`)) {
      const case_ = li.querySelector<HTMLElement>('.cr-verdict')
      if (!case_) continue
      if (!jardin) {
        case_.hidden = true
        continue
      }
      const j = juger({ surface_m2: num(li.dataset.surface), pente_pct: num(li.dataset.pente) }, jardin)
      case_.hidden = false
      case_.dataset.v = j.verdict
      case_.textContent = texteCarte(j)
    }
  }, [jardin, cible])
  return (
    <section className="mj cr-js" aria-labelledby="mj-collection-titre">
      <h2 id="mj-collection-titre" className="mj-titre">
        Mon jardin
      </h2>
      <FormJardin id="mj-collection" />
      {jardin ? (
        <label className="mj-filtre">
          <input type="checkbox" checked={jardin.filtre === true} onChange={(e) => enregistrerJardin({ ...jardin, filtre: e.target.checked })} />
          Masquer les robots qui ne conviennent pas
        </label>
      ) : null}
    </section>
  )
}
