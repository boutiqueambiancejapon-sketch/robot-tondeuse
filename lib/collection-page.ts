/**
 * lib/collection-page.ts — formes communes de la page collection (QRT : /robots-tondeuses ; site modèle : /<catégorie>).
 * Les données sont préparées par le serveur de chaque site ; les composants de components/v2/collection ne lisent que ceci.
 */
import type { PhotoProduit } from './photos-produits'
import type { AxeRadar, SerieGenerique } from './modele/radar'
import type { Tris } from './collection-robots'

export type Achat = { marchand: string; url: string; prix: number | null; date: string | null }
export type PrixCarte = { montant: number; date: string; source: string }

export type CarteCollection = {
  id: string
  nom: string
  marque: string
  /** Page avis ou fiche du produit ; absente : le nom n'est pas un lien (jamais de lien vers une page vide). */
  href?: string
  photo: PhotoProduit | null
  note: number | null
  serie: SerieGenerique
  achat: Achat | null
  /** Prix affiché : relevé marchand daté, sinon prix public daté. */
  prix: PrixCarte | null
  meta: string
  cles: string[]
  tri: Tris
  /** Pente maximale annoncée (QRT) : verdict « Mon jardin ». */
  pente?: number | null
}

export type Specification = { label: string; valeur: string }
export type DetailCollection = {
  id: string
  nom: string
  note: number | null
  serie: SerieGenerique
  rivaux: string[]
  specs: Specification[]
  source: string | null
  pourQui: string[]
  pasPourQui: string[]
  achat: Achat | null
  prix: PrixCarte | null
  avis?: string
}
export type DonneesDetails = { axes: AxeRadar[]; total: number; robots: Record<string, DetailCollection> }
