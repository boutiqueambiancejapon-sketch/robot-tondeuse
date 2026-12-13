/**
 * MarqueBase — page « Robot tondeuse <marque> : avis et gamme » (lib/marques-base.ts) : réponse d'abord, gamme chiffrée,
 * la marque face au reste de la base, un modèle par taille de jardin, où acheter, mauvais choix, rivaux, questions.
 * Server Component : tout se lit sans JavaScript. Aucun essai affirmé.
 */
import Link from 'next/link'
import { PageTitle } from '@/components/v2/PageTitle'
import { AuthorByline } from '@/components/ui/AuthorByline'
import { ArticleEnd } from '@/components/blog/ArticleEnd'
import { ToutSurMarqueQrt } from '@/components/marque/ToutSurMarqueQrt'
import { slugMarque } from '@/lib/marques-base'
import { Alternatives, type Alternative } from '@/components/v2/gabarits/Alternatives'
import { BoutonMarchand, type OffreGabarit } from '@/components/v2/gabarits/BoutonMarchand'
import { TableGamme, type LigneGamme } from './TableGamme'
import { CarteMarche } from '@/components/v2/gabarits/CarteMarche'
import type { PointMarche } from '@/lib/modele/carte-marche'
import { dateFr } from '@/lib/fiche-note'
import type { Ecart } from '@/lib/marques-base'
import type { Question } from '@/lib/marques-base-texte'
import { niche } from '@/niche.config'

export type DonneesMarque = {
  marque: string
  titre: string
  publie: string
  modifie: string
  reponse: string[]
  lignes: LigneGamme[]
  carte: { points: PointMarche[]; source: string }
  ecarts: Ecart[]
  tranches: { label: string; nombre: number; meilleur: { nom: string; href?: string; detail: string } | null; moinsCher: string | null }[]
  offres: { nom: string; offres: OffreGabarit[] }[]
  horsStock: string[]
  mauvais: string[]
  rivaux: Alternative[]
  rivauxDe: string | null
  sources: { site: string; lu_le: string }[]
  faq: Question[]
}

export function MarqueBase({ d }: { d: DonneesMarque }) {
  const author = { slug: niche.author.slug || 'auteur', name: niche.author.name || 'Auteur' }
  return (
    <main id="main-content" className="v2">
      <article className="wrap art">
        <PageTitle title={d.titre} pose="loupe" crumbs={[{ href: '/', label: 'Accueil' }, { href: '/marques', label: 'Marques' }, { label: d.marque }]} />
        <AuthorByline authorSlug={author.slug} authorName={author.name} publishedAt={d.publie} updatedAt={d.modifie} />
        {d.reponse.map((p) => (
          <p className="lede" key={p}>
            {p}
          </p>
        ))}

        <TableGamme marque={d.marque} lignes={d.lignes} />
        <CarteMarche
          points={d.carte.points}
          vedettes={`robots ${d.marque}`}
          autres="robots des autres marques"
          source={d.carte.source}
          titre={`${d.marque} sur la carte du marché`}
        />

        <section className="g-sec" aria-labelledby="face-marche">
          <h2 id="face-marche" className="g-h2">
            {d.marque} face aux autres marques
          </h2>
          <ul className="tldr-l">
            {d.ecarts.map((e) => (
              <li key={e.label}>
                {e.label} : <b>{e.marque}</b> chez {d.marque}, {e.autres} chez les autres marques.
              </li>
            ))}
          </ul>
          <p className="g-note">Médianes calculées sur les robots vendus de notre base, avec les seuls chiffres publiés par chaque marque.</p>
        </section>

        <section className="art-sec" aria-labelledby="quel-modele">
          <h2 id="quel-modele" className="h-md">
            Quel {d.marque} pour quelle taille de jardin ?
          </h2>
          <ul className="tldr-l">
            {d.tranches.map((t) => (
              <li key={t.label}>
                {t.label} ({t.nombre} modèle{t.nombre > 1 ? 's' : ''}) :{' '}
                {t.meilleur ? (
                  <>
                    le mieux noté est {t.meilleur.href ? <Link href={t.meilleur.href}>{t.meilleur.nom}</Link> : t.meilleur.nom} ({t.meilleur.detail})
                  </>
                ) : (
                  'aucun modèle noté'
                )}
                {t.moinsCher ? `, le moins cher ${t.moinsCher}` : ''}.
              </li>
            ))}
          </ul>
        </section>

        <section className="art-sec" aria-labelledby="ou-acheter">
          <h2 id="ou-acheter" className="h-md">
            Où acheter un robot {d.marque}
          </h2>
          {d.offres.length ? (
            <div className="g-offres" data-place="marque-base-offres">
              {d.offres.flatMap((o) =>
                o.offres.map((x, i) => (
                  <BoutonMarchand key={`${o.nom}-${x.marchand}`} offre={{ ...x, marchand: `${o.nom} · ${x.marchand}` }} principal={i === 0} place="marque-base-offres" />
                )),
              )}
              <p className="g-note">Liens partenaires : le site touche une commission, le prix reste le même pour vous.</p>
            </div>
          ) : null}
          {d.horsStock.length ? (
            <p className="g-hors">
              Hors stock chez nos marchands partenaires (Amazon, Cdiscount, Fnac) au {dateFr(d.modifie)} : {d.horsStock.join(', ')}.
            </p>
          ) : null}
        </section>

        {d.mauvais.length ? (
          <section className="art-sec" aria-labelledby="mauvais-choix">
            <h2 id="mauvais-choix" className="h-md">
              Pour qui {d.marque} est-il un mauvais choix ?
            </h2>
            <ul className="tldr-l">
              {d.mauvais.map((m) => (
                <li key={m}>Pour {m}.</li>
              ))}
            </ul>
          </section>
        ) : null}

        {d.rivauxDe ? <Alternatives items={d.rivaux} titre={`Face au mieux noté (${d.rivauxDe}) : les rivaux des autres marques`} id="rivaux" /> : null}

        <p className="g-note">
          Sources : {d.sources.map((s) => `${s.site} (lecture du ${dateFr(s.lu_le)})`).join(' ; ')}. Le site n’a essayé aucun robot {d.marque} : les chiffres
          sont ceux que la marque publie.
        </p>

        <ToutSurMarqueQrt marques={[d.marque]} actuel={`/${slugMarque(d.marque)}`} />
        <ArticleEnd faq={d.faq} related={[]} authorSlug={author.slug} authorName={author.name} />
      </article>
    </main>
  )
}
