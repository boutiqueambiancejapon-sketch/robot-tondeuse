import type { ProduitCite } from '@/lib/produits-cites'
import { offresRelevees } from '@/lib/offres-releves'
import { formatDate, formatPrix } from '@/lib/offres-format'
import { amazonHref } from '@/lib/utils/affiliate'
import { etatAmazon } from '@/lib/amazon-etat'

/** Tableau « Où l'acheter ? » : chaque modèle de l'article (robot, tracteur ou robot de piscine), son prix chez Amazon, Cdiscount et Fnac. */
export function PrixCompares({ produits }: { produits: ProduitCite[] }) {
  const lignes = produits.slice(0, 8).map((p) => ({ p, autres: offresRelevees(p.name), amazon: etatAmazon(p.url, p.name) }))
  if (lignes.length < 2 && !lignes.some((l) => l.autres.length)) return null
  const date = lignes.flatMap((l) => l.autres).find((o) => o.date)?.date
  const dateAmazon = lignes.find((l) => l.amazon.date)?.amazon.date
  const cell = (l: (typeof lignes)[number], m: 'Cdiscount' | 'Fnac') => {
    const o = l.autres.find((x) => x.marchand === m)
    const bas = Math.min(...l.autres.map((x) => x.prix ?? Infinity))
    return o?.prix ? (
      <td className={o.prix === bas ? 'best' : undefined}>
        <a href={o.url} rel="sponsored nofollow noopener" target="_blank">{formatPrix(o.prix)}</a>
      </td>
    ) : (
      <td className="muted">—</td>
    )
  }
  return (
    <section className="prix-cmp" aria-labelledby="prix-cmp-t">
      <h2 id="prix-cmp-t" className="h-md">Où acheter ces modèles au meilleur prix ?</h2>
      <div className="tbl-wrap">
        <div className="tbl-scroll">
          <table className="tbl">
            <thead>
              <tr><th>Modèle</th><th>Amazon</th><th>Cdiscount</th><th>Fnac</th></tr>
            </thead>
            <tbody>
              {lignes.map((l) => (
                <tr key={l.p.name}>
                  <td>{l.p.name}</td>
                  {l.amazon.horsStock ? (
                    <td className="muted">Hors stock</td>
                  ) : (
                    <td><a href={amazonHref(l.p.url, l.p.name)} rel="sponsored nofollow noopener" target="_blank">{l.amazon.prix ? formatPrix(l.amazon.prix) : 'Voir'}</a></td>
                  )}
                  {cell(l, 'Cdiscount')}
                  {cell(l, 'Fnac')}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="dated">
        {date ? `Prix Cdiscount et Fnac relevés le ${formatDate(date)}, en vert le moins cher. ` : ''}
        {dateAmazon ? `Prix Amazon relevés le ${formatDate(dateAmazon)}. ` : ''}Vérifiez le prix chez le marchand · liens partenaires.
      </p>
    </section>
  )
}
