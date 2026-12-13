/**
 * Zap, la mascotte de Quelle TV choisir (maquette A choisie le 13/12/2026 pour la mascotte, DA B pour le site) : un petit
 * téléviseur à antennes, visage sur l'écran. Poses : « clin » (logo, accueil), « loupe » (listes), « metre » (fiches,
 * calculateur), toute autre = sourire. Formes simples, couleurs du thème seulement ; `palette` pour l'image carte
 * réponse, où les variables CSS ne sont pas lues. Aucune image générée.
 */
const varC = (c: string) => `var(--c-${c})`

export function ZapDessin({ pose = 'sourit', palette }: { pose?: string; palette?: (c: string) => string }) {
  const k = palette ?? varC
  const trait = { fill: 'none', stroke: k('zap-trait'), strokeWidth: 2.4, strokeLinecap: 'round' as const }
  return (
    <>
      <path d="M24 14 17 4M40 14l7-10" style={trait} />
      <circle cx="17" cy="4" r="2.6" style={{ fill: k('mais') }} />
      <circle cx="47" cy="4" r="2.6" style={{ fill: k('mais') }} />
      <rect x="6" y="14" width="52" height="38" rx="9" style={{ fill: k('zap-corps'), stroke: k('zap-trait'), strokeWidth: 2.4 }} />
      <rect x="12" y="20" width="40" height="26" rx="5" style={{ fill: k('zap-ecran') }} />
      {pose === 'clin' ? (
        <>
          <path d="M22.5 32.5q2.5-2.4 5 0" style={{ ...trait, stroke: k('zap-yeux') }} />
          <circle cx="39" cy="32" r="2.6" style={{ fill: k('zap-yeux') }} />
        </>
      ) : (
        <>
          <circle cx="25" cy="32" r="2.6" style={{ fill: k('zap-yeux') }} />
          <circle cx="39" cy="32" r="2.6" style={{ fill: k('zap-yeux') }} />
        </>
      )}
      <path d="M27 40q5 4 10 0" style={{ ...trait, stroke: k('zap-yeux') }} />
      <circle cx="20" cy="38" r="2.4" style={{ fill: k('zap-joue'), opacity: 0.7 }} />
      <circle cx="44" cy="38" r="2.4" style={{ fill: k('zap-joue'), opacity: 0.7 }} />
      <path d="M22 52v6M42 52v6" style={trait} />
      {pose === 'loupe' ? (
        <>
          <circle cx="54" cy="50" r="7" style={{ fill: 'none', stroke: k('nuit'), strokeWidth: 2.6 }} />
          <path d="M59 55l4 4" style={{ ...trait, stroke: k('nuit'), strokeWidth: 3 }} />
        </>
      ) : null}
      {pose === 'metre' ? (
        <>
          <rect x="34" y="54" width="29" height="8" rx="2" style={{ fill: k('mais'), stroke: k('nuit'), strokeWidth: 1.6 }} />
          <path d="M39 54v3M44 54v4M49 54v3M54 54v4M59 54v3" style={{ ...trait, stroke: k('nuit'), strokeWidth: 1.4 }} />
        </>
      ) : null}
    </>
  )
}

export function Zap({ pose, className = 'pop' }: { pose?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <ZapDessin pose={pose} />
    </svg>
  )
}
