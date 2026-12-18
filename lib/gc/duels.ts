/**
 * lib/gc/duels.ts — duels « X ou Y » du moteur produits (propriétaire, 06/12/2026), servis à /comparatif/<a>-vs-<b>.
 * Tout est calculé depuis le catalogue : tableau côte à côte, notes du barème public, prix datés par enseigne, verdict
 * critère par critère et par pièce. Seulement entre deux modèles notés ; sous 500 mots, la page passe en noindex.
 * Rien d'inventé : une valeur non publiée s'écrit « non publié » et ne fait gagner personne.
 */
import { euros, noteFr, produitA, valeurA, type ProduitA } from '@/lib/ga/donnees'
import type { FichesSite } from '@/niches/types'
import { valeursSalon } from './donnees'
import { estUst, imageA, largeurDe, lumensVises, LATENCE_JEUX } from './salon'
import { compterMots, MIN_MOTS } from './themes'
import type { DuelC, SectionC, SiteC } from './types'
import { avecPrix, chez, offresV2, recul100, reculTxt, releveTxt, typesV2, type OffreV2 } from './v2'

import { H1_MAX } from './h1'

export const COMPARATIF = 'comparatif'
/** Élision devant une voyelle : « l’Epson », « de l’Epson » (les noms viennent du catalogue). */
export const el = (t: string) => t.replace(/\b([Ll])e (?=[AEIOUÉ])/g, '$1’').replace(/\bdu (?=[AEIOUÉ])/g, 'de l’')
export const slugDuel = (d: DuelC) => `${d.a}-vs-${d.b}`
export const adresseDuel = (d: DuelC) => `/${COMPARATIF}/${slugDuel(d)}`

export type DuelServi = { d: DuelC; a: ProduitA; b: ProduitA }

/** Duels du site dont les deux modèles existent et sont notés. */
export function duelsServis(c: SiteC, f: FichesSite): DuelServi[] {
  return (c.duels ?? []).flatMap((d) => {
    const a = produitA(f, d.a)
    const b = produitA(f, d.b)
    return a && b && a.note.note !== null && b.note.note !== null ? [{ d, a, b }] : []
  })
}

const nf = (n: number) => n.toLocaleString('fr-FR')
const num = (x: ProduitA, k: string) => (typeof x.p.caracteristiques[k] === 'number' ? (x.p.caracteristiques[k] as number) : null)
const txt = (x: ProduitA, k: string) => (typeof x.p.caracteristiques[k] === 'string' ? (x.p.caracteristiques[k] as string) : null)

function lumieres(x: ProduitA) {
  const l = num(x, 'lumens')
  if (l) return `${nf(l)} lumens ${txt(x, 'lumens_norme') ?? ''}`.trim()
  const s = num(x, 'lumens_sans_norme')
  return s ? `${nf(s)} lumens sans norme de mesure citée` : 'aucune luminosité mesurée selon une norme'
}

/** Ce qu'une image de 100 pouces tient selon la pièce : jour, pénombre, noir, sous le plancher, ou inconnu. */
function niveau(x: ProduitA): 'jour' | 'penombre' | 'noir' | 'sous' | 'inconnu' {
  const l = num(x, 'lumens')
  const w = largeurDe(100)
  if (!l) return 'inconnu'
  return l >= lumensVises(w, 'jour') ? 'jour' : l >= lumensVises(w, 'penombre') ? 'penombre' : l >= lumensVises(w, 'noir') ? 'noir' : 'sous'
}
const NIVEAU = {
  jour: 'tient une image de 100 pouces même volets ouverts',
  penombre: 'tient 100 pouces en pénombre, pas en plein jour',
  noir: 'tient 100 pouces dans le noir seulement',
  sous: 'reste sous le plancher de 500 lumens : il faut une image plus petite, dans le noir',
  inconnu: 'ne publie pas de lumens normés : le site ne dit pas quelle image il tient en journée',
} as const
const NIVEAUX = {
  jour: 'tiennent une image de 100 pouces même volets ouverts',
  penombre: 'tiennent 100 pouces en pénombre, pas en plein jour',
  noir: 'tiennent 100 pouces dans le noir seulement',
  sous: 'restent sous le plancher de 500 lumens : il faut une image plus petite, dans le noir',
  inconnu: 'ne publient pas de lumens normés',
} as const
function cents(a: ProduitA, b: ProduitA) {
  const na = niveau(a)
  const nb = niveau(b)
  return na === nb ? `Les deux ${NIVEAUX[na]}.` : `Le ${a.nom} ${NIVEAU[na]}. Le ${b.nom} ${NIVEAU[nb]}.`
}
const CRITERE: Record<string, string> = { lumiere: 'la lumière', image: 'l’image', jeux: 'les jeux', son: 'le son', prix: 'le prix' }
/** Ce qui manque pour noter un critère, dit avec le chiffre absent. */
const MANQUE: Record<string, string> = { lumiere: 'les lumens normés', image: 'la définition', jeux: 'la latence en jeu', son: 'la puissance des haut-parleurs', prix: 'le prix du jour' }
const latTxt = (x: ProduitA) => `${nf(num(x, 'latence_ms') as number)} ms${txt(x, 'latence_detail') ? `, détail publié : ${txt(x, 'latence_detail')}` : ''}`

const recul = (x: ProduitA) => reculTxt(x.p).replace(/^Recul/, 'recul')
const place = (x: ProduitA) => (recul100(x.p) ? `se place ${reculTxt(x.p).replace(/^100 pouces /, '')}` : 'ne publie pas son recul')

function pose(f: FichesSite, x: ProduitA) {
  const morceaux = [txt(x, 'type') ?? 'type non publié', ...(recul100(x.p) ? [recul(x)] : [])]
  if (txt(x, 'zoom_optique') === 'oui') morceaux.push('zoom optique')
  if (txt(x, 'fixation_plafond') === 'oui') morceaux.push('fixation au plafond prévue')
  const bat = txt(x, 'batterie')
  if (bat) morceaux.push(`batterie : ${bat}`)
  const kg = valeurA(f, x.p, 'poids_kg')
  if (kg) morceaux.push(kg)
  return `Le ${x.nom} est un modèle ${morceaux[0]}${morceaux.length > 1 ? `, ${morceaux.slice(1).join(', ')}` : ''}.`
}

const prixDe = (f: FichesSite, x: ProduitA) => avecPrix(offresV2(f, x.p))
const prixTxt = (x: ProduitA, o: OffreV2[]) =>
  o.length ? `Le ${x.nom} coûte ${o.map((y) => `${euros(y.prix as number)} ${chez(y.marchand)} (${releveTxt(y)})`).join(', ')}.` : `Aucun prix n’est relevé aujourd’hui pour le ${x.nom} chez nos marchands : il est hors stock pour le site.`

/** Gagnant d'une comparaison chiffrée ; null si égalité ou valeur non publiée. */
function gagnant(a: ProduitA, b: ProduitA, va: number | null, vb: number | null, sens: 'haut' | 'bas') {
  if (va === null || vb === null || va === vb) return null
  return (sens === 'haut' ? va > vb : va < vb) ? a : b
}

export type LigneDuel = { label: string; a: string; b: string }
export type DuelTexte = DuelServi & { titre: string; h1: string; description: string; chapo: string; bref: string[]; lignes: LigneDuel[]; sections: SectionC[]; offresA: OffreV2[]; offresB: OffreV2[]; mots: number; indexable: boolean }

export function texteDuel(f: FichesSite, s: DuelServi): DuelTexte {
  const { a, b } = s
  const na = a.note.note as number
  const nb = b.note.note as number
  const [haut, bas] = na >= nb ? [a, b] : [b, a]
  const oa = prixDe(f, a)
  const ob = prixDe(f, b)
  const pa = oa[0]?.prix ?? null
  const pb = ob[0]?.prix ?? null

  // Critère par critère, avec le barème public.
  const gagne = (x: ProduitA, y: ProduitA) => x.note.criteres.filter((k, i) => k.points !== null && y.note.criteres[i].points !== null && k.points > (y.note.criteres[i].points as number)).map((k) => CRITERE[k.id] ?? k.titre.toLowerCase())
  const ga = gagne(a, b)
  const gb = gagne(b, a)
  // Critères non publiés : « pour les deux » quand les deux fiches se taisent.
  const inconnus = a.note.criteres.flatMap((k, i) => {
    const ia = k.points === null
    const ib = b.note.criteres[i].points === null
    const m = MANQUE[k.id] ?? k.titre.toLowerCase()
    return ia && ib ? [`${m} pour les deux`] : ia ? [`${m} pour le ${a.nom}`] : ib ? [`${m} pour le ${b.nom}`] : []
  })
  const liste = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0])

  const lum = gagnant(a, b, num(a, 'lumens'), num(b, 'lumens'), 'haut')
  const lat = gagnant(a, b, num(a, 'latence_ms'), num(b, 'latence_ms'), 'bas')
  const son = gagnant(a, b, num(a, 'son_w'), num(b, 'son_w'), 'haut')
  const moins = gagnant(a, b, pa, pb, 'bas')
  const portable = [a, b].filter((x) => typesV2(x.p).includes('portable'))
  const ust = [a, b].filter((x) => estUst(valeursSalon(x.p)))

  // Taille à 3 m : seulement pour un projecteur qui se pose loin du mur (une ultra courte focale reste contre le mur).
  const image3 = (x: ProduitA) => {
    if (estUst(valeursSalon(x.p))) return null
    const r = imageA(valeursSalon(x.p), 3)
    return r.statut === 'ok' ? `${r.image.pouces} pouces à 3 m` : r.statut === 'loin' ? 'à 3 m, une image plus grande que le maximum publié' : r.statut === 'pres' ? 'à 3 m, une image plus petite que le minimum publié' : null
  }
  const pose3 = (x: ProduitA) => `Pour le ${x.nom}, ${recul(x)}${image3(x) ? `, et ${image3(x)}` : estUst(valeursSalon(x.p)) ? ' : il se pose contre le mur, pas au fond de la pièce' : ''}.`
  const sansRecul = !recul100(a.p) && !recul100(b.p)
  const marques = a.p.marque === b.p.marque ? a.p.marque : `${a.p.marque} et ${b.p.marque}`

  const verdicts = [
    lum && (['jour', 'penombre'].includes(niveau(lum)) ? `Pour une pièce claire ou une grande image, prenez le ${lum.nom}, avec ${lumieres(lum)}.` : `Pour la plus grande image dans une pièce noire, prenez le ${lum.nom}, avec ${lumieres(lum)} ; aucun des deux n’est fait pour un salon clair.`),
    lat && `Pour jouer, le ${lat.nom} répond plus vite sur le papier : ${nf(num(lat, 'latence_ms') as number)} ms annoncées, contre ${nf(num(lat === a ? b : a, 'latence_ms') as number)} ms.`,
    moins && pa !== null && pb !== null && `Avec un budget serré, le ${moins.nom} coûte ${euros(Math.abs(pa - pb))} de moins au relevé du jour.`,
    portable.length === 1 && `Pour l’emporter dans le jardin ou chez des amis, seul le ${portable[0].nom} est vendu comme portable.`,
    ust.length === 1 && `Pour le poser contre le mur, sur le meuble télé, seul le ${ust[0].nom} est une ultra courte focale.`,
  ].filter(Boolean) as string[]

  const sections: SectionC[] = [
    {
      h2: 'Lequel a la meilleure note ?',
      p: [
        `Le ${a.nom} obtient ${noteFr(na)}/10 et le ${b.nom} ${noteFr(nb)}/10 au barème du site. La note additionne cinq critères publiés par les fabricants : lumière, image, jeux, son et prix du jour.`,
        [ga.length ? `Le ${a.nom} prend plus de points sur ${liste(ga)}.` : '', gb.length ? `Le ${b.nom} prend plus de points sur ${liste(gb)}.` : '', !ga.length && !gb.length ? (na === nb ? 'Les deux font jeu égal critère par critère.' : 'Sur les critères publiés par les deux, aucun ne prend l’avantage : l’écart de note vient de ce qu’une des deux fiches ne publie pas.') : ''].filter(Boolean).join(' '),
        ...(inconnus.length ? [`Non publié : ${liste(inconnus)}. Un critère non publié ne compte ni pour ni contre.`] : []),
      ],
    },
    {
      h2: 'Lequel est le plus lumineux ?',
      p: [
        `Le ${a.nom} annonce ${lumieres(a)}, le ${b.nom} ${lumieres(b)}. Seuls les lumens mesurés selon une norme (ISO 21118 ou ANSI) comptent dans la note.`,
        `Pour une image de 100 pouces, la règle du site demande ${nf(lumensVises(largeurDe(100), 'noir'))} lumens dans le noir, ${nf(lumensVises(largeurDe(100), 'penombre'))} en pénombre et ${nf(lumensVises(largeurDe(100), 'jour'))} volets ouverts. ${cents(a, b)}`,
      ],
    },
    {
      h2: 'Quelle taille d’image selon le recul ?',
      p: [
        sansRecul
          ? `${marques} ne publie${a.p.marque === b.p.marque ? '' : 'nt'} pas le rapport de projection de ces modèles : la taille d’image selon le recul n’est pas calculée. Le ${a.nom} annonce ${valeurA(f, a.p, 'image_min_po') ?? '?'} à ${valeurA(f, a.p, 'image_max_po') ?? '?'}, le ${b.nom} ${valeurA(f, b.p, 'image_min_po') ?? '?'} à ${valeurA(f, b.p, 'image_max_po') ?? '?'}. Avant de choisir la place du projecteur, lisez le schéma d’installation de la notice.`
          : `${pose3(a)} ${pose3(b)} Le calcul part du rapport de projection publié : largeur de l’image = distance ÷ rapport.`,
      ],
    },
    {
      h2: 'Lequel pour jouer à la console ?',
      p: [
        num(a, 'latence_ms') === null && num(b, 'latence_ms') === null
          ? `Ni le ${a.nom} ni le ${b.nom} ne publient de latence sur leur fiche officielle. Pour jouer en ligne, prenez plutôt un modèle qui l’annonce.`
          : [a, b].map((x) => (num(x, 'latence_ms') !== null ? `Le ${x.nom} annonce ${latTxt(x)}.` : `Le ${x.nom} ne publie aucune latence sur sa fiche officielle.`)).join(' '),
        `Le site compte ${LATENCE_JEUX} ms au plus pour les jeux rapides. Comparez deux chiffres pris à la même définition et à la même fréquence : 1 ms en 1080p à 240 Hz ne dit rien de la latence en 4K à 60 Hz.`,
      ],
    },
    {
      h2: 'Lequel a le meilleur son intégré ?',
      p: [
        [a, b].map((x) => `${num(x, 'son_w') !== null ? `Le ${x.nom} a ${nf(num(x, 'son_w') as number)} W de haut-parleurs` : `Le ${x.nom} ne publie pas la puissance de ses haut-parleurs`}${num(x, 'bruit_db') !== null ? ` et annonce ${nf(num(x, 'bruit_db') as number)} dB de bruit` : ''}.`).join(' '),
        son ? `Le ${son.nom} a plus de watts, mais pour un film d’action dans un salon, une barre de son branchée en HDMI ARC reste un vrai plus sur les deux.` : 'Pour un film d’action dans un salon, une barre de son branchée en HDMI ARC reste un vrai plus sur les deux.',
      ],
    },
    { h2: 'Où poser chacun ?', p: [pose(f, a), pose(f, b)] },
    {
      h2: 'Quel écart de prix ?',
      p: [prixTxt(a, oa), prixTxt(b, ob), pa !== null && pb !== null && pa !== pb ? `Écart au relevé : ${euros(Math.abs(pa - pb))} en faveur du ${(pa < pb ? a : b).nom}. Les prix changent souvent : celui affiché par le marchand au clic fait foi.` : 'Les prix changent souvent : celui affiché par le marchand au clic fait foi.'],
    },
    { h2: 'Lequel choisir selon votre pièce ?', p: verdicts.length ? verdicts : [`Les deux se valent sur les chiffres publiés : choisissez sur le prix du jour et la place disponible.`] },
  ]

  const lignes: LigneDuel[] = [
    { label: 'Note du site', a: `${noteFr(na)}/10`, b: `${noteFr(nb)}/10` },
    { label: 'Meilleur prix du jour', a: pa !== null ? `${euros(pa)} ${chez(oa[0].marchand)}` : 'non relevé', b: pb !== null ? `${euros(pb)} ${chez(ob[0].marchand)}` : 'non relevé' },
    ...f.caracteristiques
      .filter((k) => k.id !== 'prix_eur')
      .map((k) => ({ label: k.label, a: valeurA(f, a.p, k.id) ?? 'non publié', b: valeurA(f, b.p, k.id) ?? 'non publié' }))
      .filter((l) => l.a !== 'non publié' || l.b !== 'non publié'),
  ]

  const long = `${a.nom} ou ${b.nom} : lequel choisir ?`
  // Titre Google inchangé ; H1 court, 55 signes au plus (retour du propriétaire, 18/12/2026, lib/gc/h1.ts).
  const titre = long.length <= 60 ? long : `${a.nom} ou ${b.nom}`.length <= 60 ? `${a.nom} ou ${b.nom}` : `${a.nom} vs ${b.nom}`
  const h1 = long.length <= H1_MAX ? long : `${a.nom} ou ${b.nom} ?`
  const chapo = `${haut.nom} : ${noteFr(haut.note.note as number)}/10, ${bas.nom} : ${noteFr(bas.note.note as number)}/10 au barème du site.${verdicts[0] ? ` ${verdicts[0]}` : ''}`
  const bref = [
    `Le ${a.nom} est noté ${noteFr(na)}/10, le ${b.nom} ${noteFr(nb)}/10.`,
    `Le ${a.nom} annonce ${lumieres(a)}, le ${b.nom} ${lumieres(b)}.`,
    ...(sansRecul ? [] : [`Pour 100 pouces, le ${a.nom} ${place(a)}, le ${b.nom} ${place(b)}.`]),
    ...(pa !== null && pb !== null ? [`Au relevé du jour, le ${a.nom} coûte ${euros(pa)} et le ${b.nom} ${euros(pb)}.`] : []),
  ]
  const description = `${a.nom} (${noteFr(na)}/10) ou ${b.nom} (${noteFr(nb)}/10) : lumens, taille d’image selon le recul, latence, son et prix du jour, d’après les fiches officielles.`
  // Élision devant une voyelle : « l’Epson », « de l’Epson » (les noms viennent du catalogue).
  for (const x of sections) x.p = x.p.map(el)
  bref.splice(0, bref.length, ...bref.map(el))
  const mots = compterMots(...bref, ...lignes.flatMap((l) => [l.label, l.a, l.b]), ...sections.flatMap((x) => [x.h2, ...x.p]))
  return { ...s, titre, h1, description, chapo: el(chapo), bref, lignes, sections, offresA: oa, offresB: ob, mots, indexable: mots >= MIN_MOTS }
}
