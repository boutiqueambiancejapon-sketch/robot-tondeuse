/**
 * Pages « Promo + marque » et « Idée cadeau » de Quel Robot Tondeuse (lib/promos-qrt.ts, 12/12/2026), dans l'Atelier
 * Vert : carte réponse sous le titre, premier H2 en question, « En bref », tableau prix du jour / prix habituel, cartes
 * des robots avec leur alerte prix, FAQ en H3, alerte « Être prévenu des promos ».
 */
import Link from 'next/link'
import { niche } from '@/niche.config'
import { PageTitle } from '@/components/v2/PageTitle'
import { CarteProduit } from '@/components/v2/gabarits/CarteProduit'
import { CarteReponseImage } from '@/components/gc/CarteReponseImage'
import { AlertePromos } from '@/components/alertes/Alertes'
import { BoutonAlerteCarte, FenetreAlerteQrt } from '@/components/alertes/AlerteQrt'
import { Faq } from '@/components/promos/Faq'
import { JsonLd } from '@/components/promos/JsonLd'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { produitGabarit } from '@/lib/server/photos-produits'
import { calendrierBF, dateLongue, marchandsSuivis } from '@/lib/gc/promos'
import { chez } from '@/lib/gc/v2'
import { eur, histoQrt, jourRefQrt, pageBFQrt, pageCadeauQrt, pagePromoQrt, SLUG_CADEAU_QRT, type FaqQrt, type PagePromoQrt, type RobotPromo, type SectionQrt } from '@/lib/promos-qrt'
import { HUB_BF } from '@/lib/maillage-qrt'
import { BonsPlansParMarque, ToutSurMarqueQrt } from '@/components/marque/ToutSurMarqueQrt'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
const court = (iso: string) => dateLongue(iso).replace(/ \d{4}$/, '')

function Bref({ items }: { items: string[] }) {
  return (
    <aside className="promo-bref" aria-label="En bref">
      <p className="promo-eti">En bref</p>
      <ul>
        {items.map((x) => (
          <li key={x.slice(0, 60)}>{x}</li>
        ))}
      </ul>
    </aside>
  )
}

function Liens({ liens }: { liens: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Promos et idées cadeau">
      <ul className="promo-pastilles">
        {liens.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Reponse({ slug, carte, question, reponse }: { slug: string; carte: PagePromoQrt['carte']; question: string; reponse: string }) {
  return (
    <>
      <div className="promo-carte">
        <CarteReponseImage slug={slug} carte={carte} jsonLd={{ siteUrl: SITE_URL }} />
      </div>
      <h2 className="h-md">{question}</h2>
      <p>{reponse}</p>
    </>
  )
}

/** Cartes des robots (photo, note, prix du jour daté) ; bouton d'alerte quand l'envoi d'e-mails est ouvert. */
function Cartes({ robots, fenetres = true }: { robots: RobotPromo[]; /** Faux quand la page rend les fenêtres une seule fois (un robot dans plusieurs groupes). */ fenetres?: boolean }) {
  const alertes = alertesOuvertes()
  return (
    <>
      <div className="g-cards promo-cards">
        {robots.map((x) => (
          <CarteProduit
            key={x.p.id}
            produit={{ ...produitGabarit(x.r, x.p.href), nom: x.p.nom, prix: x.p.meilleur?.prix ?? null, prixDate: x.p.meilleur?.date ?? null }}
            pied={alertes && x.p.meilleur ? <BoutonAlerteCarte id={x.p.id} /> : undefined}
          />
        ))}
      </div>
      {alertes && fenetres && robots.filter((x) => x.p.meilleur).map((x) => <FenetreAlerteQrt key={x.p.id} id={x.p.id} />)}
    </>
  )
}

function Sections({ sections }: { sections: SectionQrt[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h2} className="promo-bande">
          <h2 className="h-md">{s.h2}</h2>
          {s.p.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </section>
      ))}
    </>
  )
}

function FaqBloc({ titre, items }: { titre: string; items: FaqQrt[] }) {
  return (
    <section aria-labelledby="faq-promo">
      <h2 id="faq-promo" className="h-md promo-faq-titre">
        {titre}
      </h2>
      <Faq items={items} />
    </section>
  )
}

function Tableau({ robots }: { robots: RobotPromo[] }) {
  const marchands = marchandsSuivis(histoQrt())
  const annee = calendrierBF(jourRefQrt()).dernier.annee
  const avecBF = robots.some((x) => x.bf)
  return (
    <div className="tbl-wrap tbl-scroll">
      <table className="tbl">
        <thead>
          <tr>
            <th scope="col">Modèle</th>
            <th scope="col">Prix du jour</th>
            <th scope="col">{`Prix habituel (${marchands.join(', ')})`}</th>
            <th scope="col">Plus bas relevé</th>
            {avecBF && <th scope="col">{`Black Friday ${annee}`}</th>}
            <th scope="col">Baisse</th>
          </tr>
        </thead>
        <tbody>
          {robots.map(({ p, suivi, bf }) => (
            <tr key={p.id}>
              <th scope="row">
                <Link href={p.href}>{p.nom}</Link>
              </th>
              <td>{p.meilleur ? `${eur(p.meilleur.prix)} ${chez(p.meilleur.marchand)}` : 'pas de prix ce jour'}</td>
              <td>{suivi ? `${eur(suivi.habituel)} (${suivi.jours} jour${suivi.jours > 1 ? 's' : ''})` : 'non suivi'}</td>
              <td>{suivi ? `${eur(suivi.plusBas.prix)} le ${court(suivi.plusBas.jour)}` : ''}</td>
              {avecBF && <td>{bf ? `${eur(bf.prix)} le ${court(bf.jour)}` : 'non relevé'}</td>}
              <td>{suivi?.baisse ? <strong>{`−${Math.round(suivi.baisse * 100)} %`}</strong> : 'non'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Promo + marque (/promo-<marque>) ou Black Friday + marque (/black-friday-<marque>, 13/12/2026) : même gabarit. */
export function PromoQrt({ marque, bf = false }: { marque: string; bf?: boolean }) {
  const p = bf ? pageBFQrt(marque) : pagePromoQrt(marque)
  if (!p) return null
  const parent = bf ? { name: 'Black Friday', path: HUB_BF } : { name: 'Bons plans', path: '/deals' }
  return (
    <main id="main-content" className="v2">
      <JsonLd siteUrl={SITE_URL} crumbs={[{ name: 'Accueil', path: '' }, parent, { name: p.h1, path: `/${p.slug}` }]} faq={p.faq} />
      <div className="wrap promo-page">
        <PageTitle title={p.h1} pose="prix" crumbs={[{ href: '/', label: 'Accueil' }, { href: parent.path, label: parent.name }, { label: p.h1 }]} />
        <div className="stack-lg promo-blocs">
          <p className="promo-chapo">{p.chapo}</p>
          <Bref items={p.retenir} />
          <Liens liens={p.liens} />
          <Reponse slug={p.slug} carte={p.carte} question={p.question} reponse={p.reponse} />
          <Tableau robots={p.robots} />
          <p className="small muted">{`Prix du jour : meilleur prix relevé toutes enseignes. Prix habituel : médiane des prix relevés chaque jour sur les 30 jours précédents (nombre de jours entre parenthèses). Liens partenaires.`}</p>
          <Cartes robots={p.robots} />
          <Sections sections={p.sections} />
          <AlertePromos marque={p.marque} />
          <FaqBloc titre={bf ? `Questions fréquentes sur le Black Friday ${p.marque}` : `Questions fréquentes sur les promos ${p.marque}`} items={p.faq} />
          <ToutSurMarqueQrt marques={[p.marque]} actuel={`/${p.slug}`} />
        </div>
      </div>
    </main>
  )
}

export function CadeauQrt() {
  const p = pageCadeauQrt()
  return (
    <main id="main-content" className="v2">
      <JsonLd siteUrl={SITE_URL} crumbs={[{ name: 'Accueil', path: '' }, { name: 'Bons plans', path: '/deals' }, { name: p.h1, path: `/${SLUG_CADEAU_QRT}` }]} faq={p.faq} />
      <div className="wrap promo-page">
        <PageTitle title={p.h1} pose="prix" meta={`Prix du jour relevés le ${dateLongue(jourRefQrt())}. Liens partenaires.`} crumbs={[{ href: '/', label: 'Accueil' }, { href: '/deals', label: 'Bons plans' }, { label: p.h1 }]} />
        <div className="stack-lg promo-blocs">
          <p className="promo-chapo">{p.chapo}</p>
          <Bref items={p.retenir} />
          <Liens liens={[{ href: '/meilleur-robot-tondeuse-2026', label: 'Le classement' }, { href: HUB_BF, label: 'Black Friday' }, { href: '/code-promo', label: 'Codes promo' }, { href: '/deals', label: 'Bons plans' }]} />
          <Reponse slug={p.slug} carte={p.carte} question={p.question} reponse={p.reponse} />
          {[...p.budgets.map((g) => ({ ...g, titre: `Idée cadeau : ${g.titre.toLowerCase()}` })), ...p.profils].map((g) => (
            <section key={g.titre} className="stack">
              <h2 className="h-md">{g.titre}</h2>
              <p>{g.phrase}</p>
              <Cartes robots={g.robots} fenetres={false} />
            </section>
          ))}
          {alertesOuvertes() && [...new Map([...p.budgets, ...p.profils].flatMap((g) => g.robots).map((x) => [x.p.id, x])).values()].map((x) => <FenetreAlerteQrt key={x.p.id} id={x.p.id} />)}
          <Sections sections={p.sections} />
          <BonsPlansParMarque titre="Quelles promos par marque avant d’offrir ?" />
          <AlertePromos />
          <FaqBloc titre="Questions fréquentes sur un robot tondeuse à offrir" items={p.faq} />
        </div>
      </div>
    </main>
  )
}
