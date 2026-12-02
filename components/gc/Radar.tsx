/**
 * Radar du gabarit C (maquette C) : un axe par critère du barème, chaque note de 0 à 10 par rang parmi les modèles du
 * site (lib/modele/radar.ts). Dessiné côté serveur ; un axe non publié est tracé au centre.
 */
import type { AxeRadar, SerieGenerique } from '@/lib/modele/radar'
import { texteRadarGenerique } from '@/lib/modele/radar'

const R = 105
const COULEURS = ['tomate', 'nuit', 'menthe']
const TIRETS = [undefined, '6 4', '2 4']
const pt = (i: number, n: number, v: number) => {
  const a = -Math.PI / 2 + (2 * Math.PI * i) / n
  return [(Math.cos(a) * R * v) / 10, (Math.sin(a) * R * v) / 10]
}
const poly = (n: number, v: (i: number) => number) => Array.from({ length: n }, (_, i) => pt(i, n, v(i)).map((c) => c.toFixed(0)).join(',')).join(' ')

export function RadarC({ axes, series, total, titre }: { axes: AxeRadar[]; series: SerieGenerique[]; total: number; titre: string }) {
  const n = axes.length
  return (
    <section className="radarw">
      <h2>{titre}</h2>
      <svg viewBox="-160 -145 320 290" role="img" aria-label={texteRadarGenerique(axes, series, total)}>
        <g style={{ fill: 'none', stroke: 'var(--c-ligne)' }}>
          {[10, 6.6, 3.3].map((v) => (
            <polygon key={v} points={poly(n, () => v)} />
          ))}
        </g>
        {series.map((s, k) => (
          <polygon
            key={s.id}
            points={poly(n, (i) => s.notes[axes[i].cle] ?? 0)}
            style={{
              fill: k === 0 ? 'color-mix(in srgb,var(--c-tomate) 22%,transparent)' : 'none',
              stroke: `var(--c-${COULEURS[k]})`,
              strokeWidth: k === 0 ? 2.5 : 2,
              strokeDasharray: TIRETS[k],
            }}
          />
        ))}
        <g style={{ fontSize: 11, textAnchor: 'middle', fontFamily: 'inherit', fill: 'var(--c-doux)', fontWeight: 600 }}>
          {axes.map((a, i) => {
            const [x, y] = pt(i, n, (R + 22) / R * 10)
            return (
              <text key={a.cle} x={x.toFixed(0)} y={(y + 4).toFixed(0)}>
                {a.label.toUpperCase()}
              </text>
            )
          })}
        </g>
      </svg>
      <div className="lg">
        {series.map((s, k) => (
          <span key={s.id}>
            <i style={{ background: `var(--c-${COULEURS[k]})` }} />
            {s.nom}
          </span>
        ))}
      </div>
    </section>
  )
}
