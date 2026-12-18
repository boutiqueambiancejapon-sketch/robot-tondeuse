/**
 * Page « Prix d'un <produit> » du gabarit C (lib/prix.ts) : En bref chiffré, tableau par type, tableau des tranches de
 * prix (ce que l'on gagne en montant), modèles notés rangés par prix avec la date du relevé, hubs budget, FAQ.
 */
import Link from 'next/link'
import { euros, noteFr } from '@/lib/ga/format'
import type { PagePrix } from '@/lib/prix'
import type { SiteC } from '@/lib/gc/types'
import { jourFr } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { FaqHub } from '../FaqHub'
import { LiensBudgets } from './Budgets'
import { profilC } from '@/lib/gc/profil'
import { PageListe, Sections, TeteListe } from './Liste'
import { classeListe } from '../Listes'

const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function PrixC({ c, f, p }: { c: SiteC; f: FichesSite; p: PagePrix }) {
  const [un, des] = c.produit
  const [debut, ...suite] = p.sections
  return (
    <PageListe>
      <TeteListe ariane="Prix" titre={p.titre} intro={p.intro} maj={profilC().majPrix} />
      {p.retenir.length > 0 && (
        <aside className="g-bref" aria-label="En bref">
          <p className="g-eti">En bref</p>
          <ul className={classeListe(false, p.retenir)}>
            {p.retenir.map((x) => (
              <li key={x.slice(0, 50)}>{x}</li>
            ))}
          </ul>
        </aside>
      )}
      {debut && <Sections sections={[debut]} />}
      {p.types.length > 0 && (
        <section className="sect">
          <h2>{p.titreTypes ?? `Prix d’un ${un} par type`}</h2>
          <div className="defile">
            <table className="tableau">
              <thead>
                <tr>
                  <th>{p.colonneTypes ?? 'Type'}</th>
                  <th>Modèles notés</th>
                  <th>Le moins cher</th>
                  <th>Prix médian</th>
                  <th>Le plus cher</th>
                </tr>
              </thead>
              <tbody>
                {p.types.map((t) => (
                  <tr key={t.nom}>
                    <th scope="row">{t.adresse ? <Link href={t.adresse}>{maj(t.nom)}</Link> : maj(t.nom)}</th>
                    <td>{t.n}</td>
                    <td>{`${euros(t.min.prix!)} (${t.min.nom})`}</td>
                    <td>{euros(t.mediane)}</td>
                    <td>{`${euros(t.max.prix!)} (${t.max.nom})`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {p.tranches.length > 1 && (
        <section className="sect">
          <h2>{'Que change chaque tranche de prix\u00a0?'}</h2>
          <div className="defile">
            <table className="tableau">
              <thead>
                <tr>
                  <th>Tranche</th>
                  <th>Modèles notés</th>
                  {p.mesures.map((m) => (
                    <th key={m.champ}>{maj(m.titre)}</th>
                  ))}
                  <th>Le mieux noté</th>
                </tr>
              </thead>
              <tbody>
                {p.tranches.map((t) => (
                  <tr key={t.label}>
                    <th scope="row">{t.adresse && t.de === 0 ? <Link href={t.adresse}>{t.label}</Link> : t.label}</th>
                    <td>{t.modeles.length}</td>
                    {t.valeurs.map((v, i) => (
                      <td key={p.mesures[i]!.champ}>{v ?? 'non publié'}</td>
                    ))}
                    <td>{t.meilleur ? <Link href={t.meilleur.href ?? '#'}>{`${t.meilleur.nom} (${noteFr(t.meilleur.note!)}/10)`}</Link> : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <Sections sections={suite} depart={debut ? 2 : 1} />
      {p.modeles.length > 0 && (
        <section className="sect">
          <h2>{`Les ${des} notés, du moins cher au plus cher`}</h2>
          <div className="defile">
            <table className="tableau">
              <thead>
                <tr>
                  <th>Modèle</th>
                  <th>Prix du jour</th>
                  <th>Où</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {p.modeles.map((x) => (
                  <tr key={x.id}>
                    <th scope="row">{x.href ? <Link href={x.href}>{x.nom}</Link> : x.nom}</th>
                    <td>{euros(x.prix!)}</td>
                    <td>{x.marchand ? `${x.marchand}${x.date ? `, relevé le ${jourFr(x.date)}` : ''}` : ''}</td>
                    <td>{`${noteFr(x.note!)}/10`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <LiensBudgets c={c} f={f} titre={`Les meilleurs ${des} par budget`} />
      <FaqHub titre={`Questions fréquentes sur le prix d’un ${un}`} items={p.faq} />
    </PageListe>
  )
}
