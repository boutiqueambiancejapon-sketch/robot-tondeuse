/**
 * RadarSuperpose — radar commun à N axes, 1 à 4 tracés superposés (duel, tiroir Comparer). SVG rendu par le serveur.
 * Chaque tracé : couleur ET motif de trait (lisible par les daltoniens), styles .radar__s--k de app/v2-radar.css.
 * `tous` : chaque tracé porte data-id ; le tiroir Comparer (client) n'affiche que la sélection. Pas d'animation.
 */
import type { AxeRadar, SerieGenerique } from '@/lib/modele/radar'
import { texteRadarGenerique } from '@/lib/modele/radar'

export const TRAITS = ['', '7 4', '2 4', '11 4 2 4']
const C = 180
const R = 112

/** Libellé de plus de 12 signes : coupé en 2 lignes au mot le plus proche du milieu (« Connexion / et antivol »). */
const coupe = (t: string): string[] => {
  if (t.length <= 12 || !t.includes(' ')) return [t]
  const esp = [...t.matchAll(/ /g)].map((m) => m.index as number).sort((a, b) => Math.abs(a - t.length / 2) - Math.abs(b - t.length / 2))[0]
  return [t.slice(0, esp), t.slice(esp + 1)]
}
const angle = (i: number, n: number) => -Math.PI / 2 + (2 * Math.PI * i) / n
export function point(i: number, n: number, note: number, c = C, r = R): [number, number] {
  const d = (note / 10) * r
  return [Math.round((c + d * Math.cos(angle(i, n))) * 10) / 10, Math.round((c + d * Math.sin(angle(i, n))) * 10) / 10]
}
export const polygone = (axes: AxeRadar[], s: SerieGenerique, c = C, r = R) =>
  axes.flatMap((a, i) => (s.notes[a.cle] === null || s.notes[a.cle] === undefined ? [] : [point(i, axes.length, s.notes[a.cle] as number, c, r)]))

function Trace({ axes, s, rang, cache }: { axes: AxeRadar[]; s: SerieGenerique; rang: number; cache?: boolean }) {
  const pts = polygone(axes, s)
  return (
    <g className={`radar__s radar__s--${rang + 1}`} data-id={s.id} style={cache ? { display: 'none' } : undefined}>
      <polygon points={pts.map((p) => p.join(',')).join(' ')} strokeDasharray={TRAITS[rang] || undefined} fillOpacity={rang === 0 ? 0.16 : 0} />
      {pts.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={rang === 0 ? 4 : 3} />
      ))}
    </g>
  )
}

type Props = {
  axes: AxeRadar[]
  /** Tracés visibles, dans l'ordre des couleurs. */
  series: SerieGenerique[]
  total: number
  /** Tiroir Comparer : toutes les séries de la page, rendues cachées, que le client montre à la demande. */
  tous?: SerieGenerique[]
  legende?: boolean
}

export function RadarSuperpose({ axes, series, total, tous, legende = true }: Props) {
  const n = axes.length
  const anneau = (v: number) => axes.map((_, i) => point(i, n, v).join(',')).join(' ')
  const visibles = new Set(series.map((s) => s.id))
  const dessin = tous ?? series
  return (
    <figure className="radar g-radar">
      <svg viewBox="-24 0 408 360" role="img" aria-label={texteRadarGenerique(axes, series, total)} className="radar__svg">
        {[2, 4, 6, 8, 10].map((v) => (
          <polygon key={v} points={anneau(v)} className="radar__grille" />
        ))}
        {axes.map((a, i) => {
          const [x, y] = point(i, n, 10)
          return <line key={a.cle} x1={C} y1={C} x2={x} y2={y} className="radar__grille" />
        })}
        {[...dessin].reverse().map((s) => {
          const rang = series.findIndex((x) => x.id === s.id)
          return <Trace key={s.id} axes={axes} s={s} rang={rang < 0 ? 0 : rang} cache={!visibles.has(s.id)} />
        })}
        {axes.map((a, i) => {
          const [x, y] = point(i, n, 11.5)
          const ancre = Math.abs(x - C) < 4 ? 'middle' : x > C ? 'start' : 'end'
          const lignes = coupe(a.label)
          const dy = y < C - 20 ? -4 - 14 * (lignes.length - 1) : y > C + 20 ? 14 : 4 - 7 * (lignes.length - 1)
          return (
            <text key={a.cle} x={x} y={y + dy} textAnchor={ancre} className="radar__lbl">
              {lignes.map((l, k) => (
                <tspan key={l} x={x} dy={k ? 14 : 0}>
                  {l}
                </tspan>
              ))}
            </text>
          )
        })}
      </svg>
      {legende ? (
        <ul className="radar__leg">
          {series.map((s, rang) => (
            <li key={s.id} className={`radar__s--${rang + 1}`}>
              <svg width="30" height="10" aria-hidden="true">
                <line x1="0" y1="5" x2="30" y2="5" strokeDasharray={TRAITS[rang] || undefined} />
              </svg>
              <span>{s.nom}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <figcaption className="radar__note">
        Chaque note va de 0 à 10 : c&apos;est le rang du modèle parmi les {total} comparés, d&apos;après les fiches des fabricants. Ce
        n&apos;est pas un avis. Un axe sans point : la valeur n&apos;est pas publiée.
      </figcaption>
    </figure>
  )
}
