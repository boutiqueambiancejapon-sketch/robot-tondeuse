import { amazonHref } from '@/lib/utils/affiliate'
import { offresRelevees } from '@/lib/offres-releves'
import { formatDate, formatPrix } from '@/lib/offres-format'
import { etatAmazon } from '@/lib/amazon-etat'

type Props = { name: string; amazonUrl: string }

type Ligne = { marchand: string; url: string | null; prix: string; note: string; montant?: number }

/**
 * Lignes de prix d'un robot : Amazon puis Cdiscount, Fnac et Navimow quand le robot est dans leurs flux. Chaque prix
 * vient d'un relevé daté (Amazon : lib/amazon-etat.ts, jamais le prix écrit dans l'article). Le plus bas est en vert.
 * Amazon sans offre depuis 7 relevés : ligne « Hors stock », sans lien.
 */
export function PriceRows({ name, amazonUrl }: Props) {
  const autres = offresRelevees(name)
  const amazon = etatAmazon(amazonUrl, name)
  const ligneAmazon: Ligne = amazon.horsStock
    ? { marchand: 'Amazon', url: null, prix: 'Hors stock', note: '' }
    : {
        marchand: 'Amazon',
        url: amazonHref(amazonUrl, name),
        prix: amazon.prix ? formatPrix(amazon.prix) : 'Voir le prix',
        note: amazon.prix && amazon.date ? `relevé le ${formatDate(amazon.date)}` : '',
        montant: amazon.prix ?? undefined,
      }
  const rows: Ligne[] = [
    ligneAmazon,
    ...autres.map((o) => ({
      marchand: o.marchand,
      url: o.url,
      prix: o.prix ? formatPrix(o.prix) : 'Voir le prix',
      note: o.date ? `relevé le ${formatDate(o.date)}` : '',
      montant: o.prix,
    })),
  ]
  const bas = Math.min(...rows.map((r) => r.montant ?? Infinity))
  return (
    <ul className="prices" aria-label={`Prix de ${name}`} data-place="lignes-prix" data-robot={name}>
      {rows.map((r) => {
        const corps = (
          <>
            <span className="m">
              {r.marchand}
              {r.note ? <small>{r.note}</small> : null}
            </span>
            <b className="num">{r.prix}</b>
            {r.url ? <span className="go" aria-hidden="true">Voir</span> : null}
          </>
        )
        return (
          <li key={r.marchand} className={r.montant !== undefined && r.montant === bas ? 'best' : undefined}>
            {r.url ? (
              <a href={r.url} rel="sponsored nofollow noopener" target="_blank">
                {corps}
              </a>
            ) : (
              <span className="off" data-etat="hors-stock">
                {corps}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
