/**
 * Quel Robot Tondeuse : bloc « Tout sur <Marque> » de chaque page d'une marque (lib/maillage-qrt.ts), et liste des bons
 * plans par marque des hubs (/deals, /code-promo, /black-friday-robot-tondeuse, /idee-cadeau-robot-tondeuse).
 */
import Link from 'next/link'
import { bonsPlansParMarqueQrt, liensMarqueQrt } from '@/lib/maillage-qrt'
import { ToutSurMarque } from './ToutSurMarque'

/** Un bloc par marque (deux pour un duel de marques). */
export function ToutSurMarqueQrt({ marques, actuel }: { marques: (string | null | undefined)[]; actuel?: string }) {
  const l = [...new Set(marques.filter((m): m is string => Boolean(m)))].slice(0, 2)
  if (!l.length) return null
  return (
    <>
      {l.map((m) => {
        const { liens, hubs } = liensMarqueQrt(m)
        return <ToutSurMarque key={m} marque={m} liens={liens} hubs={hubs} actuel={actuel} />
      })}
    </>
  )
}

/** Hubs des bons plans : une ligne par marque, avec ses pages Promo, Black Friday et Code promo. */
export function BonsPlansParMarque({ titre, actuel }: { titre: string; actuel?: string }) {
  const lignes = bonsPlansParMarqueQrt()
  if (!lignes.length) return null
  return (
    <section className="stack" aria-labelledby="bons-plans-marques">
      <h2 id="bons-plans-marques" className="h-md">
        {titre}
      </h2>
      <ul className="bp-marques">
        {lignes.map((l) => (
          <li key={l.marque}>
            <b>{l.marque}</b>
            <span>
              {l.liens
                .filter((x) => x.href !== actuel)
                .map((x) => (
                  <Link key={x.href} href={x.href} aria-label={`${x.label} ${l.marque}`}>
                    {x.label}
                  </Link>
                ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
