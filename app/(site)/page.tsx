import { accueilA, metaAccueilA } from '@/components/ga/routes'
import { accueilC, metaAccueilC } from '@/components/gc/routes'
import { QRT_C } from '@/components/gc/qrt'
import Link from 'next/link'
import { LawnHero } from '@/components/v2/LawnHero'
import { HomePicks } from '@/components/v2/home/HomePicks'
import { HomeDoors } from '@/components/v2/home/HomeDoors'
import { countRobots } from '@/components/v2/listes/comparatifs-data'
import { cartesRobots } from '@/lib/server/collection-robots'
import { HomeMethod, HomeSeason, HomeGuides } from '@/components/v2/home/HomeMore'

// La saison suit le calendrier ; sur les sites à prix lus au rendu (tv-be), les prix suivent le relevé : régénérée au plus une fois par heure.
export const revalidate = 3600

const SURFACES = [
  { label: 'Moins de 300 m²', hint: 'cour, petit jardin' },
  { label: '300 à 800 m²', hint: 'jardin de pavillon' },
  { label: '800 à 2 000 m²', hint: 'grand jardin' },
  { label: 'Plus de 2 000 m²', hint: 'terrain, verger' },
]

/** Title de l'accueil QRT validé par le propriétaire (19/12/2026), nombre de modèles calculé comme sur /robots-tondeuses. */
const titreAccueilQrt = (n: number) => `Quel Robot Tondeuse Choisir ? Comparatif, Avis & Prix de ${n} Modèles`

export function generateMetadata() {
  // Gabarit A (sites produits à mascotte) : titre et description du site ; QRT garde ceux du layout.
  const c = metaAccueilC()
  if (c && QRT_C) return { ...c, title: { absolute: titreAccueilQrt(cartesRobots().length) } }
  return c ?? metaAccueilA() ?? {}
}

export default function HomePage() {
  // QRT en préversion du gabarit C (18/12/2026) : l'accueil garde ses liens vers les piliers (page d'autorité, 13/12/2026).
  const c = accueilC(
    QRT_C ? (
      // Mêmes blocs que l'ancien accueil (19/12/2026) : choix du moment avec leurs boutons marchands, méthode.
      <div className="v2">
        <HomePicks />
        <HomeDoors />
        <HomeMethod count={countRobots()} />
        <HomeSeason />
        <HomeGuides />
      </div>
    ) : undefined,
  )
  if (c) return c
  const a = accueilA()
  if (a) return a
  const count = countRobots()
  return (
    <main id="main-content" className="v2">
      <LawnHero lines={['Quel robot', 'pour votre', 'pelouse ?']} eyebrow={`${count} robots tondeuses comparés`}>
        <p>Comparatifs, avis et guides pour choisir un robot tondeuse selon la surface, la pente et le guidage de votre jardin, chiffres tirés des fiches officielles.</p>
      </LawnHero>

      <div className="card quick">
        <h2>Quelle surface fait votre pelouse ?</h2>
        <div className="quick-opts">
          {SURFACES.map((s) => (
            <Link className="opt" href="/quiz" key={s.label}>
              {s.label}
              <small>{s.hint}</small>
            </Link>
          ))}
        </div>
        <p className="dated" style={{ marginTop: 12 }}>
          Le quiz vous conseille un robot, sans inscription ·{' '}
          <Link className="lnk" href="/superficie">
            Mesurer ma pelouse
          </Link>
        </p>
      </div>

      <HomePicks />
      <HomeDoors />
      <HomeMethod count={count} />
      <HomeSeason />
      <HomeGuides />
    </main>
  )
}
