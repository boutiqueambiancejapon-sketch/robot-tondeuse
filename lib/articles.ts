/**
 * lib/articles.ts — loader pour les articles standalone (ex-WordPress).
 * Fichiers MDX dans content/articles/[slug].mdx.
 * URLs servies à la racine : /compatibilite-apple-watch, etc.
 * Server-side uniquement (fs, path).
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { getPageType, type PageType } from '@/lib/utils/page-type'

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles')

export type StickyCTAData = { label: string; url: string }

export type StandaloneArticleMeta = {
  slug: string
  title: string
  /** Titre court affiché dans la page (H1) ; le `title` reste pour Google. */
  h1?: string
  /** Sujet du H2 de FAQ : « Questions fréquentes sur <faqSujet> » (règle FAQ du 07/12/2026). */
  faqSujet?: string
  /** Titre de l'onglet et de Google, 60 caractères au plus, sans le nom du site (audit du 29/11/2026). */
  seoTitle?: string
  description: string
  featureImage?: string
  publishedAt: string
  updatedAt?: string
  readingTimeMin: number
  categorie: string
  /** Type de page pour la carte des conversions (lot 1). Rien d'affiché. */
  pageType: PageType
  tags?: string[]
  aiSummary?: string[]
  faq?: { q: string; a: string }[]
  stickyCta?: StickyCTAData[]
  stickyCtaMessage?: string
  draft?: boolean
  /** Id (ou ids d'une même gamme, le principal en premier) de data/robots-tondeuses.json, posé à la main. */
  base?: string | string[]
  /** Guides du gabarit C : chapô court sous le H1 (sinon la description). */
  chapo?: string
  /** Guides du gabarit C : ids des fiches du catalogue de la niche citées ; le mieux noté est poussé à l'achat. */
  produits?: string[]
  /** Guides du gabarit C : thème du blog (choisir, installer, comprendre, comparer, usages), page /guides/<theme>. */
  theme?: string
  /** Guides du gabarit C : caractéristique chiffrée du graphe (id de caracteristiques.ts), « non » pour aucun graphe ; sinon choix automatique (lib/gc/rythme.ts). */
  graphe?: string
  /** Guides du gabarit C : hub de fin de guide, écrit « /adresse|texte du lien » (CRO, 08/12/2026). */
  hub?: string
  /** Carte réponse indexable (règle du 08/12/2026) : { question, reponse, detail } ; lue par lib/gc/carte-reponse.ts. */
  carteReponse?: { question: string; reponse: string; detail: string }
}

function withPageType(meta: StandaloneArticleMeta): StandaloneArticleMeta {
  return { ...meta, pageType: getPageType(meta) }
}

/**
 * Liste des articles gardée en mémoire par dossier (14/12/2026). Les fichiers ne changent pas pendant une construction ni
 * sur le site servi ; relire et décoder ~200 MDX à chaque appel coûtait 5 à 6 s par page avis de QRT (hrefRobot appelé
 * pour chaque robot affiché) et faisait dépasser 60 s aux pages pendant le build. En développement : relecture à chaque appel.
 */
const listes = new Map<string, StandaloneArticleMeta[]>()
const garder = process.env.NODE_ENV !== 'development'

/** Articles d'un dossier (content/articles pour QRT, niches/<site>/articles pour le gabarit C), brouillons exclus, du plus récent au plus ancien. */
export function lireArticles(dossier: string): StandaloneArticleMeta[] {
  const deja = garder ? listes.get(dossier) : undefined
  if (deja) return [...deja]
  const liste = lireDossier(dossier)
  if (garder) listes.set(dossier, liste)
  return [...liste]
}

/** Nombre de lectures complètes d'un dossier depuis le démarrage (tests : une seule par dossier). */
let lectures = 0
export const lecturesDossiers = () => lectures

function lireDossier(dossier: string): StandaloneArticleMeta[] {
  lectures++
  if (!fs.existsSync(dossier)) return []
  const files = fs.readdirSync(dossier).filter((f) => f.endsWith('.mdx'))
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(dossier, file), 'utf-8')
      const { data } = matter(raw)
      return withPageType({ slug, ...data } as StandaloneArticleMeta)
    })
    .filter((a) => !a.draft)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function lireArticle(dossier: string, slug: string): { meta: StandaloneArticleMeta; content: string } | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  const filePath = path.join(dossier, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { meta: withPageType({ slug, ...data } as StandaloneArticleMeta), content }
}

export function getAllStandaloneArticles(): StandaloneArticleMeta[] {
  return lireArticles(ARTICLES_DIR)
}

export function getStandaloneArticle(slug: string): { meta: StandaloneArticleMeta; content: string } | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { meta: withPageType({ slug, ...data } as StandaloneArticleMeta), content }
}

export function getAllStandaloneSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return []
  return fs.readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}
