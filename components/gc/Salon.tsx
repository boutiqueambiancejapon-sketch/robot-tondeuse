'use client'
/**
 * Salon de l'accueil (préversion V2) : le curseur règle la distance canapé-mur et l'image projetée grandit sur le mur.
 * Calcul public : modèle de salon au rapport 1,2:1, image 16/9. Sans JavaScript : le résultat à 3 m, servi par le serveur.
 */
import { useState } from 'react'
import { PopDessin } from './Pop'

const fr = (v: number, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })
const diag = (w: number) => w / 0.8716 / 0.0254
const s = (c: string) => ({ fill: `var(--c-${c})` })

export function Salon({ titre, texte, liste }: { titre: string; texte: string; liste: string }) {
  const [d, setD] = useState(3)
  const w = d / 1.2
  const wpx = Math.min(330, w * 92)
  const hpx = (wpx * 9) / 16
  const x = 200 - wpx / 2
  const y = 112 - hpx / 2
  return (
    <section className="salon">
      <div className="wrap">
        <div>
          <h1>{titre}</h1>
          <p className="chapo">{texte}</p>
          <div className="reglage">
            <label htmlFor="recul">
              Recul jusqu’au mur <output htmlFor="recul">{fr(d)} m</output>
            </label>
            <input id="recul" type="range" min="0.5" max="5" step="0.1" value={d} onChange={(e) => setD(Number(e.target.value))} />
            <p className="verdict" aria-live="polite">
              À {fr(d)} m du mur, un modèle de salon (rapport 1,2:1) donne une image d’environ <strong>{Math.round(diag(w))} pouces</strong>, {fr(w, 2)} m de large.{' '}
              {d < 2 ? 'Si le canapé est collé au mur, regardez plutôt les ultra courte focale, posés à 20-40 cm du mur.' : ''}
            </p>
            <a className="btn btn-achat" href={d < 2 ? `${liste}#type=cf` : liste}>
              Voir les modèles
            </a>
          </div>
        </div>
        <div className="scene">
          <svg viewBox="0 0 400 260" role="img" aria-label="Un salon le soir : l’image projetée grandit avec le recul">
            <rect width="400" height="260" style={s('nuit-2')} />
            <rect y="214" width="400" height="46" style={s('nuit')} />
            <polygon points={`197,236 ${x},${y + hpx} ${x},${y} ${x + wpx},${y} ${x + wpx},${y + hpx} 207,236`} style={{ ...s('mais'), opacity: 0.12 }} />
            <svg x={x} y={y} width={wpx} height={hpx} viewBox="0 0 160 90" preserveAspectRatio="none" style={{ overflow: 'hidden' }}>
              <rect width="160" height="90" style={s('mais')} />
              <circle cx="112" cy="40" r="17" style={s('tomate')} />
              <path d="M0 62q30-20 60-6t58-8 42 4v28H0z" style={s('menthe')} />
              <path d="M0 74q40-12 80 0t80-4v20H0z" style={s('menthe-texte')} />
              <path d="M30 70l6-16 6 16zM40 72l5-12 5 12z" style={s('nuit')} />
              <path d="M98 20q6-4 12 0M118 14q5-3 10 0" style={{ fill: 'none', stroke: 'var(--c-nuit)', strokeWidth: 1.4 }} />
            </svg>
            <path d="M352 214v-96m-14 0h28l-6-22h-16z" style={{ stroke: 'var(--c-sur-nuit)', strokeWidth: 2, fill: 'var(--c-nuit)' }} />
            <path d="M30 214c0-30 8-44 16-58M46 156c-10-4-18-12-20-22 10 2 18 8 20 22zm0 0c6-10 14-14 24-14-4 10-12 14-24 14z" style={{ fill: 'var(--c-menthe)', stroke: 'var(--c-menthe)', strokeWidth: 2 }} />
            <rect x="24" y="200" width="30" height="16" rx="2" style={s('tomate')} />
            <path d="M70 260v-42q0-18 18-18h224q18 0 18 18v42z" style={s('tomate')} />
            <path d="M58 260v-30q0-10 12-10h8v40zM342 260v-30q0-10-12-10h-8v40z" style={s('tomate-texte')} />
            <circle cx="150" cy="192" r="17" style={s('nuit')} />
            <path d="M134 186q16-18 32 0" style={{ fill: 'none', stroke: 'var(--c-nuit)', strokeWidth: 4 }} />
            <g transform="translate(236 160) scale(.72)">
              <PopDessin />
            </g>
            <rect x="196" y="236" width="12" height="7" rx="1" style={s('sur-nuit')} />
          </svg>
        </div>
      </div>
    </section>
  )
}
