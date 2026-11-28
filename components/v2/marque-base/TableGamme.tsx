/**
 * TableGamme — toute la gamme d'une marque, une ligne par robot : surface, pente, guidage, prix public daté, note sur 10.
 * Le nom renvoie vers la fiche avis du robot quand elle existe. Défilement horizontal à 390 px (colonne du nom fixe).
 */
import Link from 'next/link'

export type LigneGamme = { id: string; nom: string; href?: string; surface: string; pente: string; guidage: string; prix: string; note: string }

export function TableGamme({ marque, lignes }: { marque: string; lignes: LigneGamme[] }) {
  return (
    <section className="g-sec" aria-labelledby="gamme">
      <h2 id="gamme" className="g-h2">
        La gamme {marque} en chiffres
      </h2>
      <div className="tbl-wrap tbl-scroll">
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Modèle</th>
              <th scope="col">Note</th>
              <th scope="col">Prix public</th>
              <th scope="col">Surface</th>
              <th scope="col">Pente</th>
              <th scope="col">Guidage</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l) => (
              <tr key={l.id}>
                <th scope="row">{l.href ? <Link href={l.href}>{l.nom}</Link> : l.nom}</th>
                <td>{l.note}</td>
                <td>{l.prix}</td>
                <td>{l.surface}</td>
                <td>{l.pente}</td>
                <td>{l.guidage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="g-note">
        Chiffres annoncés par {marque}, prix public de la marque (hors promotion). Note : même barème pour tous les robots de la base, « — » quand la
        marque ne publie pas assez de chiffres.
      </p>
    </section>
  )
}
