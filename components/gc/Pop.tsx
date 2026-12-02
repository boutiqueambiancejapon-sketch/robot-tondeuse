/**
 * Pop, le pot de pop-corn de Meilleur Vidéoprojecteur (maquette C du 02/12/2026), dessiné en SVG. Il change selon la
 * page : lunettes 3D (logo), yeux et ruban menthe (test du salon), télécommande (fiche, suivi du prix).
 */
type Pose = 'lunettes' | 'test' | 'telecommande'

const s = (fill: string) => ({ fill: `var(--c-${fill})` })

export function Pop({ pose = 'lunettes', className = 'pop' }: { pose?: Pose; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      {[[14, 16, 8], [26, 10, 9], [39, 12, 8], [49, 18, 7], [20, 20, 6], [33, 19, 7]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} style={s('creme-pop')} />
      ))}
      <path d="M8 22 h48 l-6 40 h-36z" style={s('blanc')} />
      <path d="M14 22 l3 40 M26 22 l1 40 M38 22 l-1 40 M50 22 l-3 40" style={{ stroke: 'var(--c-tomate)', strokeWidth: 6 }} />
      <path d="M25 44 q6 5 12 0" style={{ fill: 'none', stroke: 'var(--c-nuit)', strokeWidth: 2.4, strokeLinecap: 'round' }} />
      {pose === 'lunettes' ? (
        <>
          <rect x="14" y="30" width="14" height="9" rx="3" style={s('menthe')} />
          <rect x="34" y="30" width="14" height="9" rx="3" style={s('tomate-c')} />
          <path d="M28 34 h6" style={{ stroke: 'var(--c-nuit)', strokeWidth: 2 }} />
        </>
      ) : (
        <>
          <circle cx="22" cy="35" r="2.6" style={s('nuit')} />
          <circle cx="40" cy="35" r="2.6" style={s('nuit')} />
        </>
      )}
      {pose === 'test' && <path d="M8 46 h46" style={{ stroke: 'var(--c-menthe)', strokeWidth: 6, strokeLinecap: 'round' }} />}
      {pose === 'telecommande' && (
        <>
          <rect x="40" y="46" width="22" height="12" rx="6" style={s('nuit')} />
          <circle cx="56" cy="52" r="2" style={s('mais')} />
        </>
      )}
    </svg>
  )
}

/** Télévision et canapé de l'accueil (maquette C). */
export function Canape() {
  return (
    <svg className="canape" viewBox="0 0 400 260" aria-hidden="true">
      <rect x="60" y="20" width="280" height="150" rx="10" style={s('nuit')} />
      <rect x="72" y="32" width="256" height="126" rx="4" style={s('menthe')} />
      <circle cx="250" cy="95" r="30" style={s('mais')} />
      <path d="M72 158 l90-70 60 50 40-30 66 50z" style={{ fill: 'var(--c-nuit)', opacity: 0.25 }} />
      <path d="M20 260 v-70 q0-20 22-20 h316 q22 0 22 20 v70z" style={s('tomate')} />
      <path d="M40 260 v-40 q0-14 16-14 h288 q16 0 16 14 v40z" style={s('tomate-c')} />
      <circle cx="140" cy="176" r="24" style={s('nuit')} />
      <circle cx="262" cy="180" r="21" style={s('nuit')} />
      <path d="M248 166 q14-14 28 0" style={{ fill: 'none', stroke: 'var(--c-mais)', strokeWidth: 6, strokeLinecap: 'round' }} />
    </svg>
  )
}
