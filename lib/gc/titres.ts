/**
 * lib/gc/titres.ts — titres de résultat Google pensés pour le clic (propriétaire, 06/12/2026 : « c'est le titre qui pousse
 * au clic »). Règles du moteur, pour toute niche : la requête d'abord, puis un chiffre concret tiré du catalogue du jour
 * (nombre de modèles notés, prix d'entrée, caractéristique clé), 65 signes au plus ; le nom du site n'est ajouté que s'il
 * tient dans la limite. Jamais « notés / classés sur 10 », « les modèles comparés » ni l'année entre parenthèses.
 */
import type { FichesSite } from '@/niches/types'
import type { ProduitA } from '@/lib/ga/donnees'
import { prixV2 } from '@/lib/gc/v2'

export const MAX_TITRE = 65
const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
export const euros = (n: number) => `${nf.format(Math.round(n))} €`

/** Ajoute « | Site » seulement si le total tient en 65 signes ; sinon le titre seul (règle du propriétaire du 06/12). */
export const avecSite = (titre: string, site: string) => (`${titre} | ${site}`.length <= MAX_TITRE ? `${titre} | ${site}` : titre)

/** Premier candidat qui tient en 65 signes (du plus riche au plus court). */
export const premierQuiTient = (...candidats: (string | null | false | undefined)[]) =>
  candidats.find((t): t is string => Boolean(t) && (t as string).length <= MAX_TITRE) ?? (candidats.filter(Boolean).pop() as string)

/** Prix d'entrée et nombre de modèles notés d'une liste. */
export function chiffres(f: FichesSite, items: ProduitA[]) {
  const notes = items.filter((x) => x.note.note !== null)
  const prix = notes.map((x) => prixV2(f, x.p)).filter((p): p is number => p !== null)
  return { n: notes.length, des: prix.length ? Math.min(...prix) : null }
}

/** Hub (usage, recul, budget, classement) : « Meilleur vidéoprojecteur 4K : 9 modèles dès 1 149 € ». */
export function titreHub(base: string, f: FichesSite, items: ProduitA[], site: string) {
  const tete = base.split(/\s:\s/)[0]
  const { n, des } = chiffres(f, items)
  // Titre en question (« Quel est le meilleur… ? », 07/12/2026) : pas de deux-points après le point d'interrogation.
  const sep = tete.endsWith('?') ? ' ' : ' : '
  const t = premierQuiTient(
    n >= 2 && des !== null && `${tete}${sep}${n} modèles dès ${euros(des)}`,
    n >= 2 && `${tete}${sep}${n} modèles`,
    n >= 2 && `${tete}${sep}les ${n} meilleurs`,
    des !== null && `${tete}, dès ${euros(des)}`,
    tete,
  )
  return avecSite(t, site)
}

/** Deux caractéristiques parlantes quand la niche n'en fournit pas (définition courte, puis première valeur chiffrée). */
function cleFiche(f: FichesSite, x: ProduitA) {
  const k = x.p.caracteristiques
  const parts: string[] = []
  const px = typeof k.definition_px === 'number' ? k.definition_px : null
  if (px && px >= 1280) parts.push(px >= 3840 ? '4K' : px >= 1920 ? 'Full HD' : 'HD') // sous 1 280 px, ni « HD » ni autre étiquette (07/12)
  const num = f.caracteristiques.find((c) => c.unite && c.id !== 'prix_eur' && typeof k[c.id] === 'number' && !/_po$|_kg$|_ms$|_db$|_w$/.test(c.id))
  if (num) parts.push(`${nf.format(k[num.id] as number)} ${num.unite}`)
  return parts.join(', ')
}

/** Fiche : « BenQ TK705i : avis, 4K, 3 000 lumens, 1 272 € ». */
export function titreFiche(f: FichesSite, x: ProduitA, site: string) {
  const prix = prixV2(f, x.p)
  const cle = x.meta ? x.meta.replace(/\s·\s/g, ', ') : cleFiche(f, x)
  const t = premierQuiTient(
    cle && prix !== null && `${x.nom} : avis, ${cle}, ${euros(prix)}`,
    prix !== null && `${x.nom} : avis et prix (${euros(prix)})`,
    cle && `${x.nom} : avis, ${cle}`,
    `${x.nom} : avis et prix`,
  )
  return avecSite(t, site)
}
