/**
 * Quel Robot Aspirateur : textes, images et règles du gabarit A (identité validée par le propriétaire le 29/11/2026,
 * direction A « plan de la maison », mascotte Zou). Rédaction courte : la Rédaction allonge ensuite les guides.
 * Aucun essai : chaque chiffre vient d'une fiche officielle datée (catalogue.json) ou du relevé Amazon (amazon.json).
 */
import type { SiteA } from '@/lib/ga/types'

const img = (nom: string, alt: string) => ({ src: `/images/aspirateur/${nom}.webp`, alt, largeur: 1200, hauteur: 800 })

export const gabaritA: SiteA = {
  mascotte: { nom: 'Zou', image: { src: '/images/aspirateur/zou.webp', alt: '', largeur: 40, hauteur: 31 } },
  logo: ['Quel Robot', 'Aspirateur'],
  nav: [
    { href: '/robot-aspirateur-laveur', label: 'Robots laveurs' },
    { href: '/robots-aspirateurs', label: 'Par logement' },
    { href: '/meilleur-robot-aspirateur', label: 'Classement' },
    { href: '/marques-robot-aspirateur', label: 'Marques' },
    { href: '/choisir-robot-aspirateur', label: 'Bien choisir' },
  ],
  pied: {
    liens: [
      { href: '/meilleur-robot-aspirateur', label: 'Classement' },
      { href: '/robots-aspirateurs', label: 'Par logement' },
      { href: '/marques-robot-aspirateur', label: 'Marques' },
      { href: '/mentions-legales', label: 'Mentions légales' },
    ],
    texte: 'Liens Amazon partenaires : une commission peut nous être versée, sans surcoût pour vous. Aucune note ne dépend d’un partenaire.',
  },
  accueil: {
    title: 'Quel robot aspirateur laveur pour chez vous ?',
    description: 'Robots aspirateurs laveurs comparés sur les fiches des marques : hauteur, seuils, eau chaude, poils d’animaux. Note sur 10 et prix Amazon datés.',
    surtitre: 'robots laveurs · fiches officielles lues le 30/11',
    titre: 'Votre plan, vos sols, vos animaux :',
    accent: 'le bon robot',
    titreFin: 'en 3 questions.',
    texte: 'Zou, notre robot, lit les fiches des fabricants pour vous. Hauteur sous le canapé, seuils, poils de chien : on compare ce qui compte chez vous, prix Amazon datés.',
    plan: img('scene-plan', 'Plan d’un appartement en quatre pièces, le trajet du robot en pointillés orange'),
    situations: [
      { titre: 'Poils de chien ou de chat', detail: 'aspiration de 20 000 Pa ou plus', href: '/robots-aspirateurs/animaux', image: img('scene-chien', 'Zou aspire les poils d’un golden retriever sur un tapis') },
      { titre: 'Passer sous le canapé', detail: 'hauteur publiée · 9,5 cm au plus', href: '/robots-aspirateurs/extra-plats', image: img('scene-canape', 'Zou se glisse sous un canapé bas') },
      { titre: 'Laver le carrelage', detail: 'serpillière lavée à l’eau chaude', href: '/robots-aspirateurs/eau-chaude', image: img('scene-cuisine', 'Zou lave le carrelage de la cuisine, un chat le regarde') },
    ],
  },
  collection: {
    slug: 'robots-aspirateurs',
    titre: 'Robots aspirateurs laveurs : lesquels passent chez vous ?',
    description: 'Tous les robots aspirateurs laveurs du site, filtrés selon votre logement : surface, tapis, animaux, hauteur sous les meubles, seuils.',
    intro: 'Répondez aux questions : chaque carte dit si le robot convient, d’après les chiffres publiés par la marque. Une valeur non publiée donne « à vérifier », jamais « convient ».',
  },
  hub: {
    slug: 'robot-aspirateur-laveur',
    titre: 'Robot aspirateur laveur : rouleau ou patins, eau chaude, station',
    description: 'Les robots aspirateurs laveurs du site classés par type de serpillière, avec la température de lavage publiée par chaque marque.',
    intro: 'Un robot laveur aspire puis passe une serpillière humide. Deux familles se partagent le marché : le rouleau, lavé en continu pendant le passage, et les deux patins rotatifs, lavés à la station. La station fait la différence sur l’entretien : vidage du bac, lavage de la serpillière à l’eau chaude, séchage.',
    sections: [
      { h2: 'Rouleau ou patins rotatifs : lequel choisir ?', p: ['Le rouleau se rince pendant le nettoyage, ce qui limite les traces sur un grand carrelage. Les patins atteignent mieux les plinthes quand ils sortent du châssis (FlexiArm chez Roborock, extension chez Ecovacs et iRobot).', 'À éviter si vous avez des tapis épais partout : vérifiez d’abord de combien la serpillière se relève.'] },
      { h2: 'À quelle température la station lave-t-elle la serpillière ?', p: ['Les marques publient de 45 °C à 100 °C. Roborock annonce 100 °C sur la station RockDock du Saros 20, Ecovacs 75 °C sur les T80S et T50 Pro Omni Gen3, iRobot 75 °C sur le Roomba Plus 515.', 'Une eau à 75 °C et plus dissout mieux les graisses de cuisine ; sur un parquet sans taches grasses, l’écart compte moins que la hauteur ou les seuils.'] },
    ],
  },
  guide: {
    slug: 'choisir-robot-aspirateur',
    titre: 'Choisir un robot aspirateur laveur : 5 mesures à prendre',
    description: 'Hauteur sous les meubles, seuils, tapis, animaux, budget : les 5 mesures à prendre chez vous avant d’acheter un robot aspirateur laveur.',
    intro: 'Mesurez avant de comparer les fiches. Cinq chiffres de votre logement suffisent à écarter la moitié des modèles, et ils se prennent avec un mètre ruban.',
    sections: [
      { h2: 'Quelle hauteur faut-il sous le canapé ?', p: ['Mesurez l’espace libre sous le meuble le plus bas, puis comparez avec la hauteur publiée du robot. Le Saros 20 annonce 7,98 cm, les Ecovacs T50 Pro Omni Gen3 8,1 cm, le Roomba Plus 515 8,35 cm, les Ecovacs X12 9,8 cm.', 'Comptez 5 mm de marge : un robot qui frotte reste coincé.'] },
      { h2: 'Votre robot passera-t-il les seuils de porte ?', p: ['Mesurez le plus haut seuil entre deux pièces. Les robots courants franchissent 2 cm ; Ecovacs annonce 2,4 cm sur les T90 et X12, Roborock des seuils à deux marches de 8,8 cm sur le Saros 20.', 'Au-delà de 2 cm sans modèle adapté, le robot s’arrête à la porte et nettoie une pièce sur deux.'] },
      { h2: 'Des tapis épais : la serpillière se relève-t-elle assez ?', p: ['La serpillière doit se relever ou se détacher avant le tapis. Les marques publient de 9 mm à 15 mm de relevage ; Roborock détache les patins sur le Saros 20.', 'N’achetez pas un robot sans relevage publié si vos tapis font plus de 1 cm.'] },
      { h2: 'Chien ou chat : quelle aspiration viser ?', p: ['Sur ce site, la règle est 20 000 Pa ou plus annoncés pour un foyer avec animaux, avec une brosse anti-enchevêtrement citée sur la fiche. Les chiffres en Pa viennent des marques et ne se comparent bien qu’au sein d’une même marque.'] },
      { h2: 'Quel budget pour un robot laveur avec station ?', p: ['Les robots avec station de lavage commencent vers 250 € sur Amazon et dépassent 1 000 € en haut de gamme. Le classement des moins de 500 € liste ceux qui ont une note.', 'Prévoyez les consommables : sacs, serpillières, produit nettoyant, de 30 € à 90 € par lot chez les marques.'] },
    ],
  },
  classements: [
    { slug: 'meilleur-robot-aspirateur', titre: 'Meilleur robot aspirateur laveur : le classement', description: 'Les robots aspirateurs laveurs du site classés par note sur 10, calculée sur les fiches des marques. Prix Amazon datés.', intro: 'Note sur 10 tirée des fiches officielles : aspiration, autonomie, eau chaude, relevage de la serpillière, seuils, bruit et prix. Un critère non publié ne compte ni pour ni contre.' },
  ],
  // Hubs par budget générés par le moteur (lib/budgets.ts, 06/12/2026) : aucun texte propre à la niche, seulement le
  // produit et les chiffres comparés. Le palier de 500 € garde l'adresse de l'ancien classement.
  budgets: {
    un: 'robot aspirateur',
    des: 'robots aspirateurs',
    slug: 'robot-aspirateur',
    atouts: [
      { champ: 'aspiration_pa', titre: 'l’aspiration la plus forte', unite: 'Pa' },
      { champ: 'hauteur_mm', titre: 'la hauteur la plus basse', unite: 'mm', sens: 'moins' },
    ],
    paliers: [{ max: 500, slug: 'meilleur-robot-aspirateur-moins-500-euros' }],
  },
  logement: [
    { id: 'surface', label: 'Surface', reponses: [
      { id: 'petite', label: 'Moins de 60 m²' },
      { id: 'moyenne', label: '60 à 120 m²', champ: 'autonomie_min', min: 120, regle: 'autonomie de 120 min ou plus' },
      { id: 'grande', label: 'Plus de 120 m²', champ: 'autonomie_min', min: 180, regle: 'autonomie de 180 min ou plus' },
    ] },
    { id: 'sols', label: 'Sols', reponses: [
      { id: 'durs', label: 'Parquet ou carrelage' },
      { id: 'tapis', label: 'Tapis épais', champ: 'relevage_mm', min: 10, regle: 'serpillière relevée de 1 cm ou plus' },
    ] },
    { id: 'animaux', label: 'Animaux', reponses: [
      { id: 'aucun', label: 'Aucun' },
      { id: 'oui', label: 'Chien ou chat', champ: 'aspiration_pa', min: 20000, regle: 'aspiration de 20 000 Pa ou plus' },
    ] },
    { id: 'canape', label: 'Sous le canapé', reponses: [
      { id: 'libre', label: 'Pas de contrainte' },
      { id: 'dix', label: 'Moins de 10 cm', champ: 'hauteur_mm', max: 95, regle: 'robot de 9,5 cm au plus' },
      { id: 'neuf', label: 'Moins de 9 cm', champ: 'hauteur_mm', max: 85, regle: 'robot de 8,5 cm au plus' },
    ] },
    { id: 'seuils', label: 'Seuils de porte', reponses: [
      { id: 'aucun', label: 'Aucun' },
      { id: 'deux', label: 'Jusqu’à 2 cm', champ: 'franchissement_mm', min: 20, regle: 'seuil franchi de 2 cm ou plus' },
      { id: 'quatre', label: 'Jusqu’à 4 cm', champ: 'franchissement_mm', min: 40, regle: 'seuil franchi de 4 cm ou plus' },
    ] },
  ],
  prefixeMarque: '/robot-aspirateur-',
  marques: [
    { id: 'roborock', nom: 'Roborock', intro: 'Roborock vend trois familles sur Amazon : Saros (châssis qui se soulève sur les seuils), Qrevo (station de lavage à l’eau chaude) et Q10 (vidage automatique, petit prix).' },
    { id: 'dreame', nom: 'Dreame', intro: 'Dreame vend sur Amazon des robots à rouleau (Aqua) et à patins (L10s). Mova est une marque du même groupe, présentée à part.' },
    { id: 'ecovacs', nom: 'Ecovacs', intro: 'Ecovacs publie sur ses fiches françaises un tableau complet : seuil franchi, relevage de la serpillière, bruit, réservoirs. Les Deebot T et X se partagent entre patins et rouleau.' },
    { id: 'mova', nom: 'Mova', intro: 'Mova (groupe Dreame, « powered by dreame » sur Amazon) vend des robots à rouleau, S70 et Z60, et le Mobius 60.' },
    { id: 'irobot', nom: 'iRobot', intro: 'iRobot vend les Roomba Plus Combo (base AutoWash, lavage à l’eau chaude) et les Combo Essential, plus simples, sans lavage de serpillière.' },
    { id: 'eufy', nom: 'Eufy', intro: 'Eufy (groupe Anker) vend sur Amazon les Omni E25 et C20, avec station tout-en-un.' },
  ],
  duels: [
    { a: 'roborock-saros-20', b: 'narwal-flow-2' },
    { a: 'roborock-qrevo-curv-2', b: 'ecovacs-deebot-t90-omni' },
    { a: 'mova-s70-ultra-roller', b: 'ecovacs-deebot-x12' },
    { a: 'ecovacs-deebot-t80s-omni', b: 'ecovacs-deebot-t50-pro-omni-gen3' },
    { a: 'irobot-roomba-plus-675-combo', b: 'eufy-omni-e25' },
    { a: 'eufy-omni-c20', b: 'irobot-roomba-plus-515-combo' },
    { a: 'mova-z60-ultra-roller', b: 'mova-mobius-60' },
    { a: 'dreame-l10s-ultra-gen-2', b: 'roborock-q10-s5-plus' },
  ],
  noteMethode: 'Note sur 10 tirée des fiches officielles. Aucun robot n’a été essayé par le site.',
}
