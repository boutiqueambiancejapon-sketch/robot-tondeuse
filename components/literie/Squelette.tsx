/**
 * Petit squelette de profil allongé sur le matelas (demande du propriétaire du 08/12/2026 au soir). Style doux : os crème
 * aux bouts arrondis, colonne verte quand elle est alignée, orange à un cran de la zone, rouge au-delà. Posture selon la
 * position : sur le dos (visage vers le haut), sur le côté (jambes repliées), sur le ventre (visage vers le matelas).
 * Rien ne bouge au défilement ; le dessin change seulement quand on règle le simulateur.
 */
import { COLONNE_TXT, type Colonne, type Position } from '@/niches/literie/fermete'
import { SQ, geometrie, gravite } from '@/niches/literie/squelette'

type Props = { pos: Position; forme: Colonne; ecart: number; n: number; kg: number; titre?: string }

export function Squelette({ pos, forme, ecart, n, kg, titre }: Props) {
  const g = geometrie(pos, forme, ecart, n, kg)
  const v = g.vertebres
  const [nx, ny] = v[0]
  const [sx, sy] = v[v.length - 1]
  const p = g.posture
  const sens = p === 'ventre' ? 1 : -1 // côté du thorax : vers le haut sur le dos, vers le matelas sur le ventre
  const cx = nx - 19
  const cy = ny + (p === 'dos' ? -2 : 0)
  const hanche: [number, number] = [sx + 8, sy]
  const yJ = g.yJambes
  const genou: [number, number] = p === 'cote' ? [hanche[0] + 30, sy - 20] : [hanche[0] + 44, (sy + yJ) / 2]
  const cheville: [number, number] = p === 'cote' ? [genou[0] + 30, sy + 4] : [genou[0] + 42, yJ]
  const pied = p === 'dos' ? `M${cheville[0]} ${cheville[1]} l5 -10` : p === 'ventre' ? `M${cheville[0]} ${cheville[1]} l9 3` : `M${cheville[0]} ${cheville[1]} l10 2`
  const matelas = `${g.surface} L312 ${SQ.dessus + 46} L8 ${SQ.dessus + 46} Z`
  const label = `${titre ? `${titre} : ` : ''}${COLONNE_TXT[forme]}`
  return (
    <svg className={`simu-schema sq niv-${gravite(ecart)}`} viewBox={`0 ${SQ.dessus - 52} ${SQ.largeur} ${SQ.hauteur - 50}`} role="img" aria-label={label}>
      <path d={matelas} className="s-matelas" />
      <path d={g.surface} className="s-surface" />
      {/* Côtes : arceaux au-dessus (dos) ou au-dessous (ventre) de la colonne ; ovales vus de dos sur le côté. */}
      {v.slice(2, 7).map(([x, y], i) =>
        p === 'cote' ? (
          <ellipse key={i} cx={x + 4} cy={y} rx={4.5} ry={15 - i * 1.2} className="s-os s-cote" />
        ) : (
          <path key={i} d={`M${x - 3} ${y} Q${x + 6} ${y + sens * (17 - i * 1.6)} ${x + 15} ${y}`} className="s-os s-cote" />
        ),
      )}
      {/* Bassin */}
      {p === 'cote' ? (
        <>
          <ellipse cx={sx + 2} cy={sy - 7} rx={8} ry={7} className="s-os" />
          <ellipse cx={sx + 2} cy={sy + 7} rx={8} ry={7} className="s-os" />
        </>
      ) : (
        <ellipse cx={sx + 2} cy={sy + sens * 6} rx={12} ry={8} className="s-os" />
      )}
      {/* Jambes */}
      {['s-os-long', 's-os-long-in'].map((c) => (
        <g key={c} className={c}>
          <path d={`M${hanche[0]} ${hanche[1]} L${genou[0]} ${genou[1]} L${cheville[0]} ${cheville[1]}`} />
          <path d={pied} />
        </g>
      ))}
      <circle cx={genou[0]} cy={genou[1]} r={3.5} className="s-os" />
      {/* Crâne : l'orbite montre où regarde le visage */}
      <circle cx={cx} cy={cy} r={14} className="s-os" />
      {p === 'cote' ? (
        <>
          <circle cx={cx + 5} cy={cy - 3} r={3} className="s-orbite" />
          <circle cx={cx - 4} cy={cy - 3} r={3} className="s-orbite" />
        </>
      ) : (
        <circle cx={cx - 2} cy={cy + (p === 'dos' ? -6 : 6)} r={3.5} className="s-orbite" />
      )}
      {/* Colonne : trait et vertèbres colorés selon l'alignement */}
      <path d={`M${cx + 12} ${cy + 2} L${nx} ${ny}`} className="s-cou" />
      <path d={g.colonne} className="s-colonne" />
      {v.map(([x, y], i) => (
        <rect key={i} x={x - 3.5} y={y - 4} width={7} height={8} rx={2.5} className="s-vertebre" />
      ))}
      <path d={`M40 ${SQ.dessus} L300 ${SQ.dessus}`} className="s-repere" />
    </svg>
  )
}
