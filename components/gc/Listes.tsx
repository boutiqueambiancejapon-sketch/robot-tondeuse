/**
 * Listes stylées du gabarit C (propriétaire, 07/12/2026) : aucune liste du contenu ne garde la puce par défaut.
 * Liste à puces → « puces » (pastille du thème) ; plus de 4 éléments courts → « puces grille » ;
 * liste numérotée → « nums » (numéro rond). Styles : styles/gabarit-c.css « Listes stylées ».
 */
import { Children, isValidElement, type ReactNode } from 'react'

/** Classes autorisées sur une liste du contenu ; le contrôle (tests et scripts/rythme-check.mjs) refuse les autres. */
export const CLASSES_LISTES = ['puces', 'nums', 'etapes'] as const

const texte = (n: ReactNode): string => {
  if (typeof n === 'string' || typeof n === 'number') return String(n)
  if (Array.isArray(n)) return n.map(texte).join('')
  if (isValidElement<{ children?: ReactNode }>(n)) return texte(n.props.children)
  return ''
}

/** Classe d'une liste : numérotée → nums ; plus de 4 éléments de 40 signes au plus → grille. */
export function classeListe(ordonnee: boolean, items: string[]): string {
  if (ordonnee) return 'nums'
  return items.length > 4 && items.every((x) => x.trim().length <= 40) ? 'puces grille' : 'puces'
}

const items = (children: ReactNode) => Children.toArray(children).filter(isValidElement).map(texte)

export function ListePuces({ children }: { children?: ReactNode }) {
  return <ul className={classeListe(false, items(children))}>{children}</ul>
}

export function ListeNums({ children, start }: { children?: ReactNode; start?: number }) {
  return (
    <ol className={classeListe(true, items(children))} start={start}>
      {children}
    </ol>
  )
}
