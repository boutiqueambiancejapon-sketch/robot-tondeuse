/**
 * Pages du gabarit C, boutique V2 : classement filtrable, usage, recul (tableau des tailles d'image), marques et guide.
 */
import { majC } from '@/lib/ga/format'
import Link from 'next/link'
import { produitsA } from '@/lib/ga/donnees'
import { carteAutre, carteProduit, donneesComparateur } from '@/lib/gc/cartes'
import { adresseMarqueC, autresMarqueC, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, valeursSalon } from '@/lib/gc/donnees'
import { faqHub, reponseListe, sectionsBudget } from '@/lib/gc/hub'
import { sectionsIndexMarques, sectionsMarque } from '@/lib/gc/marque-texte'
import { imageA, metres } from '@/lib/gc/salon'
import type { PageReculC, PageUsageC, SiteC } from '@/lib/gc/types'
import { BUDGETS, TYPES, slugMarque } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { Grille, ListeFiltrable } from '../Boutique'
import { FaqHub } from '../FaqHub'
import { Hub, MAJ_PRIX as majPrix } from './Hub'
import { LienAutresC } from './Autres'
import { AmazonHub } from './AmazonHub'
import { LiensBudgets } from './Budgets'
import { PageListe, Sections, TeteListe } from './Liste'
import { OffresFlash } from '@/components/alertes/Alertes'


export function ClassementC({ c, f }: { c: SiteC; f: FichesSite }) {
  const items = produitsA(f)
  const marques = [...new Set(items.map((x) => x.p.marque))].sort()
  const groupes = [
    { nom: 'budget', titre: 'Budget', items: BUDGETS },
    { nom: 'type', titre: 'Où le poser', items: TYPES },
    { nom: 'image', titre: 'Définition', items: [['4k', '4K'], ['hd', '1080p']] as [string, string][] },
    { nom: 'lumiere', titre: 'Source de lumière', items: [['laser', 'Laser'], ['led', 'LED'], ['lampe', 'Lampe']] as [string, string][] },
    { nom: 'lum', titre: 'Luminosité (norme ISO ou ANSI)', items: [['l2000', '2 000 lumens et plus'], ['l3000', '3 000 lumens et plus']] as [string, string][] },
    { nom: 'marque', titre: 'Marque', items: marques.map((m) => [slugMarque(m), m] as [string, string]) },
  ]
  return (
    <PageListe>
      <TeteListe ariane={`Tous les ${c.produit[1]}`} titre={c.classement.titre} intro={`${reponseListe(f, items, '', c.produit)} ${c.classement.intro} Filtrez par recul, budget et lumière ; cochez 2 ou 3 modèles pour les comparer ligne à ligne.`} maj={majPrix} />
      <ListeFiltrable cartes={items.map((x) => carteProduit(f, x))} groupes={groupes} tri="notes" comparer={donneesComparateur(f, items)} />
      <LienAutresC c={c} f={f} />
      <LiensBudgets c={c} f={f} titre={`Comparatifs par budget`} />
      <Sections sections={[...sectionsBudget(f, items, c.produit), ...(c.classement.sections ?? [])]} />
      <OffresFlash />
      <FaqHub titre={`Questions fréquentes sur les ${c.produit[1]}`} items={[...(c.classement.faq ?? []), ...faqHub(f, items, '', c.produit)].map((x) => ({ ...x, q: x.q.replace(/\s+\?/, ' ?').replace(/\s{2,}/g, ' ') }))} />
    </PageListe>
  )
}

export function UsageC({ c, f, u }: { c: SiteC; f: FichesSite; u: PageUsageC }) {
  const items = listeUsage(f, u)
  // Hubs par budget : leur intro calculée nomme déjà le meilleur du palier.
  const intro = u.budget === undefined && u.reponse ? `${reponseListe(f, items, u.reponse, c.produit)} ${u.intro}`.trim() : u.intro
  return <Hub c={c} f={f} ariane={u.court} titre={u.titre} intro={intro} regles={u.regles.map((r) => r.texte)} items={items} sujet={u.sujet ?? u.court.toLowerCase()} apres={
        <>
          {u.amazon && <AmazonHub c={c} f={f} a={u.amazon} />}
          {u.budget !== undefined && <LiensBudgets c={c} f={f} sauf={u.slug} titre="Les autres budgets" />}
        </>
      } sections={u.sections} faq={u.faq} />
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
  return <Hub c={c} f={f} ariane={`Recul : ${r.court}`} titre={r.titre} intro={r.intro} items={items} sujet={r.sujet ?? `avec ${r.court.toLowerCase()} de recul`} avant={tableau} sections={r.sections} faq={r.faq} />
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
  return <Hub c={c} ariane={m.nom} sujet={m.nom} titre={m.notes ? `Meilleur ${c.produit[0]} ${m.nom} : lequel choisir ?` : `${majC(c.produit[0])} ${m.nom} : les modèles sur Amazon`} intro={m.intro} items={produitsMarqueC(f, m.nom)} f={f} apres={grille} sections={[...(m.texte ?? []), ...sectionsMarque(f, m.nom, produitsMarqueC(f, m.nom), autres, produitsA(f).length)]} />
}

export function MarquesIndexC({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <PageListe>
      <TeteListe ariane="Marques" titre={c.indexMarques.titre} intro={c.indexMarques.intro} />
      <div className="marques">
        {marquesServiesC(c, f).map((m) => {
          const compte = [m.notes ? `${m.notes} noté${m.notes > 1 ? 's' : ''}` : '', m.autres ? `${m.autres} autre${m.autres > 1 ? 's' : ''} sur Amazon` : ''].filter(Boolean).join(', ')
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

export function GuideC({ c }: { c: SiteC }) {
  const g = c.guide
  return (
    <PageListe>
      <TeteListe ariane="Bien choisir" titre={g.titre} intro={g.intro} />
      <Sections sections={g.sections} />
      <p className="sect">
        <Link className="btn btn-nuit" href={`/${c.classement.slug}`}>
          Voir le classement
        </Link>
      </p>
    </PageListe>
  )
}
