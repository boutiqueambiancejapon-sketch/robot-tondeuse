/**
 * Page collection du gabarit commun servie sous /<catégorie> (lib/modele/collection-page.ts), pour les sites dont le dossier
 * porte des fiches. Quel Robot Tondeuse n'en a pas : sa page collection est /robots-tondeuses (app/(site)/robots-tondeuses).
 * Page statique : le filtre se fait dans le navigateur ; l'adresse filtrée garde l'adresse canonique de la catégorie.
 */
import { avecSite } from '@/lib/gc/titres'
import type { Metadata } from 'next'
import { PageCollection } from '@/components/v2/collection/PageCollection'
import { lireFiltres } from '@/lib/collection-robots'
import { cartesModele, detailsModele, groupesModele, pagesModele, TRIS_MODELE } from '@/lib/modele/collection-page'
import { siteActif } from '@/niches'
import { niche } from '@/niche.config'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

const categories = () => [...new Set((siteActif.fiches?.catalogue ?? []).map((p) => p.categorie))]
export const estCollectionModele = (slug: string) => categories().includes(slug)

const titre = (n: number) => `Comparez les ${n} ${niche.entities}`

export function metaCollectionModele(slug: string): Metadata {
  const f = siteActif.fiches
  if (!f || !estCollectionModele(slug)) return {}
  const n = cartesModele(f, slug).length
  return {
    title: { absolute: avecSite(titre(n), niche.siteName) },
    description: `Les ${n} ${niche.entities} du site : note sur 10, radar, prix daté, filtres et comparaison de 2 à 4 modèles.`,
    alternates: { canonical: `${SITE_URL}/${slug}` },
  }
}

export function PageCollectionModele({ slug }: { slug: string }) {
  const f = siteActif.fiches
  if (!f || !estCollectionModele(slug)) return null
  const cartes = cartesModele(f, slug)
  const groupes = groupesModele(f, slug)
  const label = niche.categories.find((c) => c.slug === slug)?.label ?? slug
  const exemple = f.catalogue.some((p) => p.categorie === slug && p.exemple)
  return (
    <main id="main-content" className="v2">
      <PageCollection
        h1={titre(cartes.length)}
        crumbs={[{ href: '/', label: 'Accueil' }, { label }]}
        intro={
          <>
            {exemple ? <p className="g-note" role="note">Collection d&apos;exemple du site modèle : produits et chiffres fictifs, à remplacer.</p> : null}
            <p>
              Tous les {niche.entities} du site, notés sur 10 avec le même barème public, sans essai. Chaque prix porte sa date ; un
              produit introuvable chez nos marchands partenaires est marqué « hors stock ».
            </p>
          </>
        }
        adresse={`/${slug}`}
        cartes={cartes}
        groupes={groupes}
        filtres={lireFiltres({}, groupes, TRIS_MODELE)}
        tris={TRIS_MODELE}
        publiees={pagesModele(f, slug)}
        axes={detailsModele(f, slug).axes}
        total={cartes.length}
        details={detailsModele(f, slug)}
        arbre={[]}
        mot={niche.entity}
        faq={[
          { q: 'Comment la note est-elle calculée ?', a: 'Avec le barème public du site, appliqué aux seules valeurs publiées : une valeur absente ne compte ni pour ni contre.' },
          { q: 'Pourquoi un produit est-il « hors stock » ?', a: 'Il n’est vendu chez aucun de nos marchands partenaires pour le moment. Son prix public reste affiché avec sa date.' },
          { q: 'Comment comparer plusieurs modèles ?', a: 'Touchez « Comparer » sur 2 à 4 cartes, puis le bouton de la barre en bas : les radars se superposent.' },
        ]}
      />
    </main>
  )
}
