/**
 * Accueil du gabarit C, boutique V2 (préversion validée le 02/12/2026) : le salon (l'image grandit avec le recul),
 * les 8 mieux notés au prix du jour avec le comparateur, puis le choix par critère avec le nombre de modèles.
 */
import Link from 'next/link'
import { classementA, produitsA } from '@/lib/ga/donnees'
import { carteProduit, donneesComparateur } from '@/lib/gc/cartes'
import { adresseFiltreC, tientRegleC } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { Grille } from '../Boutique'
import { groupesCriteres, GroupesHtml } from '../Entete'
import { Salon } from '../Salon'
import { AccueilCroDebut, AccueilCroFin } from '../AccueilCro'
import { profilC } from '@/lib/gc/profil'

export function AccueilC({ c, f }: { c: SiteC; f: FichesSite }) {
  const tous = classementA(f).filter((x) => (c.classement.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
  const top = tous.filter((x) => x.note.note !== null && prixV2(f, x.p) !== null).slice(0, 8)
  const L = `/${c.classement.slug}`
  const P = profilC()
  return (
    <main id="main-content">
      {P.accueil ? P.accueil(c, f) : <Salon titre={c.accueil.titre} texte={c.accueil.texte} liste={L} courte={adresseFiltreC(c, f, 'type=cf')} />}
      {P.accueilCro ? <AccueilCroDebut f={f} a={P.accueilCro} /> : null}
      <section className="bande">
        <div className="wrap">
          <div className="entete">
            <div>
              <h2>{c.accueil.classementTitre}</h2>
              <p className="doux petit">{c.noteMethode}</p>
            </div>
            <Link href={L}>Les {produitsA(f).length} modèles</Link>
          </div>
          <Grille cartes={top.map((x) => carteProduit(f, x))} quatre comparer={donneesComparateur(f, top)} />
        </div>
      </section>
      <section className="bande bande-grise">
        <div className="wrap">
          <div className="entete">
            <h2>Choisir par critère</h2>
          </div>
          <div className="criteres">
            <GroupesHtml groupes={groupesCriteres(c, f)} />
          </div>
        </div>
      </section>
      {P.accueilCro ? <AccueilCroFin f={f} a={P.accueilCro} /> : null}
    </main>
  )
}
