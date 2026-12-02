/** Blocs de la fiche du gabarit C : taille d'image selon le recul (fond maïs) et caractéristiques publiées sourcées. */
import { valeurA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr } from '@/lib/ga/format'
import type { tableTailles } from '@/lib/gc/fiche'
import type { FichesSite } from '@/niches/types'

export function TailleC({ t }: { t: NonNullable<ReturnType<typeof tableTailles>> }) {
  return (
    <section className="taille">
      <h2>Quelle image chez vous ?</h2>
      <table>
        <thead>
          <tr>
            <th>Recul</th>
            <th>Largeur</th>
            <th>Diagonale</th>
          </tr>
        </thead>
        <tbody>
          {t.lignes.map((l) => (
            <tr key={l.recul}>
              <th>{l.recul}</th>
              <td>{l.largeur}</td>
              <td>{l.diagonale}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{t.note}</p>
    </section>
  )
}

export function SpecC({ f, x }: { f: FichesSite; x: ProduitA }) {
  return (
    <table className="spec">
      <tbody>
        {f.caracteristiques.map((k) => (
          <tr key={k.id}>
            <th scope="row">{k.label}</th>
            <td>{valeurA(f, x.p, k.id) ?? 'non publié'}</td>
          </tr>
        ))}
        <tr>
          <th scope="row">Sources</th>
          <td>
            {x.p.sources.length
              ? x.p.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && ' ; '}
                    {s.label}, lue le {dateFr(s.lu_le)}
                  </span>
                ))
              : 'fiche officielle pas encore lue'}
          </td>
        </tr>
      </tbody>
    </table>
  )
}
