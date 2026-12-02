'use client'
/**
 * « Quelle image dans votre pièce ? » (fiche V2) : distance objectif-mur et largeur libre du mur ; taille d'image avec le
 * rapport de projection publié (image 16/9) et vue de dessus. Sans JavaScript : le résultat pour 100 pouces, servi par le serveur.
 */
import { useState } from 'react'

const fr = (v: number, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })
const diag = (w: number) => w / 0.8716 / 0.0254

export function Calcul({ rmin, rmax, marque, ratio }: { rmin: number; rmax: number; marque: string; ratio: string }) {
  const ust = rmin <= 0.5
  const [dist, setDist] = useState(Math.round(2.214 * rmin * 100) / 100)
  const [lm, setLm] = useState(3)
  const wmax = dist / rmin
  const wmin = dist / rmax
  const trop = wmin > lm
  const ech = 220 / Math.max(lm, wmax, 1)
  const cx = 160
  const y0 = 30
  const py = y0 + Math.min(dist * ech, 190)
  const wi = Math.min(wmax, 30) * ech
  return (
    <div className="calc">
      <div className="champs">
        <div className="reglage">
          <label htmlFor="c-recul">
            Distance objectif-mur <output htmlFor="c-recul">{fr(dist)} m</output>
          </label>
          <input id="c-recul" type="range" min={Math.max(0.1, Math.round(rmin * 0.9 * 10) / 10)} max={ust ? 1 : 6} step={ust ? 0.01 : 0.05} value={dist} onChange={(e) => setDist(Number(e.target.value))} />
        </div>
        <div className="reglage">
          <label htmlFor="c-mur">
            Largeur libre du mur <output htmlFor="c-mur">{fr(lm)} m</output>
          </label>
          <input id="c-mur" type="range" min="1.5" max="5" step="0.1" value={lm} onChange={(e) => setLm(Number(e.target.value))} />
        </div>
        <p className="res" aria-live="polite">
          À {fr(dist)} m : image de{' '}
          <strong>
            {Math.round(diag(wmin))}
            {rmax !== rmin ? ` à ${Math.round(diag(wmax))}` : ''} pouces
          </strong>{' '}
          ({fr(wmin, 2)}
          {rmax !== rmin ? ` à ${fr(wmax, 2)}` : ''} m de large).{' '}
          {trop ? (
            <>
              <br />
              Plus large que votre mur de {fr(lm)} m : avancez le projecteur à {fr(lm * rmin, 2)} m au plus.
            </>
          ) : (
            `Elle tient sur votre mur de ${fr(lm)} m.`
          )}
        </p>
        <p className="doux petit">
          Calcul : distance ÷ rapport de projection publié par {marque} ({ratio}), image 16/9.
        </p>
      </div>
      <svg viewBox="0 0 320 240" role="img" aria-label="Vue de dessus du mur et du projecteur">
        <rect x={cx - (lm * ech) / 2} y="22" width={lm * ech} height="8" style={{ fill: 'var(--c-nuit)' }} />
        <polygon points={`${cx - 6},${py} ${cx + 6},${py} ${cx + (wmax * ech) / 2},${y0 + 8} ${cx - (wmax * ech) / 2},${y0 + 8}`} style={{ fill: 'var(--c-mais)', opacity: 0.35 }} />
        <rect x={cx - wi / 2} y="30" width={wi} height="5" style={{ fill: trop ? 'var(--c-tomate)' : 'var(--c-mais)' }} />
        <line x1="40" x2="40" y1="30" y2={py} style={{ stroke: 'var(--c-doux)', strokeWidth: 1, strokeDasharray: '3 3' }} />
        <text x="46" y={(y0 + py) / 2 + 10} style={{ font: '600 13px var(--c-corps)', fill: 'var(--c-nuit)' }}>
          {fr(dist)} m
        </text>
        <rect x="148" y={py} width="24" height="14" rx="2" style={{ fill: 'var(--c-tomate)' }} />
      </svg>
    </div>
  )
}
