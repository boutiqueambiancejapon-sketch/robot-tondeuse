/**
 * Pages transactionnelles du gabarit C (lib/gc/promos.ts, propriétaire 11/12/2026) : Promo + marque, Black Friday
 * (+ marque) et Idée cadeau. Mêmes blocs que les facettes (carte réponse, premier H2 en question, grille, comparatif,
 * bandes, FAQ en H3, barre d'achat), plus le tableau des prix du jour face au prix habituel et l'alerte « promos ».
 */
import Link from 'next/link'
import { euros } from '@/lib/ga/format'
import { carteProduit } from '@/lib/gc/cartes'
import { adresseMarqueC } from '@/lib/gc/donnees'
import { insecables } from '@/lib/gc/insecables'
import { calendrierBF, chezSuivis, dateLongue, marchandsSuivis, marquesPromo, jourReference, nomMarchand, pageCadeau, slugBF, slugBFMarque, slugCadeau, slugPromo, type LignePromo, type PagePromoC } from '@/lib/gc/promos'
import type { SiteC } from '@/lib/gc/types'
import { chez } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { AlertePromos } from '@/components/alertes/Alertes'
import { niche } from '@/niche.config'
import { Carte } from '../Carte'
import { CarteReponseImage } from '../CarteReponseImage'
import { FaqHub } from '../FaqHub'
import { classeListe } from '../Listes'
import { Hub } from './Hub'
import { PageListe, Sections, TeteListe } from './Liste'
import { ToutSurMarqueC } from '../ToutSurMarqueC'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
const court = (iso: string) => dateLongue(iso).replace(/ \d{4}$/, '')

function Bref({ items }: { items: string[] }) {
  if (!items.length) return null
  return (
    <aside className="g-bref" aria-label="En bref">
      <p className="g-eti">En bref</p>
      <ul className={classeListe(false, items)}>
        {items.map((x) => (
          <li key={x.slice(0, 60)}>{insecables(x)}</li>
        ))}
      </ul>
    </aside>
  )
}

/** Tableau : prix du jour (toutes enseignes), prix habituel et plus bas relevé chez les marchands suivis (historique du site). */
export function TableauPrix({ lignes, bf, marchands }: { lignes: LignePromo[]; bf?: number; marchands: string[] }) {
  const avecBF = bf !== undefined && lignes.some((l) => l.bf)
  return (
    <div className="defile">
      <table className="tableau">
        <thead>
          <tr>
            <th>Modèle</th>
            <th>Prix du jour</th>
            <th>{`Prix habituel${marchands.length ? ` (${marchands.join(', ')})` : ''}`}</th>
            <th>Plus bas relevé</th>
            {avecBF && <th>{`Black Friday ${bf}`}</th>}
            <th>Baisse</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map(({ x, offre, suivi, bf: b }) => (
            <tr key={x.p.id}>
              <th scope="row">
                <Link href={x.href}>{x.nom}</Link>
              </th>
              <td>{offre ? `${euros(offre.prix!)} ${chez(offre.marchand)}` : 'pas de prix ce jour'}</td>
              <td>{suivi ? `${euros(suivi.habituel)} (${suivi.jours} jour${suivi.jours > 1 ? 's' : ''})` : 'pas encore suivi'}</td>
              <td>{suivi ? `${euros(suivi.plusBas.prix)} le ${court(suivi.plusBas.jour)}` : ''}</td>
              {avecBF && <td>{b ? `${euros(b.prix)} ${chez(nomMarchand(b.marchand))}` : 'non relevé'}</td>}
              <td>{suivi?.baisse ? <strong>{`−${Math.round(suivi.baisse * 100)} %`}</strong> : 'non'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Liens entre pages promos (marque, Black Friday, cadeau) : pastilles sous l'en-tête. */
export function LiensPromos({ c, f, p, marque, surMarque }: { c: SiteC; f: FichesSite; p?: PagePromoC; marque?: { id: string; nom: string } | null; /** Page marque : pas de lien vers elle-même. */ surMarque?: boolean }) {
  if (!c.promos) return null
  if (marque && !marquesPromo(c, f).some((m) => m.id === marque.id)) return null
  const general = !p && !marque
  const liens = [
    ...(marque && !surMarque ? [{ href: adresseMarqueC(c, marque.id), label: `Tous les ${c.produit[1]} ${marque.nom}` }] : []),
    ...(marque && p?.type !== 'promo' ? [{ href: `/${slugPromo(marque.id)}`, label: `Promo ${marque.nom}` }] : []),
    ...(marque && p?.type !== 'bf-marque' ? [{ href: `/${slugBFMarque(marque.id)}`, label: `Black Friday ${marque.nom}` }] : []),
    ...(general ? marquesPromo(c, f).map((m) => ({ href: `/${slugPromo(m.id)}`, label: `Promo ${m.nom}` })) : []),
    ...(p?.type !== 'bf' ? [{ href: `/${slugBF(c)}`, label: 'Black Friday' }] : []),
    ...(p?.type !== 'cadeau' && pageCadeau(c, f) ? [{ href: `/${slugCadeau(c)}`, label: 'Idée cadeau' }] : []),
  ]
  return (
    <nav className="sous-hubs" aria-label="Promos et idées cadeau">
      <ul className="pastilles-liens">
        {liens.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function PromoC({ c, f, p }: { c: SiteC; f: FichesSite; p: PagePromoC }) {
  const annee = calendrierBF(jourReference(f)).dernier.annee
  const marques = p.type === 'bf' ? (c.promos?.marques ?? []).flatMap((id) => c.marques.filter((m) => m.id === id)) : []
  const tableau = (
    <>
      <TableauPrix lignes={p.lignes} bf={p.type === 'promo' ? undefined : annee} marchands={marchandsSuivis(f.historique ?? [])} />
      <p className="sources">{`Prix habituel : médiane des prix relevés chaque jour ${chezSuivis(f.historique ?? [])} sur les 30 jours précédents (nombre de jours entre parenthèses). Les autres prix sont ceux du jour. Liens partenaires.`}</p>
      {marques.length > 0 && (
        <nav className="sous-hubs" aria-label="Black Friday par marque">
          <ul className="pastilles-liens">
            {marques.map((m) => (
              <li key={m.id}>
                <Link href={`/${slugBFMarque(m.id)}`}>{`Black Friday ${m.nom}`}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
  return (
    <Hub
      c={c}
      f={f}
      ariane={p.h1}
      sousTete={
        <>
          <Bref items={p.retenir} />
          <LiensPromos c={c} f={f} p={p} marque={p.marque} />
        </>
      }
      titre={p.h1}
      intro={p.chapo}
      items={p.items}
      sujet={p.marque?.nom ?? ''}
      sections={p.sections}
      faq={p.faq}
      faqCalculee={false}
      titreFaq={p.type === 'promo' ? `Questions fréquentes sur les promos ${p.marque!.nom}` : `Questions fréquentes sur le Black Friday${p.marque ? ` ${p.marque.nom}` : ''}`}
      slug={p.slug}
      carte={p.carte}
      question={p.question}
      annonce={p.reponse}
      avantGrille={tableau}
      apres={
        <>
          <AlertePromos marque={p.marque?.nom} />
          {p.marque && <ToutSurMarqueC c={c} f={f} marques={[p.marque.nom]} actuel={`/${p.slug}`} />}
        </>
      }
    />
  )
}

export function CadeauC({ c, f }: { c: SiteC; f: FichesSite }) {
  const p = pageCadeau(c, f)
  if (!p) return null
  const groupe = (titre: string, g: (typeof p.budgets)[number]) => (
    <section key={titre} className="sect">
      <h2>{insecables(titre)}</h2>
      <p>{insecables(g.phrase)}</p>
      {/* Défilement horizontal sur iPhone (une carte par écran sinon : 21 cartes à faire défiler), 3 colonnes au-delà. */}
      <div className="g-defile cadeau-defile" role="list">
        {g.items.map((x) => (
          <div role="listitem" key={x.p.id}>
            <Carte d={{ ...carteProduit(f, x), cmp: false }} />
          </div>
        ))}
      </div>
      {g.lien && (
        <p className="marge">
          <Link href={g.lien.href}>{g.lien.label}</Link>
        </p>
      )}
    </section>
  )
  return (
    <PageListe>
      <TeteListe ariane={p.h1} titre={p.h1} intro={p.chapo} maj={`Prix du jour relevés le ${dateLongue(jourReference(f))}. Liens partenaires.`} />
      <Bref items={p.retenir} />
      <LiensPromos c={c} f={f} p={p} />
      <div className="hub-carte-reponse">
        <CarteReponseImage slug={p.slug} carte={p.carte} jsonLd={{ siteUrl: SITE_URL }} />
      </div>
      <h2 className="hub-question">{insecables(p.question)}</h2>
      <p className="hub-question-annonce">{insecables(p.reponse)}</p>
      {p.budgets.map((g) => groupe(`Idée cadeau : ${g.titre.toLowerCase()}`, g))}
      {p.profils.map((g) => groupe(g.titre, g))}
      <Sections sections={p.sections} />
      <AlertePromos />
      <FaqHub titre={`Questions fréquentes sur un ${c.produit[0]} à offrir`} items={p.faq} />
    </PageListe>
  )
}
