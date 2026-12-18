import Image from 'next/image'
import type { ProduitCite } from '@/lib/produits-cites'
import { etatAmazon } from '@/lib/amazon-etat'
import { offresRelevees } from '@/lib/offres-releves'
import { formatDate, formatPrix } from '@/lib/offres-format'
import { amazonHref } from '@/lib/utils/affiliate'
import { NoteLigne } from './NoteLigne'
import { etiquetteCarte } from '@/lib/notes-fiches'
import type { TocItem } from '@/lib/toc'

// Colonne de droite des articles sur ordinateur (propriétaire, 29/11/2026 : « t'as vu la gueule de tes pages ordi ? ») :
// le robot recommandé (le même que la carte « Notre choix »), son meilleur prix daté, le bouton marchand, puis le sommaire.
// Collée en haut de l'écran pendant la lecture ; masquée sous 1100 px (le mobile garde la carte et la barre du bas).
export function ArticleSide({ produit, toc }: { produit?: ProduitCite; toc: TocItem[] }) {
  if (!produit && toc.length < 2) return null
  let card = null
  if (produit) {
    const autres = offresRelevees(produit.name)
    const amazon = etatAmazon(produit.url, produit.name)
    const amazonBas = amazon.prix ?? undefined
    const meilleur = autres.find((o) => o.prix !== undefined && (amazonBas === undefined || o.prix < amazonBas))
    const url = meilleur?.url ?? amazonHref(produit.url, produit.name)
    const prix = meilleur?.prix ?? amazonBas
    const date = meilleur ? meilleur.date : amazon.date
    const horsStock = !meilleur && amazon.horsStock
    card = (
      <div className="side-pick" data-cta="choix-cote" data-place="colonne" data-robot={produit.name}>
        <p className="choix-k">{etiquetteCarte(produit.name)}</p>
        {produit.image ? <Image src={produit.image} alt={produit.name} width={200} height={200} className="side-img" /> : null}
        <p className="side-n">{produit.name}</p>
        <NoteLigne nom={produit.name} />
        {prix !== undefined ? <p className="side-p">{formatPrix(prix)}<span>{`${meilleur ? ` chez ${meilleur.marchand}` : ' chez Amazon'}${date ? `, le ${formatDate(date)}` : ''}`}</span></p> : null}
        {horsStock ? (
          <span className="btn btn--off btn--full" aria-disabled="true" data-etat="hors-stock">Hors stock sur Amazon</span>
        ) : (
          <a className="btn btn--lime btn--full" href={url} rel="sponsored nofollow noopener" target="_blank">{meilleur ? `Voir chez ${meilleur.marchand}` : 'Voir le prix chez Amazon'}</a>
        )}
        <p className="choix-f">Lien partenaire : commission sans changer votre prix.</p>
      </div>
    )
  }
  return (
    <aside className="art-side" aria-label="Notre choix et sommaire">
      <div className="art-side-in">
        {card}
        {toc.length > 1 ? (
          <nav className="side-toc" aria-label="Sommaire de l'article">
            <p className="side-toc-k">Dans cet article</p>
            {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
          </nav>
        ) : null}
      </div>
    </aside>
  )
}
