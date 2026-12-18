/**
 * lib/gc/titres.ts — titres de résultat Google pensés pour le clic (propriétaire, 06/12/2026 : « c'est le titre qui pousse
 * au clic »). Règles du moteur, pour toute niche : la requête d'abord, puis un chiffre concret tiré du catalogue du jour
 * (nombre de modèles notés, prix d'entrée, caractéristique clé), 65 signes au plus ; le nom du site n'est ajouté que s'il
 * tient dans la limite. Jamais « notés / classés sur 10 », « les modèles comparés » ni l'année entre parenthèses.
 */
import type { FichesSite } from '@/niches/types'
import type { ProduitA } from '@/lib/ga/donnees'
import { prixV2 } from '@/lib/gc/v2'
import { estNl } from '@/lib/i18n/langue'
import { profilC } from '@/lib/gc/profil'

export const MAX_TITRE = 65
const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
export const euros = (n: number) => (process.env.NEXT_PUBLIC_LANGUE === 'nl' ? `€ ${Math.round(n).toLocaleString('nl-BE')}` : `${nf.format(Math.round(n))} €`)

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

/** Coupe un nom aux mots entiers pour tenir en `max` signes (aucun mot coupé, pas de points de suspension). */
export const auxMots = (nom: string, max: number) => {
  let out = ''
  for (const mot of nom.split(' ')) if (`${out} ${mot}`.trim().length <= max) out = `${out} ${mot}`.trim(); else break
  return out
}

/** Nom de produit trop long (flux marchand, « Mon Lit Cabane Matelas Ovale en Trois Parties pour Berceau 9 en 1 Évolutif ») :
 *  le modèle sans la marque, puis le nom coupé aux mots, pour rester sous 65 signes (18/12/2026). */
function nomTropLong(x: ProduitA, il: string) {
  const modele = x.p.modele && x.p.modele !== x.nom ? x.p.modele : null
  return [
    modele && `Avis ${modele} : vaut-${il} son prix ?`,
    modele && `${modele} : avis et défauts`,
    modele && `Avis ${modele}`,
    `Avis ${auxMots(x.nom, MAX_TITRE - 5)}`,
  ]
}

/**
 * Fiche « page avis » (propriétaire, 07/12/2026), deux formes alternées d'une fiche à l'autre (rang dans le catalogue) :
 * « Avis BenQ TK705i : vaut-il ses 1 272 € ? » ou « XGIMI Horizon 20 Max : avis, défauts et prix ». Jamais « test » ni
 * phrase de méthode dans le titre. Le nom du site s'ajoute seulement s'il tient dans les 65 signes.
 */
export function titreFiche(f: FichesSite, x: ProduitA, site: string) {
  const prix = prixV2(f, x.p)
  const i = f.catalogue.findIndex((p) => p.id === x.p.id)
  if (estNl()) {
    // Welke tv kiezen (13/12/2026) : mêmes formes de titre, en néerlandais de Belgique.
    const vraag = prix !== null && `${x.nom}: is hij ${euros(prix)} waard?`
    const lijst = `${x.nom}: prijs, plus- en minpunten`
    const vragen = [vraag, `${x.nom}: is hij zijn prijs waard?`, `${x.nom}: goede koop?`]
    return avecSite(premierQuiTient(...(i % 2 === 0 ? [vraag, lijst, ...vragen] : [lijst, ...vragen]), `${x.nom}: prijs`, x.nom), site)
  }
  const il = profilC().feminin ? 'elle' : 'il'
  const question = prix !== null && `Avis ${x.nom} : vaut-${il} ses ${euros(prix)} ?`
  const liste = `${x.nom} : avis, défauts et prix`
  // Titre sans chiffre ni question (« XGIMI Mira Pro : avis, défauts et prix ») : toutes les questions passent devant (règle
  // du 06/12) ; nom long (« Mon Lit Cabane Lit Dakar Premium Tiroir ») : la question sans « Avis » tient encore (09/12/2026).
  const questions = [question, prix !== null && `${x.nom} : vaut-${il} ses ${euros(prix)} ?`, `Avis ${x.nom} : vaut-${il} son prix ?`, `${x.nom} : vaut-${il} son prix ?`, `${x.nom} : bon achat ?`, `${x.nom} : quel avis ?`, `${x.nom} : avis ?`]
  const ordre = !/\d/.test(liste) ? [...questions, liste] : i % 2 === 0 ? [question, liste, ...questions] : [liste, ...questions]
  // Site sans barème ni test de presse (Quelle TV choisir, recette du 13/12) : aucun avis montré, donc jamais « Avis » au titre.
  if (f.bareme.criteres.length === 0) {
    const sans = [question, ...questions, liste].filter((v): v is string => typeof v === 'string' && !/\bavis\b/i.test(v))
    return avecSite(premierQuiTient(...(i % 2 === 0 ? sans : [`${x.nom} : prix, points forts et défauts`, ...sans]), `${x.nom} : prix et défauts`, x.nom), site)
  }
  const t = premierQuiTient(...ordre, `${x.nom} : avis et défauts`, `Avis ${x.nom}`, ...nomTropLong(x, il))
  return avecSite(t, site)
}
