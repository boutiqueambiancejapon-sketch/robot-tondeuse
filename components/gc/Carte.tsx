/**
 * Carte du classement du gabarit C (maquette C) : rang, nom, note, pour qui, deux chiffres publiés, meilleur prix daté
 * et boutons de chaque enseigne. Le nom porte le lien de la fiche, étiré sur toute la carte ; les boutons passent au-dessus.
 */
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { euros, noteFr } from '@/lib/ga/format'
import { tagsC } from '@/lib/gc/fiche'
import { enseignes, meilleurPrix } from '@/lib/gc/enseignes'
import { EnseignesC } from './Enseignes'

export function CarteC({ x, rang }: { x: ProduitA; rang?: string }) {
  const m = meilleurPrix(x.p)
  return (
    <article className="card">
      <span className="rk">{rang ?? (x.rang ? `N° ${x.rang}` : 'Sans note')}</span>
      <b>
        <Link className="lien" href={x.href}>
          {x.nom}
        </Link>
      </b>
      {x.note.note === null ? (
        <span className="nt sans" title="Trop peu de caractéristiques publiées pour noter">
          —<small>/10</small>
        </span>
      ) : (
        <span className="nt">
          {noteFr(x.note.note)}
          <small>/10</small>
        </span>
      )}
      {x.p.pourQui && <span className="pr">{x.p.pourQui}</span>}
      <span className="tags">
        {tagsC(x).map((t) => (
          <i key={t}>{t}</i>
        ))}
      </span>
      <span className="px">{m ? euros(m.prix!) : x.p.horsVente ? 'pas en vente en ce moment' : 'prix chez le marchand'}</span>
      <EnseignesC e={enseignes(x.p)} horsVente={x.p.horsVente} />
    </article>
  )
}
