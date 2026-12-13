/**
 * Pas de note sur 10 au lancement de Quelle TV choisir (décision du 13/12/2026) : le flux des marchands ne publie ni la
 * luminosité, ni la fréquence, ni les prises HDMI 2.1. Une note viendra des fiches officielles relevées ; d'ici là, les
 * listes se rangent par prix du jour et aucune page n'affiche « noté x/10 ».
 */
import type { Bareme } from '../types'

export const bareme: Bareme = { confianceMin: 60, criteres: [] }
