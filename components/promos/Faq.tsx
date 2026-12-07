import { FaqQuestions } from '@/components/faq/Faq'
export type FaqItem = { q: string; a: string }

/** FAQ en accordéon natif (details.acc) : lisible et dépliable sans JavaScript. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div>
      <FaqQuestions items={items.map((item) => ({ q: item.q, r: item.a }))} classe="acc" />
    </div>
  )
}
