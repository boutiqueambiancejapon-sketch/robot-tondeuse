/**
 * Carte d'un accessoire (catégorie « accessoires » du moteur) : photo et prix Amazon du relevé de moins de 24 h,
 * mesures lues dans le titre du vendeur, produits du site qui y entrent. Bouton par /go/ (lien partenaire).
 */
import Image from 'next/image'
import Link from 'next/link'
import { goAmazon } from '@/lib/gc/enseignes'
import type { ArticleAffiche } from '@/lib/accessoires/calcul'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
export const eurosAcc = (n: number) => `${new Intl.NumberFormat('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n)} €`
export const dateFr = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })

export function mesuresTxt(a: ArticleAffiche): string | null {
  const m = [a.dimensions ? `${nf.format(a.dimensions.a)} × ${nf.format(a.dimensions.b)} × ${nf.format(a.dimensions.c)} cm` : null, a.charge ? `charge annoncée ${nf.format(a.charge)} kg` : null].filter(Boolean)
  return m.length ? m.join(' · ') : null
}

export function CarteAccessoire({ a, jour, libelle }: { a: ArticleAffiche; jour: string | null; libelle: string }) {
  const mes = mesuresTxt(a)
  const compat = a.compatibles.slice(0, 4)
  return (
    <li className="acc-carte">
      {a.image ? <Image src={a.image} alt={`${a.nom}, photo Amazon`} width={300} height={300} loading="lazy" unoptimized /> : <span className="acc-sans-photo" aria-hidden="true">{a.marque.slice(0, 1) || '?'}</span>}
      <div className="acc-corps">
        <h3>{a.nom}</h3>
        <p className="acc-doux">{a.marque ? `Marque : ${a.marque}` : 'Marque non indiquée'}{mes ? ` · ${mes}` : ' · mesures non indiquées dans le titre'}</p>
        {compat.length > 0 && (
          <p className="acc-compat">
            {libelle} : {compat.map((p, i) => (
              <span key={p.id}>{i ? ', ' : ''}<Link href={p.href}>{p.nom}</Link></span>
            ))}
            {a.compatibles.length > compat.length ? ` et ${a.compatibles.length - compat.length} autre${a.compatibles.length - compat.length > 1 ? 's' : ''}` : ''}
          </p>
        )}
        <p className="acc-prix">{a.prix !== null && jour ? <><strong>{eurosAcc(a.prix)}</strong> sur Amazon, prix relevé le {dateFr(jour)}</> : 'Prix à lire sur Amazon (relevé de nuit absent ou de plus de 24 h)'}</p>
        <a className="acc-btn" href={goAmazon(a.asin)} rel="sponsored nofollow noopener" target="_blank">Voir sur Amazon</a>
      </div>
    </li>
  )
}
