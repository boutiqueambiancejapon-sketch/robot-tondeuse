/** Ligne courte d'un modèle (photo, nom, motif, prix du jour) : alternatives de la fiche et paliers de budget. */
import Image from 'next/image'
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import { photos } from '@/lib/gc/cartes'
import { prixV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'

export function Mini({ f, y, motif }: { f: FichesSite; y: ProduitA; motif: string }) {
  const img = photos(y)[0]
  const pr = prixV2(f, y.p)
  return (
    <Link className="mini" href={y.href}>
      {img ? <Image src={img.src} alt="" width={72} height={54} unoptimized /> : <span />}
      <div>
        <b>{y.nom}</b>
        <span>{motif}</span>
      </div>
      <span className="p">{pr !== null ? euros(pr) : '—'}</span>
    </Link>
  )
}
