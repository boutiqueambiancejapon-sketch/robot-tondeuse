/**
 * Le filet de sécurité (demande du propriétaire du 08/12/2026) : essai à domicile, retour, garantie, livraison et reprise,
 * marchand par marchand, chaque ligne avec sa source. Lu dans la table unique niches/literie/marchands.ts.
 */
import { MARCHANDS } from '@/niches/literie/marchands'

const ouiNon = (v: boolean | null | undefined) => (v === true ? <span className="oui">Oui</span> : v === false ? <span className="non">Non</span> : <span>Non écrit</span>)
const src = (u: string) => new URL(u).hostname.replace(/^www\./, '')

export function TableauEssais() {
  const lus = MARCHANDS.filter((m) => m.lu)
  return (
    <div className="defile">
      <table className="tableau tableau-essais">
        <thead>
          <tr>
            <th scope="col">Marchand</th>
            <th scope="col">Nuits d’essai</th>
            <th scope="col">Retour gratuit</th>
            <th scope="col">Garantie</th>
            <th scope="col">Reprise de l’ancien</th>
          </tr>
        </thead>
        <tbody>
          {lus.map((m) => (
            <tr key={m.id}>
              <th scope="row">{m.nom}</th>
              <td>
                <b>{m.essai?.nuits ?? '?'}</b> {m.essai?.detail}
              </td>
              <td>
                {ouiNon(m.retour?.gratuit)} {m.retour?.detail}
              </td>
              <td>{m.garantie?.detail}</td>
              <td>{m.reprise?.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="petit doux">
        Relevé du 8 décembre 2026 sur les pages des marchands : {lus.map((m) => [m.essai?.source, m.retour?.source].filter(Boolean).map((u) => src(u!))).flat().filter((v, i, a) => a.indexOf(v) === i).join(', ')}. {MARCHANDS.filter((m) => !m.lu).map((m) => `${m.nom} : site illisible par nos outils, conditions à lire sur place.`).join(' ')}
      </p>
    </div>
  )
}
