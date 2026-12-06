/**
 * Guide (article de blog) du gabarit C, à /guides/<slug> : fil d'Ariane, H1, chapô, « En bref », sommaire, corps MDX,
 * questions fréquentes, guides liés ; achat poussé dans la colonne collante (ordinateur) et la barre du bas (iPhone).
 * JSON-LD Article, BreadcrumbList et FAQPage : lib/gc/guides.ts jsonLdGuide. Tout est rendu côté serveur.
 */
import Link from 'next/link'
import { dateFr } from '@/lib/ga/donnees'
import { GUIDES, guidesLies, jsonLdGuide, produitPousse, type Guide } from '@/lib/gc/guides'
import { extractToc } from '@/lib/toc'
import type { FichesSite } from '@/niches/types'
import { corpsGuide } from '../guide-mdx'
import { BarreAchatGuide, CarteAchatGuide } from './GuideAchat'
import { EnBrefGuide, FaqGuide, ListeGuides, SommaireCote, SommaireHaut } from './GuideParties'

type Props = { f: FichesSite; g: Guide; content: string; tous: Guide[]; siteUrl: string; siteName: string }

export async function GuideArticleC({ f, g, content, tous, siteUrl, siteName }: Props) {
  const toc = extractToc(content)
  const corps = await corpsGuide(content)
  const achat = produitPousse(f, g.produits)
  const lies = guidesLies(tous, g.slug)
  const maj = g.updatedAt ?? g.publishedAt
  return (
    <main id="main-content" className={achat ? 'g-avec-barre' : undefined}>
      {jsonLdGuide(g, { siteUrl, siteName }).map((j) => (
        <script key={String(j['@type'])} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j).replace(/</g, "\\u003c") }} />
      ))}
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / <Link href={`/${GUIDES}`}>Guides</Link>
        </nav>
        <header className="g-tete">
          <h1>{g.h1 ?? g.title}</h1>
          <p className="chapo">{g.chapo ?? g.description}</p>
          <p className="maj">
            Mis à jour le {dateFr(maj)}
            {g.readingTimeMin ? ` · ${g.readingTimeMin} min de lecture` : ''}
          </p>
        </header>
        <div className="g-grille">
          <article className="g-corps">
            <EnBrefGuide points={g.aiSummary ?? []} />
            <SommaireHaut toc={toc} />
            <div className="prose g-prose">{corps}</div>
            <FaqGuide faq={g.faq ?? []} />
          </article>
          <aside className="g-cote">
            <SommaireCote toc={toc} />
            {achat && <CarteAchatGuide x={achat.x} offre={achat.offre} />}
          </aside>
        </div>
        {lies.length > 0 && (
          <section className="sect">
            <h2>À lire ensuite</h2>
            <ListeGuides guides={lies} />
          </section>
        )}
      </div>
      {achat && <BarreAchatGuide x={achat.x} offre={achat.offre} />}
    </main>
  )
}

export function GuidesIndexC({ guides, titre, intro }: { guides: Guide[]; titre: string; intro: string }) {
  return (
    <main id="main-content">
      <div className="wrap liste">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / Guides
        </nav>
        <header className="g-tete">
          <h1>{titre}</h1>
          <p className="chapo">{intro}</p>
        </header>
        <ListeGuides guides={guides} />
      </div>
    </main>
  )
}
