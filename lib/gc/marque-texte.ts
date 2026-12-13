/**
 * Texte de bas de page des pages marque du gabarit C (propriétaire, 05/12/2026 : « pas une page de moins de 500 mots,
 * une petite description en haut et une plus longue en bas, comme un e-commerce »). Tout vient du catalogue : prix
 * relevés, luminosité publiée, définition, type, recul. Aucune phrase n'invente un fait ; une donnée absente retire sa
 * phrase. Le même moteur sert à tous les sites du gabarit C.
 */
import { estNl, fx } from '@/lib/i18n/langue'
import type { ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import type { AutreModele } from '@/lib/gc/autres'
import { texteFicheC } from '@/lib/gc/fiche'
import type { SectionC } from '@/lib/gc/types'
import { profilC } from './profil'
import { est4k, jourFr, lumTxt, prixV2, reculTxt, TYPES, typesV2 } from '@/lib/gc/v2'
import { noteFr } from '@/lib/note-objective'
import type { FichesSite } from '@/niches/types'

const MAX_AUTRES = 8
const lumens = (x: ProduitA) => (typeof x.p.caracteristiques.lumens === 'number' ? x.p.caracteristiques.lumens : null)
const source = (x: ProduitA) => {
  const s = typeof x.p.caracteristiques.source_lumiere === 'string' ? x.p.caracteristiques.source_lumiere.toLowerCase() : ''
  return s === 'led' ? 'LED' : s
}
const liste = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`)
const pluriel = (n: number, un: string, plus: string) => `${n} ${n > 1 ? plus : un}`

type Prix = { nom: string; prix: number }

function prixDeLaGamme(f: FichesSite, notes: ProduitA[], autres: AutreModele[]): Prix[] {
  const a = notes.map((x) => ({ nom: x.nom, prix: prixV2(f, x.p) })).filter((x): x is Prix => x.prix !== null)
  const b = autres.map((x) => ({ nom: x.nom, prix: x.prix })).filter((x): x is Prix => x.prix !== null)
  return [...a, ...b].sort((x, y) => x.prix - y.prix)
}

function gamme(f: FichesSite, marque: string, notes: ProduitA[], autres: AutreModele[]): SectionC | null {
  const prix = prixDeLaGamme(f, notes, autres)
  const total = notes.length + autres.length
  if (!total) return null
  const p: string[] = []
  const suivis = [notes.length ? `${pluriel(notes.length, 'modèle noté', 'modèles notés')} sur 10 à partir de leur fiche officielle` : '', autres.length ? `${pluriel(autres.length, 'autre modèle vendu', 'autres modèles vendus')} sur Amazon.fr` : ''].filter(Boolean)
  p.push(`Chez ${marque}, le site suit ${liste(suivis)}.`)
  const jour = f.heures?.Amazon ? ` au relevé du ${jourFr(f.heures.Amazon)}` : ''
  if (prix.length >= 2) p.push(`Les prix vont de ${euros(prix[0]!.prix)} pour le ${prix[0]!.nom} à ${euros(prix[prix.length - 1]!.prix)} pour le ${prix[prix.length - 1]!.nom}${jour}. Ils bougent souvent : chaque carte affiche le prix du jour et son heure.`)
  else if (prix.length === 1) p.push(`Le ${prix[0]!.nom} coûte ${euros(prix[0]!.prix)}${jour}.`)
  if (notes.length) {
    const l = notes.filter((x) => lumens(x) !== null).sort((a, b) => lumens(a)! - lumens(b)!)
    if (l.length >= 2) p.push(`Côté luminosité, la gamme notée va de ${lumTxt(l[0]!.p)} (${l[0]!.nom}) à ${lumTxt(l[l.length - 1]!.p)} (${l[l.length - 1]!.nom}).`)
    const k4 = notes.filter((x) => est4k(x.p)).length
    p.push(k4 === notes.length ? `Tous les modèles notés affichent une image 4K (3 840 pixels de large).` : k4 ? `${pluriel(k4, 'modèle noté affiche', 'modèles notés affichent')} une image 4K, ${pluriel(notes.length - k4, 'autre reste', 'autres restent')} en 1080p.` : `Aucun modèle noté n’affiche une image 4K : la gamme suivie reste en 1080p.`)
    const sources = new Map<string, number>()
    for (const x of notes) if (source(x)) sources.set(source(x), (sources.get(source(x)) ?? 0) + 1)
    if (sources.size) p.push(`Source de lumière : ${liste([...sources].map(([s, n]) => `${s} sur ${pluriel(n, 'modèle', 'modèles')}`))}.`)
  }
  const h2 = prix.length >= 2 ? `${pluriel(total, `vidéoprojecteur ${marque}`, `vidéoprojecteurs ${marque}`)}, de ${euros(prix[0]!.prix)} à ${euros(prix[prix.length - 1]!.prix)}` : `La gamme ${marque} suivie par le site`
  return { h2, p }
}

function meilleur(marque: string, notes: ProduitA[], total: number): SectionC | null {
  const tries = notes.filter((x) => x.note.note !== null).sort((a, b) => b.note.note! - a.note.note!)
  const top = tries[0]
  if (!top) return null
  const p = [`Le ${top.nom} obtient ${noteFr(top.note.note!)}/10${top.rang ? `, ${top.rang}${top.rang === 1 ? 'er' : 'e'} sur ${total} vidéoprojecteurs notés` : ''}. ${est4k(top.p) ? 'Image 4K' : 'Image 1080p'}, ${lumTxt(top.p)}. ${reculTxt(top.p)}.`]
  const bas = tries[tries.length - 1]
  if (bas && bas !== top) p.push(`À l’autre bout, le ${bas.nom} obtient ${noteFr(bas.note.note!)}/10 : sa fiche détaille les critères où il perd des points.`)
  p.push('La note sur 10 se calcule à partir des chiffres publiés par le fabricant. Aucun modèle n’a été essayé par le site.')
  return { h2: `Le ${top.nom}, ${marque} le mieux noté`, p }
}

function parType(marque: string, notes: ProduitA[]): SectionC | null {
  const p = TYPES.map(([id, label]) => {
    const xs = notes.filter((x) => typesV2(x.p).includes(id) && (id !== 'cf' || !typesV2(x.p).includes('ust')))
    return xs.length ? `${label} : ${liste(xs.map((x) => x.nom))}.` : ''
  }).filter(Boolean)
  return p.length >= 2 ? { h2: `Quel ${marque} selon l’endroit où le poser`, p } : null
}

const sansPoint = (t: string) => t.trim().replace(/\.$/, '')
function profils(f: FichesSite, marque: string, notes: ProduitA[]): SectionC | null {
  const p = notes.flatMap((x) => {
    const t = texteFicheC(f, x)
    return t.pour ? [`${x.nom} : ${sansPoint(t.pour).replace(/^./, (c) => c.toLowerCase())}.`] : []
  })
  return p.length ? { h2: `Pour quel salon chaque ${marque} est fait`, p } : null
}

function reculs(marque: string, notes: ProduitA[]): SectionC | null {
  const p = notes.map((x) => `${x.nom} : ${reculTxt(x.p).replace(/^100 pouces/, 'une image de 100 pouces')}.`).filter((t) => !t.includes('non publié'))
  return p.length ? { h2: `À quelle distance du mur poser un ${marque}`, p: [...p, 'Distances calculées avec le rapport de projection publié par le fabricant. Le curseur de chaque fiche refait le calcul pour votre pièce.'] } : null
}

function autresAmazon(marque: string, autres: AutreModele[]): SectionC | null {
  const xs = autres.slice(0, MAX_AUTRES)
  if (!xs.length) return null
  const noms = xs.map((x) => (x.prix !== null ? `${x.nom} (${euros(x.prix)})` : x.nom))
  const reste = autres.length - xs.length
  return {
    h2: `${marque} sur Amazon : les modèles pas encore notés`,
    p: [`Sur Amazon.fr, on trouve aussi ${liste(noms)}${reste > 0 ? `, et ${pluriel(reste, 'autre modèle', 'autres modèles')}` : ''}. Leur fiche officielle n’a pas encore été lue : ils n’ont donc pas de note sur 10, seulement le prix relevé et la photo du vendeur.`],
  }
}

/** Sections de bas de page d'une marque, dans l'ordre de lecture d'une page de catégorie e-commerce. */
export function sectionsMarque(f: FichesSite, marque: string, notes: ProduitA[], autres: AutreModele[], totalNotes: number): SectionC[] {
  const P = profilC()
  if (P.sectionsMarque) return P.sectionsMarque(f, marque, notes)
  return [gamme(f, marque, notes, autres), meilleur(marque, notes, totalNotes), parType(marque, notes), profils(f, marque, notes), reculs(marque, notes), autresAmazon(marque, autres)].filter((s): s is SectionC => s !== null)
}

/** Page « marques » : une ligne chiffrée par marque notée (nombre de modèles, prix, mieux noté). */
export function sectionsIndexMarques(f: FichesSite, marques: { nom: string; notes: ProduitA[]; autres: AutreModele[] }[]): SectionC[] {
  const sansNote = f.bareme.criteres.length === 0
  const p = marques
    .filter((m) => m.notes.length)
    .map((m) => {
      const prix = prixDeLaGamme(f, m.notes, m.autres)
      const top = [...m.notes].filter((x) => x.note.note !== null).sort((a, b) => b.note.note! - a.note.note!)[0]
      const fourchette = prix.length >= 2 ? `, de ${euros(prix[0]!.prix)} à ${euros(prix[prix.length - 1]!.prix)}` : ''
      // Site sans barème (Quelle TV choisir) : « 19 modèles comparés », jamais « notés ».
      if (sansNote) return estNl() ? `${m.nom}: ${m.notes.length} ${m.notes.length > 1 ? 'modellen' : 'model'} vergeleken${prix.length >= 2 ? `, van ${euros(prix[0]!.prix)} tot ${euros(prix[prix.length - 1]!.prix)}` : ''}.` : `${m.nom} : ${pluriel(m.notes.length, 'modèle comparé', 'modèles comparés')}${fourchette}.`
      return `${m.nom} : ${pluriel(m.notes.length, 'modèle noté', 'modèles notés')}${m.autres.length ? ` et ${m.autres.length} sur Amazon` : ''}${fourchette}.${top ? ` Le mieux noté est le ${top.nom} (${noteFr(top.note.note!)}/10).` : ''}`
    })
  const minces = marques.filter((m) => !m.notes.length).map((m) => m.nom)
  if (minces.length) p.push(`Sans modèle noté pour l’instant : ${liste(minces)}. Leurs projecteurs vendus sur Amazon.fr ont une page avec photo et prix ; la note arrive quand la fiche officielle est lue.`)
  return p.length ? [{ h2: sansNote ? fx('Chaque marque en une ligne : modèles et prix du jour', 'Elk merk in één regel: modellen en prijs van vandaag') : 'Chaque marque en une ligne : modèles, prix et mieux noté', p }] : []
}
