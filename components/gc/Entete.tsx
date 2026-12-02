/** En-tête et pied du gabarit C (maquette C du 02/12/2026) : logo à Pop, navigation par usage, menu iPhone. */
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import { adresseMarqueC, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, reculsServis, usagesServis } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { MenuC, type GroupeMenuC } from './Menu'
import { Pop } from './Pop'

const modeles = (n: number) => `${n} modèle${n > 1 ? 's' : ''}`

function groupes(c: SiteC, f: FichesSite): GroupeMenuC[] {
  return [
    { titre: 'Choisir', liens: [{ href: `/${c.classement.slug}`, label: 'Le classement' }, { href: `/${c.guide.slug}`, label: 'Bien choisir' }, { href: '/#test', label: 'Le test du salon' }] },
    { titre: 'Par usage', liens: usagesServis(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court, detail: modeles(listeUsage(f, u).length) })) },
    { titre: 'Par recul', liens: reculsServis(c, f).map((r) => ({ href: `/${r.slug}`, label: r.court, detail: modeles(listeRecul(f, r).length) })) },
    { titre: 'Marques', liens: marquesServiesC(c, f).map((m) => ({ href: adresseMarqueC(c, m.id), label: m.nom, detail: modeles(produitsMarqueC(f, m.nom).length) })) },
  ]
}

export function EnteteC({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <header className="hd">
      <div className="wrap">
        <Link className="logo" href="/">
          <Pop />
          <span>
            {c.logo[0]}
            <span>{c.logo[1]}</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {c.nav.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <MenuC groupes={groupes(c, f)} />
      </div>
    </header>
  )
}

export function PiedC({ c }: { c: SiteC }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <nav aria-label="Pied de page">
          {c.pied.liens.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p>{c.pied.texte}</p>
      </div>
    </footer>
  )
}
