/**
 * En-tête et pied du gabarit C, boutique V2 (préversion validée le 02/12/2026) : bandeau nuit, logo à Pop, rubriques
 * (ordinateur) et panneau « Choisir par critère » avec le nombre de modèles de chaque critère. Les critères mènent
 * à la liste filtrée (#type=ust) ; les marques, usages et reculs à leurs pages.
 */
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import { produitsA } from '@/lib/ga/donnees'
import { pagePrixC } from '@/lib/gc/prix'
import { adresseFiltreC, adresseMarqueC, budgetsIndexables, lienBudgetC, marquesServiesC, notesUsage, reculsServis, usagesServis } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { BUDGETS, TYPES, budget, est4k, lumiereV2, lumsV2, prixV2, typesV2 } from '@/lib/gc/v2'
import { Criteres } from './Criteres'
import { Pop } from './Pop'
import { themesC } from './routes'

export type GroupeCritere = { titre: string; liens: { href: string; label: string; n: number }[] }

export function groupesCriteres(c: SiteC, f: FichesSite, avecGuides = true): GroupeCritere[] {
  const xs = produitsA(f)
  // Filtre remplacé par une vraie page (hub « type=ust » → /videoprojecteur-ultra-courte-focale) : le lien y mène.
  const a = (ancre: string) => adresseFiltreC(c, f, ancre)
  const prix = pagePrixC(c, f)
  const n = (t: (p: (typeof xs)[number]) => boolean) => xs.filter(t).length
  const g: GroupeCritere[] = [
    { titre: 'Où le poser', liens: TYPES.map(([k, l]) => ({ href: a(`type=${k}`), label: l, n: n((x) => typesV2(x.p).includes(k)) })) },
    // Budget : un hub par palier « moins de X € » (06/12/2026), seulement ceux qui s'indexent (3 modèles notés) ; le
    // filtre par tranche reste dans la grille de chaque hub. Sans hub budget (autres sites), les tranches du filtre.
    {
      titre: 'Budget',
      liens: [
        ...(budgetsIndexables(c, f).length
          ? budgetsIndexables(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court, n: notesUsage(f, u).length }))
          : BUDGETS.map(([k, l]) => ({ href: a(`budget=${k}`), label: l, n: n((x) => budget(prixV2(f, x.p)) === k) }))),
        // Page « prix d'un … » (lib/prix.ts), seulement quand elle s'indexe.
        ...(prix?.indexable ? [{ href: `/${prix.slug}`, label: 'Les prix, type par type', n: prix.modeles.length }] : []),
      ],
    },
    {
      titre: 'Image et lumière',
      liens: [
        { href: a('image=4k'), label: '4K', n: n((x) => est4k(x.p)) },
        { href: a('lumiere=laser'), label: 'Laser', n: n((x) => lumiereV2(x.p) === 'laser') },
        { href: a('lum=l2000'), label: '2 000 lumens et plus', n: n((x) => lumsV2(x.p).includes('l2000')) },
        { href: a('lum=l3000'), label: '3 000 lumens et plus', n: n((x) => lumsV2(x.p).includes('l3000')) },
      ],
    },
    { titre: 'Marque', liens: marquesServiesC(c, f).filter((m) => m.notes).map((m) => ({ href: adresseMarqueC(c, m.id), label: m.nom, n: m.notes + m.autres })) },
  ]
  if (avecGuides)
    g.push({
      titre: 'Par usage et par recul',
      liens: [...usagesServis(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court, n: 0 })), ...reculsServis(c, f).map((r) => ({ href: `/${r.slug}`, label: `Recul : ${r.court}`, n: 0 })), { href: `/${c.guide.slug}`, label: 'Bien choisir', n: 0 }],
    })
  // Blog à thèmes (06/12/2026) : un lien par thème qui a au moins un article ou un duel, jamais vers un thème vide.
  const themes = themesC()
  if (avecGuides && themes.length) g.push({ titre: 'Guides', liens: [...themes.map((t) => ({ href: `/guides/${t.t.slug}`, label: t.t.nom, n: t.items.length })), { href: '/guides', label: 'Tous les guides', n: 0 }] })
  return g.map((x) => ({ ...x, liens: x.liens.filter((l) => l.n || x.titre === 'Par usage et par recul' || x.titre === 'Guides') }))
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
          {[...c.nav.map((l) => lienBudgetC(c, f, l)).filter((l) => l !== null), ...(themesC().length ? [{ href: '/guides', label: 'Guides' }] : [])].map((l) => (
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
