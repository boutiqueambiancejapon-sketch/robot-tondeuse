/**
 * /[article] — articles standalone (content/articles/[slug].mdx).
 * Gabarit V2 : components/blog/ArticleView.tsx (une colonne de lecture).
 * Server Component · ISR 86400s.
 */

import { avecSite } from '@/lib/gc/titres'
import { nomRobot } from '@/lib/radar'
import { JardinFiche } from '@/components/v2/jardin/JardinFiche'
import { VariantesGamme } from '@/components/v2/gamme/VariantesGamme'
import type { RobotBase } from '@/lib/avis-base'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getRelatedArticles, CATEGORY_LABELS } from '@/lib/blog'
import { getStandaloneArticle, getAllStandaloneSlugs } from '@/lib/articles'
import { niche } from '@/niche.config'
import { extractToc } from '@/lib/toc'
import { ArticleView } from '@/components/blog/ArticleView'
import { produitsCites } from '@/lib/produits-cites'
import { compileArticle } from '@/components/blog/compile-article'
import { CATALOGUE, robotsDeLaFiche } from '@/lib/radar-fiche'
import { RadarFiche } from '@/components/v2/radar/RadarFiche'
import { ficheNote } from '@/lib/fiche-note'
import { jsonLdProduit } from '@/lib/jsonld-produit'
import { NoteFiche } from '@/components/v2/note/NoteFiche'
import { OffresFlash } from '@/components/alertes/Alertes'
import { alerteAvis, alertesCartes, BoutonAlerteAvis, FenetreAlerteQrt, robotDuNom } from '@/components/alertes/AlerteQrt'
import { libelleAlerte } from '@/components/gc/pages/FicheAlerte'
import { wording } from '@/components/blog/sticky-wording'
import { getProduct } from '@/lib/products'
import { siteActif } from '@/niches'
import { estClassement, metaClassement, PageClassement, slugsClassement } from './classement-modele'
import { estCollectionModele, metaCollectionModele, PageCollectionModele } from './collection-modele'
import { estDuel, metaDuel, PageDuel, slugsDuel } from './duel-modele'
import { DuelArticle, robotsDuDuel } from '@/components/blog/DuelArticle'
import { estAvisBase, metaAvisBase, PageAvisBase, slugsAvisBase } from './avis-base'
import { AutresFiches, CLASSEMENT_GLOBAL } from '@/components/blog/AutresFiches'
import { estMarqueBase, metaMarqueBase, PageMarqueBase, slugsMarqueBase } from './marque-base'
import { gabaritA, racineA, slugsRacine } from '@/components/ga/routes'
import { gabaritC, racineC, slugsRacineGC } from '@/components/gc/routes'
import { parC, QRT_C } from '@/components/gc/qrt'
import { pageQrtC } from '@/components/gc/qrt-pages'
import { ArticleQrtC } from '@/components/gc/pages/ArticleQrt'
import { BlocAccessoires } from '@/components/accessoires/BlocAccessoires'
import { estAccessoire, metaAccessoire, RouteAccessoire, slugsAccessoires } from '@/components/accessoires/routes'
import { pagesBFQrt } from '@/lib/promos-qrt'
import { metaPromoQrt } from '@/lib/promos-qrt-meta'
import { PromoQrt } from '@/components/promos/PromoQrt'
import { ToutSurMarqueQrt } from '@/components/marque/ToutSurMarqueQrt'
import { marquesArticleQrt } from '@/lib/maillage-qrt'

/** Pages Black Friday + marque de QRT (lib/promos-qrt.ts) : jamais sur les autres sites du moteur. */
const QRT = siteActif.id === 'robot-tondeuse'
const slugsBFQrt = () => (QRT ? pagesBFQrt().map((p) => p.slug) : [])
const bfQrt = (slug: string) => (QRT && slug.startsWith('black-friday-') ? pagesBFQrt().find((p) => p.slug === slug) ?? null : null)

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export const revalidate = 3600

type Params = Promise<{ article: string }>

export function generateStaticParams() {
  // Gabarit A (sites produits à mascotte) : seulement ses pages, aucune page de QRT.
  // Catégorie « accessoires » (tous les gabarits) : hubs et sous-pages, même en noindex.
  // QRT en préversion du gabarit C : ses propres adresses, inchangées (components/gc/qrt.ts).
  if (gabaritC && !QRT_C) return [...slugsRacineGC(), ...slugsAccessoires()].map((article) => ({ article }))
  if (gabaritA) return [...slugsRacine(), ...slugsAccessoires()].map((article) => ({ article }))
  // + catégories des fiches du gabarit commun (/<categorie>/<produit>) ; aucune sur QRT (siteActif.fiches = null).
  const categories = [...new Set((siteActif.fiches?.catalogue ?? []).map((p) => p.categorie))]
  // + classements (/meilleur-<categorie>) et duels (/<a>-vs-<b>) du gabarit commun ; aucun sur QRT.
  // + avis des robots de la base sans avis MDX (/avis-<id>, lots de data/avis-lots.json).
  // + pages marque des marques sans page (/robot-tondeuse-<marque>, lots de data/marques-lots.json).
  // + Black Friday + marque (/black-friday-<marque>, 13/12/2026), seulement sur QRT.
  return [...getAllStandaloneSlugs(), ...categories, ...slugsClassement(), ...slugsDuel(), ...slugsAvisBase(), ...slugsMarqueBase(), ...slugsAccessoires(), ...slugsBFQrt()].map((article) => ({ article }))
}

/** Normalise une URL d'image en URL absolue à partir de SITE_URL. */
function absolutizeImageUrl(url: string): string {
  return url.startsWith('/') ? `${SITE_URL}${url}` : url
}

/** Extrait toutes les URLs d'images référencées dans le corps MDX (markdown ![alt](src) + composant <ArticleImage src="...">). */
function extractBodyImageUrls(content: string): string[] {
  const urls = new Set<string>()
  // Syntaxe markdown : ![alt](src) — capture src, ignore les éventuelles parenthèses imbriquées simples.
  const mdRegex = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  let m: RegExpExecArray | null
  while ((m = mdRegex.exec(content)) !== null) urls.add(m[1])
  // Composant <ArticleImage src="..." /> ou <img src="..." />
  const compRegex = /<(?:ArticleImage|img)[^>]*\ssrc=["']([^"']+)["']/g
  while ((m = compRegex.exec(content)) !== null) urls.add(m[1])
  return Array.from(urls)
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { article: slug } = await params
  if (estAccessoire(slug)) return metaAccessoire(slug)
  if (parC(Boolean(gabaritC), slug)) return racineC(slug)?.meta ?? {}
  if (gabaritA) return racineA(slug)?.meta ?? {}
  if (estClassement(slug)) return metaClassement(slug)
  if (estCollectionModele(slug)) return metaCollectionModele(slug)
  if (estDuel(slug)) return metaDuel(slug)
  if (estAvisBase(slug)) return metaAvisBase(slug)
  if (estMarqueBase(slug)) return metaMarqueBase(slug)
  const bf = bfQrt(slug)
  if (bf) return metaPromoQrt(bf)
  const data = getStandaloneArticle(slug)
  if (!data) return {}

  const { meta } = data
  const url = `${SITE_URL}/${slug}`

  return {
    title: { absolute: meta.seoTitle ?? avecSite(meta.title, niche.siteName) },
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: niche.siteName,
      type: 'article',
      publishedTime: meta.publishedAt,
      modifiedTime: meta.updatedAt ?? meta.publishedAt,
      ...(niche.author.name ? { authors: [niche.author.name] } : {}),
      // Image : app/(site)/[article]/opengraph-image.tsx (reprise par twitter:image)
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  }
}

export default async function StandaloneArticlePage({ params }: { params: Params }) {
  const { article: slug } = await params
  if (estAccessoire(slug)) return <RouteAccessoire slug={slug} />
  if (parC(Boolean(gabaritC), slug)) {
    const r = racineC(slug)
    if (!r) notFound()
    return r.page
  }
  if (gabaritA) {
    const r = racineA(slug)
    if (!r) notFound()
    return r.page
  }
  if (estClassement(slug)) return <PageClassement slug={slug} />
  if (estCollectionModele(slug)) return <PageCollectionModele slug={slug} />
  if (estDuel(slug)) return <PageDuel slug={slug} />
  // QRT en préversion du gabarit C : corps rendu par le gabarit C pour les pages déjà portées (métas inchangées).
  const qrtC = pageQrtC(slug)
  if (qrtC) return qrtC
  if (estAvisBase(slug)) return <PageAvisBase slug={slug} />
  if (estMarqueBase(slug)) return <PageMarqueBase slug={slug} />
  const bf = bfQrt(slug)
  if (bf) return <PromoQrt marque={bf.marque} bf />
  const data = getStandaloneArticle(slug)
  if (!data) notFound()

  const { meta, content } = data
  const toc = extractToc(content)
  const robots = robotsDeLaFiche(meta.base)
  // Note sur 10 et données Product : toutes les fiches reliées à la base (accord du propriétaire, 28/11/2026).
  const fiche = robots[0] ? ficheNote(robots[0], CATALOGUE) : null
  const cites = produitsCites(content)
  // Alerte prix (11/12/2026) : fenêtre principale de l'avis, et une fenêtre par robot des encarts (alerte e-mail ouverte).
  const avis = alerteAvis(fiche?.robot.id)
  const cartes = alertesCartes(cites.map((c) => c.name))
  const fenetres = cartes.filter((id) => id !== avis)
  const { body, end } = await compileArticle(content, meta, cartes)
  // Barre collante : le robot de l'avis, sinon celui du premier lien marchand s'il a sa fenêtre sur la page.
  const premier = meta.stickyCta?.[0]
  const idBarre = avis ?? (premier ? robotDuNom(wording(premier.label, meta.stickyCtaMessage).title) : null)
  const alerteBarre = idBarre && (idBarre === avis || cartes.includes(idBarre)) ? { id: idBarre, libelle: libelleAlerte(idBarre) } : undefined
  const modales = (
    <>
      {avis ? <FenetreAlerteQrt id={avis} principale /> : null}
      {fenetres.map((id) => (
        <FenetreAlerteQrt key={id} id={id} />
      ))}
    </>
  )
  const imageProduit = fiche ? getProduct(fiche.robot.id)?.image : undefined
  const catLabel = CATEGORY_LABELS[meta.categorie] ?? meta.categorie
  const related = getRelatedArticles(meta.categorie, slug, 3)

  // Schema.org Article : featureImage + images du corps (Google recommande ≥1 image, idéalement plusieurs ratios).
  const bodyImagesForSchema = extractBodyImageUrls(content)
  const articleImages = Array.from(
    new Set(
      [meta.featureImage, ...bodyImagesForSchema]
        .filter((u): u is string => Boolean(u))
        .map(absolutizeImageUrl),
    ),
  )

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: catLabel, item: `${SITE_URL}/blog/${meta.categorie}` },
        { '@type': 'ListItem', position: 3, name: meta.title, item: `${SITE_URL}/${slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.title,
      description: meta.description,
      datePublished: meta.publishedAt,
      dateModified: meta.updatedAt ?? meta.publishedAt,
      url: `${SITE_URL}/${slug}`,
      ...(articleImages.length ? { image: articleImages } : {}),
      author: {
        '@type': 'Person',
        name: niche.author.name || 'Auteur',
        ...(niche.author.title ? { jobTitle: niche.author.title } : {}),
        ...(niche.author.slug ? { url: `${SITE_URL}/auteurs/${niche.author.slug}` } : {}),
      },
      publisher: { '@type': 'Organization', name: niche.siteName, url: SITE_URL },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/${slug}` },
    },
    ...(meta.faq?.length
      ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: meta.faq.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        }]
      : []),
    ...(fiche
      ? jsonLdProduit(fiche, {
          url: `${SITE_URL}/${slug}`,
          titre: meta.title,
          description: meta.description,
          publie: meta.publishedAt,
          modifie: meta.updatedAt ?? meta.publishedAt,
          image: imageProduit ? absolutizeImageUrl(imageProduit) : articleImages[0],
          site: { nom: niche.siteName, url: SITE_URL },
        })
      : []),
  ]

  const duelRobots = robotsDuDuel(slug, cites)
  // Préversion du gabarit C (lot 5) : même corps, même JSON-LD, mise en page de l'article du gabarit C.
  const Vue = QRT_C ? ArticleQrtC : ArticleView

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <Vue duel={duelRobots ? <DuelArticle robots={duelRobots} /> : null} produits={cites} slug={slug} meta={meta} catLabel={catLabel} toc={toc} related={related} alerte={alerteBarre} after={slug === CLASSEMENT_GLOBAL ? <>{end}<AutresFiches produits={cites} contenu={content} /><OffresFlash />{modales}</> : <>{end}{fiche ? <BlocAccessoires id={fiche.robot.id} /> : null}<ToutSurMarqueQrt marques={marquesArticleQrt(slug, meta.categorie, fiche?.robot.marque)} actuel={`/${slug}`} />{modales}</>} radar={robots.length ? <RadarFiche robots={robots} /> : null} note={fiche ? <><VariantesGamme robots={robots as RobotBase[]} slug={slug} /><NoteFiche fiche={fiche} alerte={avis ? <BoutonAlerteAvis id={avis} /> : null} /><JardinFiche robots={robots.map((r) => ({ id: r.id, nom: nomRobot(r), surface_m2: r.surface_m2, pente_pct: r.pente_pct }))} /></> : null}>
        {body}
      </Vue>
    </>
  )
}
