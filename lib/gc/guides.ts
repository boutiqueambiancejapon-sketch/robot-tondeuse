/**
 * lib/gc/guides.ts — guides (articles de blog) des sites du gabarit C, servis à /guides et /guides/<slug>.
 * Un dossier par site : niches/<site>/articles/*.mdx, même frontmatter que content/articles (articles de QRT, jamais
 * lus ici). Champs en plus : `chapo` (sous le H1) et `produits` (ids du catalogue cités, le mieux noté est poussé).
 * Server-side uniquement (fs).
 */
import path from 'path'
import { lireArticle, lireArticles, type StandaloneArticleMeta } from '@/lib/articles'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { avecPrix, offresV2, type OffreV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'

export { GUIDES, NOM_GUIDES } from './adresse-guides'
import { GUIDES, NOM_GUIDES } from './adresse-guides'
import { h1Court } from './h1'

export type Guide = StandaloneArticleMeta

export const dossierGuides = (site: string) => path.join(process.cwd(), 'niches', site, 'articles')
/**
 * Pages piliers rédigées en MDX (09/12/2026) : niches/<site>/pages/<slug>.mdx, servies à la racine (/<slug>, ex. la page
 * « Bien choisir » c.guide.slug) avec le gabarit et les blocs des guides. Même frontmatter que les guides.
 */
/** Site en néerlandais (NEXT_PUBLIC_LANGUE=nl) : pages piliers rédigées à part, dans niches/<site>/pages-nl. */
export const dossierPages = (site: string) => path.join(process.cwd(), 'niches', site, process.env.NEXT_PUBLIC_LANGUE === 'nl' ? 'pages-nl' : 'pages')
/** Date du frontmatter en AAAA-MM-JJ, même écrite sans guillemets (YAML la lit alors comme une date). */
const jour = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === 'string' ? v : '')
const dates = (g: Guide): Guide => ({ ...g, publishedAt: jour(g.publishedAt), ...(g.updatedAt ? { updatedAt: jour(g.updatedAt) } : {}) })

export const guidesDe = (dossier: string): Guide[] => lireArticles(dossier).map(dates)
export function guideDe(dossier: string, slug: string): { meta: Guide; content: string } | null {
  const g = lireArticle(dossier, slug)
  return g ? { meta: dates(g.meta), content: g.content } : null
}

/** Texte MDX tiré des sections de la config (page « Bien choisir » sans fichier MDX) : accolades et chevrons neutralisés. */
const sur = (t: string) => t.replace(/[{}<>]/g, (ch) => ({ '{': '(', '}': ')', '<': '‹', '>': '›' })[ch]!)
export const sectionsEnMdx = (sections: { h2: string; p: string[]; liste?: string[] }[]) =>
  sections.map((x) => [`## ${sur(x.h2)}`, ...x.p.map(sur), ...(x.liste?.length ? [x.liste.map((l) => `- ${sur(l)}`).join('\n')] : [])].join('\n\n')).join('\n\n')

/** Texte affiché d'une réponse de FAQ, repris tel quel dans le JSON-LD : gras et liens Markdown retirés. */
export const texteFaq = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .trim()

/** Trois guides liés : les plus récents du site, hors celui de la page. */
export const guidesLies = (tous: Guide[], slug: string, n = 3) => tous.filter((g) => g.slug !== slug).slice(0, n)

/** Produit poussé par la barre d'achat : le mieux noté des produits cités (frontmatter `produits`), à défaut le n°1 du classement ; toujours avec un prix relevé. */
export function produitPousse(f: FichesSite, ids: string[] = []): { x: ProduitA; offre: OffreV2 } | null {
  const tous = produitsA(f)
  const cites = tous.filter((x) => ids.includes(x.p.id))
  for (const liste of cites.length ? [cites, tous] : [tous]) {
    for (const x of liste) {
      // Site sans barème (Quelle TV choisir au lancement) : le premier modèle cité qui a un prix du jour.
      if (x.note.note === null && f.bareme.criteres.length > 0) continue
      const offre = avecPrix(offresV2(f, x.p))[0]
      if (offre) return { x, offre }
    }
  }
  return null
}

/** `pilier` : page servie à la racine (/<slug>, fil d'Ariane Accueil › nom) au lieu de /guides/<slug>. */
type Contexte = { siteUrl: string; siteName: string; image?: string; theme?: { slug: string; nom: string } | null; carte?: { url: string; alt: string } | null; pilier?: { chemin: string; nom: string } | null }

/** JSON-LD de la page : Article, BreadcrumbList et FAQPage (questions et réponses identiques au texte affiché). */
export function jsonLdGuide(g: Guide, { siteUrl, siteName, image, theme, carte, pilier }: Contexte): Record<string, unknown>[] {
  const url = pilier ? `${siteUrl}${pilier.chemin}` : `${siteUrl}/${GUIDES}/${g.slug}`
  const editeur = { '@type': 'Organization', name: siteName, url: siteUrl }
  const img = image ?? g.featureImage
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: h1Court(g.title, g.h1),
    description: g.description,
    datePublished: g.publishedAt,
    dateModified: g.updatedAt ?? g.publishedAt,
    author: editeur,
    publisher: editeur,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    inLanguage: 'fr-FR',
    // Carte réponse (08/12/2026) : ImageObject avec sa légende ; sinon l'image du guide.
    ...(carte
      ? { image: { '@type': 'ImageObject', url: `${siteUrl}${carte.url}`, contentUrl: `${siteUrl}${carte.url}`, width: 1200, height: 630, caption: carte.alt } }
      : img
        ? { image: img.startsWith('/') ? `${siteUrl}${img}` : img }
        : {}),
  }
  const ariane = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // Pilier rangé dans un thème (pages de Quelle TV choisir, 15/12/2026) : Accueil › Guides › thème › page, comme un guide.
    itemListElement: pilier && !theme
      ? [
          { '@type': 'ListItem', position: 1, name: process.env.NEXT_PUBLIC_LANGUE === 'nl' ? 'Home' : 'Accueil', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: pilier.nom, item: url },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: process.env.NEXT_PUBLIC_LANGUE === 'nl' ? 'Home' : 'Accueil', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: NOM_GUIDES, item: `${siteUrl}/${GUIDES}` },
          ...(theme ? [{ '@type': 'ListItem', position: 3, name: theme.nom, item: `${siteUrl}/${GUIDES}/${theme.slug}` }] : []),
          { '@type': 'ListItem', position: theme ? 4 : 3, name: pilier?.nom ?? h1Court(g.title, g.h1), item: url },
        ],
  }
  const faq = (g.faq ?? []).filter((x) => x.q && x.a)
  const faqPage = faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((x) => ({ '@type': 'Question', name: texteFaq(x.q), acceptedAnswer: { '@type': 'Answer', text: texteFaq(x.a) } })),
      }
    : null
  return faqPage ? [article, ariane, faqPage] : [article, ariane]
}
