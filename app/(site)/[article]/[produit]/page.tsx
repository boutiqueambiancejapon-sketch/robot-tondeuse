/**
 * /<categorie>/<produit> — fiche produit du gabarit commun, lue dans le dossier du site actif (niches/<site>/).
 * Quel Robot Tondeuse n'a pas encore de fiches à ce format (ses fiches sont les avis MDX) : aucune adresse servie.
 * Même niveau d'adresse : les collections du gabarit commun (/<categorie>/<critère>, lib/modele/collection.ts), aucune sur QRT.
 * Server Component · ISR 3600 s (prix lus au rendu, docs/usine/prix-au-rendu.md).
 */
import { notFound } from 'next/navigation'
import { avecSite } from '@/lib/gc/titres'
import type { Metadata } from 'next'
import { Collection } from '@/components/v2/gabarits/Collection'
import { FicheProduit } from '@/components/v2/gabarits/FicheProduit'
import { adresseCollection, collectionsServies, donneesCollection } from '@/lib/modele/collection'
import { adresseFiche, donneesFiche, jsonLdFiche, nomProduit } from '@/lib/modele/fiche'
import { siteActif } from '@/niches'
import { niche } from '@/niche.config'
import { gabaritA, pairesProduit, produitPageA } from '@/components/ga/routes'
import { gabaritC as gabaritCSite, pairesProduitC, produitPageC } from '@/components/gc/routes'
import { QRT_C } from '@/components/gc/qrt'

// QRT en préversion du gabarit C : aucune adresse /<a>/<b> nouvelle (components/gc/qrt.ts).
const gabaritC = QRT_C ? null : gabaritCSite

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export const revalidate = 3600
export const dynamicParams = false

type Params = Promise<{ article: string; produit: string }>

const catalogue = siteActif.fiches?.catalogue ?? []

export function generateStaticParams() {
  if (gabaritC) return pairesProduitC()
  if (gabaritA) return pairesProduit()
  // Toutes les fiches du site actif, avec leur catégorie (aucune sur QRT).
  return [
    ...catalogue.map((p) => ({ article: p.categorie, produit: p.id })),
    ...collectionsServies(siteActif.fiches).map(({ categorie, def }) => ({ article: categorie, produit: def.id })),
  ]
}

const collection = (categorie: string, id: string) => collectionsServies(siteActif.fiches).find((c) => c.categorie === categorie && c.def.id === id) ?? null
const titreCollection = (c: NonNullable<ReturnType<typeof collection>>) => c.def.titre ?? `${c.def.label} : quel ${niche.entity} choisir ?`

function trouver(categorie: string, id: string) {
  return catalogue.find((p) => p.categorie === categorie && p.id === id) ?? null
}

const description = (nom: string) => `${nom} : note sur 10 calculée sur les caractéristiques publiées, prix daté, alternatives.`

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { article, produit } = await params
  if (gabaritC) return produitPageC(article, produit)?.meta ?? {}
  if (gabaritA) return produitPageA(article, produit)?.meta ?? {}
  const c = collection(article, produit)
  if (c)
    return {
      title: { absolute: avecSite(`${titreCollection(c)}`, niche.siteName) },
      description: `${titreCollection(c)} Note moyenne, prix médian, modèles notés sur 10 et comparateur, d’après les caractéristiques publiées.`,
      alternates: { canonical: `${SITE_URL}${adresseCollection(c.categorie, c.def)}` },
    }
  const p = trouver(article, produit)
  if (!p) return {}
  const nom = nomProduit(p)
  return {
    title: { absolute: avecSite(`${nom} : avis et caractéristiques`, niche.siteName) },
    description: description(nom),
    alternates: { canonical: `${SITE_URL}${adresseFiche(p)}` },
  }
}

export default async function FicheProduitPage({ params }: { params: Params }) {
  const { article, produit } = await params
  if (gabaritC) {
    const r = produitPageC(article, produit)
    if (!r) notFound()
    return r.page
  }
  if (gabaritA) {
    const r = produitPageA(article, produit)
    if (!r) notFound()
    return r.page
  }
  const fiches = siteActif.fiches
  const c = collection(article, produit)
  if (fiches && c) {
    const label = niche.categories.find((x) => x.slug === c.categorie)?.label ?? c.categorie
    return <Collection d={donneesCollection(fiches, c.categorie, c.def)} titre={titreCollection(c)} libelle={niche.entities} crumbs={[{ href: '/', label: 'Accueil' }, { label }, { label: c.def.label }]} />
  }
  const p = fiches ? trouver(article, produit) : null
  if (!fiches || !p) notFound()
  const d = donneesFiche(p, fiches)
  const categorie = niche.categories.find((c) => c.slug === p.categorie)?.label ?? p.categorie
  const jsonLd = jsonLdFiche(d, { url: `${SITE_URL}${adresseFiche(p)}`, description: description(nomProduit(p)), site: { nom: niche.siteName, url: SITE_URL } })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FicheProduit d={d} crumbs={[{ href: '/', label: 'Accueil' }, { label: categorie }, { label: p.marque }]} />
    </>
  )
}
