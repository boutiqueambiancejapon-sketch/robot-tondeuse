/**
 * FaqAccordion — questions fréquentes en <details>, sans script.
 * Les réponses viennent de l'en-tête de l'article : seul le gras **…** est interprété.
 * Server Component.
 */
import type { ReactNode } from 'react'
import { FaqQuestions } from '@/components/faq/Faq'

type FaqItem = { q: string; a: string }

function withBold(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}

export function FaqAccordion({ items = [] }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      <FaqQuestions items={items.map(({ q, a }) => ({ q, r: <p>{withBold(a)}</p>, texte: a }))} classe="acc" />
    </div>
  )
}
