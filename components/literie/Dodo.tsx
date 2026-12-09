/**
 * Lolo, la mascotte de Quel matelas choisir : un loir (« dormir comme un loir »), proposé par le propriétaire le 08/12/2026.
 * Il change selon la page : endormi dans son plaid avec des « z » (logo, accueil, outils), loupe sur les listes, mètre
 * ruban sur les fiches ; « berceau » (borde un petit lit) et « balance » (sur un pèse-personne) pour les cartes réponse ;
 * toute autre pose = éveillé. Dessin SVG en formes simples, couleurs du thème seulement ; `palette` pour l'image carte
 * réponse, où les variables CSS ne sont pas lues. Aucune image générée.
 */
const varC = (c: string) => `var(--c-${c})`

export function DodoDessin({ pose = 'lunettes', palette }: { pose?: string; palette?: (c: string) => string }) {
  const k = palette ?? varC
  const s = (c: string) => ({ fill: k(c) })
  const t = (c: string, w: number) => ({ fill: 'none', stroke: k(c), strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })
  const dort = pose === 'lunettes'
  return (
    <>
      {/* Queue touffue enroulée derrière le corps. */}
      <path d="M44 46c10 2 16-6 13-14c-2-6-9-7-11-2" style={t('loir-fonce', 7)} />
      <path d="M44 46c10 2 16-6 13-14c-2-6-9-7-11-2" style={t('loir', 4.4)} />
      {/* Corps rond et ventre clair. */}
      <ellipse cx="30" cy="40" rx="18" ry="15" style={s('loir')} />
      <ellipse cx="30" cy="44" rx="11" ry="9" style={s('loir-ventre')} />
      {/* Oreilles rondes. */}
      <circle cx="17" cy="22" r="7" style={s('loir')} />
      <circle cx="17" cy="22" r="3.8" style={s('rose-fort')} />
      <circle cx="39" cy="20" r="7" style={s('loir')} />
      <circle cx="39" cy="20" r="3.8" style={s('rose-fort')} />
      {/* Tête. */}
      <ellipse cx="28" cy="31" rx="14" ry="12" style={s('loir')} />
      {/* Masque sombre autour des yeux, propre au loir. */}
      <ellipse cx="22" cy="30" rx="4.6" ry="3.6" style={s('loir-fonce')} />
      <ellipse cx="34" cy="30" rx="4.6" ry="3.6" style={s('loir-fonce')} />
      {dort ? (
        <>
          <path d="M19.6 30.4q2.4 2 4.8 0M31.6 30.4q2.4 2 4.8 0" style={t('loir-ventre', 1.6)} />
          <path d="M46 6h7l-7 7h7M54 16h4l-4 4h4" style={t('nuit', 1.8)} />
        </>
      ) : (
        <>
          <circle cx="22" cy="30" r="2.2" style={s('nuit')} />
          <circle cx="34" cy="30" r="2.2" style={s('nuit')} />
          <circle cx="22.8" cy="29.2" r=".7" style={s('blanc')} />
          <circle cx="34.8" cy="29.2" r=".7" style={s('blanc')} />
        </>
      )}
      {/* Museau, joues roses. */}
      <ellipse cx="28" cy="36" rx="2" ry="1.5" style={s('nuit')} />
      <circle cx="18" cy="36" r="2.2" style={s('rose')} />
      <circle cx="38" cy="36" r="2.2" style={s('rose')} />
      {/* Plaid rose poudré, replié sur le bas du corps (posé au lit, il dort). */}
      {dort && (
        <>
          <path d="M8 46c8-5 36-5 44 0v8c0 3-3 5-6 5H14c-3 0-6-2-6-5z" style={s('rose')} />
          <path d="M8 46c8-5 36-5 44 0" style={t('rose-fort', 2)} />
          <path d="M16 50v8M24 49v10M32 49v10M40 49v10M48 50v6" style={t('rose-fort', 1)} />
        </>
      )}
      {pose === 'loupe' && (
        <>
          <circle cx="49" cy="48" r="7" style={s('blanc')} />
          <circle cx="49" cy="48" r="7" style={t('nuit', 2.6)} />
          <path d="M54 53l6 6" style={t('nuit', 3.6)} />
        </>
      )}
      {pose === 'berceau' && (
        <>
          {/* Lolo borde un petit lit à barreaux : matelas ferme et drap-housse seuls, rien d'autre dans le lit (règle HAS). */}
          <rect x="4" y="51" width="56" height="9" rx="2" style={s('blanc')} />
          <rect x="4" y="51" width="56" height="3" rx="1.5" style={s('loir-ventre')} />
          <path d="M10 48v14M17 48v14M24 48v14M31 48v14M38 48v14M45 48v14M52 48v14" style={t('ligne-forte', 2.2)} />
          <rect x="2" y="45" width="60" height="4" rx="2" style={s('ligne-forte')} />
          <rect x="2" y="59" width="60" height="3.5" rx="1.75" style={s('ligne-forte')} />
          <ellipse cx="22" cy="45.5" rx="3.4" ry="2.4" style={s('loir')} />
          <ellipse cx="35" cy="45.5" rx="3.4" ry="2.4" style={s('loir')} />
        </>
      )}
      {pose === 'balance' && (
        <>
          {/* Lolo sur un pèse-personne au cadran sans chiffres. */}
          <rect x="10" y="54" width="42" height="8" rx="3" style={s('rose')} />
          <circle cx="31" cy="58" r="2.8" style={s('blanc')} />
          <path d="M31 58l1.6-1.6" style={t('nuit', .8)} />
          <ellipse cx="22" cy="54.5" rx="4" ry="2" style={s('loir-fonce')} />
          <ellipse cx="38" cy="54.5" rx="4" ry="2" style={s('loir-fonce')} />
        </>
      )}
      {pose === 'telecommande' && (
        <>
          <rect x="34" y="50" width="26" height="8" rx="2" style={s('mais')} />
          <path d="M38 50v4M42 50v3M46 50v4M50 50v3M54 50v4" style={t('nuit', 1.2)} />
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
