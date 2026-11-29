/**
 * PanneauFiltres — enveloppe des critères. Ordinateur : invisible (les boutons repliés s'alignent dans la barre).
 * iPhone, une fois ouvert : panneau plein écran, titre et « Fermer » en haut, « Tout effacer » et « Voir les N robots »
 * fixés en bas (seul élément collé de l'écran tant que le panneau est ouvert).
 */
import type { ReactNode, RefObject } from 'react'

type Props = {
  ouvert: boolean
  titre: RefObject<HTMLHeadingElement | null>
  resultats: string
  actifs: number
  onEffacer: () => void
  onFermer: (voir: boolean) => void
  children: ReactNode
}

export function PanneauFiltres({ ouvert, titre, resultats, actifs, onEffacer, onFermer, children }: Props) {
  return (
    <div id="cr-panneau" className={`cr-panneau${ouvert ? ' open' : ''}`} role={ouvert ? 'dialog' : undefined} aria-modal={ouvert || undefined} aria-labelledby={ouvert ? 'cr-panneau-titre' : undefined}>
      <div className="cr-panneau__haut">
        <h2 id="cr-panneau-titre" ref={titre} tabIndex={-1}>
          Filtres
        </h2>
        <button type="button" className="g-ghost" onClick={() => onFermer(false)}>
          Fermer
        </button>
      </div>
      {children}
      <div className="cr-panneau__bas">
        <button type="button" className="g-ghost" onClick={onEffacer} disabled={!actifs}>
          Tout effacer
        </button>
        <button type="button" className="btn g-btn" onClick={() => onFermer(true)}>
          Voir les {resultats}
        </button>
      </div>
    </div>
  )
}
