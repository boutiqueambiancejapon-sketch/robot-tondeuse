/**
 * FAQ commune à tous les sites produits (propriétaire, 07/12/2026) : chaque question est un vrai intertitre H3 dans le
 * <summary> de l'accordéon, sous un H2 « Questions fréquentes sur <sujet> » ; jamais le triangle du navigateur (icône
 * plus/moins dessinée en CSS, app/faq.css) ; le JSON-LD FAQPage reprend mot pour mot les questions et réponses affichées.
 * Contrôles : tests/unit/faq-h3.test.tsx, scripts/usine/source-check.mjs (« faq-sans-h3 ») et pages-check (« faq-h3 »).
 */
import type { ReactNode } from 'react'
import { fx } from '@/lib/i18n/langue'

export type QuestionFaq = {
  q: string
  /** Réponse affichée : un texte (un paragraphe) ou un bloc déjà mis en forme. */
  r: ReactNode
  /** Texte brut de la réponse pour le JSON-LD, obligatoire quand `r` n'est pas un texte. */
  texte?: string
}

const brut = (x: QuestionFaq) => x.texte ?? (typeof x.r === 'string' ? x.r : '')

/** JSON-LD FAQPage, identique au texte affiché (gras **…** retiré). */
export function faqJsonLd(items: QuestionFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: brut(x).replace(/\*\*(.+?)\*\*/g, '$1') } })),
  }
}

/** Les questions seules (accordéon), pour un bloc qui pose lui-même son H2. `classe` garde le style propre au site. */
export function FaqQuestions({ items, classe }: { items: QuestionFaq[]; classe?: string }) {
  return (
    <>
      {items.map((x) => (
        <details key={x.q} className={classe ? `faq-q ${classe}` : 'faq-q'}>
          <summary>
            <h3>{x.q}</h3>
          </summary>
          {typeof x.r === 'string' ? <p>{x.r}</p> : x.r}
        </details>
      ))}
    </>
  )
}

/** Section complète : H2, questions en H3 et JSON-LD (désactivable si la page le pose déjà ailleurs). */
export function Faq({
  sujet,
  titre,
  items,
  id = 'faq',
  classe,
  classeSection,
  jsonLd = true,
}: {
  /** « le XGIMI Horizon 20 Max » → « Questions fréquentes sur le XGIMI Horizon 20 Max ». */
  sujet?: string
  /** Titre complet, quand « Questions fréquentes sur … » ne convient pas. */
  titre?: string
  items: QuestionFaq[]
  id?: string
  classe?: string
  classeSection?: string
  jsonLd?: boolean
}) {
  const qs = items.filter((x) => x.q && (brut(x) || x.r))
  if (!qs.length) return null
  return (
    <section className={classeSection ? `faq ${classeSection}` : 'faq'} aria-labelledby={id}>
      <h2 id={id}>{titre ?? (sujet ? fx(`Questions fréquentes sur ${sujet}`, `Veelgestelde vragen over ${sujet}`) : fx('Questions fréquentes', 'Veelgestelde vragen'))}</h2>
      <FaqQuestions items={qs} classe={classe} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(qs)).replace(/</g, '\\u003c') }} />}
    </section>
  )
}
