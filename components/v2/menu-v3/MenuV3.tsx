'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { niche } from '@/niche.config'
import type { DonneesMenu } from '@/lib/server/menu-v3'
import { RechercheMenu } from './RechercheMenu'

type Props = {
  donnees: DonneesMenu
  ouvert?: boolean
  onglet?: string
  /** Mode piloté par l'en-tête : le bouton Menu est dans l'en-tête, le panneau est rendu hors de lui. */
  pilote?: { open: boolean; fermer: () => void }
}

/**
 * Menu « Choisir un robot » (préversion) : « Le classement » et « Trouver mon robot » en haut, recherche, onglets, critères
 * en accordéon (repliés sur téléphone, ouverts sur ordinateur où ils tiennent en 4 colonnes), nombre de robots discret.
 */
export function MenuV3({ donnees, ouvert = false, onglet, pilote }: Props) {
  const [local, setLocal] = useState(ouvert)
  const open = pilote ? pilote.open : local
  const setOpen = (v: boolean) => (pilote ? !v && pilote.fermer() : setLocal(v))
  const [actif, setActif] = useState(donnees.onglets.some((o) => o.id === onglet) ? (onglet as string) : donnees.onglets[0].id)
  const courant = donnees.onglets.find((o) => o.id === actif) ?? donnees.onglets[0]
  const classement = donnees.onglets[0].carte
  const groupes = useRef<HTMLDivElement>(null)
  const fermer = useRef(() => setOpen(false))
  useEffect(() => {
    fermer.current = () => setOpen(false)
  })

  // Ordinateur : tous les critères ouverts (4 colonnes) ; téléphone : repliés, sauf un rayon d'un ou deux groupes.
  useEffect(() => {
    if (!open || !window.matchMedia('(min-width: 860px)').matches) return
    for (const d of groupes.current?.querySelectorAll('details') ?? []) d.open = true
  }, [open, actif])

  useEffect(() => {
    if (!open) return
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && fermer.current()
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
      {!pilote && (
        <button className="burger" type="button" aria-expanded={open} aria-controls="menu-v3" onClick={() => setOpen(true)}>
          <i aria-hidden="true" />
          Menu
        </button>
      )}
      <nav
        id="menu-v3"
        className={`menu mv3${open ? ' open' : ''}`}
        aria-label="Menu"
        aria-hidden={!open}
        onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
      >
        <div className="menu-top">
          <span className="logo">{niche.siteName}</span>
          <button className="burger" type="button" tabIndex={t} onClick={() => setOpen(false)}>
            Fermer
          </button>
        </div>
        <div className="mv3-haut">
          {classement && (
            <Link className="mv3-classement" href={classement.href} tabIndex={t}>
              <strong>Le classement</strong>
              <span>{donnees.total} robots comparés</span>
            </Link>
          )}
          <Link className="mv3-quiz" href="/quiz" tabIndex={t}>
            <strong>Trouver mon robot</strong>
            <span>en répondant au quiz</span>
          </Link>
        </div>
        <RechercheMenu index={donnees.index} total={donnees.total} actif={open} />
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
          <div className="mv3-groupes" ref={groupes}>
            {courant.groupes.map((g) => (
              <details key={`${courant.id}-${g.titre}`} open={courant.groupes.length < 3}>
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
          <Link className="mv3-sous" href="/superficie" tabIndex={t}>
            Mesurer d’abord ma pelouse
          </Link>
        </div>
      </nav>
    </>
  )
}
