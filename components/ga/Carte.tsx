/** Carte produit du gabarit A (collections, marques, classements) : photo Amazon, note, deux chiffres, prix daté. */
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { NoteA } from './Note'
import { PhotoA } from './Photo'
import { PrixA } from './Prix'

export function CarteA({ x, verdict }: { x: ProduitA; verdict?: React.ReactNode }) {
  return (
    <article className="carte">
      <Link href={x.href} className="carte-lien">
        <PhotoA src={x.p.image} nom={x.nom} marque={x.p.marque} />
        <span className="carte-txt">
          <b>{x.nom}</b>
          <span className="meta">{x.meta || 'caractéristiques peu publiées'}</span>
          <PrixA prix={x.p.prix_eur} date={x.p.prix_lu_le} court />
        </span>
        <NoteA note={x.note.note} />
      </Link>
      {verdict}
    </article>
  )
}

export function GrilleA({ items }: { items: ProduitA[] }) {
  return (
    <div className="grille">
      {items.map((x) => (
        <CarteA key={x.p.id} x={x} />
      ))}
    </div>
  )
}
