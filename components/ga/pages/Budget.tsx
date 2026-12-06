/**
 * Hub par budget du gabarit A (propriétaire, 06/12/2026) : tout vient du générateur commun (lib/budgets.ts). Podium,
 * liste notée sous le plafond, sections et FAQ calculées (texte rédigé en complément s'il existe), autres paliers.
 */
import Link from 'next/link'
import type { HubBudget } from '@/lib/budgets'
import { budgetsA, produitsBudgetA } from '@/lib/ga/budgets'
import { dateReleveA } from '@/lib/ga/donnees'
import { dateFr } from '@/lib/ga/format'
import type { SiteA } from '@/lib/ga/types'
import type { FichesSite } from '@/niches/types'
import { PodiumA } from '../Podium'
import { ListeNotee } from './Listes'

export function BudgetA({ a, f, h }: { a: SiteA; f: FichesSite; h: HubBudget }) {
  const items = produitsBudgetA(f, h)
  const releve = dateReleveA(f)
  const autres = budgetsA(a, f).filter((x) => x.slug !== h.slug)
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: h.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.r } })) }
  return (
    <main className="wrap" id="main-content">
      <p className="crumb">
        <Link href="/">Accueil</Link> › <Link href={`/${a.classements[0].slug}`}>Classement</Link> › {h.court}
      </p>
      <h1 className="h1-page">{h.titre}</h1>
      <p className="intro">{h.intro}</p>
      <p className="k">{`${items.length} modèle${items.length > 1 ? 's' : ''} noté${items.length > 1 ? 's' : ''}${releve ? ` · prix Amazon du ${dateFr(releve)}` : ''}`}</p>
      {items.length >= 3 && <PodiumA items={items} />}
      <ListeNotee items={items} local />
      <p className="sub">{a.noteMethode}</p>
      <div className="prose">
        {h.sections.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>Questions fréquentes</h2>
          {h.faq.map((x) => (
            <details key={x.q}>
              <summary>{x.q}</summary>
              <p>{x.r}</p>
            </details>
          ))}
        </section>
      </div>
      {autres.length > 0 && (
        <section className="sec">
          <h2>Les autres budgets</h2>
          <ul className="puces">
            {autres.map((x) => (
              <li key={x.slug}>
                <Link href={`/${x.slug}`}>{x.court}</Link> <small>{x.notes.length}</small>
              </li>
            ))}
          </ul>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </main>
  )
}
