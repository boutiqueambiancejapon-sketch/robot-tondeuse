/**
 * Carrousel de cartes compactes du gabarit C (propriétaire, 13/12/2026 : « jamais une colonne de cartes pleine
 * largeur » sur l'accueil). Défilement horizontal natif (scroll-snap), sans script : chaque carte = photo, marque,
 * modèle, chiffres clés, meilleur prix daté et son enseigne, lien vers la fiche. Tout est dans le HTML (lu par Google).
 * Bouton marchand (propriétaire, 14/12/2026) : « Voir chez <le moins cher> » par /go/ (rel sponsored), au-dessus du lien
 * étiré du nom (z-index) : un clic sur le bouton va chez le marchand, un clic ailleurs sur la carte ouvre la fiche.
 */
import Image from 'next/image'
import Link from 'next/link'
import { euros } from '@/lib/ga/format'
import { avecPrix, chez, releveTxt, voir } from '@/lib/gc/v2'
import { insecables } from '@/lib/gc/insecables'
import { fx } from '@/lib/i18n/langue'
import type { CarteDonnees } from './Carte'

export function Carrousel({ cartes, titre }: { cartes: CarteDonnees[]; titre: string }) {
  return (
    <ul className="carrousel" aria-label={titre}>
      {cartes.map((d) => {
        const b = avecPrix(d.offres)[0]
        const go = b ?? d.offres.find((o) => o.go)
        return (
          <li key={d.id} className="cc">
            {d.image ? (
              <span className="cc-photo">
                <Image src={d.image.src} alt={d.image.credit ? d.nom : `${d.nom}, ${fx('photo', 'foto')} ${d.image.source}`} width={240} height={180} loading="lazy" unoptimized />
              </span>
            ) : null}
            <span className="cc-marque">{d.marque}</span>
            <h3 className="cc-nom">{d.href ? <Link href={d.href}>{insecables(d.modele)}</Link> : insecables(d.modele)}</h3>
            <p className="cc-specs">{insecables(d.specs)}</p>
            {b ? (
              <p className="cc-prix">
                <b>{euros(b.prix as number)}</b>
                <span>
                  {chez(b.marchand)}, {releveTxt(b)}
                </span>
              </p>
            ) : null}
            {go?.go ? (
              <a className="btn btn-achat cc-btn" rel="sponsored nofollow noopener" target="_blank" href={go.go}>
                {voir(go.marchand)}
              </a>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
