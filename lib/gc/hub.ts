/**
 * Pages hub du gabarit C, modèle e-commerce (propriétaire, 06/12/2026) : H1 et description courte, filtres et grille,
 * description longue et FAQ sous la grille. Ici : les groupes de filtres utiles à une liste donnée et la FAQ calculée
 * depuis le catalogue (prix relevés, notes, luminosité, définition). Aucune réponse n'invente un fait.
 */
import type { ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import type { FaqC, SectionC } from '@/lib/gc/types'
import { BUDGETS, TYPES, budget, est4k, lumiereV2, lumsV2, lumTxt, prixV2, slugMarque, typesV2 } from '@/lib/gc/v2'
import { noteFr } from '@/lib/note-objective'
import type { FichesSite } from '@/niches/types'

type Groupe = { nom: string; titre: string; items: [string, string][] }

/** Groupes de filtres, réduits aux valeurs présentes dans la liste ; un groupe à une seule valeur ne sert à rien. */
export function groupesHub(f: FichesSite, items: ProduitA[]): Groupe[] {
  const marques = [...new Set(items.map((x) => x.p.marque))].sort()
  const tous: [Groupe, (x: ProduitA, v: string) => boolean][] = [
    [{ nom: 'budget', titre: 'Budget', items: BUDGETS }, (x, v) => budget(prixV2(f, x.p)) === v],
    [{ nom: 'type', titre: 'Où le poser', items: TYPES }, (x, v) => typesV2(x.p).includes(v)],
    [{ nom: 'image', titre: 'Définition', items: [['4k', '4K'], ['hd', '1080p']] }, (x, v) => (v === '4k') === est4k(x.p)],
    [{ nom: 'lumiere', titre: 'Source de lumière', items: [['laser', 'Laser'], ['led', 'LED'], ['lampe', 'Lampe']] }, (x, v) => lumiereV2(x.p) === v],
    [{ nom: 'lum', titre: 'Luminosité (norme ISO ou ANSI)', items: [['l2000', '2 000 lumens et plus'], ['l3000', '3 000 lumens et plus']] }, (x, v) => lumsV2(x.p).includes(v)],
    [{ nom: 'marque', titre: 'Marque', items: marques.map((m) => [slugMarque(m), m]) }, (x, v) => slugMarque(x.p.marque) === v],
  ]
  return tous
    .map(([g, ok]) => ({ ...g, items: g.items.filter(([v]) => items.some((x) => ok(x, v))) }))
    .filter((g) => g.items.length >= 2)
}

const prixDe = (f: FichesSite, items: ProduitA[]) =>
  items.map((x) => ({ x, prix: prixV2(f, x.p) })).filter((y): y is { x: ProduitA; prix: number } => y.prix !== null).sort((a, b) => a.prix - b.prix)

/** FAQ calculée d'une liste. sujet : complément du nom (« pour les films », « XGIMI ») ; produit : [singulier, pluriel]. */
export function faqHub(f: FichesSite, items: ProduitA[], sujet: string, produit: [string, string]): FaqC[] {
  const [un0, des0] = produit
  const un = `${un0}${sujet ? ` ${sujet}` : ''}`
  const des = `${des0}${sujet ? ` ${sujet}` : ''}`
  const notes = items.filter((x) => x.note.note !== null).sort((a, b) => b.note.note! - a.note.note!)
  const prix = prixDe(f, items)
  const faq: FaqC[] = []
  const top = notes[0]
  if (top) {
    const p = prixV2(f, top.p)
    faq.push({ q: `Quel est le meilleur ${un} ?`, r: `Le ${top.nom}, noté ${noteFr(top.note.note!)}/10 d’après sa fiche officielle${p !== null ? `, à ${euros(p)} au dernier relevé` : ''}. ${notes[1] ? `Suivent le ${notes[1].nom} (${noteFr(notes[1].note.note!)}/10)${notes[2] ? ` et le ${notes[2].nom} (${noteFr(notes[2].note.note!)}/10)` : ''}.` : ''}`.trim() })
  }
  if (prix.length >= 2) {
    const bas = prix[0]!
    const haut = prix[prix.length - 1]!
    faq.push({ q: `Combien coûte un ${un} ?`, r: `De ${euros(bas.prix)} (${bas.x.nom}) à ${euros(haut.prix)} (${haut.x.nom}) parmi les ${prix.length} ${des0} de cette liste qui ont un prix relevé. Les prix changent souvent : chaque carte affiche le prix du jour et son heure.` })
    const n = notes.filter((x) => prixV2(f, x.p) !== null)
    const malin = n.find((x) => x !== n[0] && prixV2(f, x.p)! <= 0.85 * prixV2(f, n[0]!.p)!)
    if (malin) faq.push({ q: `Quel ${un} choisir pour dépenser moins ?`, r: `Le ${malin.nom} : ${noteFr(malin.note.note!)}/10 pour ${euros(prixV2(f, malin.p)!)}, soit ${euros(Math.round(prixV2(f, n[0]!.p)! - prixV2(f, malin.p)!))} de moins que le mieux noté.` })
  }
  const l = items.filter((x) => typeof x.p.caracteristiques.lumens === 'number').sort((a, b) => (a.p.caracteristiques.lumens as number) - (b.p.caracteristiques.lumens as number))
  if (l.length >= 2) faq.push({ q: `Quelle luminosité pour un ${un} ?`, r: `Ceux de cette liste vont de ${lumTxt(l[0]!.p)} (${l[0]!.nom}) à ${lumTxt(l[l.length - 1]!.p)} (${l[l.length - 1]!.nom}). Comparez seulement des lumens mesurés selon la même norme, ISO ou ANSI.` })
  const k4 = items.filter((x) => est4k(x.p))
  if (items.length >= 2) faq.push({ q: `Les ${des} sont-ils en 4K ?`, r: k4.length === items.length ? `Oui, tous les modèles de cette liste affichent une image 4K (3 840 pixels de large).` : k4.length ? `${k4.length} sur ${items.length} : ${k4.slice(0, 4).map((x) => x.nom).join(', ')}${k4.length > 4 ? '…' : ''}. Les autres affichent du 1080p.` : `Non, aucun modèle de cette liste n’affiche une image 4K : ils restent en 1080p.` })
  return faq
}

/**
 * Réponse directe en tête de liste (Search Console, 09/12/2026 : le chapô du classement décrivait la note sans dire
 * quel modèle gagne). Calculée sur les notes et le dernier relevé : jamais périmée, rien d'écrit à la main.
 * sujet : complément du pluriel (« 4K », « laser ») ; vide sur le classement.
 */
export function reponseListe(f: FichesSite, items: ProduitA[], sujet: string, produit: [string, string]): string {
  const notes = items.filter((x) => x.note.note !== null).sort((a, b) => b.note.note! - a.note.note!)
  const [a, b] = notes
  if (!a) return ''
  const p = prixV2(f, a.p)
  const des = `${produit[1]}${sujet ? ` ${sujet}` : ''}`
  const suite = b ? `, devant le ${b.nom} (${noteFr(b.note.note!)}/10)` : ''
  return `Le ${a.nom} est le mieux noté des ${items.length} ${des} du site : ${noteFr(a.note.note!)}/10${p !== null ? `, à ${euros(p)} au dernier relevé` : ''}${suite}.`
}

/** Description longue du classement : le mieux noté de chaque tranche de budget, avec son prix du jour. */
export function sectionsBudget(f: FichesSite, items: ProduitA[], produit: [string, string]): SectionC[] {
  const p = BUDGETS.flatMap(([id, label]) => {
    const xs = items.filter((x) => x.note.note !== null && budget(prixV2(f, x.p)) === id).sort((a, b) => b.note.note! - a.note.note!)
    const top = xs[0]
    if (!top) return []
    return [`${label} : le ${top.nom}, ${noteFr(top.note.note!)}/10 à ${euros(prixV2(f, top.p)!)}${xs.length > 1 ? `, devant ${xs.length - 1 === 1 ? `le ${xs[1]!.nom}` : `${xs.length - 1} autres modèles`}` : ''}.`]
  })
  return p.length >= 2 ? [{ h2: `Quel ${produit[0]} choisir selon son budget ?`, p: [...p, 'Tranches calculées sur le prix du jour : un modèle peut changer de tranche après une promotion.'] }] : []
}
