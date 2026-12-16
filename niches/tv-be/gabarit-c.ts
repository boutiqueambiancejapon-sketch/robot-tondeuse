/**
 * Quelle TV choisir (Belgique) : textes et règles du gabarit C (site de référence meilleur-videoprojecteur.fr, mêmes types
 * de pages). Lot 2 (13/12/2026) : textes français ; l'adaptation en néerlandais de Belgique passe par lib/i18n au lot 3.
 * Aucun essai : chaque chiffre vient du flux des marchands (Coolblue BE, Vanden Borre BE, relevé daté) ou d'un calcul
 * affiché (dimensions de l'écran, distance du canapé). Pas de note au lancement (bareme.ts). Années jamais en dur.
 */
import type { PageUsageC, SiteC } from '@/lib/gc/types'
import { mesuresEcran } from './recul'
import { profil } from './profil'
import { gabaritNl } from './gabarit-c-nl'
import { langueActive } from '@/lib/i18n/langue'

const cm = (x: number) => x.toLocaleString('fr-BE', { maximumFractionDigits: 1 })

/** Hub par taille : modèles de cette diagonale exacte ; dimensions calculées pour un écran 16:9. */
function taille(po: number, tuile: string): PageUsageC {
  const m = mesuresEcran(po)
  return {
    slug: `tv-${po}-pouces`,
    court: `${po} pouces`,
    tuile,
    titre: `Meilleure TV ${po} pouces`,
    requete: `TV ${po} pouces`,
    sujet: `de ${po} pouces`,
    description: `TV ${po} pouces vendues en Belgique : prix du jour chez Coolblue et Vanden Borre côte à côte, taille de l’écran en cm (${cm(m.largeur)} × ${cm(m.hauteur)}) et distance du canapé.`,
    intro: `Une TV ${po} pouces a une diagonale de ${cm(m.diagonale)} cm ; l’image mesure ${cm(m.largeur)} cm de large sur ${cm(m.hauteur)} cm de haut, sans le cadre. Les modèles ci-dessous sont vendus à la fois chez Coolblue et chez Vanden Borre, au prix relevé du jour.`,
    regles: [{ champ: 'taille_po', min: po, max: po, texte: `${po} pouces` }],
    perimetre: `Téléviseurs de ${po} pouces vendus chez Coolblue et Vanden Borre.`,
    ancre: undefined,
    sections: [
      {
        h2: `Quelle place prend une TV ${po} pouces ?`,
        p: [
          `L’image d’une TV ${po} pouces fait ${cm(m.largeur)} cm de large. Comptez quelques centimètres de plus pour le cadre et le pied : la largeur exacte de chaque modèle se lit sur sa fiche chez le marchand.`,
          `Pour un meuble TV, gardez une marge de chaque côté si le pied est central ; si les pieds sont aux extrémités, le meuble doit être au moins aussi large que l’écran.`,
        ],
      },
    ],
  }
}

function techno(slug: string, nom: string, valeurs: string[], tuile: string, intro: string): PageUsageC {
  return {
    slug,
    court: nom,
    tuile,
    titre: `Meilleure TV ${nom}`,
    requete: `TV ${nom}`,
    sujet: nom,
    description: `TV ${nom} vendues en Belgique : prix du jour chez Coolblue et Vanden Borre côte à côte, de la plus petite à la plus grande, avec la distance du canapé conseillée.`,
    intro,
    regles: [{ champ: 'techno', dans: valeurs, texte: nom }],
    perimetre: `Téléviseurs ${nom} vendus chez Coolblue et Vanden Borre.`,
    sections: [],
  }
}

/**
 * Hub par budget (lot final, 13/12/2026) : prix du jour au plus égal au plafond, le meilleur des deux enseignes. Créé
 * seulement quand le relevé donne au moins 8 TV sous le plafond (règle du propriétaire) : 12 sous 800 €, 17 sous
 * 1 000 €, 38 sous 1 500 € au 13/12 ; 4 sous 500 €, donc pas de page à ce palier.
 */
function budget(slug: string, plafond: number, court: string, tuile: string, titre: string, requete: string, intro: string): PageUsageC {
  const eur = `${plafond.toLocaleString('fr-BE')} €`
  return {
    slug,
    court,
    tuile,
    titre,
    requete,
    sujet: `à moins de ${eur}`,
    description: `${titre} : les TV vendues chez Coolblue et Vanden Borre à ${eur} ou moins aujourd’hui, de la moins chère à la plus chère, avec la taille conseillée.`,
    intro,
    regles: [{ champ: '@prix', max: plafond, texte: `${eur} ou moins` }],
    perimetre: `Téléviseurs à ${eur} ou moins au prix du jour, chez Coolblue ou Vanden Borre.`,
    sections: [],
  }
}

const gabaritFr: SiteC = {
  logo: ['Quelle TV ', 'choisir'],
  // Bloc « source citable » (pilote du 16/12/2026) : pages les plus vues de la Search Console sur 28 jours.
  citables: ['/tv-55-pouces', '/tv-85-pouces', '/tv-75-pouces'],
  nav: [
    { href: '/meilleure-tv', label: 'Toutes les TV' },
    { href: '/tv-55-pouces', label: '55 pouces' },
    { href: '/tv-65-pouces', label: '65 pouces' },
    { href: '/tv-oled', label: 'OLED' },
    { href: '/quelle-tv-choisir', label: 'Bien choisir' },
  ],
  pied: {
    liens: [
      { href: '/meilleure-tv', label: 'Toutes les TV' },
      { href: '/tv-oled', label: 'TV OLED' },
      { href: '/quelle-tv-choisir', label: 'Bien choisir' },
      { href: '/marques-tv', label: 'Marques' },
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/confidentialite', label: 'Confidentialité' },
    ],
    texte: 'Les boutons Coolblue, Vanden Borre et Amazon.be sont des liens partenaires : si vous achetez, le site touche une commission, sans changer votre prix. Aucun lien ne change l’ordre des téléviseurs.',
  },
  accueil: {
    title: 'Quelle TV choisir ?',
    titreFixe: 'Quelle TV choisir ? Taille selon la distance et prix du jour',
    description: 'Quelle TV choisir pour votre salon ? Taille conseillée selon la distance du canapé, puis les modèles au meilleur prix du jour chez Coolblue et Vanden Borre.',
    titre: 'Quelle TV choisir pour votre salon ?',
    texte: 'Indiquez la distance entre le canapé et l’écran : le calcul donne la taille qui convient, puis les modèles vendus en Belgique au meilleur prix du jour.',
    classementTitre: 'En 55 et 65 pouces, la moins chère de chaque technologie',
  },
  gammes: [],
  produit: ['TV', 'TV'],
  classement: {
    slug: 'meilleure-tv',
    titre: 'Quelle est la meilleure TV ?',
    title: 'Meilleure TV : les modèles comparés chez Coolblue et Vanden Borre',
    description: 'Meilleure TV en Belgique : OLED, QLED et Mini-LED de 40 à 100 pouces, prix du jour chez Coolblue et Vanden Borre côte à côte, et taille selon votre recul.',
    intro: 'Chaque téléviseur de cette liste est vendu à la fois chez Coolblue et chez Vanden Borre : les deux prix du jour sont côte à côte, pour la même référence, la même taille et la même année.',
    sections: [
      {
        h2: 'OLED, QLED ou Mini-LED : quelle différence ?',
        p: [
          'Sur un écran OLED, chaque point de l’image produit sa propre lumière et peut s’éteindre complètement : les noirs sont vraiment noirs, même dans une pièce sombre.',
          'Les QLED et Mini-LED sont des écrans LCD éclairés par l’arrière. Le Mini-LED découpe cet éclairage en nombreuses zones, ce qui rapproche ses noirs de l’OLED et garde une forte luminosité, utile dans une pièce claire.',
        ],
      },
    ],
  },
  usages: [
    taille(43, 'Chambre, cuisine'),
    taille(50, 'Petit salon'),
    taille(55, 'Le plus vendu'),
    taille(65, 'Salon moyen'),
    taille(75, 'Grand salon'),
    taille(85, 'Effet cinéma'),
    techno('tv-oled', 'OLED', ['oled', 'qd-oled'], 'Noirs profonds', 'Une TV OLED éteint chaque point de l’image un par un : les noirs restent noirs, idéal pour les films le soir. Les modèles QD-OLED (Samsung, Sony) sont comptés ici aussi.'),
    techno('tv-qled', 'QLED', ['qled'], 'Lumineuse, moins chère', 'Une TV QLED est un écran LCD à boîtes quantiques : des couleurs vives et une bonne luminosité, à un prix souvent plus bas que l’OLED à taille égale.'),
    budget('tv-pas-chere', 800, 'Pas chère', 'Moins de 800 €', 'TV pas chère', 'TV pas chère', 'Une TV pas chère, ici, coûte 800 € au plus au prix du jour, chez Coolblue ou chez Vanden Borre. À ce prix, on trouve surtout des QLED et des LED de 40 à 65 pouces : de quoi équiper une chambre ou un petit salon sans sacrifier la 4K.'),
    budget('tv-moins-de-1000-euros', 1000, 'Moins de 1 000 €', 'Sous 1 000 €', 'TV à moins de 1 000 €', 'TV moins de 1000 euros', 'Sous 1 000 €, le choix s’élargit : des QLED jusqu’à 75 pouces et les premières OLED en 48 pouces. Les prix ci-dessous sont ceux du jour, chez Coolblue et Vanden Borre, du moins cher au plus cher.'),
    budget('tv-moins-de-1500-euros', 1500, 'Moins de 1 500 €', 'Sous 1 500 €', 'TV à moins de 1 500 €', 'TV moins de 1500 euros', 'Jusqu’à 1 500 €, une OLED de 55 ou 65 pouces devient possible, tout comme une Mini-LED de 75 ou 85 pouces. Comparez la taille et la technologie : à ce budget, la pièce compte plus que la marque.'),
    techno('tv-mini-led', 'Mini-LED', ['mini-led'], 'Pièce lumineuse', 'Une TV Mini-LED éclaire l’écran par de nombreuses petites zones : beaucoup de lumière pour une pièce claire, et des noirs plus profonds qu’un LCD classique.'),
  ],
  // Hubs par budget (/tv-moins-de-1000-euros…) au lot 3 : le générateur commun (lib/budgets.ts) ne parle que de modèles
  // notés ; ce site n'a pas encore de note. Le filtre « Budget » des listes reste en place.
  reculs: [],
  guide: {
    slug: 'quelle-tv-choisir',
    titre: 'Quelle TV choisir ? 4 questions à se poser avant d’acheter',
    description: 'Quelle TV choisir : la taille selon la distance du canapé, la technologie selon la lumière de la pièce, le budget et le magasin belge au meilleur prix du jour.',
    intro: 'La bonne TV dépend de trois choses chez vous : la distance du canapé, la lumière de la pièce et ce que vous regardez. Le prix, lui, se compare en Belgique d’une enseigne à l’autre, référence par référence.',
    sections: [
      { h2: 'Quelle taille pour la distance de votre canapé ?', p: ['Mesurez la distance entre vos yeux, assis dans le canapé, et l’endroit où sera l’écran. Le calculateur de l’accueil donne la fourchette de tailles qui remplit bien votre champ de vision sans vous faire tourner la tête.', 'À 2,5 m, cela donne de 61 à 82 pouces : une 65 pouces ou une 75 pouces. À 2 m, de 48 à 66 pouces.'] },
      { h2: 'Votre pièce est-elle lumineuse ?', p: ['Dans une pièce baignée de soleil, une TV très lumineuse garde une image lisible : c’est le point fort des Mini-LED et de nombreux QLED.', 'Pour regarder surtout le soir, lumière tamisée, l’OLED donne les noirs les plus profonds.'] },
      { h2: 'Quel budget pour une bonne TV ?', p: ['Dans la liste du site, les prix du jour vont de quelques centaines d’euros pour une 43 pouces à plusieurs milliers pour une 85 pouces OLED. Le filtre « Budget » des listes montre ce qu’on trouve sous 1 000, 1 500 ou 2 500 €.', 'Pour un même modèle, le prix varie d’une enseigne à l’autre : chaque carte donne le meilleur prix du jour et la date du relevé.'] },
      { h2: 'Où acheter sa TV en Belgique ?', p: ['Le site compare les prix de Coolblue et de Vanden Borre, deux enseignes qui livrent partout en Belgique, et propose un lien vers Amazon.be pour vérifier son prix.', 'Comparez toujours la même référence : deux codes proches (par exemple une lettre ou un chiffre de différence) peuvent désigner deux modèles différents.'] },
    ],
  },
  // Blog à thèmes (mission du propriétaire du 15/12/2026, comme meilleur-videoprojecteur.fr) : /guides et /guides/<thème>.
  // Les pages de niches/tv-be/pages gardent leur adresse à la racine ; leur frontmatter `theme` les range ici.
  guides: {
    titre: 'Guides TV : quelle télé choisir et comment l’installer ?',
    description: 'Quelle taille selon la distance, QLED ou OLED, quel modèle entre deux : les guides de Quelle TV choisir, avec les prix du jour en Belgique.',
    intro: 'Taille selon le recul, technologie selon la lumière de la pièce, duel entre deux modèles : chaque guide répond à une question, avec les données des enseignes belges.',
    themes: [
      {
        slug: 'choisir',
        nom: 'Choisir',
        titre: 'Quelle TV choisir ? Les guides pour décider',
        description: 'Taille, technologie, budget : les guides pour choisir une TV en Belgique, avec les prix du jour chez Coolblue et Vanden Borre.',
        intro: [
          'Taille selon le recul, OLED ou Mini-LED selon la lumière de la pièce : chaque guide tranche une seule question.',
          'Pour voir tous les modèles rangés par prix du jour, la bonne page reste la liste des TV : chaque modèle y est vendu chez Coolblue et chez Vanden Borre.',
        ],
      },
      {
        slug: 'comparer',
        nom: 'Comparer',
        titre: 'Comparatifs TV : laquelle prendre entre deux modèles ?',
        description: 'LG C6 ou Samsung S95H, QLED ou OLED : deux TV côte à côte, même taille, données des enseignes et prix du jour en Belgique.',
        intro: [
          'Chaque comparatif oppose deux TV de même taille, ou deux technologies, avec les données publiées par Coolblue et Vanden Borre.',
          'Le prix affiché est celui du dernier relevé, avec sa date.',
        ],
      },
      {
        slug: 'usages',
        nom: 'Usages',
        titre: 'TV pour jouer, le sport ou la chambre : laquelle ?',
        description: 'Jouer sur PS5, regarder le foot, équiper une chambre : ce que chaque usage demande à une TV, et les modèles vendus en Belgique qui conviennent.',
        intro: [
          'Une console demande une prise HDMI 2.1 et 120 Hz ; un match en plein après-midi demande de la luminosité.',
          'Ces guides partent de l’usage et renvoient vers la liste des TV qui y répond.',
        ],
      },
      {
        slug: 'installer',
        nom: 'Installer',
        titre: 'Comment installer sa TV : distance, mur et barre de son ?',
        description: 'Distance du canapé, support mural, barre de son : les guides pour installer une TV chez vous, avec les mesures à prendre.',
        intro: [
          'Une TV bien choisie déçoit si elle est trop loin du canapé ou trop haut sur le mur.',
          'Ces guides donnent les mesures à prendre avant de percer ou d’acheter un support.',
        ],
      },
      {
        slug: 'prix',
        nom: 'Prix',
        titre: 'Prix d’une TV en Belgique : combien prévoir ?',
        description: 'Combien coûte une TV en Belgique selon la taille et la technologie, quand l’acheter : les guides budget, prix relevés chez Coolblue et Vanden Borre.',
        intro: [
          'Le prix d’une TV dépend d’abord de sa taille et de sa technologie.',
          'Pour les modèles à moins de 800, 1 000 ou 1 500 €, la bonne page reste la liste par budget, triée au prix du jour.',
        ],
      },
    ],
  },
  marques: [
    { id: 'samsung', nom: 'Samsung', intro: 'Samsung vend en Belgique des TV QLED, Neo QLED (Mini-LED) et OLED, dont la gamme The Frame. Voici ses modèles vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
    { id: 'lg', nom: 'LG', intro: 'LG vend des TV OLED (séries B, C et G) et des LCD QNED. Voici ses modèles vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
    { id: 'sony', nom: 'Sony', intro: 'Sony vend ses TV sous le nom Bravia, en OLED et en Mini-LED. Voici ses modèles vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
    { id: 'philips', nom: 'Philips', intro: 'Les TV Philips ont un éclairage Ambilight sur les côtés de l’écran sur de nombreux modèles. Voici ceux vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
    { id: 'hisense', nom: 'Hisense', intro: 'Hisense vend des TV QLED et Mini-LED, souvent dans de très grandes tailles. Voici ses modèles vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
    { id: 'tcl', nom: 'TCL', intro: 'TCL vend des TV QLED et Mini-LED. Voici ses modèles vendus à la fois chez Coolblue et chez Vanden Borre, au prix du jour.' },
  ],
  prefixeMarque: '/tv-',
  indexMarques: {
    slug: 'marques-tv',
    titre: 'Quelle marque de TV choisir ? 6 marques et leurs prix',
    description: 'Samsung, LG, Sony, Philips, Hisense, TCL : quelle marque de TV choisir, avec leurs modèles vendus chez Coolblue et Vanden Borre et le meilleur prix du jour.',
    intro: 'Chaque page marque liste les modèles vendus à la fois chez Coolblue et chez Vanden Borre, rangés par prix du jour.',
  },
  autres: { slug: 'autres-tv', titre: 'Autres TV', description: 'Les autres TV vendues en Belgique.', intro: 'Les autres TV vendues en Belgique.' },
  noteMethode: 'Pas de note sur 10 pour l’instant : les listes sont rangées par prix du jour. Aucune TV n’a été essayée par le site.',
  profil,
}

/** Textes de la langue de la construction : quelle-tv-choisir.be (fr) ou welke-tv-kiezen.be (nl, niches/tv-be/gabarit-c-nl.ts). */
export const gabaritC: SiteC = langueActive() === 'nl' ? gabaritNl : gabaritFr
