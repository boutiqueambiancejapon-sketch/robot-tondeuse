/**
 * niches/robot-tondeuse/metas.ts — formes des titres Google (50 à 65 signes depuis le 18/12/2026) et descriptions (150 à 160) des pages de
 * Quel Robot Tondeuse construites par le moteur : fiches /avis-<id>, gammes, pages marque, collection et index des marques.
 * Moteur : lib/gc/metas-auto.ts (règles du propriétaire du 14/12/2026). Calcul des emplacements : lib/metas-qrt.ts.
 *
 * Aucun chiffre en dur : surface, pente, prix, note et nombre de modèles viennent du catalogue au rendu ({surface},
 * {prix}, {n}…). La note n'entre dans un titre qu'à 100 % de confiance ({note} vide sinon : la forme est écartée).
 * Jamais « testé », « notés sur 10 » ni « (2026) » dans un titre.
 */
import type { FormesMeta } from '@/lib/gc/metas-auto'

type Formes = { titres: string[]; descriptions: string[] }

/** Fiche d'un robot. {nom} « Mammotion Luba 3 AWD 3000 », {leNom} « le Mammotion… » ou « l’Ecovacs… ». */
export const FICHE: Formes = {
  titres: [
    'Avis {nom} : vaut-il ses {prix} pour {surface} ?',
    'Avis {nom} : {note}[ au barème], bon choix pour {surface} ?',
    '{nom} : bon achat pour {surface} ?[ Avis et limites]',
    'Avis {nom} : forces et limites[ pour {surface}][, modèle {guidage}]',
    'Avis {nom}[ ({surface})] : points forts, limites et rivaux',
    'Avis {nomCourt} : bon achat pour {surface} ?[ Forces et limites]',
    'Avis {nom} : points forts et limites',
  ],
  descriptions: [
    'Votre pelouse fait près de {surface} ? {LeNom} vaut-il ses {prix} ? Forces, limites[, pente maxi] et rivaux[ moins chers], chiffres de la fiche officielle.',
    '{nom} : {surface}[, {pente} de pente][, {prix} prix public]. Points forts, limites et rivaux d’après la fiche officielle[, avec la note sur 10][, sans essai].',
    'Avant d’acheter {leNom}[ à {prix}], lisez ses limites et ses points forts[ sur {surface}], puis comparez-le aux rivaux[ du même prix][, fiche officielle à l’appui].',
    '{nom} : points forts, limites et rivaux[ du même prix], d’après la fiche officielle du fabricant[, avec la note sur 10 de notre barème][, sans essai].',
  ],
}

/** Page d'une gamme (plusieurs versions d'un même robot). {surfaces} « 800 à 5 000 m² », {nv} nombre de versions. */
export const GAMME: Formes = {
  titres: [
    'Avis {nom} : quelle version choisir pour {surfaces} ?',
    'Avis {nom} : {nv} versions[ dès {des}], laquelle pour votre jardin ?',
    '{nom} : quelle version pour votre pelouse ?[ Avis et limites]',
    'Avis {nom} : versions, limites et prix[ dès {des}]',
    'Avis {nom} : quelle version choisir ?',
    // Repli des noms très longs (« Husqvarna Automower 305E à 410VE NERA ») : 65 signes au plus.
    '{nom} : quelle version choisir ?',
  ],
  descriptions: [
    'Quelle version {duNom} choisir ? {nv} versions pour {surfaces}[, {prixGamme} prix public], comparées par note, pente et rivaux[, d’après les fiches officielles].',
    '{nom} : {nv} versions comparées[ pour {surfaces}][, {prixGamme} prix public]. Note sur 10, radar face aux rivaux, limites et version à choisir selon le jardin.',
    '{nom} : {nv} versions comparées[, {prixGamme} prix public]. Note sur 10, radar face aux rivaux, limites et version à choisir selon le jardin[ et la pente].',
    // Sans prix commun à toute la gamme (un emplacement manquant écarte la forme entière, même entre crochets).
    'Quelle version {duNom} choisir ? {nv} versions pour {surfaces}, comparées par surface, pente, note sur 10 et rivaux[, d’après les fiches officielles des fabricants].',
    '{nom} : {nv} versions comparées. Note sur 10, radar face aux rivaux, limites et version à choisir selon la surface[ et la pente][ de votre jardin][, sans essai].',
  ],
}

/** Page d'une marque. {des} prix public le plus bas, {surfaces} plus petite à plus grande surface de la gamme. */
export const MARQUE: Formes = {
  titres: [
    'Robot tondeuse {marque} : quel modèle choisir[ pour votre jardin] ?',
    'Robot tondeuse {marque} dès {des} : lequel choisir[ et pour quel jardin] ?',
    'Avis robot tondeuse {marque} : le bon modèle selon votre pelouse',
    'Robot tondeuse {marque} : avis[, gamme] et modèle à choisir[ selon la pente]',
  ],
  descriptions: [
    'Quel robot tondeuse {marque} choisir ? Les modèles pour {surfaces}[, de {prixGamme} prix public], notés sur 10 et comparés aux rivaux[, d’après les fiches officielles].',
    '{marque} : le bon robot tondeuse selon la surface et la pente de votre pelouse[, dès {des}]. Note sur 10, limites[ de la gamme] et rivaux[ des autres marques].',
    'Robots tondeuses {marque} : surface, pente, guidage et prix public de chaque modèle[, note sur 10][, défauts] et rivaux, pour choisir le bon modèle[ selon votre jardin].',
  ],
}

/** Collection /robots-tondeuses ({n} robots en carte). */
export const COLLECTION: FormesMeta = {
  titres: ['Quel robot tondeuse choisir ? Comparez {n} modèles[ par surface et prix]', 'Robots tondeuses : {n} modèles à filtrer par surface[, pente] et budget'],
  descriptions: [
    'Surface, pente, guidage, budget, marque ou bruit : filtrez les {n} robots tondeuses du site et comparez la note, le radar et le prix daté[ de chaque modèle][, de 2 à 4 à la fois].',
  ],
}

/** Index /marques. */
export const INDEX_MARQUES: FormesMeta = {
  titres: ['Marques de robots tondeuses : laquelle choisir pour votre jardin ?', 'Robot tondeuse : quelle marque choisir pour votre pelouse ?'],
  descriptions: [
    'Husqvarna, Mammotion, Gardena, Worx, Segway Navimow… Gamme, prix public et limites de chaque marque de robot tondeuse, pour choisir selon votre jardin[ et votre budget].',
  ],
}
