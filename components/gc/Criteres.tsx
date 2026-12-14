'use client'
/** Bouton « Choisir par critère » et son panneau (préversion V2) : ouverture au clic, fermeture par Échap ou au clic sur un lien. */
import { useEffect, useState } from 'react'
import { IconeFiltre } from './Pop'
import { fx } from '@/lib/i18n/langue'

export function Criteres({ children }: { children: React.ReactNode }) {
  const [ouvert, setOuvert] = useState(false)
  useEffect(() => {
    if (!ouvert) return
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setOuvert(false)
    document.addEventListener('keydown', f)
    return () => document.removeEventListener('keydown', f)
  }, [ouvert])
  return (
    <>
      <button className="crit" type="button" aria-expanded={ouvert} aria-controls="panneau" onClick={() => setOuvert((o) => !o)}>
        <IconeFiltre />
        <span>
          <span className="long">{fx('Choisir par ', 'Kiezen op ')}</span>{fx('critère', 'criterium')}
        </span>
      </button>
      <div className={`panneau${ouvert ? ' ouvert' : ''}`} id="panneau" onClick={(e) => (e.target as HTMLElement).closest('a') && setOuvert(false)}>
        <div className="wrap">{children}</div>
      </div>
    </>
  )
}
