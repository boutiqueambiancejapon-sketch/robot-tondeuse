/**
 * lib/modele/radar.ts — radar commun à tous les sites (mini-radar des cartes, tiroir Comparer, duel).
 * Axes quelconques ; chaque note va de 0 à 10 par rang centile parmi les produits comparables (lib/radar.ts).
 * Un axe sans valeur publiée vaut null : pas de point, jamais 0. Fonctions pures, testées.
 */
import { AXES, rangCentile, type SerieRadar } from '@/lib/radar'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { nomProduit } from './fiche'
import { baremePour } from './note'

export type AxeRadar = { cle: string; label: string }
export type SerieGenerique = { id: string; nom: string; notes: Record<string, number | null>; valeurs: Record<string, string | null> }
export type RadarDonnees = { axes: AxeRadar[]; series: SerieGenerique[]; total: number }

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

/** Axes d'un site à fiches : un par critère du barème (le sens « bas » est inversé : moins lourd = plus haut). */
export const axesModele = (f: FichesSite): AxeRadar[] => f.bareme.criteres.map((c) => ({ cle: c.id, label: c.titre }))

/** Séries de tous les produits d'une catégorie, notées contre cette seule catégorie. */
export function seriesModele(f: FichesSite, categorie: string): SerieGenerique[] {
  const produits = f.catalogue.filter((p) => p.categorie === categorie)
  const unite = Object.fromEntries(f.caracteristiques.map((c) => [c.id, c.unite]))
  const num = (p: ProduitCatalogue, champ: string) => {
    const v = p.caracteristiques[champ]
    return typeof v === 'number' ? v : null
  }
  const bareme = baremePour(f.bareme, categorie)
  return produits.map((p) => {
    const notes: Record<string, number | null> = {}
    const valeurs: Record<string, string | null> = {}
    for (const c of bareme.criteres) {
      const v = c.applicable && !c.applicable(p) ? null : num(p, c.champ)
      const toutes = produits.map((x) => num(x, c.champ)).filter((x): x is number => x !== null)
      notes[c.id] = v === null ? null : rangCentile(v, toutes, c.sens === 'bas')
      valeurs[c.id] = v === null ? null : `${nf.format(v)}${unite[c.champ] ? ` ${unite[c.champ]}` : ''}`
    }
    return { id: p.id, nom: nomProduit(p), notes, valeurs }
  })
}

/** Quel Robot Tondeuse : ses 6 axes (lib/radar.ts) dans la forme commune. */
export const AXES_QRT: AxeRadar[] = AXES.map((a) => ({ cle: a.cle, label: a.label }))
export const versGenerique = (s: SerieRadar): SerieGenerique => ({ id: s.id, nom: s.nom, notes: { ...s.notes }, valeurs: { ...s.valeurs } })

export type LigneDiff = { label: string; valeurs: (string | null)[] }

/**
 * Tableau des seules différences : une ligne par axe et par ligne supplémentaire (prix, note…), retirée quand
 * tous les produits ont la même valeur. Une valeur absente s'écrit « non publié », jamais devinée.
 */
export function differences(axes: AxeRadar[], series: SerieGenerique[], extra: LigneDiff[] = []): LigneDiff[] {
  const lignes: LigneDiff[] = [...axes.map((a) => ({ label: a.label, valeurs: series.map((s) => s.valeurs[a.cle] ?? null) })), ...extra]
  return lignes.filter((l) => new Set(l.valeurs.map((v) => v ?? '')).size > 1)
}

/** Texte lu à la place du dessin (lecteurs d'écran, moteurs) : toutes les notes de toutes les séries. */
export function texteRadarGenerique(axes: AxeRadar[], series: SerieGenerique[], total: number): string {
  const parSerie = series.map((s) => `${s.nom} : ${axes.map((a) => `${a.label.toLowerCase()} ${s.notes[a.cle] === null ? 'sans donnée' : nf.format(s.notes[a.cle] as number)}`).join(', ')}`)
  return `Notes sur 10, rang parmi ${total} modèles. ${parSerie.join('. ')}.`
}
