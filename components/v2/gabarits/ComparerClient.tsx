'use client'
/**
 * ComparerClient — tiroir « Comparer » (2 à 4 produits). Le radar et le tableau sont rendus par le serveur avec TOUS les produits
 * (data-id) ; ce composant ne fait que montrer la sélection, colorer les tracés et cacher les lignes identiques.
 * Sans JavaScript, le tiroir reste une section ouverte de la page avec les 2 premiers produits. Pas d'animation.
 */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { TRAITS } from './RadarSuperpose'

export const EVT = 'g-comparer'
const rien = () => () => {}
const MAX = 4

type Props = { produits: { id: string; nom: string }[]; depart: string[]; children: ReactNode }

export function ComparerClient({ produits, depart, children }: Props) {
  const [choix, setChoix] = useState<string[]>(depart)
  const [ouvert, setOuvert] = useState(false)
  // Vrai dans le navigateur, faux dans le HTML du serveur (le tiroir reste alors une section ouverte).
  const js = useSyncExternalStore(rien, () => true, () => false)
  const racine = useRef<HTMLDivElement>(null)

  const basculer = useCallback((id: string) => {
    setChoix((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= MAX ? c : [...c, id]))
  }, [])

  useEffect(() => {
    const ecoute = (e: Event) => {
      basculer((e as CustomEvent<string>).detail)
    }
    const echap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOuvert(false)
    }
    window.addEventListener(EVT, ecoute)
    window.addEventListener('keydown', echap)
    return () => {
      window.removeEventListener(EVT, ecoute)
      window.removeEventListener('keydown', echap)
    }
  }, [basculer])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(`${EVT}-etat`, { detail: choix }))
    const el = racine.current
    if (!el) return
    el.querySelectorAll<SVGGElement>('g[data-id]').forEach((g) => {
      const k = choix.indexOf(g.dataset.id ?? '')
      g.style.display = k < 0 ? 'none' : ''
      g.setAttribute('class', `radar__s radar__s--${k + 1}`)
      const poly = g.querySelector('polygon')
      if (poly && k >= 0) {
        if (TRAITS[k]) poly.setAttribute('stroke-dasharray', TRAITS[k])
        else poly.removeAttribute('stroke-dasharray')
        poly.setAttribute('fill-opacity', k === 0 ? '0.16' : '0')
      }
    })
    const svg = el.querySelector('svg.radar__svg')
    svg?.setAttribute('aria-label', `Radar superposé : ${choix.map((id) => produits.find((p) => p.id === id)?.nom).join(', ')}`)
    el.querySelectorAll<HTMLElement>('[data-col]').forEach((c) => {
      const k = choix.indexOf(c.dataset.col ?? '')
      c.hidden = k < 0
      if (c.tagName === 'TH') c.className = k < 0 ? '' : `radar__s--${k + 1}`
    })
    let restantes = 0
    el.querySelectorAll<HTMLElement>('[data-ligne]').forEach((l) => {
      const vals = [...l.querySelectorAll<HTMLElement>('[data-col]')].filter((c) => !c.hidden).map((c) => c.textContent)
      l.hidden = new Set(vals).size <= 1
      if (!l.hidden) restantes++
    })
    const vide = el.querySelector<HTMLElement>('[data-vide]')
    if (vide) vide.hidden = restantes > 0
  }, [choix, produits])

  return (
    <>
      <div ref={racine} id="comparer" className={`g-tiroir${js ? ' g-tiroir--js' : ''}${ouvert ? ' g-tiroir--ouvert' : ''}`} role={js ? 'dialog' : undefined} aria-modal={js && ouvert ? true : undefined} aria-label="Comparer">
        <div className="g-tiroir__haut">
          <h2 className="g-h2">Comparer {choix.length} modèles</h2>
          {js ? (
            <button type="button" className="g-ghost" onClick={() => setOuvert(false)}>
              Fermer
            </button>
          ) : null}
        </div>
        <div className="g-tiroir__choix" role="group" aria-label={`Choisir de 2 à ${MAX} modèles`}>
          {produits.map((p) => {
            const k = choix.indexOf(p.id)
            return (
              <button key={p.id} type="button" aria-pressed={k >= 0} className={k >= 0 ? `on radar__s--${k + 1}` : undefined} disabled={k < 0 && choix.length >= MAX} onClick={() => basculer(p.id)}>
                {p.nom}
              </button>
            )
          })}
        </div>
        {choix.length < 2 ? <p className="g-note">Choisissez au moins 2 modèles.</p> : null}
        <div hidden={choix.length < 2}>{children}</div>
      </div>
      {js && !ouvert ? (
        <div className="g-tiroir__barre">
          <span>{choix.length} sélectionnés sur {MAX}</span>
          <button type="button" className="btn g-btn" disabled={choix.length < 2} onClick={() => setOuvert(true)}>
            Comparer
          </button>
        </div>
      ) : null}
    </>
  )
}

/** Bouton « Comparer » d'une carte : ajoute ou retire le produit du tiroir. */
export function BoutonComparer({ id, nom }: { id: string; nom: string }) {
  const [pris, setPris] = useState(false)
  useEffect(() => {
    const ecoute = (e: Event) => setPris((e as CustomEvent<string[]>).detail.includes(id))
    window.addEventListener(`${EVT}-etat`, ecoute)
    return () => window.removeEventListener(`${EVT}-etat`, ecoute)
  }, [id])
  return (
    <button type="button" className="g-ghost g-card__cmp" aria-pressed={pris} aria-label={`Comparer ${nom}`} onClick={() => window.dispatchEvent(new CustomEvent(EVT, { detail: id }))}>
      {pris ? '✓ Dans la comparaison' : '+ Comparer'}
    </button>
  )
}
