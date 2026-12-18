import { Header } from '@/components/v2/Header'
import { Footer } from '@/components/v2/Footer'
import { AffiliateClickBeacon } from '@/components/AffiliateClickBeacon'
import { WebVitals } from '@/components/WebVitals'
import { EnteteA, PiedA } from '@/components/ga/Entete'
import { gabaritA } from '@/components/ga/routes'
import { EnteteC } from '@/components/gc/Entete'
import { PiedC } from '@/components/gc/Pied'
import { gabaritC } from '@/components/gc/routes'
import { menuV3 } from '@/lib/server/menu-v3'
import { siteActif } from '@/niches'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  // Gabarit C (Meilleur Vidéoprojecteur, depuis le 02/12/2026) : en-tête, pied et styles propres, sous .gc.
  if (gabaritC)
    return (
      <div className="gc">
        <EnteteC c={gabaritC.c} f={gabaritC.f} menu={siteActif.id === 'robot-tondeuse' ? menuV3() : undefined} />
        {children}
        <PiedC c={gabaritC.c} f={gabaritC.f} />
        <AffiliateClickBeacon />
        <WebVitals />
      </div>
    )
  // Gabarit A (sites produits à mascotte, depuis le 30/11/2026) : en-tête, pied et styles propres, sous .ga.
  if (gabaritA)
    return (
      <div className="ga">
        <EnteteA a={gabaritA.a} f={gabaritA.f} />
        {children}
        <PiedA a={gabaritA.a} f={gabaritA.f} />
        <AffiliateClickBeacon />
        <WebVitals />
      </div>
    )
  return (
    <>
      <Header menu={siteActif.id === 'robot-tondeuse' ? menuV3() : undefined} />
      {children}
      <Footer />
      <AffiliateClickBeacon />
      <WebVitals />
    </>
  )
}
