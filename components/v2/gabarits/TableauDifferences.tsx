/**
 * TableauDifferences — duel : seules les lignes où les deux produits diffèrent (lib/modele/radar.ts, differences()).
 * Une valeur non publiée s'écrit telle quelle, jamais devinée. Colonnes colorées comme les tracés du radar.
 */
import type { LigneDiff } from '@/lib/modele/radar'

export function TableauDifferences({ noms, lignes }: { noms: string[]; lignes: LigneDiff[] }) {
  if (!lignes.length) return <p className="g-meta">Aucune différence sur les caractéristiques publiées.</p>
  return (
    <div className="tbl-wrap g-diff">
      <table className="tbl">
        <caption className="g-note">Les lignes identiques sont retirées : il ne reste que ce qui les sépare.</caption>
        <thead>
          <tr>
            <th scope="col">Critère</th>
            {noms.map((n, i) => (
              <th key={n} scope="col" className={`radar__s--${i + 1}`}>
                {n}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.label}>
              <th scope="row">{l.label}</th>
              {l.valeurs.map((v, i) => (
                <td key={i}>{v ?? 'non publié'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
