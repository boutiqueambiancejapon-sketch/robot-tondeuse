'use client'
/**
 * Colonne d'achat collante (ordinateur) et barre du bas (iPhone) du gabarit A : la version choisie change le bouton
 * Amazon (/go/, lien partenaire) et le prix daté. Sans JavaScript : la première version vendue.
 */
import { useState } from 'react'
import type { VersionProduit } from '@/niches/types'
import { dateFr, euros, noteFr } from '@/lib/ga/format'

export type VersionAchat = VersionProduit & { go: string }

export function AchatA({ nom, note, rang, versions, date, alerte = false }: { nom: string; note: number | null; rang: string; versions: VersionAchat[]; date: string | null; alerte?: boolean }) {
  const [i, setI] = useState(Math.max(0, versions.findIndex((v) => v.prix)))
  const v = versions[i]
  const prix = v?.prix && date ? `${euros(v.prix)} sur Amazon le ${dateFr(date)}` : 'prix sur Amazon'
  if (!v) return null
  return (
    <>
      <aside className="side" aria-label="Acheter">
        <div className="sbox">
          <span className="k">{rang}</span>
          <b className="sbox-nom">{nom}</b>
          <span className="big">
            {note === null ? '—' : noteFr(note)}
            <small>/10</small>
          </span>
          {versions.length > 1 && (
            <select aria-label="Version" value={i} onChange={(e) => setI(Number(e.target.value))}>
              {versions.map((w, k) => (
                <option key={w.asin} value={k}>
                  {w.nom}
                  {w.prix ? ` · ${euros(w.prix)}` : ''}
                </option>
              ))}
            </select>
          )}
          <a className="btn" href={v.go} rel="sponsored nofollow noopener" target="_blank">
            Voir le prix sur Amazon
          </a>
          <span className="mono">{prix.toUpperCase()} · LIEN PARTENAIRE</span>
          {alerte && (
            <a className="alerte-lien" href="#alerte-prix">
              Prévenez-moi quand le prix baisse
            </a>
          )}
        </div>
      </aside>
      <div className="buy">
        <div>
          <b>{nom}</b>
          <span>{prix.toUpperCase()}</span>
          {alerte && (
            <a className="alerte-lien" href="#alerte-prix">
              Alerte prix
            </a>
          )}
        </div>
        <a className="btn" href={v.go} rel="sponsored nofollow noopener" target="_blank">
          Voir sur Amazon
        </a>
      </div>
    </>
  )
}
