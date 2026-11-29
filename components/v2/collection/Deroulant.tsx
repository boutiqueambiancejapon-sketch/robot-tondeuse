/**
 * Deroulant — bouton replié « Surface ▾ » de la barre des filtres (modèle des sites marchands, propriétaire 29/11/2026).
 * Un <details> : s'ouvre sans JavaScript. Ordinateur : petite liste sous le bouton, une seule ouverte à la fois
 * (FiltresRobots). iPhone, dans le panneau des filtres : accordéon replié. `n` : nombre de cases cochées dedans.
 */
import type { ReactNode } from 'react'

type Props = {
  label: ReactNode
  n?: number
  /** « groupe » : critère du panneau (accordéon sur iPhone) ; sinon liste déroulante partout (Trier, Mon jardin). */
  sorte?: 'groupe' | 'liste'
  /** Liste calée à droite du bouton (Trier). */
  droite?: boolean
  className?: string
  children: ReactNode
}

export function Deroulant({ label, n = 0, sorte = 'groupe', droite, className, children }: Props) {
  const cls = ['cr-dd', `cr-dd--${sorte}`, droite ? 'cr-dd--droite' : '', n ? 'cr-dd--actif' : '', className ?? ''].filter(Boolean).join(' ')
  return (
    <details className={cls}>
      <summary>
        <span>{label}</span>
        {n ? <span className="cr-dd__n">{n}</span> : null}
      </summary>
      <div className="cr-dd__corps">{children}</div>
    </details>
  )
}
