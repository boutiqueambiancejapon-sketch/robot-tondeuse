/**
 * Accueil du gabarit C, boutique V2 (préversion validée le 02/12/2026) : le salon (l'image grandit avec le recul),
 * les 8 mieux notés au prix du jour avec le comparateur, puis « Trouvez le vôtre » (onglets de cartes, 11/12/2026) avec le nombre de modèles.
 */
import Link from 'next/link'
import { classementA, produitsA } from '@/lib/ga/donnees'
import { carteProduit, donneesComparateur } from '@/lib/gc/cartes'
import { adresseFiltreC, tientRegleC, usagesServis } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { Grille } from '../Boutique'
import { TrouvezLeVotre } from '../TrouvezLeVotre'
import { ongletsTrouvez } from '@/lib/gc/trouvez'
import { Salon } from '../Salon'
import { AccueilCroDebut, AccueilCroFin } from '../AccueilCro'
import { profilC } from '@/lib/gc/profil'
import { fx } from '@/lib/i18n/langue'
import { Carrousel } from '../Carrousel'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'

/** `suite` : blocs serveur ajoutés par la page (QRT en préversion : portes, saison et guides de son accueil actuel). */
export function AccueilC({ c, f, suite }: { c: SiteC; f: FichesSite; suite?: React.ReactNode }) {
  const tous = classementA(f).filter((x) => (c.classement.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
  const P = profilC()
  // Site sans note (Quelle TV choisir au lancement) : la niche choisit les modèles de l'accueil.
  const top = P.accueilListe ? P.accueilListe(f).slice(0, 8) : tous.filter((x) => x.note.note !== null && prixV2(f, x.p) !== null).slice(0, 8)
  const L = `/${c.classement.slug}`
  const trouvez = <TrouvezLeVotre titre={fx(P.feminin ? 'Trouvez la vôtre' : 'Trouvez le vôtre', 'Vind uw tv')} onglets={ongletsTrouvez(c, f)} />
  // Accueil écrit par la niche (page d'autorité, 13/12/2026) : le moteur fournit le carrousel et les onglets.
  if (P.accueilComplet) {
    const carrousel = <Carrousel titre={c.accueil.classementTitre} cartes={top.map((x) => carteProduit(f, x))} />
    return <main id="main-content">{P.accueilComplet(c, f, { carrousel, trouvez, alertes: alertesOuvertes(), hubs: new Set(usagesServis(c, f).map((u) => `/${u.slug}`)) })}</main>
  }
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
            <Link href={L}>{fx(`Les ${produitsA(f).length}\u00a0modèles`, `De ${produitsA(f).length}\u00a0modellen`)}</Link>
          </div>
          <Grille cartes={top.map((x) => carteProduit(f, x))} quatre comparer={donneesComparateur(f, top)} />
        </div>
      </section>
      {c.accueil.liens ? (
        <section className="bande">
          <div className="wrap">
            <h2>{c.accueil.liens.titre}</h2>
            <ul className="puces grille">
              {c.accueil.liens.items.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {P.accueilSuite ? P.accueilSuite(c, f) : null}
      {suite}
      {trouvez}
      {P.accueilCro ? <AccueilCroFin f={f} a={P.accueilCro} /> : null}
    </main>
  )
}
