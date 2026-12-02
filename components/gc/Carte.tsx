/** Carte du classement du gabarit C (maquette C) : rang, nom, note, pour qui, deux chiffres publiés, prix Amazon daté. */
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { euros, noteFr } from '@/lib/ga/format'
import { tagsC } from '@/lib/gc/fiche'

export function CarteC({ x, rang }: { x: ProduitA; rang?: string }) {
  return (
    <Link className="card" href={x.href}>
      <span className="rk">{rang ?? (x.rang ? `N° ${x.rang}` : 'Sans note')}</span>
      <b>{x.nom}</b>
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
      <span className="px">{x.p.prix_eur ? euros(x.p.prix_eur) : 'prix sur Amazon'}</span>
    </Link>
  )
}
