/**
 * AccessoiresNavimow — pièces de la boutique officielle Navimow compatibles avec le robot de la fiche (lib/accessoires-navimow.ts).
 * Rien n'est affiché sans pièce compatible en stock. Server Component, liens par /go/ (lien partenaire Awin).
 */
import { accessoiresNavimow } from '@/lib/accessoires-navimow'
import { dateCourte, euros } from '@/lib/gabarits'

export function AccessoiresNavimow({ modele, nom }: { modele: string; nom: string }) {
  const pieces = accessoiresNavimow(modele)
  if (!pieces.length) return null
  return (
    <section className="art-sec" aria-labelledby="pieces-navimow">
      <h2 id="pieces-navimow" className="h-md">
        Pièces Navimow pour le {nom}
      </h2>
      <p>Batteries, disques et câbles vendus par la boutique officielle Navimow, dont le titre nomme ce modèle ou sa série.</p>
      <div className="g-offres" data-place="avis-base-pieces">
        {pieces.map((p, i) => (
          <div className="g-offre" key={p.url}>
            <div className="g-offre__t">
              <b>{p.nom}</b>
              <small>{`${euros(p.prix)} chez Navimow · relevé le ${dateCourte(p.date)}`}</small>
            </div>
            <a className="btn g-btn btn--ivory" href={p.url} rel="sponsored nofollow noopener" target="_blank" data-place={`avis-base-pieces-${i + 1}`}>
              Voir la pièce
            </a>
          </div>
        ))}
        <p className="g-note">Liens partenaires : le site touche une commission, le prix reste le même pour vous.</p>
      </div>
    </section>
  )
}
