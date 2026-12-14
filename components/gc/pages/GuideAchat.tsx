/**
 * Achat poussé par un guide du gabarit C : carte dans la colonne collante (ordinateur) et barre collante en bas
 * (iPhone), même bouton marchand que la fiche (lien /go/, rel sponsored). Produit : lib/gc/guides.ts produitPousse.
 */
import { mentionLiens } from '@/lib/gc/profil'
import Image from 'next/image'
import Link from 'next/link'
import { euros, noteFr, type ProduitA } from '@/lib/ga/donnees'
import { photos } from '@/lib/gc/cartes'
import { chez, voir, type OffreV2 } from '@/lib/gc/v2'
import { fx } from '@/lib/i18n/langue'

type Props = { x: ProduitA; offre: OffreV2 }

const Bouton = ({ offre, texte }: { offre: OffreV2; texte?: string }) => (
  <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={offre.go}>
    {texte ?? voir(offre.marchand)}
  </a>
)

export function CarteAchatGuide({ x, offre }: Props) {
  const img = photos(x)[0]
  return (
    <div className="g-achat">
      {x.rang && <p className="g-eti">{x.rang === 1 ? 'N°1 du classement' : `${x.rang}e du classement`}</p>}
      <Link className="g-achat-produit" href={x.href}>
        {img ? <Image src={img.src} alt="" width={72} height={54} unoptimized /> : null}
        <span>
          <b>{x.nom}</b>
          {x.note.note !== null && <span>{noteFr(x.note.note)}/10 au barème</span>}
        </span>
      </Link>
      <p className="g-achat-prix">
        <strong>{euros(offre.prix as number)}</strong> {chez(offre.marchand)}
      </p>
      <Bouton offre={offre} />
      <p className="part">{mentionLiens([offre.marchand])}</p>
    </div>
  )
}

export function BarreAchatGuide({ x, offre }: Props) {
  return (
    <div className="collante visible g-collante">
      <div className="wrap">
        <div className="t">
          <b>{x.nom}</b>
          <span>
            {euros(offre.prix as number)} {chez(offre.marchand)}
          </span>
        </div>
        <Bouton offre={offre} texte={fx('Voir l’offre', 'Bekijk het aanbod')} />
      </div>
    </div>
  )
}
