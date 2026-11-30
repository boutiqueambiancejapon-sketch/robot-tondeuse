/**
 * Radar du gabarit A : un axe par critère du barème, chaque note de 0 à 10 par rang parmi les modèles du site
 * (lib/modele/radar.ts). Dessiné côté serveur ; un axe non publié est tracé au centre et lu « sans donnée ». Tableau en secours sous le dessin.
 */
import type { AxeRadar, SerieGenerique } from '@/lib/modele/radar'
import { texteRadarGenerique } from '@/lib/modele/radar'

const R = 110
const pt = (i: number, n: number, v: number) => {
  const a = -Math.PI / 2 + (2 * Math.PI * i) / n
  return [Math.cos(a) * (R * v) / 10, Math.sin(a) * (R * v) / 10]
}
const poly = (n: number, v: (i: number) => number) => Array.from({ length: n }, (_, i) => pt(i, n, v(i)).map((c) => c.toFixed(1)).join(',')).join(' ')

export function RadarA({ axes, series, total, titre }: { axes: AxeRadar[]; series: SerieGenerique[]; total: number; titre: string }) {
  const n = axes.length
  return (
    <section className="radarw" aria-label={titre}>
      <p className="k">{titre}</p>
      <svg viewBox="-200 -150 400 300" role="img" aria-label={texteRadarGenerique(axes, series, total)}>
        <g className="grille-radar">
          {[10, 6.6, 3.3].map((v) => (
            <polygon key={v} points={poly(n, () => v)} />
          ))}
        </g>
        {series.map((s, k) => (
          <polygon key={s.id} className={`serie s${k}`} points={poly(n, (i) => s.notes[axes[i].cle] ?? 0)} />
        ))}
        {axes.map((a, i) => {
          const [x, y] = pt(i, n, 12.4)
          return (
            <text key={a.cle} x={x.toFixed(0)} y={(y + 4).toFixed(0)} textAnchor={Math.abs(x) < 10 ? 'middle' : x > 0 ? 'start' : 'end'}>
              {a.label.toUpperCase()}
            </text>
          )
        })}
      </svg>
      <div className="lg">
        {series.map((s, k) => (
          <span key={s.id}>
            <i className={`s${k}`} />
            {s.nom}
          </span>
        ))}
      </div>
    </section>
  )
}
