/**
 * PrixRobot — prix d'un robot et bouton du même marchand (règle de lib/server/collection-robots.ts) :
 * relevé daté, sinon « prix du jour » Amazon, sinon « Hors stock » avec le prix public daté. Server Component.
 */
import { dateCourte, euros } from '@/lib/gabarits'
import type { Achat, PrixCarte } from '@/lib/collection-page'

export function PrixRobot({ achat, prix }: { achat: Achat | null; prix: PrixCarte | null }) {
  return (
    <p className="cr-prix">
      {achat ? (
        prix ? (
          <>
            <b>{euros(prix.montant)}</b>
            <small>
              {prix.source} le {dateCourte(prix.date)}
            </small>
          </>
        ) : (
          <small>prix du jour chez {achat.marchand}</small>
        )
      ) : (
        <>
          <b>Hors stock</b>
          <small>{prix ? `prix public ${euros(prix.montant)} au ${dateCourte(prix.date)}` : 'chez nos partenaires'}</small>
        </>
      )}
    </p>
  )
}

export function BoutonAchat({ achat, place, className = '' }: { achat: Achat | null; place: string; className?: string }) {
  if (!achat) return null
  return (
    <a className={`btn g-btn ${className}`.trim()} href={achat.url} rel="sponsored nofollow noopener" target="_blank" data-place={place}>
      {achat.marchand === 'Amazon' ? 'Voir sur Amazon' : `Voir chez ${achat.marchand}`}
    </a>
  )
}
