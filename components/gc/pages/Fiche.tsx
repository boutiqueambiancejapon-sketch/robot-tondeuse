/**
 * Fiche d'un vidéoprojecteur du gabarit C (maquette fiche.html C du 02/12/2026) : bandeau tomate (note, rang, chiffres),
 * l'essentiel, versions, taille d'image selon le recul, radar face à 2 concurrents, questions, caractéristiques
 * sourcées, FAQ ; colonne d'achat collante et barre du bas.
 */
import Link from 'next/link'
import { axesA, concurrentsA, valeurA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, noteFr } from '@/lib/ga/format'
import { lignePreuveC, rangTexteC, tableTailles, texteFicheC } from '@/lib/gc/fiche'
import { adresseMarqueC } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { AchatC } from '../Achat'
import { lienAmazon } from '@/components/ga/Lien'
import { PhotoC } from '../Photo'
import { Pop } from '../Pop'
import { RadarC } from '../Radar'
import { SpecC, TailleC } from './FicheBlocs'
import { enseignesMarchands } from '@/lib/offres-niche'
import { meilleurPrix } from '@/lib/gc/enseignes'

export function FicheC({ c, f, x }: { c: SiteC; f: FichesSite; x: ProduitA }) {
  const t = texteFicheC(f, x)
  const vs = x.p.versions ?? []
  const rivaux = concurrentsA(f, x)
  const series = [x, ...rivaux].map((y) => y.serie).filter((s): s is NonNullable<typeof s> => s !== null)
  const marque = c.marques.find((m) => m.nom === x.p.marque)
  const tailles = tableTailles(x)
  const v = (k: string) => valeurA(f, x.p, k)
  const m = meilleurPrix(x.p)
  const pills = [x.rang ? `N° ${x.rang} du classement` : null, v('lumens') ? `${v('lumens')} ${x.p.caracteristiques.lumens_norme ?? ''}`.trim() : null, v('latence_ms') ? `${v('latence_ms')} en jeu` : null, m ? `${euros(m.prix!)} chez ${m.marchand}` : x.p.horsVente ? 'pas en vente en ce moment' : null].filter(Boolean)
  const titre = vs.length > 1 ? `${x.nom} : avis et prix des ${vs.length} versions` : `${x.nom} : avis, caractéristiques et prix`
  return (
    <main id="main-content">
      <section className="fhero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> › <Link href={`/${c.classement.slug}`}>Classement</Link> ›{' '}
            {marque ? <Link href={adresseMarqueC(c, marque.id)}>{marque.nom}</Link> : x.p.marque} › {x.p.modele}
          </p>
          <div className="fh">
            <div>
              <h1>{titre}</h1>
              <p className="by">
                ASIN {x.p.asin} · {lignePreuveC(x)}
                {m?.date ? ` · meilleur prix relevé le ${dateFr(m.date)} (${m.marchand})` : ''} · aucun essai par le site
              </p>
            </div>
            <Pop pose="telecommande" />
          </div>
          <div className="pills">
            <span className="sc">
              {x.note.note === null ? '—' : noteFr(x.note.note)}
              <small>/10</small>
            </span>
            {pills.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap fl">
        <article>
          <section className="ess">
            <h2>L’essentiel en 30 secondes</h2>
            {t.pour && (
              <div className="e ok">
                <b>Pour vous si</b>
                <p>{t.pour}</p>
              </div>
            )}
            {t.contre && (
              <div className="e ko">
                <b>Pas pour vous si</b>
                <p>{t.contre}</p>
              </div>
            )}
            {t.inconnu && (
              <div className="e nk">
                <b>Ce qu’on ne sait pas</b>
                <p>{t.inconnu}</p>
              </div>
            )}
          </section>

          <h2>{vs.length > 1 ? 'Choisir sa version' : 'La version vendue sur Amazon'}</h2>
          <div className="vers-c" role="group" aria-label="Versions">
            {vs.map((w) => (
              <a key={w.asin} className="v" href={lienAmazon(w.asin)} rel="sponsored nofollow noopener" target="_blank">
                <b>{w.nom}</b>
                <span>{w.detail ?? `ASIN ${w.asin}`}</span>
                <em>{w.prix ? euros(w.prix) : 'voir le prix'}</em>
              </a>
            ))}
          </div>

          {tailles && <TailleC t={tailles} />}

          {series.length > 1 && <RadarC axes={axesA(f)} series={series} total={f.catalogue.length} titre={`Face à ses ${rivaux.length} concurrents`} />}

          <div className="prose">
            {t.questions.map((q) => (
              <section key={q.h2}>
                <h2>{q.h2}</h2>
                <p>{q.p}</p>
              </section>
            ))}
            <h2>Caractéristiques publiées</h2>
          </div>
          <SpecC f={f} x={x} />

          <div className="prose">
            <h2>Questions fréquentes</h2>
          </div>
          {t.faq.map((q) => (
            <details key={q.q}>
              <summary>{q.q}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </article>
        <AchatC
          nom={x.nom}
          note={x.note.note}
          rang={rangTexteC(f, x)}
          date={x.p.prix_lu_le}
          photo={<PhotoC src={x.p.image} nom={x.nom} marque={x.p.marque} source={x.p.imageSource} />}
          versions={vs.map((w) => ({ ...w, go: lienAmazon(w.asin) }))}
          autres={enseignesMarchands(x.p)}
          horsVente={x.p.horsVente}
        />
      </div>
    </main>
  )
}
