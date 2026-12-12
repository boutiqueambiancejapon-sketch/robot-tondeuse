/**
 * ProductCTA — encart produit affilié dans le corps d'un article.
 * Usage MDX :
 *   <ProductCTA name="Produit X" price="999 €" url="https://..." badge="Recommandé" hook="Description courte." />
 * Server Component.
 */

import { getProductImageByName } from '@/lib/products'
import { BoutonAlerteCarte, robotDuNom } from '@/components/alertes/AlerteQrt'
import { ProductPick } from './ProductPick'

export type ProductCTAProps = {
  name: string
  price: string
  url: string
  image?: string
  badge?: string
  hook?: string
  /** Robots dont la fenêtre d'alerte prix est sur la page (compile-article) : bouton « Alerte prix » si celui-ci en est. */
  alertes?: string[]
}

export function ProductCTA({ name, price, url, image, badge, hook, alertes }: ProductCTAProps) {
  // Photo passée par l'article, sinon celle de la fiche du robot (catalogue Fnac).
  const photo = image || getProductImageByName(name)
  const id = alertes?.length ? robotDuNom(name) : null
  const alerte = id && alertes?.includes(id) ? <BoutonAlerteCarte id={id} /> : null
  return <ProductPick name={name} price={price} url={url} image={photo} badge={badge} hook={hook} alerte={alerte} />
}
