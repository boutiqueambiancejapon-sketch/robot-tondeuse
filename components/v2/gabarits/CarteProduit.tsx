/**
 * CarteProduit — carte d'une grille ou d'une liste d'alternatives : photo, nom, ligne courte, note, prix daté.
 * Un seul lien (vers la fiche du site) ; le bouton marchand vit sur la fiche. data-f : filtres de la collection.
 */
import Link from 'next/link'
import { dateCourte, euros } from '@/lib/gabarits'
import { MiniRadar } from './MiniRadar'
import { NoteSur10 } from './NoteSur10'
import { VignetteProduit } from './VignetteProduit'
import type { ProduitGabarit } from './types'

type Props = { produit: ProduitGabarit; filtres?: string[]; enPlus?: React.ReactNode; /** Hors du lien : bouton « Comparer »… */ pied?: React.ReactNode }

export function CarteProduit({ produit: p, filtres, enPlus, pied }: Props) {
  const prix = p.prix && p.prixDate ? p.prix : null
  const corps = (
    <>
      <div className="g-card__g">
        <VignetteProduit nom={p.nom} marque={p.marque} photo={p.photo} img={p.img} />
        {p.radar ? <MiniRadar axes={p.radar.axes} serie={p.radar.serie} total={p.radar.total} /> : null}
      </div>
      <div className="g-card__t">
        <h3>{p.nom}</h3>
        {p.meta ? <p className="g-meta">{p.meta}</p> : null}
        <div className="g-card__row">
          <NoteSur10 note={p.note} taille="s" />
          <span className="g-meta">
            {prix ? (
              <>
                <b>{euros(prix)}</b> <small>au {dateCourte(p.prixDate as string)}</small>
              </>
            ) : (
              'prix non publié'
            )}
          </span>
        </div>
        {enPlus}
      </div>
    </>
  )
  return (
    <article className="g-card" data-f={filtres?.join(' ')}>
      {p.href ? (
        <Link href={p.href} className="g-card__a">
          {corps}
        </Link>
      ) : (
        <div className="g-card__a">{corps}</div>
      )}
      {pied ? <div className="g-card__pied">{pied}</div> : null}
    </article>
  )
}
