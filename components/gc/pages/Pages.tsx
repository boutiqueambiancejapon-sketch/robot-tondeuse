/**
 * Pages du gabarit C : classement, usage, recul (avec le tableau des tailles d'image), marques et guide.
 */
import Link from 'next/link'
import { classementA } from '@/lib/ga/donnees'
import { adresseMarqueC, autresMarqueC, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, valeursSalon } from '@/lib/gc/donnees'
import { imageA, metres } from '@/lib/gc/salon'
import type { PageReculC, PageUsageC, SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { GrilleAutresC, LienAutresC } from './Autres'
import { ListeC } from './Liste'

export function ClassementC({ c, f }: { c: SiteC; f: FichesSite }) {
  const items = classementA(f)
  return <ListeC titre={c.classement.titre} intro={c.classement.intro} items={items} note={c.noteMethode} avant={<LienAutresC c={c} f={f} />} />
}

export function UsageC({ c, f, u }: { c: SiteC; f: FichesSite; u: PageUsageC }) {
  const i = c.usages.indexOf(u)
  return <ListeC titre={u.titre} intro={u.intro} regles={u.regles.map((r) => r.texte)} teinte={`l${(i % 4) + 1}`} items={listeUsage(f, u)} sections={u.sections} note={c.noteMethode} />
}

export function ReculC({ c, f, r }: { c: SiteC; f: FichesSite; r: PageReculC }) {
  const items = listeRecul(f, r)
  const ust = r.pose === 'mur'
  const tableau = (
    <div className="tablew">
      <h2>Taille d’image à chaque distance</h2>
      <table className="reculs">
        <thead>
          <tr>
            <th>Modèle</th>
            {r.distances.map((d) => (
              <th key={d}>{metres(d, ust ? 2 : d % 1 ? 1 : 0).replace(',0 m', ' m')}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((x) => (
            <tr key={x.p.id}>
              <th>
                <Link href={x.href}>{x.nom}</Link>
              </th>
              {r.distances.map((d) => {
                const i = imageA(valeursSalon(x.p), d)
                return <td key={d}>{i.statut === 'ok' ? `${i.image.pouces} po` : i.statut === 'loin' ? 'trop loin' : 'trop près'}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">Diagonale au plus grand angle, calculée avec le rapport de projection publié et bornée par la taille d’image maximale annoncée.</p>
    </div>
  )
  return <ListeC titre={r.titre} intro={r.intro} teinte={ust ? 'l2' : r.pose === 'plafond' ? 'l4' : 'l3'} items={items} avant={tableau} sections={r.sections} note={c.noteMethode} />
}

export function MarqueC({ c, f, id }: { c: SiteC; f: FichesSite; id: string }) {
  const m = marquesServiesC(c, f).find((x) => x.id === id)
  if (!m) return null
  const autres = autresMarqueC(f, m.id)
  const grille = autres.length ? <GrilleAutresC titre={m.notes ? `Autres modèles ${m.nom} sur Amazon` : `Les modèles ${m.nom} sur Amazon`} items={autres} /> : null
  return <ListeC titre={m.notes ? `Vidéoprojecteur ${m.nom} : les modèles comparés` : `Vidéoprojecteur ${m.nom} : les modèles sur Amazon`} intro={m.intro} teinte="l4" items={produitsMarqueC(f, m.nom)} note={c.noteMethode} avant={grille} />
}

export function MarquesIndexC({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <main id="main-content">
      <section className="lhero l4">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> › Marques
          </p>
          <h1>{c.indexMarques.titre}</h1>
          <p>{c.indexMarques.intro}</p>
        </div>
      </section>
      <section className="wrap sec marques">
        {marquesServiesC(c, f).map((m) => {
          const compte = [m.notes ? `${m.notes} noté${m.notes > 1 ? 's' : ''}` : '', m.autres ? `${m.autres} autre${m.autres > 1 ? 's' : ''} sur Amazon` : ''].filter(Boolean).join(', ')
          return (
            <Link key={m.id} className="card" href={adresseMarqueC(c, m.id)}>
              <b>{m.nom}</b>
              <span className="pr">
                {compte} · {m.intro}
              </span>
            </Link>
          )
        })}
      </section>
    </main>
  )
}

export function GuideC({ c }: { c: SiteC }) {
  const g = c.guide
  return (
    <main id="main-content">
      <section className="lhero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> › Bien choisir
          </p>
          <h1>{g.titre}</h1>
          <p>{g.intro}</p>
        </div>
      </section>
      <div className="wrap sec prose">
        {g.sections.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </section>
        ))}
        <p>
          <Link className="btn" href={`/${c.classement.slug}`}>
            Voir le classement
          </Link>
        </p>
      </div>
    </main>
  )
}
