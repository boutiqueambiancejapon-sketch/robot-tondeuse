'use client'
/**
 * JardinFiche — « Ce robot convient-il à mon jardin ? » sur une fiche (avis MDX relié à la base, avis généré) :
 * verdict de chaque version d'après le jardin enregistré dans ce navigateur, sinon le formulaire. Rien sans JavaScript.
 */
import { useSyncExternalStore } from 'react'
import { juger, TITRES } from '@/lib/mon-jardin'
import { FormJardin } from './FormJardin'
import { useJardin } from './useJardin'

const rien = () => () => {}

type Robot = { id: string; nom: string; surface_m2: number | null; pente_pct: number | null }

export function JardinFiche({ robots }: { robots: Robot[] }) {
  const jardin = useJardin()
  // Rendu dans le navigateur seulement : le jardin n'existe que là.
  const js = useSyncExternalStore(rien, () => true, () => false)
  if (!js) return null
  return (
    <section className="mj mj--fiche" aria-labelledby="mj-fiche-titre">
      <h2 id="mj-fiche-titre" className="h-sm">
        {robots.length > 1 ? 'Quelle version pour votre jardin ?' : 'Convient-il à votre jardin ?'}
      </h2>
      {jardin ? (
        <ul className="mj-verdicts">
          {robots.map((r) => {
            const j = juger(r, jardin)
            return (
              <li key={r.id} className="cr-verdict" data-v={j.verdict}>
                {robots.length > 1 ? <b>{r.nom} : </b> : null}
                {TITRES[j.verdict]} : {j.raison}
              </li>
            )
          })}
        </ul>
      ) : null}
      <FormJardin id="mj-fiche" />
    </section>
  )
}
