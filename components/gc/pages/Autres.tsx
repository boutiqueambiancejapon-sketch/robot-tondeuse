/**
 * « Autres vidéoprojecteurs sur Amazon » du gabarit C, boutique V2 : même carte e-commerce que le classement, sans note
 * (aucune fiche officielle lue) ; filtres à compteurs (marque par recherche, budget, définition, format, courte focale)
 * et tri par rang des ventes ou prix. Photo et prix du relevé de nuit, ignoré au-delà de 24 h.
 */
import Link from 'next/link'
import { carteAutre } from '@/lib/gc/cartes'
import { marquesAutres } from '@/lib/gc/autres'
import type { SiteC } from '@/lib/gc/types'
import { BUDGETS } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { ListeFiltrable } from '../Boutique'
import { PageListe, TeteListe } from './Liste'

export function AutresC({ c, f }: { c: SiteC; f: FichesSite }) {
  const items = (f.autresAmazon ?? []).slice().sort((a, b) => (a.rang ?? Infinity) - (b.rang ?? Infinity))
  const groupes = [
    { nom: 'budget', titre: 'Budget', items: BUDGETS },
    { nom: 'image', titre: 'Définition (lue dans le titre Amazon)', items: [['4k', '4K'], ['hd', 'Full HD']] as [string, string][] },
    { nom: 'format', titre: 'Format', items: [['salon', 'Home cinéma'], ['portable', 'Portable']] as [string, string][] },
    { nom: 'type', titre: 'Recul', items: [['cf', 'Courte focale']] as [string, string][] },
  ]
  return (
    <PageListe>
      <TeteListe ariane={<Link href={`/${c.classement.slug}`}>Classement</Link>} titre={c.autres.titre} intro={c.autres.intro} maj="Prix relevé chaque nuit sur Amazon.fr. Liens partenaires. Sans note : la fiche officielle n’est pas encore lue." />
      <ListeFiltrable cartes={items.map((a) => carteAutre(f, a))} groupes={groupes} tri="amazon" recherche={marquesAutres(items).length} />
    </PageListe>
  )
}

export function LienAutresC({ c, f }: { c: SiteC; f: FichesSite }) {
  const n = (f.autresAmazon ?? []).length
  if (!n) return null
  return (
    <section className="sect">
      <h2>{`Et les autres ${c.produit[1]} d’Amazon ?`}</h2>
      <p className="marge">{n} autres modèles sont en vente sur Amazon.fr, sans note faute de fiche officielle lue. Filtrez-les par marque, prix, définition ou format.</p>
      <Link className="btn btn-ligne" href={`/${c.autres.slug}`}>
        Voir les {n} autres modèles
      </Link>
    </section>
  )
}
