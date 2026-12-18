import { etatAmazon } from '@/lib/amazon-etat'
import { formatDate, formatPrix } from '@/lib/offres-format'

/**
 * Prix Amazon d'une fiche produit (carrousels, accueil) : celui du dernier relevé, avec sa date, jamais le prix écrit
 * dans la fiche YAML. Rien sans relevé du jour ; « Hors stock sur Amazon » après 7 relevés sans offre.
 */
export function PrixAmazonDate({ url, nom }: { url: string | undefined; nom: string }) {
  const a = etatAmazon(url, nom)
  if (a.horsStock) return <p className="dated" data-etat="hors-stock">Hors stock sur Amazon</p>
  if (!a.prix || !a.date) return null
  return (
    <>
      <p className="price num">{formatPrix(a.prix)}</p>
      <p className="dated">Prix Amazon relevé le {formatDate(a.date)}</p>
    </>
  )
}
