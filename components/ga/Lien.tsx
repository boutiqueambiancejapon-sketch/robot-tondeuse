/** Bouton Amazon du gabarit A : toujours par /go/ (lib/go.ts) avec l'étiquette du site, rel sponsored. */
import { toGo } from '@/lib/go'
import { addAffiliateTag } from '@/lib/utils/affiliate'

export const lienAmazon = (asin: string) => toGo(addAffiliateTag(`https://www.amazon.fr/dp/${asin}`))

export function BoutonAmazon({ asin, texte = 'Voir le prix sur Amazon', classe = 'btn' }: { asin: string; texte?: string; classe?: string }) {
  return (
    <a className={classe} href={lienAmazon(asin)} rel="sponsored nofollow noopener" target="_blank">
      {texte}
    </a>
  )
}
