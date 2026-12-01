'use client'
/**
 * Menu plein écran du gabarit C (iPhone) : bouton « Menu », fermeture par Échap, par la croix ou au clic sur un lien.
 * Rendu hors de l'en-tête collant (leçon QRT : un parent à effet de flou enferme un panneau fixe).
 */
import { useEffect, useState } from 'react'

export type GroupeMenuC = { titre: string; liens: { href: string; label: string; detail?: string }[] }

export function MenuC({ groupes }: { groupes: GroupeMenuC[] }) {
  const [ouvert, setOuvert] = useState(false)
  useEffect(() => {
    if (!ouvert) return
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setOuvert(false)
    document.addEventListener('keydown', f)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', f)
      document.body.style.overflow = ''
    }
  }, [ouvert])
  return (
    <>
      <button className="btn-m" type="button" aria-expanded={ouvert} aria-controls="menu-c" onClick={() => setOuvert(true)}>
        Menu
      </button>
      <div className="menu" id="menu-c" role="dialog" aria-modal="true" aria-label="Menu" hidden={!ouvert}>
        <div className="top">
          <b>Menu</b>
          <button className="btn-m" type="button" onClick={() => setOuvert(false)}>
            Fermer
          </button>
        </div>
        {groupes.map((g) => (
          <nav key={g.titre} aria-label={g.titre}>
            <h2>{g.titre}</h2>
            <ul>
              {g.liens.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOuvert(false)}>
                    {l.label}
                    {l.detail && <small>{l.detail}</small>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </>
  )
}
