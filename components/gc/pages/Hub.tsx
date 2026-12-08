/**
 * Modèle de page hub du gabarit C (propriétaire, 06/12/2026, « style e-commerce ») : fil d'Ariane, H1 et description
 * courte, filtres et grille, puis description longue et FAQ sous la grille. Sert au classement, aux usages, aux reculs
 * et aux marques : une amélioration ici profite à toutes les listes de tous les sites du gabarit.
 */
import { profilC } from '@/lib/gc/profil'
import type { ProduitA } from '@/lib/ga/donnees'
import { carteProduit, donneesComparateur } from '@/lib/gc/cartes'
import { faqHub, groupesHub } from '@/lib/gc/hub'
import type { FaqC, SectionC, SiteC } from '@/lib/gc/types'
import type { FichesSite } from '@/niches/types'
import { ListeFiltrable } from '../Boutique'
import { FaqHub } from '../FaqHub'
import { PageListe, Sections, TeteListe } from './Liste'
import { OffresFlash } from '@/components/alertes/Alertes'

export const MAJ_PRIX = 'Prix du jour chez Amazon et la Fnac, avec l’heure du relevé. Liens partenaires.'

export type HubProps = {
  c: SiteC
  f: FichesSite
  ariane: string
  titre: string
  intro: string
  items: ProduitA[]
  /** Complément du nom du produit dans la FAQ (« pour les films », « XGIMI ») ; vide pour le classement général. */
  sujet: string
  regles?: string[]
  avant?: React.ReactNode
  apres?: React.ReactNode
  sections?: SectionC[]
  faq?: FaqC[]
}

export function Hub({ c, f, ariane, titre, intro, items, sujet, regles, avant, apres, sections = [], faq = [] }: HubProps) {
  const [, des] = c.produit
  const questions = [...faq, ...faqHub(f, items, sujet, c.produit)].map((x) => ({ ...x, q: x.q.replace(/\s+\?/, ' ?').replace(/\s{2,}/g, ' ') }))
  return (
    <PageListe>
      <TeteListe ariane={ariane} titre={titre} intro={intro} regles={regles} maj={items.length ? `${items.length} modèle${items.length > 1 ? 's' : ''}. ${profilC().majPrix}` : undefined} />
      {items.length > 0 && <ListeFiltrable cartes={items.map((x) => carteProduit(f, x))} groupes={groupesHub(f, items)} tri="notes" comparer={donneesComparateur(f, items)} />}
      {avant}
      {apres}
      <OffresFlash />
      <Sections sections={sections} />
      <FaqHub titre={sujet ? `Questions fréquentes sur les ${des} ${sujet}` : `Questions fréquentes sur les ${des}`} items={questions} />
    </PageListe>
  )
}
