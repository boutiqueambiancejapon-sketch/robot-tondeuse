/**
 * Boutons des enseignes du gabarit C (Amazon, Fnac, Cdiscount), du moins cher au plus cher, chacun par /go/ (lien
 * partenaire, rel sponsored). Sous la liste : le meilleur prix et sa date de relevé, ou « pas en vente en ce moment ».
 */
import { dateFr, euros } from '@/lib/ga/format'
import type { Enseigne } from '@/lib/offres-niche'

export function phrasePrix(e: Enseigne[], horsVente?: boolean): string {
  const m = e.find((x) => x.prix !== null)
  if (m && m.date) return `Meilleur prix : ${euros(m.prix!)} chez ${m.marchand}, relevé le ${dateFr(m.date)}`
  return horsVente ? 'Pas en vente en ce moment' : 'Prix affiché chez le marchand'
}

export function EnseignesC({ e, horsVente, classe = 'ens' }: { e: Enseigne[]; horsVente?: boolean; classe?: string }) {
  return (
    <span className={classe}>
      {e.map((x) => (
        <a key={x.marchand} href={x.go} rel="sponsored nofollow noopener" target="_blank">
          {x.marchand}
          {x.prix !== null ? ` · ${euros(x.prix)}` : horsVente ? '' : ' · voir le prix'}
          {x.detail ? ` (${x.detail})` : ''}
        </a>
      ))}
      <small>
        {phrasePrix(e, horsVente)}
        {e.length ? ` · lien${e.length > 1 ? 's' : ''} partenaire${e.length > 1 ? 's' : ''}` : ''}
      </small>
    </span>
  )
}
