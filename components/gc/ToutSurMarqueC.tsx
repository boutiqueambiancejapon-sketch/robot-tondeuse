/** Bloc « Tout sur <Marque> » du gabarit C (lib/gc/maillage.ts) : un bloc par marque, deux au plus (duel). */
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { liensMarqueC } from '@/lib/gc/maillage'
import { ToutSurMarque } from '@/components/marque/ToutSurMarque'

export function ToutSurMarqueC({ c, f, marques, actuel }: { c: SiteC; f: FichesSite; marques: (string | null | undefined)[]; actuel?: string }) {
  const l = [...new Set(marques.filter((m): m is string => Boolean(m)))].slice(0, 2)
  return (
    <>
      {l.map((m) => {
        const r = liensMarqueC(c, f, m)
        return r ? <ToutSurMarque key={m} marque={m} liens={r.liens} hubs={r.hubs} actuel={actuel} classe="sect" /> : null
      })}
    </>
  )
}
