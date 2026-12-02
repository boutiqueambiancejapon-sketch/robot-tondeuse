/**
 * Carte d'un modèle hors classement (lib/gc/autres.ts) : photo Amazon servie telle quelle, nom court de la fiche Amazon,
 * marque, format lu dans le titre, prix daté et bouton Amazon par /go/. Pas de note : aucune fiche officielle lue.
 * Sans crochet ni gestionnaire : utilisable dans une page serveur comme dans le filtre (AutresFiltre).
 */
import Image from 'next/image'
import type { AutreModele } from '@/lib/gc/autres'
import { dateFr, euros } from '@/lib/ga/format'

export function CarteAutreC({ x, go }: { x: AutreModele; go: string }) {
  const tags = [x.definition === 'Autre' ? null : x.definition, x.format, x.courteFocale ? 'Courte focale' : null].filter(Boolean) as string[]
  return (
    <article className="card am">
      <Image className="ph" src={x.image} alt={`Photo du ${x.nom} (Amazon)`} width={72} height={72} loading="lazy" unoptimized />
      <span className="am-t">
        <span className="pr">{x.marque}</span>
        <b>{x.nom}</b>
        <span className="tags">
          {tags.map((t) => (
            <i key={t}>{t}</i>
          ))}
          {x.versions > 1 && <i>{x.versions} versions</i>}
        </span>
      </span>
      <span className="ens">
        <a href={go} rel="sponsored nofollow noopener" target="_blank">
          Amazon{x.prix !== null ? ` · ${euros(x.prix)}` : ' · voir le prix'}
        </a>
        <small>{x.prix !== null ? `Prix relevé le ${dateFr(x.date)} · lien partenaire · sans note` : 'Lien partenaire · sans note'}</small>
      </span>
    </article>
  )
}
