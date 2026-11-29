/**
 * /apercu-menu — page d'essai du nouveau menu, pour que le propriétaire le juge sur son téléphone (29/11/2026).
 * Hors plan du site, noindex, reliée nulle part. Le menu du site ne change pas tant que le propriétaire n'a pas dit oui.
 * ?ouvert=1&onglet=<id> ouvre le menu au chargement (captures).
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MenuV3 } from '@/components/v2/menu-v3/MenuV3'
import { menuV3 } from '@/lib/server/menu-v3'
import { siteActif } from '@/niches'

export const metadata: Metadata = {
  title: { absolute: 'Aperçu du nouveau menu' },
  robots: { index: false, follow: false },
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function ApercuMenu({ searchParams }: Props) {
  if (siteActif.id !== 'robot-tondeuse') notFound()
  const p = await searchParams
  const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
  const donnees = menuV3()
  return (
    <main id="main-content" className="v2">
      <div className="wrap mv3-apercu">
        <h1 className="h-xl">Aperçu du nouveau menu</h1>
        <p>
          Cette page sert seulement à essayer le nouveau menu. Le menu du site reste l’ancien tant que vous n’avez pas validé
          celui-ci. Les moteurs de recherche ne voient pas cette page.
        </p>
        <div className="mv3-faux-hd">
          <span>Touchez le bouton pour ouvrir le nouveau menu</span>
          <MenuV3 donnees={donnees} ouvert={un(p.ouvert) === '1'} onglet={un(p.onglet)} />
        </div>
        <p className="small muted">
          Le nombre à côté de chaque critère est celui des robots de la base qui y répondent, sur {donnees.total}. Il se met à
          jour tout seul quand la base grossit.
        </p>
      </div>
    </main>
  )
}
