/**
 * Fiche d'une gamme du gabarit A (maquette fiche.html validée le 29/11/2026) : note, l'essentiel, versions, scène de
 * Zou, radar face à 2 concurrents, questions, caractéristiques sourcées, FAQ ; colonne d'achat collante.
 */
import Image from 'next/image'
import Link from 'next/link'
import { axesA, valeurA, type ProduitA } from '@/lib/ga/donnees'
import { concurrentsA, lignePreuve, rangTexte, texteFiche } from '@/lib/ga/fiche'
import { euros } from '@/lib/ga/format'
import type { SiteA } from '@/lib/ga/types'
import { adresseMarque } from '@/lib/ga/adresses'
import type { FichesSite } from '@/niches/types'
import { AchatA } from '../Achat'
import { AlertePrix, alertePrixVisible } from '@/components/alertes/Alertes'
import { lienAmazon } from '../Lien'
import { NoteA } from '../Note'
import { PhotoA } from '../Photo'
import { RadarA } from '../Radar'

export function FicheA({ a, f, x }: { a: SiteA; f: FichesSite; x: ProduitA }) {
  const t = texteFiche(f, x)
  const vs = x.p.versions ?? []
  const rivaux = concurrentsA(f, x)
  const series = [x, ...rivaux].map((y) => y.serie).filter((s): s is NonNullable<typeof s> => s !== null)
  const marque = a.marques.find((m) => m.nom === x.p.marque)
  const h = valeurA(f, x.p, 'hauteur_mm')
  const canape = a.accueil.situations.find((s) => s.href.endsWith('extra-plats'))?.image
  const titre = vs.length > 1 ? `${x.nom} : avis et prix des ${vs.length} versions` : `${x.nom} : avis, caractéristiques et prix`
  return (
    <main className="wrap fl" id="main-content">
      <article>
        <p className="crumb">
          <Link href="/">Accueil</Link> › <Link href={`/${a.hub.slug}`}>Robots laveurs</Link> ›{' '}
          {marque ? <Link href={adresseMarque(a, marque.id)}>{marque.nom}</Link> : x.p.marque} › {x.p.modele}
        </p>
        <div className="fh">
          <PhotoA src={x.p.image} nom={x.nom} marque={x.p.marque} taille={500} prioritaire />
          <div>
            <h1>{titre}</h1>
            <span className="by">{lignePreuve(x).toUpperCase()} · AUCUN ESSAI PAR LE SITE</span>
          </div>
        </div>
        <div className="score">
          <NoteA note={x.note.note} classe="big" />
          <p>
            <b>{rangTexte(f, x)}</b> {a.noteMethode}
          </p>
        </div>

        <section className="ess">
          <h2>L’essentiel en 30 secondes</h2>
          <dl>
            {t.pour && (<div><dt>Pour vous si</dt><dd>{t.pour}</dd></div>)}
            {t.contre && (<div><dt>Pas pour vous si</dt><dd>{t.contre}</dd></div>)}
            {t.inconnu && (<div><dt>Ce qu’on ne sait pas</dt><dd>{t.inconnu}</dd></div>)}
          </dl>
        </section>

        <h2 className="k titre-k">{vs.length > 1 ? 'Choisir sa version' : 'La version vendue sur Amazon'}</h2>
        <div className="vers">
          {vs.map((v) => (
            <a key={v.asin} className="v" href={lienAmazon(v.asin)} rel="sponsored nofollow noopener" target="_blank">
              <div>
                <b>{v.nom}</b>
                <span>{v.detail ?? `ASIN ${v.asin}`}</span>
              </div>
              <em>{v.prix ? euros(v.prix) : 'voir le prix'}</em>
            </a>
          ))}
        </div>
        <p className="mono note-prix">PRIX AMAZON {x.p.prix_lu_le ? `DU ${x.p.prix_lu_le.split('-').reverse().join('/')}` : 'AU CLIC'} · LIENS PARTENAIRES</p>

        {canape && (
          <figure className="scene">
            <Image src={canape.src} alt={canape.alt} width={canape.largeur} height={canape.hauteur} sizes="(min-width: 1000px) 300px, 100vw" />
            <figcaption>{h ? `Passera-t-il sous votre canapé ? ${x.p.marque} publie ${h} de haut : comptez 5 mm de marge.` : `Passera-t-il sous votre canapé ? ${x.p.marque} ne publie pas la hauteur du ${x.p.modele} sur la fiche lue : mesurez avant d’acheter.`}</figcaption>
          </figure>
        )}

        {series.length > 1 && <RadarA axes={axesA(f)} series={series} total={f.catalogue.length} titre={`Face à ${rivaux.length} concurrents`} />}

        <div className="prose">
          {t.questions.map((q) => (
            <section key={q.h2}>
              <h2>{q.h2}</h2>
              <p>{q.p}</p>
            </section>
          ))}
        </div>

        <table className="spec" aria-label="Caractéristiques">
          <tbody>
            {f.caracteristiques.map((c) => (
              <tr key={c.id}>
                <th scope="row">{c.label}</th>
                <td>{valeurA(f, x.p, c.id) ?? 'non publié'}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">Sources</th>
              <td>{x.p.sources.length ? x.p.sources.map((s) => `${s.label}, ${s.lu_le.split('-').reverse().join('/')}`).join(' ; ') : 'fiche officielle pas encore lue'}</td>
            </tr>
          </tbody>
        </table>

        <div className="prose">
          <h2>Questions fréquentes</h2>
        </div>
        {t.faq.map((q) => (
          <details key={q.q}>
            <summary>{q.q}</summary>
            <p>{q.r}</p>
          </details>
        ))}
        <AlertePrix id={x.p.id} />
      </article>
      <AchatA nom={x.nom} note={x.note.note} rang={x.rang ? `N° ${x.rang} du classement` : 'Sans note'} date={x.p.prix_lu_le} versions={vs.map((v) => ({ ...v, go: lienAmazon(v.asin) }))} alerte={alertePrixVisible(x.p.id)} />
    </main>
  )
}
