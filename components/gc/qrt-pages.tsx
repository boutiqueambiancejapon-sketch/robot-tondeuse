/**
 * components/gc/qrt-pages.tsx — pages de QRT rendues par le gabarit C en préversion (mission du 18/12/2026,
 * tasks/gabarit-c-qrt.md). Même adresse, mêmes métas (calculées par lib/metas-qrt.ts, gardées par app/(site)/[article]) :
 * seul le corps change. Lot 4 : les avis générés depuis la base (/avis-<id> et pages de gamme) par la fiche du gabarit C.
 */
import { gabaritC } from './routes'
import { QRT_C } from './qrt'
import { FicheC } from './pages/Fiche'
import { produitA } from '@/lib/ga/donnees'
import { jsonLdFicheC, jsonScript } from '@/lib/gc/jsonld'
import { robotDe } from '@/lib/server/avis-base'
import { niche } from '@/niche.config'
import { liensMarqueQrt } from '@/lib/maillage-qrt'
import { ToutSurMarque } from '@/components/marque/ToutSurMarque'
import { extrasFicheQrt } from './pages/FicheQrt'
import { hrefMarqueIndexable } from '@/lib/server/marques-base'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

/** Corps du gabarit C pour cette adresse de QRT, ou null (la page garde son rendu actuel). */
export function pageQrtC(slug: string): React.ReactNode | null {
  if (!QRT_C || !gabaritC) return null
  const { c, f } = gabaritC
  // Avis générés (page d'un robot, ou page de gamme : sa version principale).
  const r = robotDe(slug)
  if (r) {
    const trouve = produitA(f, r.id)
    if (!trouve) return null
    // Adresse de la page servie (une version de gamme a pour adresse la page de gamme avec son ancre).
    const x = { ...trouve, href: `/${slug}` }
    const description = `Avis ${x.nom} : prix du jour par marchand, points forts et limites d’après la fiche officielle, ${profilTexte()}.`
    // Fil comme avant le gabarit C : Accueil / Marques / <Marque> (19/12/2026).
    const hm = x.p.marque ? hrefMarqueIndexable(x.p.marque) : undefined
    const ariane = [
      { nom: 'Accueil', url: SITE_URL },
      { nom: 'Marques', url: `${SITE_URL}/marques` },
      ...(hm ? [{ nom: x.p.marque, url: `${SITE_URL}${hm}` }] : []),
    ]
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonScript(jsonLdFicheC(f, x, { nom: niche.siteName, url: SITE_URL }, description, ariane)) }} />
        <FicheC c={c} f={f} x={x} blocMarque={x.p.marque ? <ToutSurMarque marque={x.p.marque} {...liensMarqueQrt(x.p.marque)} actuel={x.href} classe="sect" /> : null} extras={extrasFicheQrt(slug)} />
      </>
    )
  }
  return null
}

const profilTexte = () => 'surface, pente et guidage'
