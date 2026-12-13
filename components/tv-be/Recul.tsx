'use client'
/**
 * Calculateur de recul de Quelle TV choisir : distance canapé → écran, taille conseillée en pouces et tailles vendues
 * en Belgique dans la fourchette (niches/tv-be/recul.ts). Une phrase simple sous le résultat, sans jargon (propriétaire,
 * 13/12/2026). Libellés FR / NL passés par le serveur.
 */
import { useId, useState } from 'react'
import { fourchettePour, taillesConseillees } from '@/niches/tv-be/recul'

export type TextesRecul = { titre: string; distance: string; resultat: string; pouces: string; vendues: string; phrase: string; voir: string; aucune: string }

/**
 * liste : adresse de la liste de toutes les TV ; filtres[t] : valeur du filtre « taille » de la liste pour t pouces ;
 * comptes[t] : nombre de TV comparées en t pouces. La fourchette mène aux modèles filtrés (recette du 13/12/2026).
 */
export function Recul({ vendues, liens, textes, liste, filtres, comptes, depart = 2.5 }: { vendues: number[]; liens: Record<number, string>; textes: TextesRecul; liste: string; filtres: Record<number, string>; comptes: Record<number, number>; depart?: number }) {
  const [d, setD] = useState(depart)
  const id = useId()
  const [min, max] = fourchettePour(d)
  const tailles = taillesConseillees(d, vendues)
  const n = tailles.reduce((s, t) => s + (comptes[t] ?? 0), 0)
  const m = (x: number) => x.toLocaleString(textes.pouces === 'inch' ? 'nl-BE' : 'fr-BE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  return (
    <div className="tv-recul">
      <p className="tv-recul-t">{textes.titre}</p>
      <label htmlFor={id} className="tv-recul-l">
        {textes.distance}
        {textes.pouces === 'inch' ? ': ' : '\u00a0: '}
        <b>{m(d)} m</b>
      </label>
      <input id={id} type="range" min={1.2} max={5} step={0.1} value={d} onChange={(e) => setD(Number(e.target.value))} className="tv-recul-piste" />
      <div className="tv-recul-res" aria-live="polite">
        <span>{textes.resultat}</span>
        <b>
          {min} – {max} {textes.pouces}
        </b>
      </div>
      <p className="tv-recul-phrase">{textes.phrase}</p>
      <p className="tv-recul-v">{tailles.length ? textes.vendues : textes.aucune}</p>
      <ul className="tv-recul-tailles">
        {tailles.map((t) => (
          <li key={t}>{liens[t] ? <a href={liens[t]}>{t}″</a> : filtres[t] ? <a href={`${liste}#taille=${filtres[t]}`}>{t}″</a> : <span>{t}″</span>}</li>
        ))}
      </ul>
      {n > 0 ? (
        <a className="tv-recul-voir" href={`${liste}#${[...new Set(tailles.map((t) => filtres[t]).filter(Boolean))].map((k) => `taille=${k}`).join(',')}`}>
          {textes.voir.replace('{n}', String(n))}
        </a>
      ) : null}
    </div>
  )
}
