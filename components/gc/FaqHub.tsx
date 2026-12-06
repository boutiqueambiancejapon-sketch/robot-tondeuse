import type { FaqC } from '@/lib/gc/types'

/** FAQ des pages du gabarit C, en accordéon, avec son JSON-LD FAQPage identique au texte affiché. */
export function FaqHub({ titre, items }: { titre: string; items: FaqC[] }) {
  if (!items.length) return null
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.r } })) }
  return (
    <section className="sect faq-hub" aria-labelledby="faq-hub">
      <h2 id="faq-hub">{titre}</h2>
      {items.map((x) => (
        <details key={x.q}>
          <summary>{x.q}</summary>
          <p>{x.r}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </section>
  )
}
