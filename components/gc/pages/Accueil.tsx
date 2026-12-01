/**
 * Accueil du gabarit C (maquette C du 02/12/2026) : question du soir, canapé, tuiles par usage, test du salon,
 * 4 premiers du classement, suivi du prix (dans le navigateur, sans e-mail).
 */
import Link from 'next/link'
import { classementA, produitsA } from '@/lib/ga/donnees'
import { usagesServis, valeursSalon } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { CarteC } from '../Carte'
import { Canape, Pop } from '../Pop'
import { TestSalon } from '../TestSalon'

const TUILES = ['u1', 'u2', 'u3', 'u4']

export function AccueilC({ c, f }: { c: SiteC; f: FichesSite }) {
  const top = classementA(f).slice(0, 4)
  const produits = produitsA(f).map((x) => ({ id: x.p.id, nom: x.nom, href: x.href, v: valeursSalon(x.p) }))
  return (
    <main id="main-content">
      <section className="hero">
        <div className="wrap hi">
          <div>
            <h1>{c.accueil.titre}</h1>
            <p>{c.accueil.texte}</p>
            <a className="btn" href="#test">
              Faire le test
            </a>
          </div>
          <Canape />
        </div>
      </section>

      <section className="wrap us" aria-label="Par usage">
        {usagesServis(c, f).slice(0, 4).map((u, i) => (
          <Link key={u.slug} className={`ut ${TUILES[i]}`} href={`/${u.slug}`}>
            <b>{u.court}</b>
            <span>{u.tuile}</span>
          </Link>
        ))}
      </section>

      <TestSalon produits={produits} lien={`/${c.classement.slug}`} />

      <section className="wrap sec">
        <h2>{c.accueil.classementTitre}</h2>
        <p className="sub">{c.noteMethode}</p>
        <div className="cards">
          {top.map((x) => (
            <CarteC key={x.p.id} x={x} />
          ))}
        </div>
      </section>

      <section className="wrap alert">
        <Pop pose="telecommande" />
        <div>
          <h2>Suivez le prix d’un projecteur</h2>
          <p>Sur chaque fiche, « Suivre le prix » garde le prix du jour dans votre navigateur. À votre retour, la fiche dit s’il a baissé. Aucun e-mail, aucun compte.</p>
        </div>
        <Link className="btn" href={`/${c.classement.slug}`}>
          Choisir un modèle
        </Link>
      </section>
    </main>
  )
}
