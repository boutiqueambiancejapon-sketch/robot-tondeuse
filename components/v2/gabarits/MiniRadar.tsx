/**
 * MiniRadar — petit radar d'une carte produit (64 px, sans libellés) : la forme d'un coup d'œil, le détail dans le texte lu.
 * SVG rendu par le serveur, un seul tracé à la couleur d'accent ; axe sans valeur : pas de point.
 */
import type { AxeRadar, SerieGenerique } from '@/lib/modele/radar'
import { texteRadarGenerique } from '@/lib/modele/radar'
import { point, polygone } from './RadarSuperpose'

const C = 32
const R = 28

export function MiniRadar({ axes, serie, total }: { axes: AxeRadar[]; serie: SerieGenerique; total: number }) {
  const n = axes.length
  const pts = polygone(axes, serie, C, R)
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" role="img" aria-label={texteRadarGenerique(axes, [serie], total)} className="g-mini">
      <polygon points={axes.map((_, i) => point(i, n, 10, C, R).join(',')).join(' ')} className="radar__grille" />
      <polygon points={axes.map((_, i) => point(i, n, 5, C, R).join(',')).join(' ')} className="radar__grille" />
      {pts.length > 2 ? <polygon points={pts.map((p) => p.join(',')).join(' ')} className="g-mini__s" /> : null}
    </svg>
  )
}
