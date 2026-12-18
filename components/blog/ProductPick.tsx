import type { ReactNode } from 'react'
import Image from 'next/image'
import { AffiliateLink } from '@/components/ui/AffiliateLink'
import { amazonHref } from '@/lib/utils/affiliate'
import { offresRelevees } from '@/lib/offres-releves'
import { PriceRows } from './PriceRows'
import { NoteLigne } from './NoteLigne'
import { etatAmazon } from '@/lib/amazon-etat'
import { formatDate, formatPrix } from '@/lib/offres-format'

/** Mention obligatoire tant que le prix n'a pas de date de relevé. */
export const MENTION_PRIX = 'Prix indicatif, à vérifier chez le marchand · lien partenaire'
/** Mention d'un prix Amazon du relevé de la veille au soir. */
export const mentionAmazon = (date: string) => `Prix Amazon relevé le ${formatDate(date)}, à vérifier chez le marchand · lien partenaire`

type Props = {
  name: string
  /** Ignoré depuis le 18/12/2026 : le prix affiché vient du dernier relevé Amazon daté (lib/amazon-etat.ts). */
  price?: string
  url: string
  image?: string
  badge?: string
  hook?: string
  /** Bouton « Alerte prix » (classements et guides de Quel Robot Tondeuse), sous le prix. */
  alerte?: ReactNode
}

/** Encart produit d'un article : photo, nom, prix indicatif et bouton marchand. Sans état, utilisable partout. */
export function ProductPick({ name, url, image, badge, hook, alerte }: Props) {
  // Si le même robot est aussi dans un flux Cdiscount ou Fnac, un bouton par vendeur, avec le prix relevé.
  const autres = offresRelevees(name)
  const amazon = etatAmazon(url, name)
  return (
    <aside className={image ? 'card buy' : 'card buy buy--plain'} aria-label={name} data-place="encart-produit" data-robot={name}>
      {image ? (
        <span className="buy-img">
          <Image src={image} alt={name} width={160} height={160} />
        </span>
      ) : null}
      <div className="buy-b">
        {badge ? <span className="tag">{badge}</span> : null}
        <p className="buy-name">{name}</p>
        <NoteLigne nom={name} />
        {hook ? <p className="small muted">{hook}</p> : null}
      </div>
      {autres.length > 0 ? (
        <div className="buy-prices">
          <PriceRows name={name} amazonUrl={url} />
          <p className="dated">{MENTION_PRIX}</p>
          {alerte}
        </div>
      ) : (
        <>
          <div className="buy-row">
            {amazon.prix ? <p className="price num">{formatPrix(amazon.prix)}</p> : null}
            {amazon.horsStock ? (
              <span className="btn btn--off" aria-disabled="true" data-etat="hors-stock">
                Hors stock sur Amazon
              </span>
            ) : (
              <AffiliateLink href={amazonHref(url, name)} className="btn">
                Voir l’offre
              </AffiliateLink>
            )}
          </div>
          <p className="dated">
            {amazon.horsStock ? 'Aucune offre Amazon depuis plusieurs relevés quotidiens' : amazon.prix && amazon.date ? mentionAmazon(amazon.date) : MENTION_PRIX}
          </p>
          {alerte}
        </>
      )}
    </aside>
  )
}
