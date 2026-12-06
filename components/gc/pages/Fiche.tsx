/**
 * Fiche d'un vidéoprojecteur du gabarit C, boutique V2 (préversion validée le 02/12/2026) : galerie Amazon + Fnac
 * (flux Awin), bloc d'achat (toutes les enseignes datées, livraison, stock), même gamme, bon et mauvais choix, calcul
 * dans la pièce, alternatives, caractéristiques publiées et sourcées, questions, suivi du prix, barre d'achat collante.
 */
import Image from 'next/image'
import Link from 'next/link'
import { valeurA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, majC, noteFr } from '@/lib/ga/format'
import { photos } from '@/lib/gc/cartes'
import { adresseMarqueC } from '@/lib/gc/donnees'
import { texteFicheC } from '@/lib/gc/fiche'
import type { SiteC } from '@/lib/gc/types'
import { FicheDuels } from './FicheDuels'
import { BudgetFiche } from './Budgets'
import { Mini } from './Mini'
import { alternatives, avecPrix, chez, ecart, est4k, lumTxt, offresV2, prixV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { Calcul } from '../Calcul'
import { Collante, Galerie, Suivi } from '../FicheClient'
import { Non, Oui } from '../Pop'
import { BlocAchat, MemeGamme } from './FicheAchat'
import { AlertePrix, alertePrixVisible } from '@/components/alertes/Alertes'
import { BlocAccessoires } from '@/components/accessoires/BlocAccessoires'

export function FicheC({ c, f, x }: { c: SiteC; f: FichesSite; x: ProduitA }) {
  const t = texteFicheC(f, x)
  const k = x.p.caracteristiques
  const offres = offresV2(f, x.p)
  const b = avecPrix(offres)[0]
  const gal = photos(x)
  const marque = c.marques.find((m) => m.nom === x.p.marque)
  const alt = alternatives(f, x)
  const rmin = typeof k.ratio_min === 'number' ? k.ratio_min : null
  const rmax = typeof k.ratio_max === 'number' ? k.ratio_max : rmin
  return (
    <main id="main-content">
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / <Link href={`/${c.classement.slug}`}>{majC(c.produit[1])}</Link> / {marque ? <Link href={adresseMarqueC(c, marque.id)}>{marque.nom}</Link> : x.p.marque}
        </nav>
        <div className="fiche-haut">
          <Galerie photos={gal} nom={x.nom} />
          <div className="achat">
            <div className="marque doux">{x.p.marque}</div>
            <h1>{x.nom}</h1>
            <div className="resume">
              {x.note.note !== null ? (
                <span>
                  <strong>{noteFr(x.note.note)}/10</strong> au barème{x.rang ? `, ${x.rang}${x.rang === 1 ? 'er' : 'e'} sur ${f.catalogue.length}` : ''}
                </span>
              ) : (
                <span>Pas de note : trop de chiffres non publiés</span>
              )}
              <span>
                {est4k(x.p) ? '4K' : '1080p'}, {String(k.source_lumiere ?? 'source non publiée')}
              </span>
              <span>{lumTxt(x.p)}</span>
            </div>
            <BlocAchat offres={offres} horsVente={x.p.horsVente} />
            <MemeGamme f={f} x={x} gammes={c.gammes} />
          </div>
        </div>

        <section className="sect">
          <h2>Le {x.nom} vous convient-il&nbsp;?</h2>
          <div className="pourqui">
            {t.pour && (
              <div>
                <Oui />
                <h3>Bon choix si</h3>
                <p>{t.pour}</p>
              </div>
            )}
            {t.contre && (
              <div>
                <Non />
                <h3>Mauvais choix si</h3>
                <p>{t.contre}</p>
              </div>
            )}
          </div>
          {t.inconnu && <p className="doux marge-haut">{t.inconnu}</p>}
        </section>

        <section className="sect">
          <h2>Quelle image dans votre pièce&nbsp;?</h2>
          {rmin && rmax ? <Calcul rmin={rmin} rmax={rmax} marque={x.p.marque} ratio={String(k.ratio ?? '')} /> : <p>{x.p.marque} ne publie pas le rapport de projection : le calcul n’est pas possible.{typeof k.image_max_po === 'number' ? ` La marque annonce une image de ${k.image_max_po} pouces au plus.` : ''} Avant de choisir le meuble ou la place, demandez la distance exacte au vendeur ou lisez le schéma d’installation de la notice.</p>}
        </section>

        <section className="sect">
          <h2>Les alternatives</h2>
          <div className="alts">
            <div>
              <h3>Moins chers, même recul</h3>
              {alt.moins.length ? alt.moins.map((y) => <Mini key={y.p.id} f={f} y={y} motif={`${ecart(alt.prix as number, prixV2(f, y.p) as number)} de moins · ${noteFr(y.note.note as number)}/10`} />) : <p className="doux">Aucun modèle moins cher et bien noté dans la sélection.</p>}
            </div>
            <div>
              <h3>Plus lumineux, même recul</h3>
              {alt.plus.length ? alt.plus.map((y) => <Mini key={y.p.id} f={f} y={y} motif={lumTxt(y.p)} />) : <p className="doux">Aucun modèle plus lumineux dans la sélection.</p>}
            </div>
          </div>
        </section>

        <BudgetFiche c={c} f={f} x={x} />

        <FicheDuels c={c} f={f} x={x} />

        <section className="sect">
          <h2>Caractéristiques publiées</h2>
          <table className="tableau">
            <tbody>
              {f.caracteristiques.map((ca) => (
                <tr key={ca.id}>
                  <th scope="row">{ca.label}</th>
                  <td>{valeurA(f, x.p, ca.id) ?? 'non publié'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sources">
            Sources : {x.p.sources.length ? x.p.sources.map((s) => `${s.label} (lue le ${dateFr(s.lu_le)})`).join(', ') : 'fiche officielle pas encore lue'}. Cité sans lien : le site ne renvoie qu’à ses partenaires. ASIN Amazon {x.p.asin}.
          </p>
        </section>

        {t.questions.map((q) => (
          <section key={q.h2} className="sect">
            <h2>{q.h2}</h2>
            <p>{q.p}</p>
          </section>
        ))}

        <section className="sect">
          <h2>Questions fréquentes</h2>
          {t.faq.map((q) => (
            <details key={q.q}>
              <summary>{q.q}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </section>

        <AlertePrix id={x.p.id} />
        <BlocAccessoires id={x.p.id} />

        <section className="sect" id="alerte">
          <h2>Suivre le prix sans e-mail</h2>
          <p className="marge">Ce bouton garde le prix du jour du {x.nom} dans votre navigateur ; à votre retour, la fiche dit s’il a baissé.</p>
          <Suivi id={x.p.id} prix={b?.prix ?? null} date={b?.date ?? null} />
        </section>
      </div>
      {b && (
        <Collante>
          <div className="wrap">
            {gal[0] && <Image src={gal[0].src} alt="" width={48} height={48} unoptimized />}
            <div className="t">
              <b>{x.nom}</b>
              <span>
                {euros(b.prix as number)} {chez(b.marchand)}
              </span>
              {alertePrixVisible(x.p.id) && (
                <a className="alerte-lien" href="#alerte-prix">
                  Alerte prix
                </a>
              )}
            </div>
            <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={b.go}>
              Voir l’offre
            </a>
          </div>
        </Collante>
      )}
    </main>
  )
}
