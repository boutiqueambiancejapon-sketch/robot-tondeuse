/**
 * lib/gc/jsonld.ts — données structurées du gabarit C : fiche produit (Product + Review du site + offres datées
 * + fil d'Ariane) et accueil (Organization + WebSite). Même règle que lib/jsonld-produit.ts : jamais
 * d'aggregateRating (pas d'avis clients), aucune valeur absente écrite, un prix seulement s'il a une date.
 */
import type { FichesSite } from '@/niches/types'
import type { ProduitA } from '@/lib/ga/donnees'
import { valeurA } from '@/lib/ga/donnees'
import { lendemain } from '@/lib/jsonld-produit'
import { profilC } from './profil'

type Site = { nom: string; url: string }

/** Champs lus par le calcul, sans intérêt pour un lecteur ou un moteur. */
const CACHES = new Set(['ratio_min', 'ratio_max', 'definition_px', 'prix_eur', 'latence_detail', 'lumens_sans_norme'])

function proprietes(f: FichesSite, x: ProduitA) {
  return f.caracteristiques
    .filter((c) => !CACHES.has(c.id))
    .map((c) => ({ c, v: valeurA(f, x.p, c.id) }))
    .filter((e): e is { c: typeof e.c; v: string } => e.v !== null)
    .map(({ c, v }) => ({ '@type': 'PropertyValue', name: c.label, value: v }))
}

function offres(x: ProduitA, page: string) {
  const liste: object[] = []
  if (x.p.prix_eur && x.p.prix_lu_le) {
    const jour = x.p.prix_lu_le.slice(0, 10)
    liste.push({
      '@type': 'Offer',
      price: x.p.prix_eur,
      priceCurrency: 'EUR',
      priceValidUntil: lendemain(jour),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: page,
      seller: { '@type': 'Organization', name: x.p.prix_source && !/amazon/i.test(x.p.prix_source) ? x.p.prix_source : 'Amazon.fr' },
    })
  }
  for (const o of x.p.offres ?? []) {
    liste.push({
      '@type': 'Offer',
      price: o.prix,
      priceCurrency: 'EUR',
      priceValidUntil: lendemain(o.date.slice(0, 10)),
      ...(o.stock === null || o.stock === undefined ? {} : { availability: o.stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' }),
      itemCondition: 'https://schema.org/NewCondition',
      url: page,
      seller: { '@type': 'Organization', name: o.marchand },
    })
  }
  if (liste.length <= 1) return liste[0]
  const prix = [x.p.prix_eur && x.p.prix_lu_le ? x.p.prix_eur : null, ...(x.p.offres ?? []).map((o) => o.prix)].filter((p): p is number => p !== null)
  return { '@type': 'AggregateOffer', priceCurrency: 'EUR', lowPrice: Math.min(...prix), highPrice: Math.max(...prix), offerCount: liste.length, offers: liste }
}

export type ArianeC = { nom: string; url: string }[]

export function jsonLdFicheC(f: FichesSite, x: ProduitA, site: Site, description: string, ariane: ArianeC) {
  const page = `${site.url}${x.href}`
  const id = `${page}#produit`
  const locale = profilC().photoProduit?.(x.p)
  const images = [x.p.image, ...(x.p.versions ?? []).map((v) => v.image), locale ? `${site.url}${locale.src}` : null].filter((i): i is string => Boolean(i))
  const o = offres(x, page)
  const derniere = x.p.sources.map((s) => s.lu_le).filter(Boolean).sort().pop()
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': id,
    name: x.nom,
    brand: { '@type': 'Brand', name: x.p.marque },
    model: x.p.modele,
    description,
    ...(x.p.asin ? { sku: x.p.asin } : {}),
    ...(images.length ? { image: [...new Set(images)] } : {}),
    additionalProperty: proprietes(f, x),
    ...(o ? { offers: o } : {}),
    ...(x.note.note !== null
      ? {
          review: {
            '@type': 'Review',
            name: `Note du ${x.nom} sur 10`,
            reviewBody: `Note calculée sur les caractéristiques publiées par ${x.p.marque}, sans essai. Confiance ${x.note.confiance} %.`,
            author: { '@type': 'Organization', name: site.nom, url: site.url },
            publisher: { '@type': 'Organization', name: site.nom, url: site.url },
            ...(derniere ? { datePublished: derniere } : {}),
            reviewRating: { '@type': 'Rating', ratingValue: x.note.note, bestRating: 10, worstRating: 0 },
          },
        }
      : {}),
  }
  const fil = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [...ariane, { nom: x.nom, url: page }].map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.nom, item: e.url })),
  }
  return [product, fil]
}

export function jsonLdAccueilC(site: Site, description: string) {
  const org = `${site.url}/#organisation`
  return [
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': org, name: site.nom, url: site.url, description },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#site`, name: site.nom, url: site.url, inLanguage: 'fr-FR', publisher: { '@id': org } },
  ]
}

/** JSON sûr dans une balise script (aucune fermeture de balise possible). */
export const jsonScript = (d: unknown) => JSON.stringify(d).replace(/</g, '\\u003c')
