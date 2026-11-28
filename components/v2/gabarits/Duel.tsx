/**
 * Duel — gabarit commun « A ou B : lequel choisir ? » (maquette validée le 28/11/2026, onglet Duel) : verdict chiffré,
 * radar à 2 tracés (couleur et motif), tableau des seules différences, une offre par produit. Server Component, sans JavaScript.
 */
import Link from 'next/link'
import { PageTitle } from '@/components/v2/PageTitle'
import type { DonneesDuel } from '@/lib/modele/duel'
import { BoutonMarchand } from './BoutonMarchand'
import { RadarSuperpose } from './RadarSuperpose'
import { TableauDifferences } from './TableauDifferences'

type Props = { d: DonneesDuel; titre: string; crumbs: { href?: string; label: string }[]; autres?: { href: string; label: string } }

export function Duel({ d, titre, crumbs, autres }: Props) {
  const [a, b] = [d.a, d.b]
  return (
    <main id="main-content" className="v2">
      <article className="wrap art">
        {d.exemple ? (
          <p className="g-note" role="note">
            Duel d&apos;exemple du site modèle : produits et chiffres fictifs, à remplacer.
          </p>
        ) : null}
        <PageTitle title={titre} crumbs={crumbs} />
        <p className="g-lead">
          {a.produit.nom} contre {b.produit.nom}, comparés sur leurs caractéristiques publiées, sans essai. {d.verdict[0] ?? ''}
        </p>
        {d.verdict.length > 1 ? (
          <div className="g-verdict">
            {d.verdict.slice(1).map((v) => (
              <p key={v}>{v}</p>
            ))}
          </div>
        ) : null}

        <section className="g-sec" aria-labelledby="cote">
          <h2 id="cote" className="g-h2">
            Côte à côte
          </h2>
          <RadarSuperpose axes={d.axes} series={d.series} total={d.total} />
        </section>

        <section className="g-sec" aria-labelledby="diff">
          <h2 id="diff" className="g-h2">
            Ce qui les sépare
          </h2>
          <TableauDifferences noms={[a.produit.nom, b.produit.nom]} lignes={d.diff} />
        </section>

        <section className="g-sec" aria-labelledby="offres">
          <h2 id="offres" className="g-h2">
            Voir les prix
          </h2>
          <div className="g-offres">
            {[a, b].map((x, i) =>
              x.offre ? <BoutonMarchand key={x.produit.id} offre={{ ...x.offre, marchand: `${x.produit.nom}, chez ${x.offre.marchand}` }} principal={i === 0} place={`duel-${i + 1}`} /> : null,
            )}
            <p className="g-note">Liens partenaires : le site touche une commission, le prix reste le même pour vous.</p>
          </div>
          {autres ? (
            <p className="g-meta g-duel__plus">
              <Link href={autres.href}>{autres.label}</Link>
            </p>
          ) : null}
        </section>
      </article>
    </main>
  )
}
