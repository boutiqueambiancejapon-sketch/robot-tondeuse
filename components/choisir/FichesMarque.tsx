/**
 * FichesMarque — Server Component. Sur /choisir/<marque> : les robots de la marque qui ont une fiche sur le site
 * (avis MDX ou page « Avis » de la base), du plus cher au moins cher, avec note, prix public daté et surface.
 * Relie chaque fiche générée depuis une page de choix (règle : une fiche n'est jamais orpheline). Rien si aucune fiche.
 */
import Link from 'next/link'
import { noteFr, noteObjective } from '@/lib/note-objective'
import { BASE, hrefRobot } from '@/lib/server/avis-base'
import { texteGuidage } from '@/lib/avis-base'
import { sourcePrix } from '@/lib/carte-marche-robots'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

export function FichesMarque({ produit, label }: { produit: string; label: string }) {
  const lignes = BASE.filter((r) => !r.arrete && r.marque.toLowerCase().split(' ').includes(produit))
    .map((r) => ({ r, href: hrefRobot(r.id) }))
    .filter((x): x is { r: (typeof BASE)[number]; href: string } => Boolean(x.href))
    .filter((x, i, l) => l.findIndex((y) => y.href === x.href) === i)
    .sort((a, b) => (b.r.prix_eur ?? 0) - (a.r.prix_eur ?? 0))
  if (lignes.length === 0) return null

  return (
    <section className="sec" aria-labelledby="fiches-marque">
      <h2 id="fiches-marque" className="h-md">
        Les fiches chiffrées des {label}
      </h2>
      <p>
        {lignes.length} modèle{lignes.length > 1 ? 's' : ''} ont une fiche sur le site : note sur 10 tirée de la fiche officielle, radar
        face aux rivaux et limites. Le site n’a pas essayé ces robots.
      </p>
      <div className="tbl-wrap">
        <div className="tbl-scroll">
          <table className="tbl tbl--fit">
            <thead>
              <tr>
                <th scope="col">Modèle</th>
                <th scope="col">Note</th>
                <th scope="col">Prix public</th>
                <th scope="col">Surface</th>
                <th scope="col">Guidage</th>
              </tr>
            </thead>
            <tbody>
              {lignes.map(({ r, href }) => {
                const n = noteObjective(r)
                return (
                  <tr key={r.id}>
                    <th scope="row">
                      <Link href={href} className="lnk">
                        {r.modele}
                      </Link>
                    </th>
                    <td>{n.note !== null ? `${noteFr(n.note)}/10${n.confiance < 100 ? ' (provisoire)' : ''}` : '—'}</td>
                    <td>{r.prix_eur ? `${nf.format(r.prix_eur)}\u00a0€` : '—'}</td>
                    <td>{r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : '—'}</td>
                    <td>{r.guidage ? texteGuidage(r.guidage) : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <p>
        <small>{sourcePrix(lignes.map((x) => x.r))}</small>
      </p>
    </section>
  )
}
