/**
 * En-tête et pied du gabarit C, boutique V2 (préversion validée le 02/12/2026) : bandeau nuit, logo à Pop, rubriques
 * (ordinateur) et panneau « Choisir par critère » avec le nombre de modèles de chaque critère. Les critères mènent
 * à la liste filtrée (#type=ust) ; les marques, usages et reculs à leurs pages.
 */
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import { produitsA } from '@/lib/ga/donnees'
import { adresseMarqueC, marquesServiesC, reculsServis, usagesServis } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { BUDGETS, TYPES, budget, est4k, heureFr, jourFr, lumiereV2, lumsV2, prixV2, typesV2 } from '@/lib/gc/v2'
import { Criteres } from './Criteres'
import { Pop } from './Pop'

export type GroupeCritere = { titre: string; liens: { href: string; label: string; n: number }[] }

export function groupesCriteres(c: SiteC, f: FichesSite, avecGuides = true): GroupeCritere[] {
  const xs = produitsA(f)
  const L = `/${c.classement.slug}`
  const n = (t: (p: (typeof xs)[number]) => boolean) => xs.filter(t).length
  const g: GroupeCritere[] = [
    { titre: 'Où le poser', liens: TYPES.map(([k, l]) => ({ href: `${L}#type=${k}`, label: l, n: n((x) => typesV2(x.p).includes(k)) })) },
    { titre: 'Budget', liens: BUDGETS.map(([k, l]) => ({ href: `${L}#budget=${k}`, label: l, n: n((x) => budget(prixV2(f, x.p)) === k) })) },
    {
      titre: 'Image et lumière',
      liens: [
        { href: `${L}#image=4k`, label: '4K', n: n((x) => est4k(x.p)) },
        { href: `${L}#lumiere=laser`, label: 'Laser', n: n((x) => lumiereV2(x.p) === 'laser') },
        { href: `${L}#lum=l2000`, label: '2 000 lumens et plus', n: n((x) => lumsV2(x.p).includes('l2000')) },
        { href: `${L}#lum=l3000`, label: '3 000 lumens et plus', n: n((x) => lumsV2(x.p).includes('l3000')) },
      ],
    },
    { titre: 'Marque', liens: marquesServiesC(c, f).filter((m) => m.notes).map((m) => ({ href: adresseMarqueC(c, m.id), label: m.nom, n: m.notes + m.autres })) },
  ]
  if (avecGuides)
    g.push({
      titre: 'Par usage et par recul',
      liens: [...usagesServis(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court, n: 0 })), ...reculsServis(c, f).map((r) => ({ href: `/${r.slug}`, label: `Recul : ${r.court}`, n: 0 })), { href: `/${c.guide.slug}`, label: 'Bien choisir', n: 0 }],
    })
  return g.map((x) => ({ ...x, liens: x.liens.filter((l) => l.n || x.titre === 'Par usage et par recul') }))
}

export function GroupesHtml({ groupes, classe = 'groupe' }: { groupes: GroupeCritere[]; classe?: string }) {
  return groupes.map((g) => (
    <div key={g.titre} className={classe}>
      <h3>{g.titre}</h3>
      {g.liens.map((l) => (
        <a key={l.href} href={l.href}>
          <span>{l.label}</span>
          <span>{l.n || ''}</span>
        </a>
      ))}
    </div>
  ))
}

export function EnteteC({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/">
          <Pop />
          <span>
            {c.logo[0]}
            <b>{c.logo[1]}</b>
          </span>
        </Link>
        <nav className="nav" aria-label="Rubriques">
          {c.nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <Criteres>
          <GroupesHtml groupes={groupesCriteres(c, f)} />
        </Criteres>
      </div>
    </header>
  )
}

export function PiedC({ c, f }: { c: SiteC; f: FichesSite }) {
  const h = f.heures ?? {}
  const rel = Object.entries(h)
    .filter(([m]) => m !== 'Cdiscount')
    .map(([m, iso]) => `${m} le ${jourFr(iso)} à ${heureFr(iso)}`)
  return (
    <footer className="pied">
      <div className="wrap">
        <nav aria-label="Pied de page">
          {c.pied.liens.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p>
          <strong>Liens partenaires.</strong> {c.pied.texte}
        </p>
        <p>
          {rel.length ? `Derniers relevés de prix : ${rel.join(', ')} ; ils changent souvent. ` : ''}Aucun modèle n’a été essayé par le site : les chiffres viennent des fiches des fabricants.
        </p>
      </div>
    </footer>
  )
}
