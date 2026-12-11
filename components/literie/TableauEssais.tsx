/**
 * Le filet de sécurité (demande du propriétaire du 08/12/2026) : essai à domicile, retour, garantie, livraison et reprise,
 * marchand par marchand, chaque ligne avec sa source. Lu dans la table unique niches/literie/marchands.ts.
 * Sur iPhone (moins de 640 px), chaque marchand devient une carte (styles/literie.css, intitulés lus dans data-l) :
 * le tableau à 5 colonnes faisait plus de deux écrans de haut à 390 px (propriétaire, 09/12/2026).
 */
import { MARCHANDS } from '@/niches/literie/marchands'

const ouiNon = (v: boolean | null | undefined) => (v === true ? <span className="oui">Oui</span> : v === false ? <span className="non">Non</span> : <span>Non écrit</span>)
/**
 * « 100 nuits » en gras puis la suite du détail, sans répéter le chiffre (propriétaire, 11/12/2026 : « 100 100 nuits »).
 * Le détail commence souvent par le même nombre de nuits : on le retire avant d'afficher le reste.
 */
function nuitsEnGras(nuits: number | null | undefined, detail: string | null | undefined) {
  if (nuits == null) return <>{detail ?? 'Non écrit'}</>
  const reste = (detail ?? '').replace(new RegExp(`^\\s*${nuits}\\s*nuits?\\b[\\s,:]*`, 'i'), '')
  return (
    <>
      <b>{nuits} nuits</b> {reste}
    </>
  )
}

const src = (u: string) => new URL(u).hostname.replace(/^www\./, '')

export function TableauEssais() {
  const lus = MARCHANDS.filter((m) => m.lu)
  return (
    <div className="defile essais-cartes">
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
              <td data-l="Nuits d’essai">
                <span>{nuitsEnGras(m.essai?.nuits, m.essai?.detail)}</span>
              </td>
              <td data-l="Retour gratuit">
                <span>
                  {ouiNon(m.retour?.gratuit)} {m.retour?.detail}
                </span>
              </td>
              <td data-l="Garantie">
                <span>{m.garantie?.detail}</span>
              </td>
              <td data-l="Reprise de l’ancien">
                <span>{m.reprise?.detail}</span>
              </td>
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
