/**
 * En-tête et pied du gabarit C, boutique V2 (préversion validée le 02/12/2026) : bandeau nuit, logo à Pop, rubriques
 * (ordinateur) et panneau « Choisir par critère » avec le nombre de modèles de chaque critère. Les critères mènent
 * à la liste filtrée (#type=ust) ; les marques, usages et reculs à leurs pages.
 */
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import { produitsA } from '@/lib/ga/donnees'
import { pagePrixC } from '@/lib/gc/prix'
import { adresseFiltreC, adresseMarqueC, budgetsIndexables, lienBudgetC, marquesServiesC, notesUsage, reculsServis, usagesServis, usageIndexable } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import { profilC, type GroupeCritereC } from '@/lib/gc/profil'
import { Criteres } from './Criteres'
import { EnteteMenuQrt } from './MenuQrt'
import type { DonneesMenu } from '@/lib/server/menu-v3'
import { Mascotte } from './Mascotte'
import { themesC } from './routes'
import { fx } from '@/lib/i18n/langue'
import { GUIDES, NOM_GUIDES } from '@/lib/gc/adresse-guides'

export type GroupeCritere = GroupeCritereC

export function groupesCriteres(c: SiteC, f: FichesSite, avecGuides = true): GroupeCritere[] {
  const xs = produitsA(f)
  // Filtre remplacé par une vraie page (hub « type=ust » → /videoprojecteur-ultra-courte-focale) : le lien y mène.
  const a = (ancre: string) => adresseFiltreC(c, f, ancre)
  const prix = pagePrixC(c, f)
  const n = (t: (p: (typeof xs)[number]) => boolean) => xs.filter(t).length
  const P = profilC()
  // Budget : un hub par palier « moins de X € » (06/12/2026), seulement ceux qui s'indexent (3 modèles notés) ; le
  // filtre par tranche reste dans la grille de chaque hub. Sans hub budget (autres sites), les tranches du filtre.
  const budget: GroupeCritere = {
    titre: 'Budget',
    liens: [
      ...(budgetsIndexables(c, f).length
        ? budgetsIndexables(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court, n: notesUsage(f, u).length }))
        : P.budgets.map(([k, l]) => ({ href: a(`budget=${k}`), label: l, n: n((x) => P.budget(prixV2(f, x.p)) === k) }))),
      // Page « prix d'un … » (lib/prix.ts), seulement quand elle s'indexe.
      ...(prix?.indexable ? [{ href: `/${prix.slug}`, label: 'Les prix, type par type', n: prix.modeles.length }] : []),
    ],
  }
  const g: GroupeCritere[] = [
    ...(P.panneau ? P.panneau({ a, n: (t) => n((x) => t(x.p)), budget }) : [budget]),
    { titre: fx('Marque', 'Merk'), liens: marquesServiesC(c, f).filter((m) => m.notes).map((m) => ({ href: adresseMarqueC(c, m.id), label: m.nom, n: m.notes + m.autres })) },
  ]
  if (avecGuides)
    g.push({
      titre: P.titreUsages,
      liens: [...usagesServis(c, f).filter((u) => usageIndexable(f, u)).map((u) => ({ href: `/${u.slug}`, label: u.court, n: 0 })), ...reculsServis(c, f).map((r) => ({ href: `/${r.slug}`, label: `${fx('Recul :', 'Kijkafstand:')} ${r.court}`, n: 0 })), { href: `/${c.guide.slug}`, label: fx('Bien choisir', 'Goed kiezen'), n: 0 }],
    })
  // Blog à thèmes (06/12/2026) : un lien par thème qui a au moins un article ou un duel, jamais vers un thème vide.
  const themes = themesC()
  if (avecGuides && themes.length) g.push({ titre: NOM_GUIDES, liens: [...themes.map((t) => ({ href: `/${GUIDES}/${t.t.slug}`, label: t.t.nom, n: t.items.length })), { href: `/${GUIDES}`, label: fx('Tous les guides', 'Alle gidsen'), n: 0 }] })
  return g.map((x) => ({ ...x, liens: x.liens.filter((l) => l.n || x.titre === P.titreUsages || x.titre === NOM_GUIDES) }))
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

export function EnteteC({ c, f, menu }: { c: SiteC; f: FichesSite; menu?: DonneesMenu }) {
  const haut = (
    <>
        <Link className="logo" href="/">
          <Mascotte />
          <span>
            {c.logo[0]}
            <b>{c.logo[1]}</b>
            {c.logo[2]}
          </span>
        </Link>
        <nav className="nav" aria-label={fx('Rubriques', 'Rubrieken')}>
          {[...c.nav.map((l) => lienBudgetC(c, f, l)).filter((l) => l !== null), ...(themesC().length ? [{ href: `/${GUIDES}`, label: NOM_GUIDES }] : [])].map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        {profilC().Bascule?.()}
    </>
  )
  // QRT (18/12/2026) : le menu complet d'avant (MenuV3) remplace le panneau « Choisir par critère ».
  if (menu) return <EnteteMenuQrt menu={menu}>{haut}</EnteteMenuQrt>
  return (
    <header className="top">
      <div className="wrap">
        {haut}
        <Criteres>
          <GroupesHtml groupes={groupesCriteres(c, f)} />
        </Criteres>
      </div>
    </header>
  )
}
