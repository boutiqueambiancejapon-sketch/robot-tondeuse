/** Hub « robots laveurs » et guide « choisir » du gabarit A : texte court du dossier du site + listes calculées. */
import Link from 'next/link'
import { collectionsA } from '@/lib/ga/adresses'
import { budgetsIndexablesA } from '@/lib/ga/budgets'
import { produitsA } from '@/lib/ga/donnees'
import type { PageTexte, SiteA } from '@/lib/ga/types'
import type { FichesSite } from '@/niches/types'
import { GrilleA } from '../Carte'

function Corps({ t, crumb, children }: { t: PageTexte; crumb: string; children?: React.ReactNode }) {
  return (
    <main className="wrap" id="main-content">
      <p className="crumb">
        <Link href="/">Accueil</Link> › {crumb}
      </p>
      <h1 className="h1-page">{t.titre}</h1>
      <p className="intro">{t.intro}</p>
      <div className="prose">
        {t.sections.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </div>
      {children}
    </main>
  )
}

export function HubA({ a, f }: { a: SiteA; f: FichesSite }) {
  const tous = produitsA(f)
  const rouleau = tous.filter((x) => /rouleau/i.test(String(x.p.caracteristiques.serpillere ?? '')))
  const patins = tous.filter((x) => /patin|lingette/i.test(String(x.p.caracteristiques.serpillere ?? '')))
  return (
    <Corps t={a.hub} crumb="Robots laveurs">
      <section className="sec">
        <h2>Robots à rouleau ({rouleau.length})</h2>
        <GrilleA items={rouleau} />
      </section>
      <section className="sec">
        <h2>Robots à patins ou lingettes rotatifs ({patins.length})</h2>
        <GrilleA items={patins} />
      </section>
      <p className="sub">
        Les autres robots du site n’ont pas de type de serpillière publié : <Link href={`/${a.collection.slug}`}>voir tous les robots</Link>.
      </p>
    </Corps>
  )
}

export function GuideA({ a, f }: { a: SiteA; f: FichesSite }) {
  return (
    <Corps t={a.guide} crumb="Bien choisir">
      <section className="sec">
        <h2>Les listes par situation</h2>
        <ul className="puces">
          {collectionsA(f).map((c) => (
            <li key={c.def.id}>
              <Link href={`/${c.categorie}/${c.def.id}`}>
                {c.def.label} <small>{c.nombre}</small>
              </Link>
            </li>
          ))}
          {a.classements.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`}>{c.titre.split(' : ')[0]}</Link>
            </li>
          ))}
          {budgetsIndexablesA(a, f).map((h) => (
            <li key={h.slug}>
              <Link href={`/${h.slug}`}>{h.titre.split(' : ')[0]}</Link>
            </li>
          ))}
        </ul>
      </section>
    </Corps>
  )
}
