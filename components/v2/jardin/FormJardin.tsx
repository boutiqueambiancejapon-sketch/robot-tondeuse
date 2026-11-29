'use client'
/**
 * FormJardin — saisie de « Mon jardin » (surface en m², pente en 5 choix), gardée dans ce navigateur.
 * Une fois enregistré : une ligne de résumé avec « Modifier » et « Effacer ». Règle du verdict écrite dessous.
 */
import Link from 'next/link'
import { useState } from 'react'
import { MARGE_PENTE, PENTES, type Jardin } from '@/lib/mon-jardin'
import { enregistrerJardin, useJardin } from './useJardin'

const nf = new Intl.NumberFormat('fr-FR')
export const texteJardin = (j: Jardin) => `${nf.format(j.surface)} m², ${PENTES.find((p) => p.v === j.pente)?.label.toLowerCase()}`

export function FormJardin({ id }: { id: string }) {
  const jardin = useJardin()
  const [ouvert, setOuvert] = useState(false)
  if (jardin && !ouvert)
    return (
      <p className="mj-resume">
        <span>
          Votre jardin : <b>{texteJardin(jardin)}</b>
        </span>
        <button type="button" className="g-ghost" onClick={() => setOuvert(true)}>
          Modifier
        </button>
        <button type="button" className="g-ghost" onClick={() => enregistrerJardin(null)}>
          Effacer
        </button>
      </p>
    )
  return (
    <form
      className="mj-form"
      onSubmit={(e) => {
        e.preventDefault()
        const d = new FormData(e.currentTarget)
        enregistrerJardin({ surface: Number(d.get('surface')), pente: Number(d.get('pente')), filtre: jardin?.filtre })
        setOuvert(false)
      }}
    >
      <label htmlFor={`${id}-surface`}>Surface de pelouse (m²)</label>
      <input id={`${id}-surface`} name="surface" type="number" inputMode="numeric" min={10} max={100000} required defaultValue={jardin?.surface} placeholder="par exemple 800" />
      <label htmlFor={`${id}-pente`}>Pente la plus forte</label>
      <select id={`${id}-pente`} name="pente" defaultValue={jardin?.pente ?? 20}>
        {PENTES.map((p) => (
          <option key={p.v} value={p.v}>
            {p.label}
          </option>
        ))}
      </select>
      <button type="submit" className="btn g-btn">
        Enregistrer mon jardin
      </button>
      <p className="g-note">
        Gardé dans ce navigateur seulement. Surface inconnue : <Link href="/superficie">mesurez votre pelouse</Link>. Une pente de 35 % monte de 35 cm sur 1 m.
        « Convient » : le robot annonce au moins 20 % de surface et {MARGE_PENTE} points de pente de plus que votre jardin ; « limite » : sans
        cette marge, ou pente non publiée. Ce sont les chiffres des marques, pas un essai.
      </p>
    </form>
  )
}
