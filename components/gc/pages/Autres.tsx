/**
 * « Autres modèles sur Amazon » du gabarit C : page filtrable, grille des pages de marque et lien sous le classement.
 * Modèles sans note (aucune fiche officielle lue) ; photo et prix du relevé de nuit, ignoré au-delà de 24 h.
 */
import Link from 'next/link'
import { marquesAutres, type AutreModele } from '@/lib/gc/autres'
import { goAmazon } from '@/lib/gc/enseignes'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { AutresFiltreC } from '../AutresFiltre'
import { CarteAutreC } from '../CarteAutre'

export function AutresC({ c, f }: { c: SiteC; f: FichesSite }) {
  const items = (f.autresAmazon ?? []).map((x) => ({ ...x, go: goAmazon(x.asin) }))
  return (
    <main id="main-content">
      <section className="lhero l2">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> › <Link href={`/${c.classement.slug}`}>Classement</Link> › Autres modèles
          </p>
          <h1>{c.autres.titre}</h1>
          <p>{c.autres.intro}</p>
        </div>
      </section>
      <section className="wrap sec">
        <AutresFiltreC items={items} marques={marquesAutres(items)} />
      </section>
    </main>
  )
}

export function GrilleAutresC({ titre, items }: { titre: string; items: AutreModele[] }) {
  return (
    <div className="plus-am">
      <h2>{titre}</h2>
      <p className="sub">
        {items.length} modèle{items.length > 1 ? 's' : ''} sans note : photo et prix relevés sur Amazon.fr, fiche officielle pas encore lue.
      </p>
      <div className="cards am-l">
        {items.map((x) => (
          <CarteAutreC key={x.asin} x={x} go={goAmazon(x.asin)} />
        ))}
      </div>
    </div>
  )
}

export function LienAutresC({ c, f }: { c: SiteC; f: FichesSite }) {
  const n = (f.autresAmazon ?? []).length
  if (!n) return null
  return (
    <div className="plus-am">
      <h2>Et les autres vidéoprojecteurs d’Amazon ?</h2>
      <p className="sub">
        {n} autres modèles sont en vente sur Amazon.fr, sans note faute de fiche officielle lue. Filtrez-les par marque, prix, définition ou format.
      </p>
      <Link className="btn ghost" href={`/${c.autres.slug}`}>
        Voir les {n} autres modèles
      </Link>
    </div>
  )
}
