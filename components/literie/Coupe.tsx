/**
 * Coupe d'un matelas dessinée depuis les couches publiées par la marque (épaisseurs en cm), ou silhouette d'un lit. Ce
 * n'est pas une photo : la légende de la fiche le dit. Sans couche publiée, un bloc à l'épaisseur annoncée.
 */
import type { ProduitCatalogue } from '@/niches/types'

type Couche = { nom: string; cm: number | null; dens: number | null }

export function couchesDe(p: ProduitCatalogue): Couche[] {
  const t = p.caracteristiques.couches
  if (typeof t !== 'string' || !t) return []
  return t.split(' ; ').map((c) => {
    const cm = c.match(/ (\d+(?:,\d+)?) cm/)
    const d = c.match(/(\d+) kg\/m³/)
    return { nom: c.replace(/ \d+(?:,\d+)? cm.*$/, '').replace(/ · \d+ kg\/m³$/, ''), cm: cm ? Number(cm[1].replace(',', '.')) : null, dens: d ? Number(d[1]) : null }
  })
}

const TEINTES = ['l-nuage', 'l-souple', 'l-mi', 'l-ferme', 'l-planche']

export function Coupe({ p }: { p: ProduitCatalogue }) {
  const k = p.caracteristiques
  if (k.famille === 'lit') {
    const cabane = k.type_lit === 'cabane'
    return (
      <svg className="coupe coupe-lit" viewBox="0 0 200 150" role="img" aria-label={cabane ? 'Silhouette d’un lit cabane' : 'Silhouette d’un lit'}>
        {cabane && <path d="M30 62 L100 14 L170 62" style={{ fill: 'none', stroke: 'var(--l-ferme)', strokeWidth: 6, strokeLinejoin: 'round' }} />}
        <rect x="26" y="62" width="10" height="70" rx="3" style={{ fill: 'var(--l-ferme)' }} />
        <rect x="164" y="80" width="10" height="52" rx="3" style={{ fill: 'var(--l-ferme)' }} />
        <rect x="36" y="96" width="128" height="16" rx="4" style={{ fill: 'var(--l-nuage)' }} />
        <rect x="36" y="112" width="128" height="8" style={{ fill: 'var(--l-ferme)' }} />
      </svg>
    )
  }
  if (k.famille === 'sommier') {
    // Silhouette d'un sommier : cadre, lattes, pieds (aucune mesure dessinée).
    return (
      <svg className="coupe coupe-lit" viewBox="0 0 200 150" role="img" aria-label="Silhouette d’un sommier à lattes">
        <rect x="24" y="74" width="152" height="22" rx="5" style={{ fill: 'var(--l-ferme)' }} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={34 + i * 17.5} y="66" width="12" height="8" rx="2" style={{ fill: 'var(--l-nuage)' }} />
        ))}
        <rect x="34" y="96" width="8" height="22" rx="3" style={{ fill: 'var(--l-ferme)' }} />
        <rect x="158" y="96" width="8" height="22" rx="3" style={{ fill: 'var(--l-ferme)' }} />
      </svg>
    )
  }
  const cs = couchesDe(p).filter((c) => c.cm)
  const ep = typeof k.epaisseur_cm === 'number' ? k.epaisseur_cm : null
  const total = cs.reduce((s, c) => s + (c.cm ?? 0), 0) || ep || 14
  const H = 110
  let y = 20
  const blocs = cs.length
    ? cs.map((c, i) => {
        const h = Math.max(6, ((c.cm ?? 0) / total) * H)
        const r = { y, h, c, teinte: TEINTES[Math.min(TEINTES.length - 1, i)] }
        y += h
        return r
      })
    : [{ y: 20, h: H, c: { nom: 'épaisseur annoncée', cm: ep, dens: null }, teinte: 'l-mi' }]
  return (
    <svg className="coupe" viewBox="0 0 200 150" role="img" aria-label={`Coupe du matelas : ${blocs.map((b) => `${b.c.nom}${b.c.cm ? ` ${String(b.c.cm).replace('.', ',')} cm` : ''}`).join(', ')}`}>
      {blocs.map((b) => (
        <g key={`${b.y}`}>
          <rect x="14" y={b.y} width="118" height={b.h} rx="4" style={{ fill: `var(--${b.teinte})`, stroke: 'var(--c-blanc)', strokeWidth: 1.5 }} />
          {b.h >= 9 && b.c.cm ? (
            <text x="140" y={b.y + b.h / 2 + 4} style={{ fill: 'var(--c-nuit)', fontSize: 11, fontWeight: 700 }}>
              {String(b.c.cm).replace('.', ',')} cm
            </text>
          ) : null}
        </g>
      ))}
      {ep ? (
        <text x="14" y="146" style={{ fill: 'var(--c-doux)', fontSize: 11 }}>
          {String(ep).replace('.', ',')} cm au total
        </text>
      ) : null}
    </svg>
  )
}
