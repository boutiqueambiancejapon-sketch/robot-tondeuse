/** En-tête et pied du gabarit A (maquette validée le 29/11/2026) : logo à mascotte, navigation, menu iPhone. */
import Image from 'next/image'
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import type { SiteA } from '@/lib/ga/types'
import { budgetsIndexablesA } from '@/lib/ga/budgets'
import { groupesMenu } from '@/lib/ga/menu'
import { MenuA } from './Menu'

export function EnteteA({ a, f }: { a: SiteA; f: FichesSite }) {
  const m = a.mascotte.image
  return (
    <header className="hd">
      <div className="wrap">
        <Link className="logo" href="/">
          <Image src={m.src} alt="" width={m.largeur} height={m.hauteur} priority />
          <span className="logo-t">{a.logo[0]} <i>{a.logo[1]}</i></span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {a.nav.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <span className="sp" />
        <MenuA groupes={groupesMenu(a, f)} />
      </div>
    </header>
  )
}

export function PiedA({ a, f }: { a: SiteA; f: FichesSite }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <nav aria-label="Pied de page">
          {a.pied.liens.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        {budgetsIndexablesA(a, f).length > 0 && (
          <nav aria-label="Par budget">
            {budgetsIndexablesA(a, f).map((h) => (
              <Link key={h.slug} href={`/${h.slug}`}>
                {h.court}
              </Link>
            ))}
          </nav>
        )}
        {a.pied.texte}
      </div>
    </footer>
  )
}
