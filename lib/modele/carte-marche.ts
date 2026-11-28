/**
 * Carte du marché (tasks/usine-produits.md § Positionnement, point 3) : un point par produit, prix en abscisse, note sur 10 en
 * ordonnée. Calculs purs, sans React : échelles, graduations, place des étiquettes. Rendu : components/v2/gabarits/CarteMarche.tsx.
 * Prix sur une échelle logarithmique : sur QRT, 3 robots sur 4 coûtent moins de 2 500 € pour un plafond à 7 000 €.
 */

export type PointMarche = {
  id: string
  nom: string
  /** Nom court écrit sur la carte (le modèle sans la marque) ; sinon `nom`. */
  court?: string
  prix: number
  note: number
  /** Note calculée sans tous les critères (confiance sous 100 %) : cercle vide. */
  provisoire?: boolean
  /** Produit de la page (classement, marque) ; les autres sont le décor gris du marché. */
  vedette?: boolean
  /** Nom écrit à côté du point (3 au plus par carte). */
  etiquette?: boolean
  href?: string
}

export const CADRE = { l: 34, r: 12, t: 14, b: 36, w: 340, h: 250 }
const LARG = CADRE.w - CADRE.l - CADRE.r
const HAUT = CADRE.h - CADRE.t - CADRE.b
export const MAX_ETIQUETTES = 3

/** Graduations « rondes » du prix entre min et max (500, 1 000, 2 000, 3 000, 5 000…). */
const RONDS = [100, 200, 300, 500, 1000, 1500, 2000, 3000, 5000, 7000, 10000, 15000, 20000, 30000, 50000]

export type Echelles = {
  x: (prix: number) => number
  y: (note: number) => number
  prixMin: number
  prixMax: number
  noteMin: number
  gradX: number[]
  gradY: number[]
}

export function echelles(points: PointMarche[]): Echelles | null {
  if (points.length < 2) return null
  const prix = points.map((p) => p.prix)
  const bas = Math.min(...prix)
  const haut = Math.max(...prix)
  const prixMin = [...RONDS].reverse().find((v) => v <= bas * 0.95) ?? bas * 0.9
  const prixMax = RONDS.find((v) => v >= haut) ?? haut * 1.1
  const noteMin = Math.max(0, Math.min(Math.floor(Math.min(...points.map((p) => p.note))), 9))
  const lmin = Math.log(prixMin)
  const lmax = Math.log(prixMax)
  const x = (v: number) => Math.round((CADRE.l + ((Math.log(v) - lmin) / (lmax - lmin)) * LARG) * 10) / 10
  const y = (n: number) => Math.round((CADRE.t + (1 - (n - noteMin) / (10 - noteMin)) * HAUT) * 10) / 10
  // 3 à 5 graduations, espacées d'au moins 46 px pour que « 1 000 € » ne touche pas son voisin.
  const gradX: number[] = []
  for (const v of RONDS.filter((v) => v >= prixMin && v <= prixMax)) {
    // Près du bord droit, le libellé est aligné à droite : il lui faut 60 px d'écart avec le précédent.
    const ecart = x(v) > CADRE.w - 30 ? 60 : 46
    if (!gradX.length || x(v) - x(gradX[gradX.length - 1]) >= ecart) gradX.push(v)
  }
  const pas = 10 - noteMin > 5 ? 2 : 1
  const gradY: number[] = []
  for (let n = 10; n >= noteMin; n -= pas) gradY.push(n)
  return { x, y, prixMin, prixMax, noteMin, gradX, gradY }
}

export type Etiquette = { id: string; texte: string; x: number; y: number; ancre: 'start' | 'end' }

/** Largeur estimée d'un texte de 12 px (police du site) : 6,6 px par signe. */
const largeur = (t: string) => t.length * 6.6

/**
 * Étiquettes des points marqués (MAX_ETIQUETTES au plus). Pour chacune, on essaie à droite puis à gauche du point, puis
 * un cran plus bas, et on garde la première place qui ne touche ni une étiquette posée ni un autre point en couleur.
 */
export function etiquettes(points: PointMarche[], e: Echelles): Etiquette[] {
  const poses: { x0: number; x1: number; y: number }[] = []
  const autres = points.filter((q) => q.vedette).map((q) => ({ id: q.id, x: e.x(q.prix), y: e.y(q.note) }))
  const res: Etiquette[] = []
  for (const p of points.filter((q) => q.etiquette).slice(0, MAX_ETIQUETTES)) {
    const texte = p.court ?? p.nom
    const w = largeur(texte)
    const px = e.x(p.prix)
    const py = e.y(p.note)
    const places = [0, 14, -14, 28].flatMap((dy) =>
      (['start', 'end'] as const).map((ancre) => {
        const x = ancre === 'start' ? px + 9 : px - 9
        const x0 = ancre === 'start' ? x : x - w
        return { ancre, x, x0, y: Math.min(py + 4 + dy, CADRE.h - CADRE.b - 4) }
      }),
    )
    const libre = (c: (typeof places)[number]) =>
      c.x0 >= 2 &&
      c.x0 + w <= CADRE.w - 2 &&
      !poses.some((b) => b.x0 < c.x0 + w && c.x0 < b.x1 && Math.abs(b.y - c.y) < 14) &&
      !autres.some((q) => q.id !== p.id && q.x > c.x0 - 5 && q.x < c.x0 + w + 5 && q.y > c.y - 15 && q.y < c.y + 5)
    const c = places.find(libre) ?? places.find((q) => q.x0 >= 2 && q.x0 + w <= CADRE.w - 2) ?? places[0]
    poses.push({ x0: c.x0, x1: c.x0 + w, y: c.y })
    res.push({ id: p.id, texte, x: c.x, y: c.y, ancre: c.ancre })
  }
  return res
}

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
/** « 1 000 € » (séparateur des milliers de Intl fr-FR). */
export const prixCourt = (v: number) => `${nf.format(v)} €`

/** Phrase lue par les lecteurs d'écran et par Google : combien de points, la fourchette, le meilleur rapport. */
export function resumeCarte(points: PointMarche[], vedettes: string): string {
  const v = points.filter((p) => p.vedette)
  if (!v.length) return ''
  const mieux = [...v].sort((a, b) => b.note - a.note || a.prix - b.prix)[0]
  const moins = [...v].sort((a, b) => a.prix - b.prix)[0]
  const fr = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
  return (
    `Carte du marché : ${v.length} ${vedettes} parmi ${points.length} produits, de ${prixCourt(moins.prix)} à ` +
    `${prixCourt(Math.max(...v.map((p) => p.prix)))}. Mieux noté : ${mieux.nom} (${fr(mieux.note)}/10 à ${prixCourt(mieux.prix)}). ` +
    (moins.id === mieux.id ? 'C’est aussi le moins cher.' : `Moins cher : ${moins.nom} (${fr(moins.note)}/10).`)
  )
}
