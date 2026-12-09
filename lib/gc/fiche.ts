/**
 * lib/gc/fiche.ts — textes de la fiche du gabarit C, écrits à partir des seuls chiffres publiés (catalogue daté) :
 * l'essentiel, la table des tailles d'image, les questions et la FAQ. Une valeur non publiée est dite non publiée ;
 * aucun essai n'est affirmé.
 */
import { classementA, valeurA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, noteFr } from '@/lib/ga/format'
import type { FichesSite } from '@/niches/types'
import { valeursSalon } from './donnees'
import { estUst, imageA, largeurDe, lumensVises, metres } from './salon'
import { le, Le } from './avis'
import { profilC } from './profil'

const nf = (n: number, d = 0) => n.toLocaleString('fr-FR', { maximumFractionDigits: d })
const ratioFr = (r: number) => `${r.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}:1`
const domaine = (url: string) => new URL(url).hostname.replace(/^www\./, '')

export const lignePreuveC = (x: ProduitA) => {
  const s = x.p.sources[0]
  return s ? `fiche lue sur ${domaine(s.url)} le ${dateFr(s.lu_le)}` : 'fiche officielle pas encore lue'
}

/** Deux étiquettes courtes des cartes : luminosité (avec sa norme) et type. */
export function tagsC(x: ProduitA): string[] {
  const c = x.p.caracteristiques
  const lm = typeof c.lumens === 'number' ? `${nf(c.lumens)} lm ${c.lumens_norme ?? ''}`.trim() : null
  const type = typeof c.type === 'string' ? c.type.charAt(0).toUpperCase() + c.type.slice(1) : null
  return [lm, type].filter((t): t is string => Boolean(t))
}

/** Recul nécessaire (m) pour une image de `po` pouces, au plus grand angle publié. */
export function reculPour(x: ProduitA, po: number): number | null {
  const r = x.p.caracteristiques.ratio_min
  return typeof r === 'number' ? largeurDe(po) * r : null
}

export type LigneTaille = { recul: string; largeur: string; diagonale: string }

export function tableTailles(x: ProduitA): { lignes: LigneTaille[]; note: string } | null {
  const v = valeursSalon(x.p)
  if (!v.ratio_min) return null
  const ust = estUst(v)
  const distances = ust ? [0.2, 0.3, 0.4, 0.5] : [2, 2.5, 3, 3.5, 4]
  const lignes = distances.map((d) => {
    const i = imageA(v, d)
    const recul = metres(d, ust ? 2 : d % 1 ? 1 : 0).replace(',0 m', ' m')
    if (i.statut === 'ok') return { recul, largeur: metres(i.image.largeur), diagonale: `${i.image.pouces} pouces` }
    return { recul, largeur: '—', diagonale: i.statut === 'loin' ? 'trop loin' : 'trop près' }
  })
  const ratio = v.ratio_max && v.ratio_max !== v.ratio_min ? `${ratioFr(v.ratio_min)} à ${ratioFr(v.ratio_max)}` : ratioFr(v.ratio_min)
  const bornes = v.image_min_po && v.image_max_po ? ` Image bornée de ${v.image_min_po} à ${v.image_max_po} pouces, d’après ${x.p.marque}.` : ''
  return { lignes, note: `Distance ÷ rapport de projection publié (${ratio}), image au plus grand.${bornes}` }
}

export type TexteFicheC = { pour: string | null; contre: string | null; inconnu: string | null; questions: { h2: string; p: string }[]; faq: { q: string; r: string }[] }

export function texteFicheC(f: FichesSite, x: ProduitA): TexteFicheC {
  const P = profilC()
  if (P.texteFiche) return P.texteFiche(f, x)
  const v = (c: string) => valeurA(f, x.p, c)
  const c = x.p.caracteristiques
  // Nom complet (marque comprise) : « le Horizon 20 Max » sans la marque se lisait comme un intertitre coupé (07/12/2026).
  const nom = x.nom
  const ust = estUst(valeursSalon(x.p))
  const cent = reculPour(x, 100)
  const ust1 = classementA(f).find((y) => y.p.id !== x.p.id && estUst(valeursSalon(y.p)))
  const salon1 = classementA(f).find((y) => y.p.id !== x.p.id && !estUst(valeursSalon(y.p)) && typeof y.p.caracteristiques.ratio_min === 'number')
  const moinsCher = classementA(f).find((y) => y.p.id !== x.p.id && y.p.prix_eur && x.p.prix_eur && y.p.prix_eur < x.p.prix_eur - 100 && (y.note.note ?? 0) >= (x.note.note ?? 0))

  let contre: string | null = null
  if (moinsCher) contre = `Vous voulez dépenser moins : ${le(moinsCher.nom)} est noté ${noteFr(moinsCher.note.note as number)}/10 pour ${euros(moinsCher.p.prix_eur as number)}.`
  else if (ust && salon1) contre = `Le projecteur doit rester au fond de la pièce ou au plafond : celui-ci se pose à quelques centimètres du mur. Regardez plutôt ${le(salon1.nom)}.`
  else if (!ust && cent && ust1) contre = `Il doit rester sur le meuble télé, contre le mur : il lui faut ${metres(cent)} de recul pour 100 pouces. ${Le(ust1.nom)} se pose à quelques centimètres du mur.`

  // Le prix vient du relevé Amazon, pas de la marque : il est dit à part.
  const manques = x.note.manques.filter((m) => m !== 'prix')
  const sansPrix = x.p.prix_eur ? '' : ' Le prix Amazon n’est pas encore relevé : il ne compte pas encore dans la note.'
  const inconnu = !x.p.sources.length
    ? `La fiche officielle de ${x.p.marque} n’est pas encore lue : seuls la photo et le prix Amazon sont affichés.`
    : manques.length
      ? `${x.p.marque} ne publie pas : ${manques.join(', ')}${manques.includes('lumière') ? ' (lumens mesurés selon une norme ISO ou ANSI)' : ''}. Ces critères ne comptent ni pour ni contre dans la note.${sansPrix}`
      : typeof c.ratio_min !== 'number'
        ? `${x.p.marque} ne publie pas le rapport de projection : la taille d’image n’est pas calculée.${sansPrix}`
        : sansPrix.trim() || null

  const questions: { h2: string; p: string }[] = []
  if (cent) {
    questions.push({
      h2: `À quelle distance du mur poser ${le(nom)} ?`,
      p: ust
        ? `À ${nf(cent * 100)} cm de l’objectif au mur pour une image de 100 pouces, d’après le rapport de projection publié par ${x.p.marque}. Le meuble doit être assez profond et le mur bien plat.`
        : `À ${metres(cent)} pour une image de 100 pouces (2,21 m de large), d’après le rapport de projection publié par ${x.p.marque}.${c.zoom_optique === 'oui' ? ' Le zoom optique laisse reculer un peu plus sans changer la taille.' : ' Sans zoom optique, on règle la taille en avançant ou en reculant le projecteur.'}`,
    })
  }
  const lm = typeof c.lumens === 'number' ? c.lumens : null
  if (lm) {
    const besoin = lumensVises(largeurDe(100), 'jour')
    const nuit = lumensVises(largeurDe(100), 'penombre')
    questions.push({
      h2: `${nf(lm)} lumens ${c.lumens_norme ?? ''} suffisent-ils en journée ?`.replace('  ', ' '),
      p: lm >= besoin
        ? `Oui pour 100 pouces : la règle du site vise ${nf(besoin)} lumens en plein jour pour cette taille. Volets ouverts, le contraste baisse quand même, surtout sur un mur blanc.`
        : lm >= nuit
          ? `Le soir, oui : 100 pouces demandent ${nf(nuit)} lumens en pénombre selon la règle du site. En plein jour, il en faudrait ${nf(besoin)} : réduisez l’image ou fermez les volets pour le match de 15 h.`
          : `Pas pour 100 pouces : la règle du site vise ${nf(nuit)} lumens en pénombre. Gardez une image plus petite ou une pièce noire.`,
    })
  }
  const lat = v('latence_ms')
  questions.push({
    h2: `${Le(nom)} convient-il pour jouer ?`,
    p: lat
      ? `${x.p.marque} annonce ${lat} de latence${c.latence_detail ? ` (${c.latence_detail})` : ''}. ${typeof c.latence_ms === 'number' && c.latence_ms <= 20 ? 'C’est assez court pour les jeux de tir et de course.' : 'Au-dessus de 20 ms, les jeux rapides se ressentent ; pour un jeu d’aventure, cela passe.'}`
      : `${x.p.marque} ne publie pas la latence sur la fiche lue. Pour jouer en ligne, prenez un modèle qui l’annonce sous 20 ms.`,
  })

  const faq: { q: string; r: string }[] = []
  faq.push({ q: `${Le(x.nom)} est-il vendu sur Amazon ?`, r: `Oui, le bouton mène à la fiche Amazon exacte (ASIN ${x.p.asin}).${x.p.prix_eur && x.p.prix_lu_le ? ` ${euros(x.p.prix_eur)} au relevé du ${dateFr(x.p.prix_lu_le)}.` : ' Le prix s’affiche sur Amazon au clic.'}` })
  const om = x.p.offres ?? []
  if (om.length) faq.push({ q: `Où acheter ${le(nom)} au meilleur prix ?`, r: `${om.map((o) => `${o.marchand} : ${euros(o.prix)} au relevé du ${dateFr(o.date)}`).join(' ; ')}.${x.p.prix_eur && x.p.prix_lu_le ? ` Amazon : ${euros(x.p.prix_eur)} au relevé du ${dateFr(x.p.prix_lu_le)}.` : ''} Les prix changent souvent : celui du marchand au clic fait foi.` })
  faq.push({ q: `Combien de lumens annonce ${x.p.marque} ?`, r: lm ? `${nf(lm)} lumens ${c.lumens_norme ?? ''}, ${lignePreuveC(x)}.` : typeof c.lumens_sans_norme === 'number' ? `${nf(c.lumens_sans_norme)} lumens, sans norme de mesure citée (${lignePreuveC(x)}) : ce chiffre ne compte pas dans la note.` : 'La luminosité n’est pas publiée sur la fiche lue.' })
  const son = v('son_w')
  faq.push({ q: `Faut-il une barre de son avec ${le(nom)} ?`, r: son ? `${x.p.marque} annonce ${son} de haut-parleurs. ${typeof c.son_w === 'number' && c.son_w >= 30 ? 'Assez pour un salon ; une barre de son reste utile pour les films d’action.' : 'Pour un film ou un match dans un salon, une barre de son ou un ampli change beaucoup.'}` : `La puissance des haut-parleurs n’est pas publiée sur la fiche lue.` })
  return { pour: x.p.pourQui ?? null, contre, inconnu, questions, faq }
}

export const rangTexteC = (f: FichesSite, x: ProduitA) => (x.rang ? `N° ${x.rang} sur ${classementA(f).length}` : 'Sans note')
