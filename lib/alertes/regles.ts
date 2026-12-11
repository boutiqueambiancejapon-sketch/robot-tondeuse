/**
 * lib/alertes/regles.ts — règles des alertes e-mail du moteur produits (mission du propriétaire du 06/12/2026),
 * communes à tous les sites. Fonctions pures, sans base ni réseau : testées dans tests/unit/alertes-regles.test.ts.
 *
 * - Alerte prix : un seuil par produit (prix actuel, −10 %, ou prix choisi) ; un seul e-mail quand le meilleur prix
 *   relevé passe sous le seuil (ou l'égale pour « prix actuel » : on prévient d'une baisse, donc strictement moins).
 * - Offres flash : un e-mail seulement quand un modèle noté baisse d'au moins 15 % par rapport au plus haut prix des
 *   30 jours relevés (au moins 7 jours relevés), ou pendant un événement commercial daté (Black Friday…).
 */

/** Outils qui recueillent une adresse e-mail. Le nom sert de « source » dans le tableau de bord. */
export const OUTILS = ['alerte-prix', 'offres-flash', 'lettre', 'comparatif', 'choix-criteres', 'fiche-guide'] as const
export type Outil = (typeof OUTILS)[number]

export const LIBELLES_OUTILS: Record<Outil, string> = {
  'alerte-prix': 'Alerte prix',
  'offres-flash': 'Offres flash',
  lettre: 'Lettre du site',
  comparatif: 'Comparatif par e-mail',
  'choix-criteres': 'Résultat du choix par e-mail',
  'fiche-guide': 'Fiche récap d’un guide (PDF)',
}

export const estOutil = (x: unknown): x is Outil => typeof x === 'string' && (OUTILS as readonly string[]).includes(x)

/** Choix du seuil d'une alerte prix. */
export type ChoixSeuil = 'actuel' | 'moins10' | 'choisi'

/**
 * Seuil retenu, en euros entiers, ou null si le choix est impossible (pas de prix du jour, prix choisi absent,
 * négatif, ou au-dessus du prix du jour : on ne prévient que d'une baisse).
 * « actuel » : prévenir dès que le prix descend sous le prix du jour.
 */
export function seuilDe(choix: ChoixSeuil, prixDuJour: number | null, choisi?: number | null): number | null {
  if (prixDuJour === null || !(prixDuJour > 0)) return null
  if (choix === 'actuel') return Math.round(prixDuJour * 100) / 100
  if (choix === 'moins10') return seuilPropose(prixDuJour)
  if (typeof choisi !== 'number' || !Number.isFinite(choisi) || choisi <= 0 || choisi >= prixDuJour) return null
  return Math.floor(choisi)
}

/** Seuil proposé sur la fiche (modifiable par le visiteur) : 10 % sous le prix du jour, en euros entiers. */
export const seuilPropose = (prixDuJour: number) => Math.floor(prixDuJour * 0.9)

/** L'alerte part-elle ? Prix strictement sous le seuil pour « actuel », sous ou égal pour un seuil choisi. */
export function doitAlerter(a: { choix: ChoixSeuil; seuil: number }, prix: number | null): boolean {
  if (prix === null || !(prix > 0)) return false
  return a.choix === 'actuel' ? prix < a.seuil : prix <= a.seuil
}

/** Prix d'un jour pour un produit (meilleure enseigne). */
export type PrixJour = { jour: string; prix: number }

const JOUR_MS = 86_400_000
const versJour = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / JOUR_MS

export const BAISSE_FLASH = 0.15
export const JOURS_MINI = 7

/**
 * Baisse « flash » du jour par rapport au plus haut prix des 30 jours précédents (jour même exclu).
 * null si moins de 7 jours relevés dans la période (on ne crie pas à la baisse sans historique), sinon la baisse
 * en part (0,18 = 18 %) et le prix de référence.
 */
export function baisseFlash(historique: PrixJour[], jour: string, prix: number): { baisse: number; reference: number } | null {
  const fin = versJour(jour)
  const periode = historique.filter((h) => versJour(h.jour) < fin && versJour(h.jour) >= fin - 30)
  if (new Set(periode.map((h) => h.jour)).size < JOURS_MINI) return null
  const reference = Math.max(...periode.map((h) => h.prix))
  if (!(reference > 0) || !(prix > 0)) return null
  return { baisse: (reference - prix) / reference, reference }
}

export const estFlash = (b: { baisse: number } | null) => b !== null && b.baisse >= BAISSE_FLASH - 1e-9

/** Événement commercial daté (dates lues sur une source officielle, jamais devinées). */
export type Evenement = { id: string; nom: string; debut: string; fin: string; source: string }

/** Événement en cours le jour donné (bornes comprises), ou null. */
export function evenementDuJour(evenements: Evenement[], jour: string): Evenement | null {
  const j = versJour(jour)
  return evenements.find((e) => versJour(e.debut) <= j && j <= versJour(e.fin)) ?? null
}

/** Pendant un événement, la baisse demandée descend à 10 % (et jamais une simple variation de quelques euros). */
export const BAISSE_EVENEMENT = 0.1

export function retenirOffre(b: { baisse: number } | null, evenement: Evenement | null): boolean {
  if (b === null) return false
  return evenement ? b.baisse >= BAISSE_EVENEMENT - 1e-9 : estFlash(b)
}

/** Un même modèle n'est pas signalé deux fois en offre flash à moins de 7 jours d'écart. */
export const DELAI_FLASH_JOURS = 7

/**
 * Cible « sélection » (08/12/2026) : les modèles précis montrés au visiteur (3 modèles du calculateur ou de la fin d'un
 * guide), écrits `selection:id1,id2,id3`. Comparatif par e-mail et baisses de prix acceptent cette cible.
 */
export const SELECTION = 'selection:'
export const MAX_SELECTION = 3
export const cibleSelection = (ids: string[]) => `${SELECTION}${ids.slice(0, MAX_SELECTION).join(',')}`
/** Ids d'une cible « sélection » (vide si la cible n'en est pas une, ou si elle a trop de modèles). */
export function idsSelection(cible: string): string[] {
  if (!cible.startsWith(SELECTION)) return []
  const ids = [...new Set(cible.slice(SELECTION.length).split(',').map((x) => x.trim()).filter(Boolean))]
  return ids.length <= MAX_SELECTION ? ids : []
}
/** Cible « marque » (pages Promo + marque, 11/12/2026) : `marque:<Nom>`, comparée sans casse ni accents. */
export const MARQUE = 'marque:'
const pli = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
export const cibleMarque = (nom: string) => `${MARQUE}${nom.trim()}`.slice(0, 120)
export const marqueDe = (cible: string): string | null => (cible.startsWith(MARQUE) && cible.length > MARQUE.length ? cible.slice(MARQUE.length) : null)

/** Une offre flash concerne-t-elle cette cible (tout, une catégorie, une marque, ou une sélection de modèles) ? */
export const cibleContient = (cible: string, o: { id: string; categorie: string; marque?: string | null }) => {
  const m = marqueDe(cible)
  if (m !== null) return Boolean(o.marque) && pli(o.marque as string) === pli(m)
  return cible === 'tout' || cible === o.categorie || idsSelection(cible).includes(o.id)
}

/** Nombre de modèles du comparatif envoyé par e-mail. */
export const TAILLE_COMPARATIF = 10

/**
 * Modèles du comparatif par e-mail : notés et avec un prix du jour, de la rubrique demandée (« tout » = tout le site),
 * rangés par note puis par prix. Même ordre que le classement du site : l'e-mail ne dit rien que la page ne dise pas.
 */
export function choisirComparatif<T extends { id: string; note: number | null; categorie: string; meilleur: { prix: number } | null }>(produits: T[], cible: string, n = TAILLE_COMPARATIF): T[] {
  return produits
    .filter((p) => p.note !== null && p.meilleur !== null && cibleContient(cible, p))
    .sort((a, b) => (b.note as number) - (a.note as number) || (a.meilleur as { prix: number }).prix - (b.meilleur as { prix: number }).prix)
    .slice(0, n)
}
