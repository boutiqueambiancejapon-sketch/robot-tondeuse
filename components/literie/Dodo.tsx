/**
 * Dodo, la mascotte de Quel Matelas : un oreiller qui change selon la page (yeux fermés et « z » sur le logo et l'accueil,
 * loupe sur les listes, mètre ruban sur les fiches). SVG simple, couleurs du thème seulement ; `palette` pour l'image
 * carte réponse, où les variables CSS ne sont pas lues.
 */
const varC = (c: string) => `var(--c-${c})`

export function DodoDessin({ pose = 'lunettes', palette }: { pose?: string; palette?: (c: string) => string }) {
  const k = palette ?? varC
  const s = (c: string) => ({ fill: k(c) })
  const t = (c: string, w: number) => ({ fill: 'none', stroke: k(c), strokeWidth: w, strokeLinecap: 'round' as const })
  const dort = pose === 'lunettes'
  return (
    <>
      <path d="M8 22c6-8 42-8 48 0c4 8 4 24 0 32c-6 8-42 8-48 0c-4-8-4-24 0-32z" style={s('blanc')} />
      <path d="M8 22c6-8 42-8 48 0c4 8 4 24 0 32c-6 8-42 8-48 0c-4-8-4-24 0-32z" style={t('nuit', 2.6)} />
      <path d="M14 26q-3 12 0 24M50 26q3 12 0 24" style={t('lavande', 2)} />
      {dort ? (
        <>
          <path d="M20 36q4 3 8 0M36 36q4 3 8 0" style={t('nuit', 2.4)} />
          <path d="M44 6h8l-8 8h8" style={t('tomate', 2.2)} />
        </>
      ) : (
        <>
          <circle cx="24" cy="36" r="2.6" style={s('nuit')} />
          <circle cx="40" cy="36" r="2.6" style={s('nuit')} />
        </>
      )}
      <path d="M27 44q5 4 10 0" style={t('nuit', 2.2)} />
      <circle cx="19" cy="42" r="2.6" style={s('tomate-c')} />
      <circle cx="45" cy="42" r="2.6" style={s('tomate-c')} />
      {pose === 'loupe' && (
        <>
          <circle cx="50" cy="50" r="7" style={t('nuit', 3)} />
          <path d="M55 55l6 6" style={t('nuit', 4)} />
        </>
      )}
      {pose === 'telecommande' && (
        <>
          <rect x="38" y="50" width="24" height="8" rx="2" style={s('mais')} />
          <path d="M42 50v4M46 50v3M50 50v4M54 50v3M58 50v4" style={t('nuit', 1.4)} />
        </>
      )}
    </>
  )
}

export function Dodo({ pose = 'lunettes', className = 'pop' }: { pose?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <DodoDessin pose={pose} />
    </svg>
  )
}
