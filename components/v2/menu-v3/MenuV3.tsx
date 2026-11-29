'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { niche } from '@/niche.config'
import type { DonneesMenu } from '@/lib/server/menu-v3'
import { RechercheMenu } from './RechercheMenu'

type Props = { donnees: DonneesMenu; ouvert?: boolean; onglet?: string }

/** Menu « Choisir un robot » (préversion) : onglets, critères avec le nombre de robots, recherche, quiz. */
export function MenuV3({ donnees, ouvert = false, onglet }: Props) {
  const [open, setOpen] = useState(ouvert)
  const [actif, setActif] = useState(donnees.onglets.some((o) => o.id === onglet) ? (onglet as string) : donnees.onglets[0].id)
  const courant = donnees.onglets.find((o) => o.id === actif) ?? donnees.onglets[0]

  useEffect(() => {
    if (!open) return
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', echap)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', echap)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const t = open ? 0 : -1
  return (
    <>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu-v3" onClick={() => setOpen(true)}>
        <i aria-hidden="true" />
        Menu
      </button>
      <nav id="menu-v3" className={`menu mv3${open ? ' open' : ''}`} aria-label="Menu" aria-hidden={!open}>
        <div className="menu-top">
          <span className="logo">{niche.siteName}</span>
          <button className="burger" type="button" tabIndex={t} onClick={() => setOpen(false)}>
            Fermer
          </button>
        </div>
        <RechercheMenu index={donnees.index} total={donnees.total} actif={open} />
        <div className="mv3-cta">
          <Link className="btn btn--full" href="/quiz" tabIndex={t}>
            Trouver mon robot
          </Link>
          <Link className="mv3-sous" href="/superficie" tabIndex={t}>
            Ou mesurer d’abord ma pelouse
          </Link>
        </div>
        <div className="mv3-tabs" role="tablist" aria-label="Rayons">
          {donnees.onglets.map((o) => (
            <button
              key={o.id}
              type="button"
              role="tab"
              id={`mv3-t-${o.id}`}
              aria-selected={o.id === actif}
              aria-controls="mv3-panel"
              tabIndex={t}
              onClick={() => setActif(o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div id="mv3-panel" role="tabpanel" aria-labelledby={`mv3-t-${courant.id}`}>
          {courant.carte && (
            <Link className="mv3-carte" href={courant.carte.href} tabIndex={t}>
              <strong>{courant.carte.titre}</strong>
              <span>{courant.carte.texte}</span>
            </Link>
          )}
          <div className="mv3-groupes">
            {courant.groupes.map((g, i) => (
              <details key={`${courant.id}-${g.titre}`} open={i === 0 || courant.groupes.length < 4}>
                <summary tabIndex={t}>{g.titre}</summary>
                <ul>
                  {g.liens.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} tabIndex={t}>
                        <span>{l.label}</span>
                        {l.n !== undefined && (
                          <span className="mv3-n num" aria-label={`${l.n} robots`}>
                            {l.n}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </nav>
    </>
  )
}
