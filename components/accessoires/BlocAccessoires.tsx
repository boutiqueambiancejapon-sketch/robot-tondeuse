/**
 * Bloc des fiches produit (« Abris compatibles », « Support conseillé selon le poids ») : seulement vers un hub
 * d'accessoires ouvert à Google ; les 3 articles les plus vendus qui conviennent à ce modèle, sinon le lien seul.
 */
import Link from 'next/link'
import { accessoiresDuProduit } from '@/lib/accessoires/pages'
import { mesuresTxt } from './CarteAccessoire'

export function BlocAccessoires({ id }: { id: string }) {
  const blocs = accessoiresDuProduit(id)
  if (!blocs.length) return null
  return (
    <>
      {blocs.map((b) => (
        <section key={b.r.id} className="acc-bloc">
          <h2>{b.r.surFiche.titre}</h2>
          {b.compatibles.length ? (
            <>
              <p>{b.compatibles.length > 1 ? `${b.compatibles.length} modèles relevés sur Amazon conviennent` : '1 modèle relevé sur Amazon convient'} d’après les mesures publiées. Les plus vendus :</p>
              <ul className="puces">{b.compatibles.slice(0, 3).map((a) => <li key={a.asin}>{a.nom}{mesuresTxt(a) ? ` (${mesuresTxt(a)})` : ''}</li>)}</ul>
            </>
          ) : (
            <p>{b.mesure ? 'Aucun modèle de notre relevé n’annonce des mesures suffisantes pour celui-ci : comparez les cotes vous-même.' : `Le fabricant ne publie pas les mesures utiles de ce modèle : comparez les cotes de chaque modèle avec la notice.`}</p>
          )}
          <p><Link href={b.href}>{b.r.surFiche.lien}</Link></p>
        </section>
      ))}
    </>
  )
}
