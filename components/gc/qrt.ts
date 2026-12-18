/**
 * components/gc/qrt.ts — Quel Robot Tondeuse en préversion du gabarit C (mission du 18/12/2026, tasks/gabarit-c-qrt.md).
 * Règle : aucune adresse indexée ne change. Sur QRT, le gabarit C ne sert que les adresses déjà en ligne qu'on lui confie
 * ici, lot après lot ; toutes les autres gardent leur rendu actuel, dans l'en-tête et le pied du gabarit C. Aucune
 * adresse que le gabarit C créerait en plus (hubs, /guides, /comparatif/…) n'est servie ni mise au plan du site.
 */
import { siteActif } from '@/niches'

/** QRT construit en gabarit C (NEXT_PUBLIC_QRT_GC=1, préversion seulement). */
export const QRT_C = siteActif.id === 'robot-tondeuse' && Boolean(siteActif.gabaritC)

/** Adresses de QRT (sans /) rendues par le gabarit C. Lot 3 : aucune (en-tête, pied et accueil seulement). */
export const ADRESSES_C_QRT: ReadonlySet<string> = new Set<string>([])

/** Cette adresse de premier niveau passe-t-elle par le gabarit C ? (tous les sites du gabarit C, QRT selon la liste.) */
export const parC = (actif: boolean, slug: string) => actif && (!QRT_C || ADRESSES_C_QRT.has(slug))
