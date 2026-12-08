/**
 * Pop, le pot de pop-corn de Meilleur Vidéoprojecteur (préversion V2 du 02/12/2026), en SVG. Il change selon la page :
 * lunettes 3D (logo, accueil), loupe (listes), télécommande (fiche). Icônes de la boutique : filtre, oui, non.
 */
type Pose = 'lunettes' | 'loupe' | 'telecommande'

const varC = (c: string) => `var(--c-${c})`
const remplir = (couleur: (c: string) => string) => (c: string) => ({ fill: couleur(c) })
const tracer = (couleur: (c: string) => string) => (c: string, w: number) => ({ fill: 'none', stroke: couleur(c), strokeWidth: w })
const s = remplir(varC)
const trait = tracer(varC)

/**
 * Dessin seul (sans <svg>), réutilisé dans la scène du salon. `palette` : couleurs résolues (image carte réponse, où
 * les variables CSS ne sont pas lues) ; sinon les variables du thème.
 */
export function PopDessin({ pose = 'lunettes', palette }: { pose?: Pose; palette?: (c: string) => string }) {
  const s = remplir(palette ?? varC)
  const trait = tracer(palette ?? varC)
  return (
    <>
      {[[14, 16, 8], [26, 10, 9], [39, 12, 8], [49, 18, 7], [20, 20, 6], [33, 19, 7]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} style={s('mais-clair')} />
      ))}
      <path d="M8 22h48l-6 40H14z" style={s('blanc')} />
      <path d="M14 22l3 40M26 22l1 40M38 22l-1 40M50 22l-3 40" style={trait('tomate', 6)} />
      <path d="M25 44q6 5 12 0" style={{ ...trait('nuit', 2.4), strokeLinecap: 'round' }} />
      {pose === 'lunettes' ? (
        <>
          <rect x="14" y="30" width="14" height="9" rx="2" style={s('menthe')} />
          <rect x="34" y="30" width="14" height="9" rx="2" style={s('tomate')} />
          <path d="M28 34h6" style={trait('nuit', 2)} />
        </>
      ) : (
        <>
          <circle cx="22" cy="35" r="2.6" style={s('nuit')} />
          <circle cx="40" cy="35" r="2.6" style={s('nuit')} />
        </>
      )}
      {pose === 'telecommande' && (
        <>
          <rect x="40" y="46" width="22" height="12" rx="3" style={s('nuit')} />
          <circle cx="56" cy="52" r="2" style={s('mais')} />
        </>
      )}
      {pose === 'loupe' && (
        <>
          <circle cx="50" cy="48" r="8" style={trait('nuit', 3)} />
          <path d="M56 54l6 6" style={{ ...trait('nuit', 4), strokeLinecap: 'round' }} />
        </>
      )}
    </>
  )
}

export function Pop({ pose = 'lunettes', className = 'pop' }: { pose?: Pose; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <PopDessin pose={pose} />
    </svg>
  )
}

export const IconeFiltre = () => (
  <svg className="ico" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1 4h14M4 8h8M6 12h4" style={{ stroke: 'currentColor', strokeWidth: 1.6, fill: 'none' }} />
  </svg>
)

export const Oui = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" style={s('menthe')} />
    <path d="M7 12.5l3.2 3L17 9" style={trait('blanc', 2.4)} />
  </svg>
)

export const Non = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" style={s('tomate')} />
    <path d="M8 8l8 8M16 8l-8 8" style={trait('blanc', 2.4)} />
  </svg>
)
