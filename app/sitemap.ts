import type { MetadataRoute } from 'next'
import { niche } from '@/niche.config'
import { urlsSitemapA } from '@/components/ga/routes'
import { imagesSitemapC, urlsSitemapC } from '@/components/gc/routes'
import { QRT_C } from '@/components/gc/qrt'
import { urlsSitemapAccessoires } from '@/components/accessoires/routes'
import { getAllArticles, articleHref, getCategories } from '@/lib/blog'
import { STUB_SLUGS } from '@/lib/stub-slugs'
import { getPiscineArticles } from '@/lib/piscine'
import { PISCINE_DOSSIER } from '@/lib/utils/piscine'
import { PRODUIT_SLUGS } from '@/lib/comparateur'
import { avisBaseIndexables } from '@/lib/server/avis-base'
import { marquesIndexables } from '@/lib/server/marques-base'
import { hrefBFQrt, pageCadeauQrt, pagesBFQrt, pagesPromoQrt } from '@/lib/promos-qrt'
import { cheminCarteReponse } from '@/lib/gc/carte-reponse'
import { PROMO_BRANDS, PROMOS_CHECKED_AT, getBlackFridayBrands } from '@/lib/promos'

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`


export default function sitemap(): MetadataRoute.Sitemap {
  // Gabarit A : seulement les pages du site (aucune page de QRT).
  // QRT en préversion du gabarit C : son plan du site actuel, inchangé (components/gc/qrt.ts).
  const a = QRT_C ? [] : [...urlsSitemapA(), ...urlsSitemapC()]
  // Catégorie « accessoires » : seulement les pages ouvertes à Google (assez d'articles et 500 mots).
  if (a.length) a.push(...urlsSitemapAccessoires())
  if (a.length) {
    // Carte réponse des guides (08/12/2026) : déclarée dans le plan du site des images.
    const imgs = imagesSitemapC()
    return a.map((url) => ({ url, lastModified: new Date(), changeFrequency: 'weekly', ...(imgs.get(url) ? { images: imgs.get(url) } : {}) }))
  }
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  // ── Pages statiques ──────────────────────────────────────────────────
  entries.push(
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    // Hubs cluster (Atelier Vert)
    { url: `${SITE_URL}/comparatifs`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/marques`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    // Outils
    { url: `${SITE_URL}/quiz`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/superficie`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/comparer`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/robots-tondeuses`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/calculateur-rentabilite-robot-tondeuse`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/calendrier-du-gazon`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/fiche-hivernage-robot-tondeuse`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    // Éditorial
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/deals`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    // Mentions légales et confidentialité : en noindex, donc hors du plan du site (audit du 29/11/2026).
  )

  // ── Catégories blog ──────────────────────────────────────────────────
  for (const cat of getCategories()) {
    entries.push({
      url: `${SITE_URL}/blog/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  // ── Articles (standalone + blog) — stubs exclus ──────────────────────
  for (const article of getAllArticles()) {
    if (STUB_SLUGS.has(article.slug)) continue
    entries.push({
      url: `${SITE_URL}${articleHref(article)}`,
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  }

  // ── Avis des robots de la base (/avis-<id>) : seulement les pages indexables (lib/avis-base.ts) ──
  for (const a of avisBaseIndexables()) {
    entries.push({ url: `${SITE_URL}/${a.slug}`, lastModified: new Date(a.modifie), changeFrequency: 'monthly', priority: 0.7 })
  }

  // ── Pages marque de la base (/robot-tondeuse-<marque>) : seulement les pages indexables (lib/marques-base.ts) ──
  for (const m of marquesIndexables()) {
    entries.push({ url: `${SITE_URL}/${m.slug}`, lastModified: new Date(m.modifie), changeFrequency: 'monthly', priority: 0.7 })
  }

  // ── Rubrique « Robots de piscine » : page de rubrique + ses articles (/robot-piscine/<adresse>) ──
  entries.push({ url: `${SITE_URL}/${PISCINE_DOSSIER}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 })
  for (const article of getPiscineArticles()) {
    entries.push({
      url: `${SITE_URL}${articleHref(article)}`,
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  }

  // ── Pages produit : /choisir/[slug] et /comparer/[slug] ─────────────
  for (const slug of PRODUIT_SLUGS) {
    entries.push(
      { url: `${SITE_URL}/choisir/${slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
      { url: `${SITE_URL}/comparer/${slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    )
  }

  // ── Codes promo et Black Friday : page mère + une page par marque (lib/promos.ts) ──
  const promosCheckedAt = new Date(PROMOS_CHECKED_AT)
  entries.push(
    { url: `${SITE_URL}/code-promo`, lastModified: promosCheckedAt, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/black-friday-robot-tondeuse`, lastModified: promosCheckedAt, changeFrequency: 'weekly', priority: 0.7 },
  )
  for (const brand of PROMO_BRANDS) {
    entries.push({ url: `${SITE_URL}/code-promo/${brand.slug}`, lastModified: new Date(brand.checkedAt), changeFrequency: 'weekly', priority: 0.6 })
  }
  // Promo + marque et Idée cadeau (lib/promos-qrt.ts, 12/12/2026) : pages indexables seulement.
  // + Black Friday + marque (/black-friday-<marque>, 13/12/2026).
  for (const p of [...pagesPromoQrt(), ...pagesBFQrt(), pageCadeauQrt()].filter((x) => x.indexable)) {
    entries.push({ url: `${SITE_URL}/${p.slug}`, lastModified: now, changeFrequency: 'daily', priority: 0.7, images: [`${SITE_URL}${cheminCarteReponse(p.slug)}`] })
  }
  // Ancienne page Black Friday d'une marque : seulement si elle n'a pas été remplacée par /black-friday-<marque> (301).
  for (const brand of getBlackFridayBrands()) {
    if (brand.univers === 'tondeuse' && hrefBFQrt(brand.label) !== `/black-friday-robot-tondeuse/${brand.slug}`) continue
    entries.push({ url: `${SITE_URL}/black-friday-robot-tondeuse/${brand.slug}`, lastModified: new Date(brand.checkedAt), changeFrequency: 'weekly', priority: 0.6 })
  }

  // ── Accessoires (abris…) : pages ouvertes à Google seulement ─────────
  for (const url of urlsSitemapAccessoires()) entries.push({ url, lastModified: now, changeFrequency: 'weekly', priority: 0.8 })

  // ── Page auteur ──────────────────────────────────────────────────────
  entries.push({
    url: `${SITE_URL}/auteurs/${niche.author.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.5,
  })

  return entries
}
