/**
 * lib/gc/facettes.ts — title et H1 des pages facettes (taille, type, profil, budget, public, lits, sommiers) quand la niche
 * donne la requête de la page (`PageUsageC.requete`). Demande du propriétaire du 09/12/2026 : une page comparative vise
 * l'intention « meilleur », et « Meilleur matelas 180x200 » contient aussi « matelas 180x200 ».
 *   title : « Meilleur matelas 180x200 : 8 modèles de 719 à 4 297 € », sinon « … : 8 modèles dès 719 € », 65 signes au plus ;
 *   H1 : toujours « Meilleur matelas 180x200 », et premier H2 = la question « Quel matelas 180x200 choisir ? »
 *   (propriétaire 10/12/2026, ~/docs/guide-titres-et-texte.md § 3 : les deux formulations de recherche sont couvertes).
 * Les chiffres sont ceux de la liste affichée (modèles listés, prix du jour dans la taille de la page). Sans requête, la page
 * garde son titre (site vidéoprojecteur).
 */
import type { FichesSite } from '@/niches/types'
import type { ProduitA } from '@/lib/ga/donnees'
import type { PageUsageC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import { avecSite, euros, premierQuiTient } from '@/lib/gc/titres'
import { profilC } from '@/lib/gc/profil'
import { estNl } from '@/lib/i18n/langue'

/** « Meilleure TV », « Quelle TV » : accord au féminin quand le produit de la niche l'est (Quelle TV choisir, 13/12/2026). */
export const meilleur = () => (estNl() ? 'Beste' : profilC().feminin ? 'Meilleure' : 'Meilleur')
export const quel = () => (estNl() ? 'Welke' : profilC().feminin ? 'Quelle' : 'Quel')
/** « Tous les » ou « Toutes les » selon le genre du produit (« Toutes les TV »). */
export const tous = () => (estNl() ? 'Alle' : profilC().feminin ? 'Toutes' : 'Tous')
export const lequel = () => (estNl() ? 'welke' : profilC().feminin ? 'laquelle' : 'lequel')

const nbModeles = (n: number) => (estNl() ? `${n} model${n > 1 ? 'len' : ''}` : `${n} modèle${n > 1 ? 's' : ''}`)

/** « Meilleur matelas 180x200 : 8 modèles de 719 à 4 297 € » ; le chiffre raccourcit si le titre dépasse 65 signes. */
export function titreFacette(requete: string, f: FichesSite, items: ProduitA[], site: string) {
  const tete = `${meilleur()} ${requete}`
  const prix = items.map((x) => prixV2(f, x.p)).filter((p): p is number => p !== null)
  const n = items.length
  const min = prix.length ? Math.min(...prix) : null
  const max = prix.length ? Math.max(...prix) : null
  const t = estNl()
    ? premierQuiTient(
        n >= 2 && min !== null && max !== null && Math.round(min) !== Math.round(max) && `${tete}: ${n} modellen van ${euros(min)} tot ${euros(max)}`,
        n >= 1 && min !== null && (n === 1 ? `${tete}: 1 model aan ${euros(min)}` : `${tete}: ${n} modellen vanaf ${euros(min)}`),
        n >= 1 && `${tete}: ${nbModeles(n)}`,
        tete,
      )
    : premierQuiTient(
    n >= 2 && min !== null && max !== null && Math.round(min) !== Math.round(max) && `${tete} : ${n} modèles de ${euros(min).replace(' €', '')} à ${euros(max)}`,
    n >= 1 && min !== null && (n === 1 ? `${tete} : 1 modèle à ${euros(min)}` : `${tete} : ${n} modèles dès ${euros(min)}`),
    n >= 1 && `${tete} : ${nbModeles(n)}`,
    tete,
  )
  return avecSite(t, site)
}

/** H1 d'une facette à requête : toujours « Meilleur <requête> » (10/12/2026). Sans requête, le titre de la page. */
export function h1Facette(u: PageUsageC) {
  return u.requete ? `${meilleur()} ${u.requete}` : u.titre
}

/**
 * Premier H2 d'une page « Meilleur … » : la variante question (« Quel lit cabane choisir pour un enfant ? »). `quel` quand
 * « Quel <requête> choisir ? » sonne mal ; une page sans requête n'a de question que si la niche l'écrit dans `quel`
 * et que son H1 commence par « Meilleur ».
 */
export function questionFacette(u: PageUsageC): string | null {
  if (u.requete) return u.quel ?? (estNl() ? `Welke ${u.requete} kiezen?` : `${quel()} ${u.requete} choisir ?`)
  return u.quel && /^Meilleure?s?\s/.test(u.titre) ? u.quel : null
}
