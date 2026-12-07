import { Faq } from '@/components/faq/Faq'
import type { FaqC } from '@/lib/gc/types'

/** FAQ des pages du gabarit C : questions en H3 dans l'accordéon, JSON-LD FAQPage identique (components/faq/Faq.tsx). */
export function FaqHub({ titre, items }: { titre: string; items: FaqC[] }) {
  return <Faq titre={titre} items={items} id="faq-hub" classeSection="sect faq-hub" />
}
