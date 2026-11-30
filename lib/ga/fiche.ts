/**
 * lib/ga/fiche.ts — textes de la fiche du gabarit A, écrits à partir des seuls chiffres publiés (catalogue daté) :
 * l'essentiel, les questions et la FAQ. Une valeur non publiée est dite non publiée ; aucun essai n'est affirmé.
 */
import type { FichesSite } from '@/niches/types'
import { classementA, concurrentsA, produitsA, valeurA, type ProduitA } from './donnees'
import { euros, noteFr } from './format'

export type TexteFiche = { pour: string | null; contre: string | null; inconnu: string | null; questions: { h2: string; p: string }[]; faq: { q: string; r: string }[] }

const pts = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
const domaine = (url: string) => new URL(url).hostname.replace(/^www\./, '')

export const lignePreuve = (x: ProduitA) => {
  const s = x.p.sources[0]
  return s ? `fiche lue sur ${domaine(s.url)} le ${s.lu_le.split('-').reverse().join('/')}` : 'fiche officielle pas encore lue'
}

export function texteFiche(f: FichesSite, x: ProduitA): TexteFiche {
  const v = (c: string) => valeurA(f, x.p, c)
  const nom = x.p.modele
  const moinsCher = classementA(f).find((y) => y.p.id !== x.p.id && y.p.prix_eur && x.p.prix_eur && y.p.prix_eur < x.p.prix_eur - 50 && (y.note.note ?? 0) >= (x.note.note ?? 0))
  const contre = moinsCher
    ? `Vous voulez dépenser moins : le ${moinsCher.nom} est noté ${noteFr(moinsCher.note.note as number)}/10 pour ${euros(moinsCher.p.prix_eur as number)}.`
    : v('hauteur_mm') && (x.p.caracteristiques.hauteur_mm as number) > 95
      ? `Votre canapé laisse moins de ${v('hauteur_mm')} : le robot ne passera pas dessous.`
      : null
  const manques = x.note.manques
  const inconnu = !x.p.sources.length
    ? `La fiche officielle de ${x.p.marque} n’est pas encore lue : seuls la photo et le prix Amazon sont affichés.`
    : manques.length
      ? `${x.p.marque} ne publie pas : ${manques.join(', ')}. Ces critères ne comptent ni pour ni contre dans la note.`
      : null

  const questions: { h2: string; p: string }[] = []
  const seuil = v('franchissement_mm')
  questions.push({
    h2: `Le ${nom} passe-t-il les seuils de porte ?`,
    p: seuil ? `${x.p.marque} annonce ${seuil} franchis. Mesurez votre plus haut seuil : au-dessus, le robot s’arrête à la porte.` : `${x.p.marque} ne publie pas la hauteur de seuil franchie sur la fiche lue. Avec des seuils de plus de 2 cm, choisissez un modèle qui la publie.`,
  })
  const vs = x.p.versions ?? []
  if (vs.length > 1) {
    const prix = vs.filter((w) => w.prix).map((w) => `${w.nom} à ${euros(w.prix as number)}`)
    questions.push({ h2: 'Quelle version choisir ?', p: `${vs.length} versions sont vendues sur Amazon${prix.length ? ` : ${prix.join(', ')}` : ''}. ${vs.filter((w) => w.detail).map((w) => `${w.nom} : ${w.detail}.`).join(' ')}`.trim() })
  }
  const bas = [...x.note.criteres].filter((c) => c.points !== null).sort((a, b) => (a.points as number) / a.max - (b.points as number) / b.max)[0]
  if (bas && (bas.points as number) < bas.max)
    questions.push({ h2: `Quel est le point faible du ${nom} ?`, p: `${bas.titre} : ${bas.texte}, ${pts(bas.points as number)}/${pts(bas.max)} au barème. C’est son critère le moins bien noté parmi ceux que ${x.p.marque} publie.` })

  const faq: { q: string; r: string }[] = []
  const h = v('hauteur_mm')
  faq.push({ q: `Quelle est la hauteur du ${nom} ?`, r: h ? `${h} d’après ${lignePreuve(x)}. Comptez 5 mm de marge sous vos meubles.` : `Non publiée sur la fiche lue : mesurez le robot en magasin ou attendez la notice.` })
  const eau = v('eau_chaude_c')
  faq.push({ q: `Le ${nom} lave-t-il sa serpillière à l’eau chaude ?`, r: eau ? `Oui, ${eau} annoncés par ${x.p.marque}.` : `La température de lavage n’est pas publiée sur la fiche lue.` })
  faq.push({ q: `Le ${nom} est-il vendu sur Amazon ?`, r: `Oui, le bouton mène à la fiche Amazon exacte (ASIN ${x.p.asin}). Le prix affiché ici vient de notre dernier relevé, avec sa date.` })
  return { pour: x.p.pourQui ?? null, contre, inconnu, questions, faq }
}

export const rangTexte = (f: FichesSite, x: ProduitA) => (x.rang ? `N° ${x.rang} de notre classement sur ${classementA(f).length} robots notés.` : 'Pas encore de note : trop peu de chiffres publiés par la marque.')

export { concurrentsA, produitsA }
