/**
 * Duels d'une fiche du gabarit C (maillage avis → duels, 06/12/2026) : chaque duel servi où figure le modèle, avec
 * l'adversaire, sa note et l'écart de lumière. Rien si le modèle n'est dans aucun duel.
 */
import Link from 'next/link'
import { noteFr, type ProduitA } from '@/lib/ga/donnees'
import { adresseDuel, duelsServis, el } from '@/lib/gc/duels'
import type { SiteC } from '@/lib/gc/types'
import { profilC } from '@/lib/gc/profil'
import type { FichesSite } from '@/niches/types'

export function FicheDuels({ c, f, x }: { c: SiteC; f: FichesSite; x: ProduitA }) {
  const duels = duelsServis(c, f).filter((s) => s.a.p.id === x.p.id || s.b.p.id === x.p.id)
  if (!duels.length) return null
  return (
    <section className="sect">
      <h2>Face à quels modèles le comparer&nbsp;?</h2>
      <ul className="g-liste">
        {duels.map((s) => {
          const y = s.a.p.id === x.p.id ? s.b : s.a
          return (
            <li key={adresseDuel(s.d)}>
              <Link href={adresseDuel(s.d)}>
                <b>
                  {s.a.nom} ou {s.b.nom}&nbsp;?
                </b>
                <span>{el(`Le ${y.nom} est noté ${noteFr(y.note.note as number)}/10 contre ${noteFr(x.note.note as number)}/10 pour le ${x.nom}, avec ${profilC().court(y.p)} contre ${profilC().court(x.p)}. Le duel compare les deux fiches ligne à ligne, avec le prix du jour.`)}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
