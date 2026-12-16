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
import { niche } from '@/niche.config'
import type { CarteReponse } from '@/lib/gc/carte-reponse'
import { CarteReponseImage } from '../CarteReponseImage'
import { insecables } from '@/lib/gc/insecables'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
import { BarreListe, ComparatifListe, ComplementListe, OutilListe, RecoListe, SectionsBandes, TroisListe } from '../HubCro'
import { fx } from '@/lib/i18n/langue'
import { SectionCitableHub } from '../CitableHub'

export const MAJ_PRIX = 'Prix du jour chez Amazon et la Fnac, avec l’heure du relevé. Liens partenaires.'

export type HubProps = {
  c: SiteC
  f: FichesSite
  ariane: React.ReactNode
  /** Phrase de périmètre de la liste (remplace « Règle : … »). */
  perimetre?: string
  /** Bloc sous l'en-tête, avant la carte réponse (pastilles des sous-hubs). */
  sousTete?: React.ReactNode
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
  /** Adresse de la page (sans /) : choisit l'outil et les produits liés des blocs de conversion. */
  slug?: string
  /** Carte réponse de la page (facettes « Meilleur … »), affichée sous l'en-tête. */
  carte?: CarteReponse | null
  /** Premier H2 des pages « Meilleur … » : la variante question (« Quel lit cabane choisir pour un enfant ? »), 10/12/2026. */
  question?: string | null
  /** Phrase sous le premier H2 (remplace l'annonce calculée) et bloc placé juste après, avant la grille (pages promo). */
  annonce?: string
  avantGrille?: React.ReactNode
  /** Questions calculées des hubs (meilleur, moins cher…) : coupées sur les pages qui ont leur propre intention. */
  faqCalculee?: boolean
  titreFaq?: string
  /** Adresse de la page si son comparatif passe dans le bloc « source citable » (SiteC.citables, 16/12/2026). */
  citable?: string
}

export function Hub({ c, f, ariane, perimetre, sousTete, titre, intro, items, sujet, regles, avant, apres, sections = [], faq = [], slug = '', carte, question, annonce: annonceDonnee, avantGrille, faqCalculee = true, titreFaq, citable }: HubProps) {
  const P = profilC()
  const produit = P.listes?.produit?.(items) ?? c.produit
  const [, des] = produit
  const questions = [...faq, ...(faqCalculee ? faqHub(f, items, sujet, produit) : [])].map((x) => ({ ...x, q: x.q.replace(/\s+\?/, ' ?').replace(/\s{2,}/g, ' ') }))
  const L = P.listes
  const tete0 = <TeteListe ariane={ariane} titre={titre} intro={intro} regles={regles} perimetre={perimetre} photo={L?.photo?.(slug)} maj={items.length ? fx(`${items.length}\u00a0modèle${items.length > 1 ? 's' : ''}. ${P.majPrix}`, `${items.length}\u00a0model${items.length > 1 ? 'len' : ''}. ${P.majPrix}`) : undefined} />
  // Carte réponse des facettes « Meilleur … » (09/12/2026) : sous l'en-tête ; sur grand écran, à côté du « mieux noté ».
  const carteImg = carte ? (
    <div className="hub-carte-reponse">
      <CarteReponseImage slug={slug} carte={carte} jsonLd={{ siteUrl: SITE_URL }} />
    </div>
  ) : null
  // Premier H2 (10/12/2026) : au-dessus de la liste, pas collé à la carte réponse qui porte déjà la question.
  // Une phrase sous la question : jamais deux intertitres de suite (le comparatif suit sur les longues listes).
  const annonce = annonceDonnee ?? (items.length > 12 ? fx(`Les 6 premiers en un tableau, puis les ${items.length} modèles à filtrer par budget.`, `De eerste 6 in een tabel, daarna de ${items.length} modellen om te filteren op budget.`) : items.length > 1 ? fx(`Les ${items.length} modèles de la page, à filtrer par budget et à trier par note ou par prix.`, `De ${items.length} modellen van deze pagina, te filteren op budget en te sorteren op prijs.`) : null)
  const h2Question = question ? (
    <>
      <h2 className="hub-question">{insecables(question)}</h2>
      {annonce && <p className="hub-question-annonce">{insecables(annonce)}</p>}
      {avantGrille}
    </>
  ) : null
  const tete = (
    <>
      {tete0}
      {sousTete}
      {carteImg}
      {h2Question}
    </>
  )
  const grille = items.length > 0 && <ListeFiltrable cartes={items.map((x) => carteProduit(f, x))} groupes={groupesHub(f, items)} tri="notes" comparer={donneesComparateur(f, items)} />
  const faqs = <FaqHub titre={titreFaq ?? (sujet ? fx(`Questions fréquentes sur les ${des} ${sujet}`, `Veelgestelde vragen over ${des} ${sujet}`) : fx(`Questions fréquentes sur les ${des}`, `Veelgestelde vragen over ${des}`))} items={questions} />
  if (L) {
    const comp = L.complement?.({ slug, f, items }) ?? null
    // Longue liste (iPhone : une carte par écran) : le comparatif passe avant la grille.
    const long = items.length > 12
    const comparatif = <ComparatifListe f={f} items={items} L={L} citable={citable} titre={fx(`Comparatif : les ${des} ${sujet} en un coup d’œil`, `Vergelijking: ${des} ${sujet} in één oogopslag`).replace(/\s{2,}/g, ' ')} />
    return (
      <PageListe barre>
        {tete0}
        {sousTete}
        {carteImg ? (
          <div className="hub-duo">
            {carteImg}
            <RecoListe f={f} items={items} />
          </div>
        ) : (
          <RecoListe f={f} items={items} />
        )}
        {h2Question}
        {long && comparatif}
        {grille}
        {avant}
        <OutilListe titre="Outil">{L.outil?.({ slug, f, items }) ?? null}</OutilListe>
        {!long && comparatif}
        <SectionsBandes sections={sections} />
        {comp && <ComplementListe f={f} c={comp} />}
        <TroisListe f={f} items={items} titre={L.trois({ slug, sujet })} />
        {apres}
        <OffresFlash />
        {faqs}
        <BarreListe f={f} items={items} />
      </PageListe>
    )
  }
  return (
    <PageListe>
      {tete}
      {grille}
      {citable && <SectionCitableHub f={f} items={items} chemin={citable} nom={`${des.charAt(0).toUpperCase()}${des.slice(1)} ${sujet}`.trim().replace(/\s{2,}/g, ' ')} />}
      {avant}
      {apres}
      <OffresFlash />
      <Sections sections={sections} />
      {faqs}
    </PageListe>
  )
}
