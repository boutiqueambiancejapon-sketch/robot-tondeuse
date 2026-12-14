/**
 * lib/marques-base-texte.ts — phrases des pages marque (lib/marques-base.ts) : titre, réponse courte, mauvais choix et
 * questions. Chaque phrase vient d'un chiffre de data/robots-tondeuses.json, jamais d'un essai.
 */
import { noteFr, noteObjective } from './note-objective'
import { nomRobot } from './radar'
import { meilleur, notes, type Ecart } from './marques-base'
import { degres } from './avis-base-texte'
import type { RobotBase } from './avis-base'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
const dateFr = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const bornes = (v: number[]) => (v.length ? [Math.min(...v), Math.max(...v)] : null)
const prixDe = (l: RobotBase[]) => bornes(l.map((r) => r.prix_eur).filter((x): x is number => Boolean(x)))
const surfacesDe = (l: RobotBase[]) => bornes(l.map((r) => r.surface_m2).filter((x): x is number => Boolean(x)))
const date = (l: RobotBase[]) => l.map((r) => r.prix_lu_le ?? r.sources?.[0]?.lu_le ?? '').filter(Boolean).sort().at(-1) ?? ''

export const titreMarque = (marque: string, n?: number) =>
  n ? `Robot tondeuse ${marque} : ${n} modèles, lequel choisir ?` : `Robot tondeuse ${marque} : avis et gamme`

export function descriptionMarque(marque: string, l: RobotBase[]): string {
  const p = prixDe(l)
  const s = surfacesDe(l)
  return `Les ${l.length} robots tondeuses ${marque} chiffrés : ${s ? `${nf.format(s[0])} à ${nf.format(s[1])} m²` : 'surfaces'}${p ? `, ${nf.format(p[0])} à ${nf.format(p[1])} € prix public` : ', prix non publiés'}, note sur 10 et rivaux, sans essai.`
}

/** Réponse d'abord : la gamme en une phrase, le mieux noté, ce qui manque. */
export function reponse(marque: string, l: RobotBase[]): string[] {
  const p = prixDe(l)
  const s = surfacesDe(l)
  const top = meilleur(l)
  const sansFil = l.filter((r) => r.sans_fil).length
  const out = [
    `${marque} vend ${l.length} robots tondeuses en France (fiches officielles lues le ${dateFr(date(l))}) : de ${s ? `${nf.format(s[0])} à ${nf.format(s[1])} m²` : '?'}${p ? `, de ${nf.format(p[0])} à ${nf.format(p[1])} € prix public` : ''}. ${sansFil === l.length ? 'Tous se passent de câble périphérique.' : sansFil ? `${sansFil} sur ${l.length} se passent de câble périphérique.` : 'Tous suivent un câble périphérique.'}`,
  ]
  if (top) {
    const n = noteObjective(top)
    out.push(`Le mieux noté par notre barème : ${nomRobot(top)}, ${noteFr(n.note as number)}/10 (confiance ${n.confiance} %), ${nf.format(top.surface_m2 ?? 0)} m² pour ${nf.format(top.prix_eur ?? 0)} €.`)
  } else {
    out.push(`${marque} ne publie aucun prix : sans prix, notre barème ne donne pas de note, et la page reste une fiche de gamme.`)
  }
  out.push(`Le site n’a essayé aucun robot ${marque} : les chiffres sont ceux que la marque publie.`)
  return out
}

/** Anti-conseil, d'après les chiffres de toute la gamme. */
export function mauvaisChoixMarque(marque: string, l: RobotBase[]): string[] {
  const out: string[] = []
  const penteMax = Math.max(0, ...l.map((r) => r.pente_pct ?? 0))
  if (penteMax) out.push(`un terrain de plus de ${penteMax} % de pente (environ ${degres(penteMax)}°) : aucun ${marque} n’annonce mieux`)
  if (!l.some((r) => r.sans_fil)) out.push('qui refuse d’enterrer un câble autour de la pelouse : toute la gamme en demande un')
  const rtkSeul = l.filter((r) => r.guidage.includes('rtk') && !r.guidage.includes('lidar')).length
  if (rtkSeul && rtkSeul === l.filter((r) => r.sans_fil).length)
    out.push('un jardin sous de grands arbres : les modèles sans câble se repèrent au satellite (RTK), qui passe mal sous un feuillage dense')
  if (!l.some((r) => r.prix_eur)) out.push(`qui veut acheter en ligne au prix affiché : ${marque} vend par revendeurs, sans prix public`)
  const surfMin = Math.min(...l.map((r) => r.surface_m2 ?? Infinity))
  if (surfMin >= 1000) out.push(`une pelouse de moins de ${nf.format(surfMin / 2)} m² : le plus petit ${marque} est prévu pour ${nf.format(surfMin)} m²`)
  return out
}

export type Question = { q: string; a: string }

export function questionsMarque(marque: string, l: RobotBase[], ecarts: Ecart[], rivaux: RobotBase[]): Question[] {
  const p = prixDe(l)
  const top = meilleur(l)
  const q: Question[] = []
  q.push({ q: `Combien de robots tondeuses ${marque} sont vendus en France ?`, a: `${l.length} modèles d’après les fiches officielles de ${marque} lues le ${dateFr(date(l))}. Les modèles arrêtés ne sont pas comptés.` })
  if (p)
    q.push({ q: `Quel est le prix d’un robot tondeuse ${marque} ?`, a: `De ${nf.format(p[0])} à ${nf.format(p[1])} € en prix public de la marque, relevé le ${dateFr(date(l))}. Le prix médian de la gamme est ${ecarts[0].marque}, contre ${ecarts[0].autres} pour les autres marques de notre base.` })
  else q.push({ q: `Pourquoi ${marque} n’affiche-t-il aucun prix ?`, a: `${marque} vend par revendeurs agréés, qui fixent le prix et souvent la pose. La fiche officielle lue le ${dateFr(date(l))} ne donne aucun tarif.` })
  if (top) {
    const n = noteObjective(top)
    q.push({ q: `Quel est le meilleur robot tondeuse ${marque} ?`, a: `Sur notre barème, ${nomRobot(top)} : ${noteFr(n.note as number)}/10. ${notes(l).length} modèles sur ${l.length} sont notés ; la note vient de la fiche officielle (surface, pente, guidage, bruit, prix), pas d’un essai.` })
  }
  const penteMax = Math.max(0, ...l.map((r) => r.pente_pct ?? 0))
  if (penteMax) q.push({ q: `Quelle pente un robot ${marque} peut-il monter ?`, a: `${penteMax} % au mieux (environ ${degres(penteMax)}°) selon ${marque}. La médiane de la gamme est ${ecarts[2].marque}, contre ${ecarts[2].autres} pour les autres marques.` })
  q.push({ q: `Les robots ${marque} ont-ils besoin d’un câble périphérique ?`, a: `${ecarts[4].marque} des modèles s’en passent, contre ${ecarts[4].autres} pour les autres marques de la base. Sans câble, le robot se repère par satellite (RTK), caméra ou LiDAR.` })
  if (rivaux.length)
    q.push({ q: `Quels robots d’autres marques comparer à ${top ? nomRobot(top) : marque} ?`, a: `${rivaux.map((r) => `${nomRobot(r)}${r.prix_eur ? ` (${nf.format(r.prix_eur)} €)` : ''}`).join(', ')} : même famille de guidage et prix le plus proche dans notre base.` })
  q.push({ q: `Le site a-t-il essayé des robots ${marque} ?`, a: `Non. Les chiffres viennent des fiches officielles de ${marque}, et la note du même barème pour tous les robots.` })
  return q
}
