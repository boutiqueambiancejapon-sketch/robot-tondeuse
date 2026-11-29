'use client'
/**
 * useBarreFiltres — comportement de la barre des filtres. Ordinateur : une seule liste ouverte à la fois, fermée par un
 * toucher ailleurs ou Échap. iPhone : panneau plein écran (page bloquée derrière, Échap et « Fermer » le ferment,
 * le focus revient au bouton « Filtres ») ; ses critères sont des accordéons, plusieurs peuvent rester ouverts.
 */
import { useEffect, useRef, useState, type RefObject } from 'react'

const TELEPHONE = '(max-width: 899px)'
const accordeon = (d: Element) => d.classList.contains('cr-dd--groupe') && window.matchMedia(TELEPHONE).matches

export function useBarreFiltres(barre: RefObject<HTMLElement | null>, cible: string) {
  const [ouvert, setOuvert] = useState(false)
  const titrePanneau = useRef<HTMLHeadingElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.classList.add('cr-avec-js')
    const b = barre.current
    if (!b) return
    const listes = () => [...b.querySelectorAll<HTMLDetailsElement>('details.cr-dd[open]')].filter((d) => !accordeon(d))
    const bascule = (e: Event) => {
      const d = e.target as HTMLDetailsElement
      if (!d.open || accordeon(d)) return
      for (const autre of listes()) if (autre !== d) autre.open = false
    }
    const ailleurs = (e: PointerEvent) => {
      for (const d of listes()) if (!d.contains(e.target as Node)) d.open = false
    }
    const echap = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const l = listes()
      if (l.length) {
        for (const d of l) d.open = false
        l[0].querySelector('summary')?.focus()
      } else setOuvert(false)
    }
    const mq = window.matchMedia(TELEPHONE)
    const taille = () => !mq.matches && setOuvert(false)
    b.addEventListener('toggle', bascule, true)
    document.addEventListener('pointerdown', ailleurs)
    document.addEventListener('keydown', echap)
    mq.addEventListener('change', taille)
    return () => {
      b.removeEventListener('toggle', bascule, true)
      document.removeEventListener('pointerdown', ailleurs)
      document.removeEventListener('keydown', echap)
      mq.removeEventListener('change', taille)
    }
  }, [barre])

  useEffect(() => {
    const html = document.documentElement
    if (!ouvert) return
    html.classList.add('cr-bloque')
    titrePanneau.current?.focus()
    return () => html.classList.remove('cr-bloque')
  }, [ouvert])

  const fermer = (voir: boolean) => {
    setOuvert(false)
    bouton.current?.focus({ preventScroll: true })
    if (voir) document.getElementById(cible)?.scrollIntoView({ block: 'start' })
  }
  return { ouvert, ouvrir: () => setOuvert(true), fermer, titrePanneau, bouton }
}
