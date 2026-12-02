'use client'
/**
 * Filtre des « Autres modèles sur Amazon » (gabarit C) : marque (barre de recherche, plus de 12 marques), prix maximum,
 * définition, format et courte focale. Tout le HTML est servi par le serveur ; le filtre ne fait que masquer.
 */
import { useMemo, useState } from 'react'
import type { AutreModele } from '@/lib/gc/autres'
import { CarteAutreC } from './CarteAutre'

const PRIX = [
  { v: 0, l: 'Tous les prix' },
  { v: 300, l: 'Moins de 300 €' },
  { v: 800, l: 'Moins de 800 €' },
  { v: 1500, l: 'Moins de 1 500 €' },
  { v: -1500, l: '1 500 € et plus' },
]

export function AutresFiltreC({ items, marques }: { items: (AutreModele & { go: string })[]; marques: { id: string; nom: string; n: number }[] }) {
  const [marque, setMarque] = useState('')
  const [prix, setPrix] = useState(0)
  const [def, setDef] = useState('')
  const [format, setFormat] = useState('')
  const [courte, setCourte] = useState(false)
  const q = marque.trim().toLowerCase()
  const liste = useMemo(
    () =>
      items.filter(
        (x) =>
          (!q || x.marque.toLowerCase().includes(q)) &&
          (!prix || (prix > 0 ? x.prix !== null && x.prix < prix : x.prix !== null && x.prix >= -prix)) &&
          (!def || x.definition === def) &&
          (!format || x.format === format) &&
          (!courte || x.courteFocale),
      ),
    [items, q, prix, def, format, courte],
  )
  return (
    <>
      <form className="filtre" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Marque
          <input type="search" list="marques-amazon" value={marque} onChange={(e) => setMarque(e.target.value)} placeholder={`${marques.length} marques`} />
          <datalist id="marques-amazon">
            {marques.map((m) => (
              <option key={m.id} value={m.nom} />
            ))}
          </datalist>
        </label>
        <label>
          Prix
          <select value={prix} onChange={(e) => setPrix(Number(e.target.value))}>
            {PRIX.map((p) => (
              <option key={p.v} value={p.v}>
                {p.l}
              </option>
            ))}
          </select>
        </label>
        <label>
          Définition
          <select value={def} onChange={(e) => setDef(e.target.value)}>
            <option value="">Toutes</option>
            <option value="4K">4K</option>
            <option value="Full HD">Full HD</option>
          </select>
        </label>
        <label>
          Format
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="">Tous</option>
            <option value="Home cinéma">Home cinéma</option>
            <option value="Portable">Portable</option>
          </select>
        </label>
        <label className="coche">
          <input type="checkbox" checked={courte} onChange={(e) => setCourte(e.target.checked)} />
          Courte focale
        </label>
      </form>
      <p className="sub" aria-live="polite">
        {liste.length} modèle{liste.length > 1 ? 's' : ''} sur {items.length}.
      </p>
      <div className="cards am-l">
        {liste.map((x) => (
          <CarteAutreC key={x.asin} x={x} go={x.go} />
        ))}
      </div>
    </>
  )
}
