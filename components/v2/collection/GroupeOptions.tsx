'use client'
/**
 * GroupeOptions — les choix d'un critère : cases à cocher (plusieurs choix) ou boutons radio (un seul : budget, pente),
 * nombre de robots discret à droite. Marques : les `visibles` premières, puis « Voir les autres » (une marque cochée
 * reste toujours visible). Les champs appartiennent au formulaire GET `form` (filtre sans JavaScript).
 */
import { useState } from 'react'
import type { GroupeFiltre } from '@/lib/collection-robots'

type Props = {
  g: GroupeFiltre
  coches: string[]
  nombres: Record<string, number>
  form: string
  /** Faux dans le HTML du serveur : toutes les marques restent visibles sans JavaScript. */
  js: boolean
  /** Titre du critère visible (sous « Plus ») ; sinon lu seulement par les lecteurs d'écran. */
  titre?: boolean
  onBasculer: (o: string) => void
}

// Clic plutôt que changement : un bouton radio déjà coché se décoche aussi d'un toucher.
const rien = () => {}

export function GroupeOptions({ g, coches, nombres, form, js, titre, onBasculer }: Props) {
  const [toutes, setToutes] = useState(false)
  const limite = js && !toutes && g.visibles && g.visibles < g.options.length ? g.visibles : null
  const cachees = limite === null ? 0 : g.options.slice(limite).filter((o) => !coches.includes(o.id)).length
  return (
    <fieldset className="cr-groupe">
      <legend className={titre ? undefined : 'sr-only'}>{g.label}</legend>
      {g.options.map((o, i) => {
        const k = nombres[`${g.id}:${o.id}`] ?? 0
        const on = coches.includes(o.id)
        if (limite !== null && i >= limite && !on) return null
        return (
          <label key={o.id} className={on ? 'on' : undefined} data-vide={k === 0 && !on ? '' : undefined}>
            <input type={g.multiple ? 'checkbox' : 'radio'} name={g.id} value={o.id} form={form} checked={on} onChange={rien} onClick={() => onBasculer(o.id)} />
            <span>{o.label}</span>
            <em aria-label={`${k} robot${k > 1 ? 's' : ''}`}>{k}</em>
          </label>
        )
      })}
      {cachees ? (
        <button type="button" className="g-ghost cr-groupe__plus" onClick={() => setToutes(true)}>
          Voir les {cachees} autres marques
        </button>
      ) : null}
    </fieldset>
  )
}
