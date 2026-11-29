'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { LienMenu } from '@/lib/server/menu-v3'

const plat = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ')

/** Recherche dans le menu : pages du menu et robots qui ont leur avis. Tous les mots tapés doivent être trouvés. */
export function RechercheMenu({ index, total, actif }: { index: LienMenu[]; total: number; actif: boolean }) {
  const [q, setQ] = useState('')
  const trouves = useMemo(() => {
    const mots = plat(q).split(/\s+/).filter((m) => m.length > 1)
    if (!mots.length) return []
    return index.filter((l) => mots.every((m) => plat(l.label).includes(m))).slice(0, 8)
  }, [q, index])

  return (
    <div className="mv3-search" role="search">
      <label htmlFor="mv3-q" className="sr">
        Rechercher un robot, une marque ou une page
      </label>
      <input
        id="mv3-q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Un robot, une marque, une page"
        autoComplete="off"
        tabIndex={actif ? 0 : -1}
      />
      {q.trim().length > 1 && (
        <ul className="mv3-res" aria-live="polite">
          {trouves.map((l) => (
            <li key={`${l.href} ${l.label}`}>
              <Link href={l.href} tabIndex={actif ? 0 : -1}>
                {l.label}
              </Link>
            </li>
          ))}
          {!trouves.length && (
            <li>
              <Link href="/robots-tondeuses" tabIndex={actif ? 0 : -1}>
                Rien trouvé. Voir les {total} robots
              </Link>
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
