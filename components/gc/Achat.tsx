'use client'
/**
 * Colonne d'achat collante (ordinateur) et barre du bas (iPhone) du gabarit C : la version choisie change le bouton
 * Amazon (/go/, lien partenaire) et le prix daté. « Suivre le prix » garde le prix du jour dans ce navigateur
 * (aucun e-mail, aucun compte) ; au retour, la colonne dit s'il a baissé ou monté. Sans JavaScript : la première version.
 */
import { useState, useSyncExternalStore } from 'react'
import type { VersionProduit } from '@/niches/types'
import { dateFr, euros, noteFr } from '@/lib/ga/format'

export type VersionAchatC = VersionProduit & { go: string }
type Suivi = { prix: number; date: string }

const cle = (asin: string) => `gc-suivi-${asin}`
const EVT = 'gc-suivi'
const abonner = (f: () => void) => {
  window.addEventListener('storage', f)
  window.addEventListener(EVT, f)
  return () => {
    window.removeEventListener('storage', f)
    window.removeEventListener(EVT, f)
  }
}
const lire = (asin: string) => () => {
  try {
    return localStorage.getItem(cle(asin))
  } catch {
    return null
  }
}

function lireSuivi(brut: string | null): Suivi | null {
  try {
    const s = JSON.parse(brut ?? 'null')
    return s && typeof s.prix === 'number' && typeof s.date === 'string' ? s : null
  } catch {
    return null
  }
}

function phraseSuivi(s: Suivi | null, prix: number | null | undefined): string | null {
  if (!s) return null
  if (!prix) return `Prix suivi depuis le ${dateFr(s.date)} : ${euros(s.prix)}.`
  const d = Math.round(s.prix - prix)
  if (d > 0) return `Il a baissé de ${euros(d)} depuis votre visite du ${dateFr(s.date)}.`
  if (d < 0) return `Il a monté de ${euros(-d)} depuis votre visite du ${dateFr(s.date)}.`
  return `Même prix que lors de votre visite du ${dateFr(s.date)}.`
}

export function AchatC({ nom, note, rang, versions, date, photo }: { nom: string; note: number | null; rang: string; versions: VersionAchatC[]; date: string | null; photo: React.ReactNode }) {
  const [i, setI] = useState(Math.max(0, versions.findIndex((v) => v.prix)))
  const v = versions[i]
  const brut = useSyncExternalStore(abonner, lire(v?.asin ?? ''), () => null)
  const suivi = lireSuivi(brut)
  if (!v) return null
  const prix = v.prix && date ? `${euros(v.prix)} sur Amazon le ${dateFr(date)}` : 'Prix affiché sur Amazon'
  const suivre = () => {
    if (!v.prix || !date) return
    try {
      if (suivi) localStorage.removeItem(cle(v.asin))
      else localStorage.setItem(cle(v.asin), JSON.stringify({ prix: v.prix, date }))
      window.dispatchEvent(new Event(EVT))
    } catch {
      /* navigation privée : rien n'est gardé */
    }
  }
  const phrase = phraseSuivi(suivi, v.prix)
  return (
    <>
      <aside className="side" aria-label="Acheter">
        <div className="sbox">
          {photo}
          <b className="sbn">{nom}</b>
          <span className="mini">
            {note === null ? 'Sans note' : `${noteFr(note)}/10`} · {rang}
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
          {v.prix && date ? (
            <button className="btn ghost" type="button" aria-pressed={Boolean(suivi)} onClick={suivre}>
              {suivi ? 'Ne plus suivre le prix' : 'Suivre le prix'}
            </button>
          ) : null}
          {phrase && <p className="suivi"><b>{phrase}</b></p>}
          <span className="mini">{prix} · lien partenaire{v.prix && date ? ' · le suivi reste dans votre navigateur, sans e-mail' : ''}</span>
        </div>
      </aside>
      <div className="buy">
        <div>
          <b>{nom}</b>
          <span>{phrase ?? prix}</span>
        </div>
        <a className="btn" href={v.go} rel="sponsored nofollow noopener" target="_blank">
          Voir sur Amazon
        </a>
      </div>
    </>
  )
}
