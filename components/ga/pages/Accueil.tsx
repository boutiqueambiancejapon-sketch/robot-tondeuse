/** Accueil du gabarit A (maquette validée le 29/11/2026) : plan de la maison, « votre logement », podium, situations. */
import Image from 'next/image'
import Link from 'next/link'
import { classementA, dateReleveA, produitsA } from '@/lib/ga/donnees'
import { dateFr } from '@/lib/ga/format'
import type { SiteA } from '@/lib/ga/types'
import type { FichesSite } from '@/niches/types'
import { MonLogement } from '../MonLogement'
import { PodiumA } from '../Podium'

export function AccueilA({ a, f }: { a: SiteA; f: FichesSite }) {
  const h = a.accueil
  const tous = produitsA(f)
  const releve = dateReleveA(f)
  return (
    <main className="wrap" id="main-content">
      <section className="hero">
        <div className="plan">
          <Image src={h.plan.src} alt={h.plan.alt} width={h.plan.largeur} height={h.plan.hauteur} priority sizes="(min-width: 1000px) 600px, 100vw" />
        </div>
        <div>
          <p className="k">
            {tous.length} {h.surtitre}
          </p>
          <h1>
            {h.titre} <em>{h.accent}</em> {h.titreFin}
          </h1>
          <p>{h.texte}</p>
          <a className="btn" href="#logement">
            Trouver mon robot
          </a>
        </div>
      </section>

      <MonLogement questions={a.logement} items={tous} mode="accueil" lien={`/${a.collection.slug}`} />

      <section className="sec">
        <h2>Le classement du moment</h2>
        <p className="sub">
          {a.noteMethode}
          {releve ? ` Prix Amazon du ${dateFr(releve)}.` : ''}
        </p>
        <PodiumA items={classementA(f)} />
        <p className="suite">
          <Link href={`/${a.classements[0].slug}`}>Tout le classement</Link>
        </p>
      </section>

      <section className="sec">
        <h2>Votre situation</h2>
        <p className="sub">Les questions qu’on se pose avant d’acheter.</p>
        <div className="situ">
          {h.situations.map((s) => (
            <Link key={s.href} className="st" href={s.href}>
              <Image src={s.image.src} alt={s.image.alt} width={s.image.largeur} height={s.image.hauteur} sizes="(min-width: 1000px) 360px, 120px" />
              <div>
                <b>{s.titre}</b>
                <span>{s.detail}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
