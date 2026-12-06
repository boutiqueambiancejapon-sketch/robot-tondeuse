/**
 * Morceaux de la page guide du gabarit C : bloc « En bref », sommaire (repliable en haut sur iPhone, colonne
 * collante sur ordinateur), questions fréquentes en <details> (texte identique au JSON-LD FAQPage) et liste de guides.
 */
import Link from 'next/link'
import { dateFr } from '@/lib/ga/donnees'
import { GUIDES, texteFaq, type Guide } from '@/lib/gc/guides'
import type { TocItem } from '@/lib/toc'

export function EnBrefGuide({ points }: { points: string[] }) {
  if (!points.length) return null
  return (
    <aside className="g-bref" aria-label="En bref">
      <p className="g-eti">En bref</p>
      <ul>
        {points.map((p) => (
          <li key={p.slice(0, 60)}>{texteFaq(p)}</li>
        ))}
      </ul>
    </aside>
  )
}

function Liens({ toc }: { toc: TocItem[] }) {
  return (
    <ol>
      {toc.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>{texteFaq(t.text)}</a>
        </li>
      ))}
    </ol>
  )
}

/** Sommaire replié en haut de page (iPhone, tablette). */
export function SommaireHaut({ toc }: { toc: TocItem[] }) {
  if (toc.length < 2) return null
  return (
    <details className="g-som-haut">
      <summary>Sommaire</summary>
      <nav aria-label="Sommaire">
        <Liens toc={toc} />
      </nav>
    </details>
  )
}

/** Sommaire de la colonne collante (ordinateur). */
export function SommaireCote({ toc }: { toc: TocItem[] }) {
  if (toc.length < 2) return null
  return (
    <nav className="g-som-cote" aria-label="Sommaire">
      <p className="g-eti">Sommaire</p>
      <Liens toc={toc} />
    </nav>
  )
}

export function FaqGuide({ faq }: { faq: { q: string; a: string }[] }) {
  const qs = faq.filter((x) => x.q && x.a)
  if (!qs.length) return null
  return (
    <section className="sect" id="questions">
      <h2>Questions fréquentes</h2>
      {qs.map((x) => (
        <details key={x.q}>
          <summary>{texteFaq(x.q)}</summary>
          <p>{texteFaq(x.a)}</p>
        </details>
      ))}
    </section>
  )
}

export function ListeGuides({ guides }: { guides: Guide[] }) {
  return (
    <ul className="g-liste">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link href={`/${GUIDES}/${g.slug}`}>
            <b>{g.h1 ?? g.title}</b>
            <span>{g.description}</span>
            <span className="g-date">Mis à jour le {dateFr(g.updatedAt ?? g.publishedAt)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
