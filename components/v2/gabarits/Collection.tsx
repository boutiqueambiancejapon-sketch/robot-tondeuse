/**
 * Collection — gabarit commun « Quel … pour … ? » (maquette validée le 28/11/2026, onglet Collection) : question en H1,
 * phrase d'ouverture chiffrée, résumé chiffré, l'essentiel, filtres avec leur nombre, cartes notées avec mini-radar
 * et bouton « Comparer », tiroir Comparer (2 à 4 produits). Server Component ; seuls filtres et tiroir sont en JavaScript.
 */
import { PageTitle } from '@/components/v2/PageTitle'
import { euros } from '@/lib/gabarits'
import type { DonneesCollection } from '@/lib/modele/collection'
import { BoutonComparer } from './ComparerClient'
import { CarteProduit } from './CarteProduit'
import { Essentiel } from './Essentiel'
import { Facettes } from './Facettes'
import { ResumeChiffre } from './ResumeChiffre'
import { TiroirComparer } from './TiroirComparer'

type Props = { d: DonneesCollection; titre: string; libelle: string; crumbs: { href?: string; label: string }[] }

export function Collection({ d, titre, libelle, crumbs }: Props) {
  const { resume } = d
  return (
    <main id="main-content" className="v2">
      <article className="wrap art">
        {d.exemple ? (
          <p className="g-note" role="note">
            Collection d&apos;exemple du site modèle : produits et chiffres fictifs, à remplacer.
          </p>
        ) : null}
        <PageTitle title={titre} crumbs={crumbs} />
        <p className="g-lead">
          {resume.modeles} {libelle} répondent au critère « {d.def.label.toLowerCase()} »
          {resume.prixMedian !== null ? `, pour un prix médian de ${euros(resume.prixMedian)}` : ''}. Ils sont notés sur 10 à partir
          des caractéristiques publiées par les marques, sans essai.
        </p>
        <ResumeChiffre resume={resume} />
        <Essentiel lignes={d.essentiel} />

        <section className="g-sec" aria-labelledby="modeles">
          <h2 id="modeles" className="g-h2">
            Les {resume.modeles} modèles, du mieux noté au moins bien noté
          </h2>
          {d.facettes.length ? <Facettes facettes={d.facettes} total={resume.modeles} cible="grille" /> : null}
          <div className="g-cards" id="grille">
            {d.cartes.map(({ produit, filtres }) => (
              <CarteProduit key={produit.id} produit={produit} filtres={filtres} pied={<BoutonComparer id={produit.id} nom={produit.nom} />} />
            ))}
          </div>
        </section>

        <section className="g-sec" aria-label="Comparer des modèles">
          <TiroirComparer axes={d.axes} series={d.series} total={d.total} extra={d.extra} />
        </section>

        <section className="g-sec" aria-labelledby="methode">
          <h2 id="methode" className="g-h2">
            Comment on a noté
          </h2>
          <p className="g-meta">
            Barème public du site, appliqué aux seules valeurs publiées : une valeur absente ne compte ni pour ni contre. Le mini-radar
            de chaque carte place le modèle parmi les {d.total} de sa catégorie. Personne n&apos;a payé pour figurer ici.
          </p>
        </section>
      </article>
    </main>
  )
}
