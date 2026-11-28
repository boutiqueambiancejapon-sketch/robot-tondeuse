/**
 * TiroirComparer — partie serveur du tiroir « Comparer » (maquette validée le 28/11/2026) : radar superposé de TOUS les produits
 * de la page et tableau de leurs valeurs, rendus en HTML ; ComparerClient n'en montre que la sélection (2 à 4)
 * et cache les lignes où les produits choisis ont la même valeur. Les 2 premiers sont choisis au départ.
 */
import type { AxeRadar, LigneDiff, SerieGenerique } from '@/lib/modele/radar'
import { ComparerClient } from './ComparerClient'
import { RadarSuperpose } from './RadarSuperpose'

type Props = { axes: AxeRadar[]; series: SerieGenerique[]; total: number; /** Lignes en plus des axes : prix daté, note… */ extra?: LigneDiff[] }

export function TiroirComparer({ axes, series, total, extra = [] }: Props) {
  if (series.length < 2) return null
  const depart = series.slice(0, 2)
  const lignes: LigneDiff[] = [...axes.map((a) => ({ label: a.label, valeurs: series.map((s) => s.valeurs[a.cle] ?? null) })), ...extra]
  const visible = (id: string) => depart.some((d) => d.id === id)
  return (
    <ComparerClient produits={series.map((s) => ({ id: s.id, nom: s.nom }))} depart={depart.map((s) => s.id)}>
      <RadarSuperpose axes={axes} series={depart} tous={series} total={total} legende={false} />
      <div className="tbl-wrap g-diff">
        <table className="tbl">
          <caption className="g-note">Seules les lignes où les modèles choisis diffèrent restent affichées.</caption>
          <thead>
            <tr>
              <th scope="col">Critère</th>
              {series.map((s, i) => (
                <th key={s.id} scope="col" data-col={s.id} hidden={!visible(s.id)} className={i < 2 ? `radar__s--${i + 1}` : undefined}>
                  {s.nom}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lignes.map((l) => {
              const vals = l.valeurs.filter((_, i) => visible(series[i].id))
              return (
                <tr key={l.label} data-ligne hidden={new Set(vals.map((v) => v ?? '')).size <= 1}>
                  <th scope="row">{l.label}</th>
                  {l.valeurs.map((v, i) => (
                    <td key={series[i].id} data-col={series[i].id} hidden={!visible(series[i].id)}>
                      {v ?? 'non publié'}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="g-note" data-vide hidden>
          Aucune différence sur ces critères entre les modèles choisis.
        </p>
      </div>
    </ComparerClient>
  )
}
