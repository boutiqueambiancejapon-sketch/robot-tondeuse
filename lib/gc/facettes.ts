/**
 * lib/gc/facettes.ts — title et H1 des pages facettes (taille, type, profil, budget, public, lits, sommiers) quand la niche
 * donne la requête de la page (`PageUsageC.requete`). Demande du propriétaire du 09/12/2026 : une page comparative vise
 * l'intention « meilleur », et « Meilleur matelas 180x200 » contient aussi « matelas 180x200 ».
 *   title : « Meilleur matelas 180x200 : 8 modèles de 719 à 4 297 € », sinon « … : 8 modèles dès 719 € », 65 signes au plus ;
 *   H1 : en alternance d'une facette à l'autre, « Meilleur matelas 180x200 » ou « Quel matelas 180x200 choisir ? ».
 * Les chiffres sont ceux de la liste affichée (modèles listés, prix du jour dans la taille de la page). Sans requête, la page
 * garde son titre (site vidéoprojecteur).
 */
import type { FichesSite } from '@/niches/types'
import type { ProduitA } from '@/lib/ga/donnees'
import type { PageUsageC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import { avecSite, euros, premierQuiTient } from '@/lib/gc/titres'

const nbModeles = (n: number) => `${n} modèle${n > 1 ? 's' : ''}`

/** « Meilleur matelas 180x200 : 8 modèles de 719 à 4 297 € » ; le chiffre raccourcit si le titre dépasse 65 signes. */
export function titreFacette(requete: string, f: FichesSite, items: ProduitA[], site: string) {
  const tete = `Meilleur ${requete}`
  const prix = items.map((x) => prixV2(f, x.p)).filter((p): p is number => p !== null)
  const n = items.length
  const min = prix.length ? Math.min(...prix) : null
  const max = prix.length ? Math.max(...prix) : null
  const t = premierQuiTient(
    n >= 2 && min !== null && max !== null && Math.round(min) !== Math.round(max) && `${tete} : ${n} modèles de ${euros(min).replace(' €', '')} à ${euros(max)}`,
    n >= 1 && min !== null && (n === 1 ? `${tete} : 1 modèle à ${euros(min)}` : `${tete} : ${n} modèles dès ${euros(min)}`),
    n >= 1 && `${tete} : ${nbModeles(n)}`,
    tete,
  )
  return avecSite(t, site)
}

/** Facettes à requête, dans l'ordre du site (usages puis budgets) : sert à alterner la forme du H1. */
export function h1Facette(u: PageUsageC, rang: number) {
  if (!u.requete) return u.titre
  if (rang < 0) return `Meilleur ${u.requete}`
  return rang % 2 === 0 ? `Meilleur ${u.requete}` : (u.quel ?? `Quel ${u.requete} choisir ?`)
}

/**
 * Rang d'une facette parmi celles qui ont une requête (usages servis puis budgets servis). Un hub à sous-hubs et ses
 * sous-hubs (« Meilleur lit enfant cabane », 10/12/2026) gardent toujours « Meilleur … » (rang -1) et ne comptent pas
 * dans l'alternance : les H1 des autres facettes ne bougent pas quand un sous-hub apparaît.
 */
export const rangFacette = (toutes: PageUsageC[], slug: string) => {
  const famille = (x: PageUsageC) => Boolean(x.parent) || toutes.some((y) => y.parent === x.slug)
  const u = toutes.find((x) => x.slug === slug)
  if (u && famille(u)) return -1
  return toutes.filter((x) => x.requete && !famille(x)).findIndex((x) => x.slug === slug)
}
