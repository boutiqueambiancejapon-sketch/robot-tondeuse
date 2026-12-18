/**
 * components/gc/qrt.ts — Quel Robot Tondeuse en préversion du gabarit C (mission du 18/12/2026, tasks/gabarit-c-qrt.md).
 * Règle : aucune adresse indexée ne change. Sur QRT, le gabarit C ne sert que les adresses déjà en ligne qu'on lui confie
 * ici, lot après lot ; toutes les autres gardent leur rendu actuel, dans l'en-tête et le pied du gabarit C. Aucune
 * adresse que le gabarit C créerait en plus (hubs, /guides, /comparatif/…) n'est servie ni mise au plan du site.
 */
import { siteActif } from '@/niches'

/** QRT construit en gabarit C (par défaut depuis le 18/12/2026 ; NEXT_PUBLIC_QRT_GC=0 pour l'ancien gabarit). */
export const QRT_C = siteActif.id === 'robot-tondeuse' && Boolean(siteActif.gabaritC)

/**
 * Cette adresse de premier niveau passe-t-elle par les routes du gabarit C ? Jamais sur QRT : ses adresses, ses métas et
 * son plan du site restent les siens ; le corps de certaines pages est rendu par le gabarit C (components/gc/qrt-pages.tsx).
 */
export const parC = (actif: boolean, slug: string) => actif && !QRT_C && slug.length > 0
