/**
 * Bloc « Tout sur <Marque> » (propriétaire, 13/12/2026) : relie entre elles toutes les pages d'une même marque (promo,
 * Black Friday, avis, guide de gamme, collection, blog, duels) et les hubs des bons plans. Commun à tous les sites du
 * moteur : chaque gabarit calcule ses liens (lib/maillage-qrt.ts, lib/gc/maillage.ts) ; ici, aucun mot de niche.
 * Règles : jamais de lien vers une page en 404 ou en noindex (filtré par les calculs), jamais la page en cours, des
 * pastilles qui passent à la ligne sur iPhone.
 */
import Link from 'next/link'
import { fx } from '@/lib/i18n/langue'

export type LienMarque = { href: string; label: string }

const sans = (l: LienMarque[], actuel?: string) => {
  const vus = new Set<string>(actuel ? [actuel] : [])
  return l.filter((x) => (vus.has(x.href) ? false : (vus.add(x.href), true)))
}

export function ToutSurMarque({ marque, liens, hubs = [], actuel, classe }: { marque: string; liens: LienMarque[]; hubs?: LienMarque[]; /** Adresse de la page en cours : jamais de lien vers elle-même. */ actuel?: string; /** Classe du gabarit (couleurs du site). */ classe?: string }) {
  const l = sans(liens, actuel)
  const h = sans(hubs, actuel).filter((x) => !l.some((y) => y.href === x.href))
  if (l.length + h.length < 2) return null
  const id = `tout-${marque.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <nav className={`tout-marque${classe ? ` ${classe}` : ''}`} aria-labelledby={id}>
      <p className="tout-marque-titre" id={id}>{fx(`Tout sur ${marque}`, `Alles over ${marque}`)}</p>
      <ul className="tout-marque-liens">
        {l.map((x) => (
          <li key={x.href}>
            <Link href={x.href}>{x.label}</Link>
          </li>
        ))}
      </ul>
      {h.length > 0 && (
        <ul className="tout-marque-hubs">
          {h.map((x) => (
            <li key={x.href}>
              <Link href={x.href}>{x.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
