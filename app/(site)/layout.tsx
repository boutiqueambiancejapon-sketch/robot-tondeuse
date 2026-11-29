import { Header } from '@/components/v2/Header'
import { Footer } from '@/components/v2/Footer'
import { AffiliateClickBeacon } from '@/components/AffiliateClickBeacon'
import { WebVitals } from '@/components/WebVitals'
import { menuV3 } from '@/lib/server/menu-v3'
import { siteActif } from '@/niches'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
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
