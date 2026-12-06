/**
 * Modèles Amazon hors classement sous la grille d'un hub du gabarit C (champ `amazon` d'une page d'usage) : les plus
 * vendus d'abord, sans note, et un lien vers la page « autres » déjà filtrée (#format=portable…).
 */
import Link from 'next/link'
import { carteAutre } from '@/lib/gc/cartes'
import { autresHub } from '@/lib/gc/donnees'
import type { AmazonHubC, SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { Grille } from '../Boutique'

/** Au plus 12 cartes : la liste complète reste sur la page « autres ». */
const MAX = 12

export function AmazonHub({ c, f, a }: { c: SiteC; f: FichesSite; a: AmazonHubC }) {
  const autres = autresHub(f, a)
  if (!autres.length) return null
  return (
    <section className="sect">
      <h2>{a.titre}</h2>
      <p className="doux petit marge">
        {autres.length} modèle{autres.length > 1 ? 's' : ''} sans note sur Amazon.fr. {a.texte}
      </p>
      <Grille cartes={autres.slice(0, MAX).map((x) => carteAutre(f, x))} />
      {autres.length > MAX && (
        <p className="marge">
          <Link className="btn btn-ligne" href={`/${c.autres.slug}${a.ancre ? `#${a.ancre}` : ''}`}>
            {a.lien ?? `Voir les ${autres.length} modèles sur Amazon`}
          </Link>
        </p>
      )}
    </section>
  )
}
