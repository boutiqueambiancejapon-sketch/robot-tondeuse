/**
 * Article de QRT (content/articles, adresse inchangée) rendu par la page guide du gabarit C — préversion du 18/12/2026,
 * lot 5 de tasks/gabarit-c-qrt.md. Même corps MDX compilé (encarts, liens partenaires, alertes de QRT), même JSON-LD
 * (posé par app/(site)/[article]) ; seule la mise en page change : fil d'Ariane, H1 court (lib/gc/h1.ts), chapô, date,
 * « En bref », sommaire repliable puis collant, questions fréquentes et guides liés du gabarit C. Server Component.
 */
import type { ReactNode } from 'react'
import Link from 'next/link'
import { niche } from '@/niche.config'
import { articleHref, type ArticleMeta } from '@/lib/blog'
import type { TocItem } from '@/lib/toc'
import { showsBuyBar } from '@/lib/utils/page-type'
import { PISCINE_DOSSIER, PISCINE_LABEL } from '@/lib/utils/piscine'
import { dateFr } from '@/lib/ga/donnees'
import { h1Court } from '@/lib/gc/h1'
import { insecables } from '@/lib/gc/insecables'
import { AuthorCard } from '@/components/ui/AuthorCard'
import type { ArticleViewMeta } from '@/components/blog/ArticleView'
import { NotreChoix } from '@/components/blog/NotreChoix'
import { estClassementArticle, PodiumArticle } from '@/components/blog/PodiumArticle'
import { CarteArticle } from '@/components/blog/CarteArticle'
import { PrixCompares } from '@/components/blog/PrixCompares'
import { ArticleBuyRows } from '@/components/blog/ArticleBuyRows'
import { StickyCTA } from '@/components/blog/StickyCTA'
import type { ProduitCite } from '@/lib/produits-cites'
import { EnBrefGuide, FaqGuide, ListeLiens, SommaireCote, SommaireHaut } from './GuideParties'

type Props = {
  slug: string
  meta: ArticleViewMeta & { description: string }
  catLabel: string
  toc: TocItem[]
  related: ArticleMeta[]
  children: ReactNode
  after?: ReactNode
  produits?: ProduitCite[]
  radar?: ReactNode
  note?: ReactNode
  duel?: ReactNode
  alerte?: { id: string; libelle: string }
}

export function ArticleQrtC({ slug, meta, catLabel, toc, related, children, after, produits = [], radar, note, duel, alerte }: Props) {
  const authorSlug = niche.author.slug || 'auteur'
  const authorName = niche.author.name || 'Auteur'
  const buyLinks = showsBuyBar(meta.pageType) && meta.stickyCta?.length ? meta.stickyCta : null
  const vend = showsBuyBar(meta.pageType) && produits.length > 0
  const podium = estClassementArticle(slug) && produits.length >= 3
  const piscine = meta.dossier === PISCINE_DOSSIER
  const maj = meta.updatedAt ?? meta.publishedAt
  return (
    // .v2 garde les styles des encarts MDX de QRT ; .g-* vient du gabarit C (styles/gabarit-c.css).
    <main id="main-content" className={`v2 g-qrt${buyLinks ? ' g-avec-barre' : ''}`}>
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> /{' '}
          {piscine ? (
            <Link href={`/${PISCINE_DOSSIER}`}>{PISCINE_LABEL}</Link>
          ) : (
            <>
              <Link href="/blog">Blog</Link> / <Link href={`/blog/${meta.categorie}`}>{catLabel}</Link>
            </>
          )}
        </nav>
        <div className="g-grille">
          <article className="g-corps">
            <header className="g-tete">
              <h1>{insecables(h1Court(meta.title, meta.h1))}</h1>
              <p className="chapo">{insecables(meta.description)}</p>
              <p className="maj">
                Par <Link href={`/auteurs/${authorSlug}`}>{authorName}</Link> · Mis à jour le {dateFr(maj)}
                {meta.readingTimeMin ? ` · ${meta.readingTimeMin} min de lecture` : ''}
              </p>
            </header>
            {note}
            {vend ? null : buyLinks ? <ArticleBuyRows items={buyLinks} message={meta.stickyCtaMessage} /> : null}
            <EnBrefGuide points={meta.aiSummary ?? []} />
            {vend ? podium ? <PodiumArticle produits={produits} /> : <NotreChoix produit={produits[0]} /> : null}
            {duel}
            <SommaireHaut toc={toc} />
            {radar}
            <div className="prose g-prose">{children}</div>
            {vend ? <PrixCompares produits={produits} /> : null}
            {vend && podium ? <CarteArticle produits={produits} /> : null}
            {after}
            <FaqGuide faq={meta.faq ?? []} />
            <section className="sect" aria-label="Auteur">
              <AuthorCard authorSlug={authorSlug} authorName={authorName} bio={niche.author.bio || ''} variant="inline" />
            </section>
          </article>
          <aside className="g-cote">
            <SommaireCote toc={toc} />
          </aside>
        </div>
        {related.length > 0 && (
          <section className="sect">
            <h2>À lire ensuite</h2>
            <ListeLiens items={related.map((a) => ({ href: articleHref(a), titre: h1Court(a.title, a.h1), description: a.description, date: a.updatedAt ?? a.publishedAt }))} />
          </section>
        )}
      </div>
      {buyLinks ? <StickyCTA items={buyLinks} message={meta.stickyCtaMessage} alerte={alerte} /> : null}
    </main>
  )
}
