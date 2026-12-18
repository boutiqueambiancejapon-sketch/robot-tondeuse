/**
 * lib/gc/enseignes.ts — boutons d'achat d'un produit : Amazon (si ASIN) et les marchands du flux Awin (lib/offres-niche.ts).
 * À part de lib/offres-niche.ts : l'étiquette Amazon lit niche.config, qui charge les niches (import circulaire sinon).
 */
import { toGo } from '@/lib/go'
import { enseignesMarchands, type Enseigne } from '@/lib/offres-niche'
import { addAffiliateTag } from '@/lib/utils/affiliate'
import type { ProduitCatalogue } from '@/niches/types'
import { trierEnseignes } from '@/lib/ordre-marchands'

/** Amazon (si ASIN) et les marchands du flux, du moins cher au plus cher (Amazon d'abord à prix égal) ; Amazon sans prix en dernier. */
export function enseignes(p: ProduitCatalogue): Enseigne[] {
  const liste = enseignesMarchands(p)
  // Amazon.be (Quelle TV choisir) : aucun prix Amazon n'est lu ni affiché ; le bouton mène à la recherche du modèle.
  if (p.amazonBe) liste.push({ marchand: 'Amazon.be', prix: null, date: null, go: toGo(p.amazonBe) })
  if (p.amazonRecherche && !p.asin) liste.push({ marchand: 'Amazon', prix: null, date: null, go: toGo(addAffiliateTag(p.amazonRecherche)) })
  if (p.asin) liste.push({ marchand: 'Amazon', prix: p.prix_eur, date: p.prix_eur ? p.prix_lu_le : null, go: toGo(addAffiliateTag(`https://www.amazon.fr/dp/${p.asin}`)) })
  return trierEnseignes(liste)
}

/** Meilleur prix daté entre Amazon et les marchands, ou null. */
export const meilleurPrix = (p: ProduitCatalogue): Enseigne | null => enseignes(p).find((e) => e.prix !== null) ?? null

/** Bouton Amazon d'un modèle hors classement (lib/gc/autres.ts), par /go/. */
export const goAmazon = (asin: string) => toGo(addAffiliateTag(`https://www.amazon.fr/dp/${asin}`))
