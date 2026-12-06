/**
 * Événements commerciaux datés pour les offres flash (lib/alertes/regles.ts). Une ligne n'entre ici qu'avec des
 * dates lues sur une source officielle (texte de loi, annonce du marchand), jamais devinées d'une année sur l'autre.
 * Vide tant qu'aucune date 2027 n'est publiée : la règle des 15 % s'applique seule.
 */
import type { Evenement } from './regles'

export const EVENEMENTS: Evenement[] = []
