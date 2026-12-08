'use client'
/**
 * Échelle de fermeté commune (niches/literie/fermete.ts) : 10 crans du nuage à la planche, le matelas placé d'après sa
 * fiche, le repère du quotidien de son cran, et « comparé à votre matelas actuel » (choix gardé dans la page seulement).
 */
import { useState } from 'react'
import { NIVEAUX } from '@/niches/literie/fermete'

const ACTUELS: [string, string, number][] = [
  ['mou', 'Mou, je m’enfonce', 3],
  ['moyen', 'Ni mou ni ferme', 5],
  ['ferme', 'Ferme', 7],
  ['tres', 'Très ferme', 9],
]

export function Echelle({ n, nom, source, compare = true }: { n: number | null; nom?: string; source?: string; compare?: boolean }) {
  const [actuel, setActuel] = useState<string>('')
  const a = ACTUELS.find((x) => x[0] === actuel)
  const niv = n ? NIVEAUX[n - 1] : null
  const ecart = a && n ? n - a[2] : null
  return (
    <div className="echelle">
      <div role="list" className="echelle-crans" aria-label="Échelle de fermeté de 1 (moelleux) à 10 (ferme)">
        {NIVEAUX.map((x) => (
          <div role="listitem" key={x.n} className={`cran cran-${x.n}${x.n === n ? ' ici' : ''}${a && x.n === a[2] ? ' actuel' : ''}`} aria-current={x.n === n ? 'true' : undefined}>
            <span>{x.n}</span>
          </div>
        ))}
      </div>
      <div className="echelle-bouts" aria-hidden="true">
        <span>Moelleux</span>
        <span>Ferme</span>
      </div>
      {niv ? (
        <p className="echelle-txt">
          <b>
            {n}/10 · {niv.nom}
          </b>{' '}
          : {niv.repere}.{source ? <span className="doux"> Placé d’après {source}.</span> : null}
        </p>
      ) : (
        <p className="echelle-txt">{nom ? `La marque ne publie ni mot ni indice de fermeté pour ${nom} : il n’est pas placé sur l’échelle.` : 'Fermeté non publiée : pas de place sur l’échelle.'}</p>
      )}
      {compare && n ? (
        <div className="echelle-actuel">
          <p className="petit">Comparé à votre matelas actuel :</p>
          <div className="choix" role="group" aria-label="Votre matelas actuel">
            {ACTUELS.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={actuel === k} onClick={() => setActuel(k)}>
                {l}
              </button>
            ))}
          </div>
          {ecart !== null && (
            <p className="echelle-verdict" aria-live="polite">
              {ecart === 0 ? 'À peu près la même fermeté que le vôtre.' : ecart > 0 ? `${ecart} cran${ecart > 1 ? 's' : ''} plus ferme que le vôtre.` : `${-ecart} cran${ecart < -1 ? 's' : ''} plus moelleux que le vôtre.`}
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
