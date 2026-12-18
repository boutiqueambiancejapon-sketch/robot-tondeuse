/**
 * Fiche d'un vidéoprojecteur du gabarit C en « page avis » de boutique (propriétaire, 07/12/2026). Au-dessus de la ligne
 * de flottaison : H1 « Avis … », sources, note, pastilles, photos, prix du jour par enseigne, bouton, alerte prix, points
 * forts et défauts. Puis « Faut-il acheter … ? », tests de la presse (si publiés), fiche technique, image dans la pièce,
 * alternatives, budget, duels, questions, FAQ en H3, accessoires, barre d'achat collante. L'alerte prix (e-mail ou
 * navigateur) s'ouvre en fenêtre depuis le bloc prix et la barre collante (11/12/2026), sans défiler.
 */
import { Sections } from './Liste'
import Image from 'next/image'
import Link from 'next/link'
import { valeurA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, majC, noteFr } from '@/lib/ga/format'
import { photos } from '@/lib/gc/cartes'
import { adresseMarqueC } from '@/lib/gc/donnees'
import { texteFicheC } from '@/lib/gc/fiche'
import type { SiteC } from '@/lib/gc/types'
import { FicheDuels } from './FicheDuels'
import { AcheterAvis, EnteteAvis, PointsAvis, PresseAvis } from './FicheAvis'
import { au, du, le, presseC } from '@/lib/gc/avis'
import { Faq } from '@/components/faq/Faq'
import { BudgetFiche } from './Budgets'
import { Mini } from './Mini'
import { alternatives, avecPrix, chez, ecart, lumTxt, offresV2, prixV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { Calcul } from '../Calcul'
import { Collante, Galerie } from '../FicheClient'
import { BlocAchat, MemeGamme } from './FicheAchat'
import { FicheAlerte, libelleAlerte } from './FicheAlerte'
import { BlocAccessoires } from '@/components/accessoires/BlocAccessoires'
import { profilC } from '@/lib/gc/profil'
import { ToutSurMarqueC } from '../ToutSurMarqueC'
import { fx } from '@/lib/i18n/langue'

/** Blocs propres à un site (QRT : components/gc/pages/FicheQrt.tsx) : signature, versions de la gamme, compléments, fin. */
export type ExtrasFicheC = { signature?: React.ReactNode; gamme?: React.ReactNode; complements?: React.ReactNode; fin?: React.ReactNode }

export function FicheC({ c, f, x, blocMarque, extras = {} }: { c: SiteC; f: FichesSite; x: ProduitA; /** Bloc « Tout sur <Marque> » propre au site (QRT : lib/maillage-qrt.ts) ; sinon celui du gabarit C. */ blocMarque?: React.ReactNode; extras?: ExtrasFicheC }) {
  const t = texteFicheC(f, x)
  const k = x.p.caracteristiques
  const offres = offresV2(f, x.p)
  const b = avecPrix(offres)[0]
  const gal = photos(x)
  const marque = c.marques.find((m) => m.nom === x.p.marque)
  const P = profilC()
  const A = P.alternative
  const alt = alternatives(f, x, A)
  const presse = presseC(f, x)
  const rmin = typeof k.ratio_min === 'number' ? k.ratio_min : null
  const rmax = typeof k.ratio_max === 'number' ? k.ratio_max : rmin
  return (
    <main id="main-content" data-page="fiche-avis">
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">{fx('Accueil', 'Home')}</Link> /{' '}
          {(() => {
            const a = P.arianeFiche?.(x.p)
            return a ? <Link href={a.href}>{a.label}</Link> : <Link href={`/${c.classement.slug}`}>{majC(c.produit[1])}</Link>
          })()}{' '}
          / {marque ? <Link href={adresseMarqueC(c, marque.id)}>{marque.nom}</Link> : x.p.marque}
        </nav>
        {extras.signature}
        <div className="fiche-haut fiche-avis">
          <div className="fh-g">
            <Galerie photos={gal} nom={x.nom} vide={gal.length ? undefined : P.visuel?.(x.p)} />
            <PointsAvis f={f} x={x} />
          </div>
          <div className="fh-d achat">
            <EnteteAvis f={f} x={x} presse={presse} />
            <BlocAchat id={x.p.id} offres={offres} horsVente={x.p.horsVente} alerte={b?.date ? libelleAlerte(x.p.id) : null} />
            {extras.gamme ? null : <MemeGamme f={f} x={x} gammes={c.gammes} />}
          </div>
        </div>
        {extras.gamme}

        <AcheterAvis f={f} x={x} pour={t.pour} contre={t.contre} />
        {t.inconnu && <p className="doux">{t.inconnu}</p>}

        <PresseAvis x={x} presse={presse} />

        <section className="sect">
          <h2>{fx(`Fiche technique ${du(x.nom)}`, `Technische fiche van de ${x.nom}`)}</h2>
          <table className="tableau">
            <tbody>
              {f.caracteristiques
                .filter((ca) => {
                  const l = P.lignesFiche?.(x.p)
                  return !l || l.includes(ca.id)
                })
                .map((ca) => (
                  <tr key={ca.id}>
                    <th scope="row">{ca.label}</th>
                    <td>{valeurA(f, x.p, ca.id) ?? fx('non publié', 'niet gepubliceerd')}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <p className="sources">
            {fx('Sources\u00a0: ', 'Bronnen: ')}{x.p.sources.length ? x.p.sources.map((s) => fx(`${s.label} (lue le ${dateFr(s.lu_le)})`, `${s.label} (gelezen op ${dateFr(s.lu_le)})`)).join(', ') : fx('fiche officielle pas encore lue', 'officiële fiche nog niet gelezen')}
            {x.p.asin ? `. ASIN Amazon ${x.p.asin}.` : '.'}
          </p>
        </section>

        {P.outilFiche ? (
          (() => {
            const o = P.outilFiche(f, x)
            return o ? (
              <section className="sect" id="outil">
                <h2>{o.h2}</h2>
                {o.contenu}
              </section>
            ) : null
          })()
        ) : (
          <section className="sect">
            <h2>Quelle image dans votre pièce&nbsp;?</h2>
            {rmin && rmax ? (
              <Calcul rmin={rmin} rmax={rmax} marque={x.p.marque} ratio={String(k.ratio ?? '')} />
            ) : (
              <p>
                {x.p.marque} ne publie pas le rapport de projection : le calcul n’est pas possible.
                {typeof k.image_max_po === 'number' ? ` La marque annonce une image de ${k.image_max_po} pouces au plus.` : ''} Avant de choisir le meuble ou la place, demandez la distance exacte au
                vendeur ou lisez le schéma d’installation de la notice.
              </p>
            )}
          </section>
        )}

        <section className="sect">
          <h2>{fx(`Quelles alternatives ${au(x.nom)}\u00a0?`, `Welke alternatieven voor de ${x.nom}?`)}</h2>
          <div className="alts">
            <div>
              <h3>{A ? A.titreMoins : 'Moins chers, même recul'}</h3>
              {alt.moins.length ? (
                alt.moins.map((y) => <Mini key={y.p.id} f={f} y={y} motif={`${ecart(alt.prix as number, prixV2(f, y.p) as number)} ${fx('de moins', 'goedkoper')}${y.note.note !== null ? ` · ${noteFr(y.note.note)}/10` : ''}`} />)
              ) : (
                <p className="doux">{f.bareme.criteres.length ? 'Aucun modèle moins cher et bien noté dans la sélection.' : fx('Aucun modèle moins cher dans la sélection.', 'Geen goedkoper model in de selectie.')}</p>
              )}
            </div>
            <div>
              <h3>{A ? A.titre : 'Plus lumineux, même recul'}</h3>
              {alt.plus.length ? (
                alt.plus.map((y) => <Mini key={y.p.id} f={f} y={y} motif={A ? A.motif(y) : lumTxt(y.p)} />)
              ) : (
                <p className="doux">{A ? A.vide : 'Aucun modèle plus lumineux dans la sélection.'}</p>
              )}
            </div>
          </div>
        </section>

        {extras.complements}

        <BudgetFiche c={c} f={f} x={x} />

        <FicheDuels c={c} f={f} x={x} />

        {/* Questions de la fiche en bandes numérotées (règle du rythme, 09/12/2026) : jamais une suite de sections nues. */}
        <Sections sections={t.questions.map((q) => ({ h2: q.h2, p: [q.p] }))} />

        <Faq sujet={fx(le(x.nom), `de ${x.nom}`)} items={t.faq} id="questions" classeSection="sect" />

        <BlocAccessoires id={x.p.id} />
        {blocMarque ?? <ToutSurMarqueC c={c} f={f} marques={[x.p.marque]} actuel={x.href} />}
        {extras.fin}
      </div>
      {b?.date && <FicheAlerte id={x.p.id} nom={x.nom} img={gal[0]?.src ?? null} prix={b.prix as number} marchand={b.marchand} date={b.date as string} />}
      {b && (
        <Collante>
          <div className="wrap">
            {gal[0] && <Image src={gal[0].src} alt="" width={48} height={48} unoptimized />}
            <div className="t">
              <b>{x.nom}</b>
              <span>
                {euros(b.prix as number)} {chez(b.marchand)}
              </span>
              {b.date && (
                <button type="button" className="alerte-lien" data-ouvre-alerte aria-haspopup="dialog">
                  {libelleAlerte(x.p.id, true)}
                </button>
              )}
            </div>
            <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={b.go}>
              {fx('Voir l’offre', 'Bekijk het aanbod')}
            </a>
          </div>
        </Collante>
      )}
    </main>
  )
}
