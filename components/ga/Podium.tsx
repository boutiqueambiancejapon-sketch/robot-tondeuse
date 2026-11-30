/** Podium du gabarit A (accueil, classements) : 3 premiers notés, rang, note, deux chiffres et prix daté. */
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import { NoteA } from './Note'

export function PodiumA({ items }: { items: ProduitA[] }) {
  return (
    <div className="podium">
      {items.slice(0, 3).map((x, i) => (
        <Link key={x.p.id} className={`pc${i === 0 ? ' first' : ''}`} href={x.href}>
          <span className="rank">{i + 1}</span>
          <b>{x.nom}</b>
          <NoteA note={x.note.note} />
          <span className="meta">{[x.meta, x.p.prix_eur ? euros(x.p.prix_eur) : null].filter(Boolean).join(' · ')}</span>
        </Link>
      ))}
    </div>
  )
}
