/**
 * Morceaux de la page guide du gabarit C : bloc « En bref », sommaire (repliable en haut sur iPhone, colonne
 * collante sur ordinateur), questions fréquentes en <details> (texte identique au JSON-LD FAQPage) et liste de guides.
 */
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { dateFr } from '@/lib/ga/donnees'
import { GUIDES, texteFaq, type Guide } from '@/lib/gc/guides'
import type { TocItem } from '@/lib/toc'
import { classeListe } from '../Listes'
import { FaqQuestions } from '@/components/faq/Faq'
import { fx } from '@/lib/i18n/langue'

export function EnBrefGuide({ points }: { points: string[] }) {
  if (!points.length) return null
  return (
    <aside className="g-bref" aria-label={fx('En bref', 'In het kort')}>
      <p className="g-eti">{fx('En bref', 'In het kort')}</p>
      <ul className={classeListe(false, points)}>
        {points.map((p) => (
          <li key={p.slice(0, 60)}>{texteFaq(p)}</li>
        ))}
      </ul>
    </aside>
  )
}

function Liens({ toc }: { toc: TocItem[] }) {
  return (
    <ol className="nums sommaire">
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
      <summary>
        Sommaire
        <ChevronDown className="som-chevron" aria-hidden="true" />
      </summary>
      <nav aria-label={fx('Sommaire', 'Inhoud')}>
        <Liens toc={toc} />
      </nav>
    </details>
  )
}

/** Sommaire de la colonne collante (ordinateur). */
export function SommaireCote({ toc }: { toc: TocItem[] }) {
  if (toc.length < 2) return null
  return (
    <nav className="g-som-cote" aria-label={fx('Sommaire', 'Inhoud')}>
      <p className="g-eti">{fx('Sommaire', 'Inhoud')}</p>
      <Liens toc={toc} />
    </nav>
  )
}

export function FaqGuide({ faq, sujet }: { faq: { q: string; a: string }[]; sujet?: string }) {
  const qs = faq.filter((x) => x.q && x.a)
  if (!qs.length) return null
  return (
    <section className="sect" id="questions">
      <h2>{sujet ? fx(`Questions fréquentes sur ${sujet}`, `Veelgestelde vragen over ${sujet}`) : fx('Questions fréquentes', 'Veelgestelde vragen')}</h2>
      <FaqQuestions items={qs.map((x) => ({ q: texteFaq(x.q), r: texteFaq(x.a) }))} />
    </section>
  )
}

/** Liste d'un thème : articles et duels, même rendu que ListeGuides. */
export function ListeLiens({ items }: { items: { href: string; titre: string; description: string; date?: string }[] }) {
  return (
    <ul className="g-liste">
      {items.map((g) => (
        <li key={g.href}>
          <Link href={g.href}>
            <b>{g.titre}</b>
            <span>{g.description}</span>
            {g.date && <span className="g-date">{fx('Mis à jour le', 'Bijgewerkt op')} {dateFr(g.date)}</span>}
          </Link>
        </li>
      ))}
    </ul>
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
            <span className="g-date">{fx('Mis à jour le', 'Bijgewerkt op')} {dateFr(g.updatedAt ?? g.publishedAt)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
