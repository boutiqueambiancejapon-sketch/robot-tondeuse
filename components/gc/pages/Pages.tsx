/**
 * Pages du gabarit C, boutique V2 : classement filtrable, usage, recul (tableau des tailles d'image), marques et guide.
 */
import { majC } from '@/lib/ga/format'
import { lequel, meilleur, tous } from '@/lib/gc/facettes'
import Link from 'next/link'
import { produitsA } from '@/lib/ga/donnees'
import { carteAutre, carteProduit, donneesComparateur } from '@/lib/gc/cartes'
import { tientRegleC, adresseMarqueC, autresMarqueC, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, valeursSalon } from '@/lib/gc/donnees'
import { h1Facette, questionFacette } from '@/lib/gc/facettes'
import { carteFacette, faqHub, reponseListe, sectionsBudget } from '@/lib/gc/hub'
import { sectionsIndexMarques, sectionsMarque } from '@/lib/gc/marque-texte'
import { imageA, metres } from '@/lib/gc/salon'
import type { PageReculC, PageUsageC, SiteC } from '@/lib/gc/types'
import { slugMarque } from '@/lib/gc/v2'
import { profilC } from '@/lib/gc/profil'
import type { FichesSite } from '@/niches/types'
import { Grille, ListeFiltrable } from '../Boutique'
import { FaqHub } from '../FaqHub'
import { Hub } from './Hub'
import { LienAutresC } from './Autres'
import { AmazonHub } from './AmazonHub'
import { LiensBudgets } from './Budgets'
import { ArianeJsonLd, PastillesSousHubs, arianeUsage } from './SousHubs'
import { niche } from '@/niche.config'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
import { PageListe, Sections, TeteListe } from './Liste'
import { OffresFlash } from '@/components/alertes/Alertes'
import { LiensPromos } from './Promos'
import { ToutSurMarqueC } from '../ToutSurMarqueC'
import { BarreListe, ComparatifListe, OutilListe, RecoListe, SectionsBandes, TroisListe } from '../HubCro'
import { fx } from '@/lib/i18n/langue'


export function ClassementC({ c, f }: { c: SiteC; f: FichesSite }) {
  const items = produitsA(f).filter((x) => (c.classement.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
  const marques = [...new Set(items.map((x) => x.p.marque))].sort()
  const P = profilC()
  const L = P.listes
  const groupes = [
    { nom: 'budget', titre: 'Budget', items: P.budgets },
    ...P.filtres.map((g) => ({ nom: g.nom, titre: g.titre, items: g.items })),
    { nom: 'marque', titre: fx('Marque', 'Merk'), items: marques.map((m) => [slugMarque(m), m] as [string, string]) },
  ]
  return (
    <PageListe barre={Boolean(L)}>
      <TeteListe ariane={fx(`${tous()} les ${c.produit[1]}`, `Alle ${c.produit[1]}`)} titre={c.classement.titre} intro={`${reponseListe(f, items, '', c.produit)} ${c.classement.intro} ${P.aideListe}`.trim()} maj={P.majPrix} />
      {L && <RecoListe f={f} items={items} />}
      <ListeFiltrable cartes={items.map((x) => carteProduit(f, x))} groupes={groupes} tri="notes" comparer={donneesComparateur(f, items)} />
      {L && <OutilListe titre="Outil">{L.outil?.({ slug: c.classement.slug, f, items }) ?? null}</OutilListe>}
      {L && <ComparatifListe f={f} items={items} L={L} titre={`Comparatif : les ${c.produit[1]} les mieux notés`} />}
      <LienAutresC c={c} f={f} />
      <LiensPromos c={c} f={f} />
      <LiensBudgets c={c} f={f} titre={`Comparatifs par budget`} />
      {L ? <SectionsBandes sections={[...sectionsBudget(f, items, c.produit), ...(c.classement.sections ?? [])]} /> : <Sections sections={[...sectionsBudget(f, items, c.produit), ...(c.classement.sections ?? [])]} />}
      {L && <TroisListe f={f} items={items} titre={L.trois({ slug: c.classement.slug, sujet: '' })} />}
      <OffresFlash />
      <FaqHub titre={fx(`Questions fréquentes sur les ${c.produit[1]}`, `Veelgestelde vragen over ${c.produit[1]}`)} items={[...(c.classement.faq ?? []), ...faqHub(f, items, '', c.produit)].map((x) => ({ ...x, q: x.q.replace(/\s+\?/, ' ?').replace(/\s{2,}/g, ' ') }))} />
      {L && <BarreListe f={f} items={items} />}
    </PageListe>
  )
}

export function UsageC({ c, f, u }: { c: SiteC; f: FichesSite; u: PageUsageC }) {
  // Page « Meilleur … » (propriétaire 10/12/2026) : H1 « Meilleur X », premier H2 « Quel X choisir ? ».
  const titre = h1Facette(u)
  const items = listeUsage(f, u)
  // Hubs par budget : leur intro calculée nomme déjà le meilleur du palier.
  const intro = u.budget === undefined && u.reponse ? `${reponseListe(f, items, u.reponse, c.produit)} ${u.intro}`.trim() : u.intro
  return <Hub c={c} f={f} citable={citableC(c, `/${u.slug}`)} ariane={arianeUsage(c, u)} perimetre={u.perimetre} sousTete={<><ArianeJsonLd c={c} u={u} siteUrl={SITE_URL} /><PastillesSousHubs c={c} f={f} u={u} /></>} titre={titre} intro={intro} regles={u.regles.map((r) => r.texte)} items={items} sujet={u.sujet ?? u.court.toLowerCase()} apres={
        <>
          {u.amazon && <AmazonHub c={c} f={f} a={u.amazon} />}
          {u.budget !== undefined && <LiensBudgets c={c} f={f} sauf={u.slug} titre="Les autres budgets" />}
        </>
      } sections={u.sections} faq={u.faq} slug={u.slug} carte={carteFacette(items, u)} question={questionFacette(u)} />
}

export function ReculC({ c, f, r }: { c: SiteC; f: FichesSite; r: PageReculC }) {
  const items = listeRecul(f, r)
  const ust = r.pose === 'mur'
  const tableau = (
    <section className="sect">
      <h2>Taille d’image à chaque distance</h2>
      <div className="defile">
        <table className="tableau">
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
                <th scope="row">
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
      </div>
      <p className="sources">Diagonale au plus grand angle, calculée avec le rapport de projection publié et bornée par la taille d’image maximale annoncée.</p>
    </section>
  )
  return <Hub c={c} f={f} citable={citableC(c, `/${r.slug}`)} ariane={`Recul : ${r.court}`} titre={r.titre} intro={r.reponse ? `${reponseListe(f, items, r.reponse, c.produit)} ${r.intro}`.trim() : r.intro} items={items} sujet={r.sujet ?? `avec ${r.court.toLowerCase()} de recul`} avant={tableau} sections={r.sections} faq={r.faq} />
}

export function MarqueC({ c, f, id }: { c: SiteC; f: FichesSite; id: string }) {
  const m = marquesServiesC(c, f).find((x) => x.id === id)
  if (!m) return null
  const autres = autresMarqueC(f, m.id)
  const grille = autres.length ? (
    <section className="sect">
      <h2>{m.notes ? `Autres modèles ${m.nom} sur Amazon` : `Les modèles ${m.nom} sur Amazon`}</h2>
      <p className="doux petit marge">
        {autres.length} modèle{autres.length > 1 ? 's' : ''} sans note : photo et prix relevés sur Amazon.fr, fiche officielle pas encore lue.
      </p>
      <Grille cartes={autres.map((a) => carteAutre(f, a))} />
    </section>
  ) : null
  return <Hub c={c} citable={citableC(c, adresseMarqueC(c, m.id))} ariane={m.nom} sujet={m.nom} sousTete={m.notes ? <LiensPromos c={c} f={f} marque={{ id: m.id, nom: m.nom }} surMarque /> : undefined} titre={m.notes ? fx(`${meilleur()} ${c.produit[0]} ${m.nom} : ${lequel()} choisir ?`, `Beste ${m.nom}-${c.produit[0]}: welke kiezen?`) : `${majC(c.produit[0])} ${m.nom} : les modèles sur Amazon`} intro={m.intro} items={produitsMarqueC(f, m.nom)} f={f} apres={<>{grille}<ToutSurMarqueC c={c} f={f} marques={[m.nom]} actuel={adresseMarqueC(c, m.id)} /></>} sections={[...(m.texte ?? []), ...sectionsMarque(f, m.nom, produitsMarqueC(f, m.nom), autres, produitsA(f).length)]} />
}

export function MarquesIndexC({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <PageListe>
      <TeteListe ariane={fx('Marques', 'Merken')} titre={c.indexMarques.titre} intro={c.indexMarques.intro} />
      <div className="marques">
        {marquesServiesC(c, f).map((m) => {
          const compte = [m.notes ? (f.bareme.criteres.length === 0 ? fx(`${m.notes} modèle${m.notes > 1 ? 's' : ''}`, `${m.notes} model${m.notes > 1 ? 'len' : ''}`) : `${m.notes} noté${m.notes > 1 ? 's' : ''}`) : '', m.autres ? `${m.autres} autre${m.autres > 1 ? 's' : ''} sur Amazon` : ''].filter(Boolean).join(', ')
          return (
            <Link key={m.id} className="marque-l" href={adresseMarqueC(c, m.id)}>
              <b>{m.nom}</b>
              <span>{compte}</span>
            </Link>
          )
        })}
      </div>
      <Sections sections={c.indexMarques.sections ?? []} />
      <Sections sections={sectionsIndexMarques(f, marquesServiesC(c, f).map((m) => ({ nom: m.nom, notes: produitsMarqueC(f, m.nom), autres: autresMarqueC(f, m.id) })))} />
    </PageListe>
  )
}

/** Adresse de la page si la niche l'a mise au pilote « source citable » (SiteC.citables). */
function citableC(c: SiteC, chemin: string): string | undefined {
  return c.citables?.includes(chemin) ? chemin : undefined
}
