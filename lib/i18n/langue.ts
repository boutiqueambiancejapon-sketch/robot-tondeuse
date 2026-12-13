/**
 * lib/i18n/langue.ts — langue d'un site du moteur produits (premier site bilingue : Quelle TV choisir, Belgique, 13/12/2026).
 * Un seul code et un seul dossier de niche ; chaque domaine est une construction du même site avec sa langue
 * (NEXT_PUBLIC_LANGUE=fr|nl, français par défaut). Une page a une jumelle dans l'autre langue seulement si elle y est
 * vraiment rédigée (table des adresses de la niche) : hreflang fr-BE / nl-BE / x-default, bouton FR | NL vers la jumelle.
 */
export type Langue = 'fr' | 'nl'

export const LANGUES: Langue[] = ['fr', 'nl']

export function langueDe(valeur: string | undefined): Langue {
  if (!valeur || valeur === 'fr') return 'fr'
  if (valeur === 'nl') return 'nl'
  throw new Error(`NEXT_PUBLIC_LANGUE inconnue : « ${valeur} » (fr ou nl)`)
}

/** Langue de la construction en cours. */
export const langueActive = (): Langue => langueDe(process.env.NEXT_PUBLIC_LANGUE)

/** Code hreflang et attribut lang du document (Belgique). */
export const HREFLANG: Record<Langue, string> = { fr: 'fr-BE', nl: 'nl-BE' }

/** Texte dans la langue voulue : { fr, nl }. */
export type Bilingue<T = string> = Record<Langue, T>
export const tr = <T>(b: Bilingue<T>, l: Langue = langueActive()): T => b[l]

/** Site en néerlandais ? (moteur commun : un site monolingue français répond toujours non). */
export const estNl = (): boolean => langueActive() === 'nl'
/** Phrase du moteur commun dans la langue de la construction : fx('Voir l’offre', 'Bekijk het aanbod'). */
export const fx = (fr: string, nl: string): string => (estNl() ? nl : fr)
