import Image from 'next/image'
import { PriceRows } from '@/components/blog/PriceRows'
import type { PromoRobot } from '@/lib/promos'

/**
 * Les robots les plus haut de gamme d'une marque, avec le prix chez chaque marchand.
 * Prix Amazon, Cdiscount et Fnac relevés et datés (PriceRows) ; jamais le prix écrit dans la fiche. Aucun prix barré.
 */
export function TopRobots({ robots }: { robots: PromoRobot[] }) {
  return (
    <div className="stack" data-place="promos-top-robots">
      {robots.map((r) => (
        <article key={r.slug} className="card stack" data-robot={r.name}>
          <div className="top-robot">
            {r.image ? <Image src={r.image} alt="" width={152} height={116} sizes="76px" /> : null}
            <div>
              <h3>{r.name}</h3>
            </div>
          </div>
          <PriceRows name={r.name} amazonUrl={r.amazonUrl ?? ''} />
        </article>
      ))}
    </div>
  )
}
