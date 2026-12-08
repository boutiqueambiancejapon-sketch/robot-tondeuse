/**
 * Quel Matelas : textes et règles du gabarit C (site de référence meilleur-videoprojecteur.fr, mêmes types de pages).
 * Aucun essai : chaque chiffre vient d'une fiche marchand datée (catalogue.json, relevé du 08/12/2026) ou d'une source
 * officielle citée (sécurité du couchage de bébé : HAS 2020, Santé publique France 2024-2025, décret 95-949).
 * Ce qui change par rapport au site de référence (filtres, échelle de fermeté, simulateur, mascotte) est dans profil.tsx.
 */
import type { SiteC } from '@/lib/gc/types'
import { profil } from './profil'

const MATELAS = { champ: 'famille', egal: 'matelas', texte: 'matelas seulement' }
const ADULTE = { champ: 'public', egal: 'adulte', texte: 'adulte' }

export const gabaritC: SiteC = {
  logo: ['Quel ', 'matelas'],
  nav: [
    { href: '/meilleur-matelas', label: 'Matelas adulte' },
    { href: '/matelas-bebe', label: 'Bébé' },
    { href: '/matelas-enfant', label: 'Enfant' },
    { href: '/lit-enfant', label: 'Lits enfant' },
    { href: '/sommier', label: 'Sommiers' },
    { href: '/choisir-matelas', label: 'Bien choisir' },
  ],
  pied: {
    liens: [
      { href: '/meilleur-matelas', label: 'Tous les matelas' },
      { href: '/matelas-160x200', label: 'Matelas 160x200' },
      { href: '/sommier', label: 'Sommiers' },
      { href: '/choisir-matelas', label: 'Bien choisir' },
      { href: '/marques-matelas', label: 'Marques' },
      { href: '/mentions-legales', label: 'Mentions légales' },
    ],
    texte: 'Les boutons « Voir chez Tediber », « Voir chez lematelas.fr », « Voir chez Doolit » et « Voir chez Mon Lit Cabane » mènent aux sites des marchands. Le site n’a aucun lien partenaire avec eux pour l’instant : il ne touche rien sur vos achats, et cela ne change ni les notes ni l’ordre.',
  },
  accueil: {
    title: 'Quel matelas choisir ?',
    titreFixe: 'Quel matelas choisir ? Le simulateur de fermeté selon le poids',
    description: 'Quel matelas choisir selon votre poids et votre position ? Simulateur de fermeté, échelle commune de 1 à 10 et matelas comparés avec leurs nuits d’essai.',
    titre: 'Quel matelas pour votre dos ?',
    texte: 'Entrez votre poids et votre position : le schéma montre votre colonne sur un matelas mou ou ferme, et la zone de fermeté qui la garde droite. Chaque marque dit « ferme » à sa façon : ici, tous les matelas sont placés sur la même échelle de 1 à 10.',
    classementTitre: 'Les matelas adulte les mieux notés, au prix du jour',
  },
  gammes: [
    ['tediber-matelas-hybride', 'tediber-matelas-hybride-premium', 'tediber-matelas-hybride-infinite'],
    ['lm-simmons-sw1', 'lm-simmons-sw2'],
    ['doolit-mae', 'doolit-dual'],
  ],
  produit: ['matelas', 'matelas'],
  classement: {
    slug: 'meilleur-matelas',
    titre: 'Quel est le meilleur matelas ?',
    description: 'Comparatif des meilleurs matelas adulte : fermeté sur une échelle commune, nuits d’essai, retour gratuit, garantie et prix du jour chez le marchand.',
    intro: 'Note sur 10 de l’achat sans essayer en magasin : nuits d’essai, retour gratuit, garantie, labels, densités publiées et fabrication en France. Elle ne juge pas le confort, qu’aucune fiche ne mesure. Le confort se lit sur l’échelle de fermeté.',
    regles: [MATELAS, ADULTE],
    sections: [
      { h2: 'Pourquoi le site ne note-t-il pas le confort ?', p: ['Le confort d’un matelas dépend du dormeur : son poids, sa position, ses épaules. Aucune fiche de marque ne publie une mesure de fermeté comparable d’une marque à l’autre, et le site n’essaie pas les matelas.', 'La note dit donc ce qu’on risque à acheter à distance. Un essai de 100 nuits avec retour gratuit et une garantie de 10 ans valent plus qu’un mot « ferme » sur une fiche. Le confort, lui, se lit sur l’échelle commune et dans le simulateur.'] },
      { h2: 'Ressorts ensachés, mousse ou latex ?', p: ['Les ressorts ensachés laissent passer l’air et suivent le corps zone par zone : Simmons SW1 et SW2, Epeda Dormeur, Merinos Sweety, et les hybrides Tediber qui les couvrent de mousses.', 'La mousse seule coûte moins cher à taille égale : le Someo Aurore 300 annonce 17 cm de mousse pour 299 € en 140 × 190 au relevé du 8 décembre 2026. Le latex (Dunlopillo Lavande) est plus lourd et plus dense ; sa fiche ne publie pas sa densité.'] },
      { h2: 'Quelle épaisseur de matelas pour un adulte ?', p: ['Les matelas adulte du site vont de 17 cm (Someo Aurore 300) à 31 cm (Tediber Hybride Infinite). L’épaisseur suit le nombre de couches, pas la fermeté : le Simmons SW2, l’un des plus fermes, fait 24 cm.', 'Vérifiez la hauteur du lit avant d’acheter un matelas épais : avec un sommier de 36 cm, un matelas de 31 cm met le couchage à 67 cm du sol.'] },
    ],
    faq: [
      { q: 'Combien de nuits d’essai pour un matelas ?', r: 'Tediber et lematelas.fr annoncent 100 nuits, Doolit 60. Lisez la ligne qui suit : chez lematelas.fr, les 100 nuits donnent droit à un échange du matelas, pas à un remboursement ; le remboursement se demande sous 30 jours et le retour est à la charge du client.' },
      { q: 'Un matelas ferme est-il meilleur pour le dos ?', r: 'Pas forcément. Trop ferme, il repousse l’épaule et la hanche d’un dormeur sur le côté et la colonne se tord. Trop mou, le bassin plonge. La bonne fermeté dépend du poids et de la position : le simulateur de l’accueil donne la zone qui garde la colonne droite.' },
    ],
  },
  usages: [
    {
      slug: 'matelas-bebe',
      court: 'Matelas bébé',
      sujet: 'bébé',
      tuile: 'Ferme, à la taille du lit',
      ancre: 'public=bebe',
      titre: 'Quel matelas bébé choisir ? Ferme et à la taille du lit',
      description: 'Matelas bébé comparés : fermeté, norme NF EN 16890, labels, épaisseur, nuits d’essai et prix du jour, avec les règles de couchage de la HAS.',
      intro: 'Un matelas bébé doit être ferme et faire exactement la taille du lit, sans rien d’autre dans le lit : c’est la règle de la Haute Autorité de santé et de Santé publique France. Les modèles de cette liste se vendent en 60 × 120 ou 70 × 140 cm.',
      regles: [MATELAS, { champ: 'public', egal: 'bebe', texte: 'matelas de lit bébé, en 60 × 120 ou 70 × 140' }],
      sections: [
        { h2: 'Que dit la HAS sur le couchage de bébé ?', p: ['La fiche de la Haute Autorité de santé (validée le 5 février 2020) demande de coucher bébé sur le dos, dans un lit à barreaux, sur un matelas ferme, dans une turbulette adaptée, sans oreiller, couette, couverture ni tour de lit, dans une chambre à 18-20 °C.', 'Santé publique France ajoute, sur Santé.fr (5 décembre 2024) : « on choisit un matelas ferme, adapté aux dimensions du lit et on fixe bien le drap housse dessus ». Pour le lit parapluie : « on n’ajoute pas de matelas ».'] },
        { h2: 'Quelle norme pour un matelas bébé ?', p: ['La norme NF EN 16890 encadre les matelas de lit d’enfant, dont un essai de fermeté. Elle n’est pas obligatoire en droit français : les matelas sont hors du décret sur les articles de puériculture.', 'Parmi les matelas de la liste, le Tediber Tedi et le Doolit Tiny citent la NF EN 16890 sur leur fiche. Les autres ne la citent pas : ça ne veut pas dire qu’ils échouent à l’essai, seulement que la marque ne l’écrit pas.'] },
        { h2: 'Quel écart entre le matelas et le lit ?', p: ['Aucune source officielle française ne donne de chiffre. Le Bureau suisse de prévention des accidents demande 3 cm au plus entre le matelas et chaque côté du lit (fiche d’août 2016), et Santé Canada donne le même repère.', 'Le plus sûr reste d’acheter le matelas à la taille exacte du lit, au centimètre : un 60 × 120 pour un lit 60 × 120.'] },
        { h2: 'Matelas bébé à 85 € ou à 170 € : quelle différence ?', p: ['Au relevé du 8 décembre 2026, le moins cher de la liste, L’Indispensable de lematelas.fr, coûtait 85 € en 60 × 120 pour 10 cm de mousse à 18 kg/m³. Le Tediber Tedi coûtait 169,90 € pour 13 cm et 29 kg/m³, avec trois labels cités (Oeko-Tex, CertiPUR, NF EN 16890).', 'La densité dit la tenue de la mousse dans le temps. Pour un deuxième enfant, une mousse plus dense garde mieux sa forme.'] },
      ],
      faq: [
        { q: 'Faut-il un matelas bébé ferme ou souple ?', r: 'Ferme. La HAS et Santé publique France le demandent pour réduire le risque de mort inattendue du nourrisson : un matelas souple peut se creuser autour du visage d’un bébé qui se retourne.' },
        { q: 'Peut-on réutiliser le matelas du grand frère ?', r: 'Aucune règle officielle ne l’interdit. Vérifiez qu’il est toujours ferme, sans creux, sec, et qu’il fait toujours la taille exacte du lit. Une mousse peu dense se creuse plus vite.' },
      ],
    },
    {
      slug: 'matelas-enfant',
      court: 'Matelas enfant',
      sujet: 'enfant',
      tuile: 'Dès 3 ans',
      ancre: 'public=enfant',
      titre: 'Quel matelas enfant choisir ?',
      description: 'Matelas enfant comparés : fermeté annoncée, épaisseur, densité, matelas évolutif ou à deux faces, nuits d’essai et prix du jour.',
      intro: 'Après le lit à barreaux, l’enfant passe le plus souvent à un lit de 90 × 190 ou à un lit évolutif. Aucune règle officielle ne fixe la fermeté d’un matelas d’enfant après 3 ans : les marques proposent des matelas fermes, à deux faces ou évolutifs.',
      regles: [MATELAS, { champ: 'public', egal: 'enfant', texte: 'enfant, à partir de 3 ans' }],
      sections: [
        { h2: 'Matelas à deux faces : à quoi ça sert ?', p: ['Doolit vend le Luny avec une face pour les enfants de moins de 30 kg (mousse à 28 kg/m³) et une face pour ceux de plus de 30 kg (35 kg/m³). Tediber vend son matelas enfant et ado avec une face ferme dès 3 ans et une face à découpes, plus moelleuse, à partir de 6 ans.', 'On retourne le matelas quand l’enfant grandit, sans en racheter un.'] },
        { h2: 'Un matelas évolutif, c’est quoi ?', p: ['Un matelas qui s’allonge avec le lit : le Someo Aurore 100 passe de 90 × 140 à 90 × 190 cm, pour un lit évolutif qui grandit avec l’enfant. Il coûtait 159 € au relevé du 8 décembre 2026.'] },
        { h2: 'Quelle épaisseur pour un matelas enfant ?', p: ['De 12 cm (lematelas.fr Tranquillité 2.0, Someo Aurore 100) à 18 cm (Doolit Luny). Dans un lit cabane ou un lit haut, regardez la hauteur de barrière : plus le matelas est épais, moins la barrière dépasse.'] },
      ],
      faq: [
        { q: 'À quel âge passer au lit enfant ?', r: 'Aucun repère officiel français ne fixe d’âge. Le Bureau suisse de prévention des accidents donne des repères de développement : sommier au plus bas quand l’enfant s’assoit seul, barreaux retirés quand il les franchit.' },
      ],
    },
    {
      slug: 'lit-enfant',
      court: 'Lits enfant',
      sujet: 'enfant',
      tuile: 'Bois, coffre, cabane',
      ancre: 'famille=lit',
      titre: 'Lit enfant : 92 lits, de la cabane au lit superposé',
      description: 'Lits enfant comparés : 92 lits cabane, superposés, mezzanines, lits coffre et en bois, de 190 à 690 €, avec la règle de hauteur et l’âge conseillé.',
      intro: 'Lit au ras du sol, lit coffre ou lit cabane : la hauteur de couchage décide de la sécurité. En France, un lit dont le couchage est à 60 cm du sol ou plus ne convient pas aux enfants de moins de 6 ans (décret 95-949, modifié en 1999).',
      regles: [{ champ: 'famille', egal: 'lit', texte: 'lit' }, { champ: 'public', egal: 'enfant', texte: 'enfant' }],
      sections: [
        { h2: 'Quelle règle pour un lit en hauteur ?', p: ['Le décret 95-949 sur les lits superposés et les lits hauts s’applique dès que le couchage le plus haut est à 600 mm du sol ou plus. Ce couchage « ne convient pas à des enfants de moins de six ans » et le lit doit porter la mention « conforme aux exigences de sécurité ».', 'Les lits superposés et mezzanines de la liste (Mon Lit Cabane) entrent dans ce cadre : leur fiche donne la hauteur du couchage du haut, à lire avant de choisir pour un enfant de moins de 6 ans. Les lits Tediber et lematelas.fr restent bas : 25 cm de hauteur totale pour le Kanso, sommier à 28 cm pour le lit en bois Tediber.'] },
        { h2: 'Lit cabane : dès quel âge ?', p: ['lematelas.fr écrit que son lit cabane LT2020 est déconseillé aux enfants de moins de 4 ans. Aucune alerte officielle française ne vise les lits cabanes en général.', 'Santé publique France demande d’éloigner les lits des cordons de rideaux et de stores. Une guirlande accrochée au toit d’une cabane reste un cordon à portée de main.'] },
        { h2: 'Le matelas est-il fourni ?', p: ['Non chez Tediber et lematelas.fr : il faut l’acheter à part, aux dimensions exactes du sommier. Chez Mon Lit Cabane, le nom du produit le dit quand un matelas est inclus (berceaux « avec matelas ») ; sinon, comptez-le en plus.', 'Un matelas trop petit laisse un vide où un pied ou une main se coince. Les lits Mon Lit Cabane se vendent dans des tailles peu courantes (70 × 160, 80 × 180, 90 × 160) : prenez le matelas dans la même taille, au centimètre.'] },
      ],
      faq: [
        { q: 'Faut-il des barrières sur un lit enfant bas ?', r: 'Aucune règle ne l’impose sous 60 cm de hauteur de couchage. Pour un enfant qui bouge beaucoup la nuit, une barrière évite la chute ; un lit au ras du sol limite la hauteur de chute.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « lit cabane », 60 500 recherches par mois (1re tête enfant).
      slug: 'lit-cabane',
      court: 'Lit cabane',
      sujet: 'cabane',
      tuile: 'Au sol, tipi ou avec tiroir',
      ancre: 'type=cabane',
      titre: 'Lit cabane : 37 modèles de 220 à 519 €, au sol ou à tiroir',
      description: 'Lit cabane enfant : 37 modèles de Mon Lit Cabane et lematelas.fr, au sol, surélevés ou avec tiroir, prix par taille et âge conseillé.',
      intro: 'Un lit cabane coûte de 220 € à 519 € dans cette liste, au relevé du 8 décembre 2026. La plupart sont au ras du sol : l’enfant y monte seul et la chute est courte. Le prix de chaque carte est celui de la taille indiquée, souvent la plus petite.',
      regles: [{ champ: 'famille', egal: 'lit', texte: 'lit' }, { champ: 'type_lit', egal: 'cabane', texte: 'lit cabane ou tipi' }],
      sections: [
        { h2: 'Lit cabane au sol ou surélevé ?', p: ['Au sol, le sommier est posé presque par terre : c’est le lit dit « Montessori », que l’enfant quitte et rejoint seul. Mon Lit Cabane vend aussi ses cabanes en version « 20 cm » (sommier sur pieds) et « surélevée ».', 'Le décret 95-949 ne vise que les couchages à 60 cm du sol ou plus. Un lit cabane au sol ou à 20 cm n’y entre pas ; vérifiez la hauteur sur la fiche d’un modèle surélevé.'] },
        { h2: 'Quelle taille pour un lit cabane ?', p: ['Le 90 × 190 est la taille la plus vendue : 34 cabanes de la liste existent dans cette taille, de 240 € à 510 €. Pour un petit, Mon Lit Cabane vend aussi des 70 × 140 et 80 × 160, plus faciles à caser dans une petite chambre.', 'Un lit en 70 × 140 sert jusqu’à 5 ou 6 ans environ ; un 90 × 190 suit l’enfant jusqu’à l’adolescence.'] },
        { h2: 'Avec tiroir ou sans ?', p: ['Les versions « T » de Mon Lit Cabane (BT, DBT, DPT, LT) ajoutent un tiroir sous le lit : un couchage d’appoint pour un copain qui dort à la maison ou un rangement. Comptez environ 140 € de plus en 90 × 190 (370 € la DB Premium, 510 € la DBT Premium).'] },
      ],
      faq: [
        { q: 'Lit cabane : à partir de quel âge ?', r: 'Aucune règle officielle ne fixe d’âge pour un lit cabane au sol. lematelas.fr déconseille son LT2020 avant 4 ans. Pour un lit dont le couchage est à 60 cm du sol ou plus, le décret 95-949 l’interdit avant 6 ans.' },
        { q: 'Le matelas est-il fourni avec le lit cabane ?', r: 'Non sur les lits cabanes de la liste : il s’achète à part, à la taille exacte du sommier. La page Matelas enfant compare les matelas en 90 × 190.' },
      ],
    },
    {
      slug: 'lit-bebe',
      court: 'Lit bébé',
      sujet: 'bébé',
      tuile: 'À barreaux, évolutif, berceau',
      ancre: 'public=bebe',
      titre: 'Lit bébé : 21 lits et berceaux de 100 à 550 €',
      description: 'Lit bébé comparé : 21 lits à barreaux, lits évolutifs, berceaux et cododo de Tediber, lematelas.fr et Mon Lit Cabane, avec les règles de couchage de la HAS.',
      intro: 'Un lit bébé coûte de 165 € à 529 € dans cette liste, et un berceau de 100 € à 550 €, au relevé du 8 décembre 2026. Pour la nuit, la Haute Autorité de santé demande un lit à barreaux, un matelas ferme à sa taille exacte et rien d’autre dans le lit.',
      regles: [{ champ: 'famille', egal: 'lit', texte: 'lit' }, { champ: 'public', egal: 'bebe', texte: 'bébé' }],
      sections: [
        { h2: 'Que dit la HAS sur le lit de bébé ?', p: ['La fiche de la Haute Autorité de santé (validée le 5 février 2020) demande de coucher bébé sur le dos, dans un lit à barreaux, sur un matelas ferme, sans oreiller, couette, couverture ni tour de lit.', 'Santé publique France conseille de garder le lit dans la chambre des parents au moins les 6 premiers mois, mais dans son propre lit.'] },
        { h2: 'Lit 60x120 ou 70x140 ?', p: ['Le 60 × 120 prend moins de place ; le 70 × 140 sert plus longtemps, souvent jusqu’à 4 ans. Les lits évolutifs de Mon Lit Cabane (Nelly, Nadia, Stella) se vendent en 70 × 140, de 195 € à 300 €.', 'Le matelas s’achète à la taille exacte du lit : un 60 × 120 pour un lit 60 × 120. Aucun chiffre officiel français ne fixe l’écart toléré ; le Bureau suisse de prévention des accidents donne 3 cm au plus.'] },
        { h2: 'Quelle mention chercher sur la fiche ?', p: ['Le lit à barreaux doit porter la mention « conforme aux exigences de sécurité », imposée par le décret sur les articles de puériculture. La norme des lits d’enfant est l’EN 716 : Tediber la cite sur la fiche de son lit bébé.'] },
      ],
      faq: [
        { q: 'Faut-il un tour de lit ?', r: 'Non. La HAS le déconseille : il confine l’air autour de bébé et augmente le risque d’enfouissement et de coup de chaleur.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « lit superposé » et « lit mezzanine », intentions enfant.
      slug: 'lit-superpose',
      court: 'Lit superposé',
      sujet: 'superposé',
      tuile: 'Superposés et mezzanines',
      titre: 'Lit superposé enfant : 17 modèles, et dès quel âge ?',
      description: 'Lit superposé et lit mezzanine enfant : 17 modèles de 420 à 690 €, au sol ou à 20 cm, séparables, avec la règle des 6 ans du décret 95-949.',
      intro: 'Un lit superposé ou mezzanine coûte de 420 € à 690 € dans cette liste (Mon Lit Cabane), au relevé du 8 décembre 2026. En France, le couchage du haut ne convient pas aux enfants de moins de 6 ans dès qu’il est à 60 cm du sol ou plus (décret 95-949).',
      regles: [{ champ: 'famille', egal: 'lit', texte: 'lit' }, { champ: 'lit_haut', egal: 'oui', texte: 'superposé ou mezzanine' }],
      sections: [
        { h2: 'Lit superposé : dès quel âge en haut ?', p: ['Le décret 95-949, modifié en 1999, vise les lits superposés et les lits hauts à usage domestique. Le couchage le plus haut, s’il est à 600 mm du sol ou plus, « ne convient pas à des enfants de moins de six ans », et le lit doit le dire.', 'Le couchage du bas, lui, convient dès que l’enfant dort dans un lit simple.'] },
        { h2: 'Séparable ou non ?', p: ['Les WB et WBT de Mon Lit Cabane se séparent en deux lits simples : utile si les enfants changent de chambre un jour. Le WBT ajoute un tiroir, pour 690 € contre 510 € en 80 × 160.'] },
      ],
    },
    {
      slug: 'matelas-ferme',
      court: 'Matelas ferme',
      sujet: 'ferme',
      tuile: '7/10 et plus',
      ancre: 'fermete=f3',
      titre: 'Matelas ferme : 7 modèles placés à 7/10 et plus',
      description: 'Les matelas adulte annoncés fermes ou très fermes par leur marque, placés à 7/10 et plus sur l’échelle commune, avec essai, garantie et prix du jour.',
      intro: 'Entrent ici les matelas adulte que leur marque annonce fermes ou très fermes, placés à 7/10 ou plus sur l’échelle commune du site. D’après la règle du site, ils conviennent d’abord aux dormeurs sur le ventre ou le dos et aux personnes de plus de 90 kg.',
      regles: [MATELAS, ADULTE, { champ: 'fermete_echelle', min: 7, texte: '7/10 ou plus sur l’échelle de fermeté' }],
      sections: [
        { h2: 'Ferme ou très ferme : quelle différence ?', p: ['Sur l’échelle du site, « ferme » vaut 7/10 (comme un tapis de gym épais) et « très ferme » 8/10 (comme un banc rembourré). Seul le Simmons SW2 est annoncé très ferme dans cette liste.', 'Le mot vient de chaque marque : un « ferme » Simmons et un « ferme » Someo ne sont pas mesurés de la même façon. L’échelle les range à la même place parce qu’aucune mesure commune n’est publiée.'] },
        { h2: 'Pour qui un matelas ferme est-il un mauvais choix ?', p: ['Pour un dormeur sur le côté de moins de 70 kg : l’épaule et la hanche ne s’enfoncent pas, la taille reste en l’air et la colonne se tord. La zone conseillée par le simulateur va alors de 3 à 5 sur 10.'] },
      ],
    },
    {
      slug: 'matelas-dormeur-cote',
      court: 'Dormeur sur le côté',
      sujet: 'pour dormir sur le côté',
      tuile: 'Équilibré à mi-ferme',
      titre: 'Matelas pour dormir sur le côté : équilibré à mi-ferme',
      description: 'Les matelas adulte placés de 4 à 6 sur l’échelle de fermeté, la zone conseillée aux dormeurs sur le côté de 60 à 90 kg par le simulateur du site.',
      intro: 'Sur le côté, l’épaule et la hanche portent tout le poids : elles doivent s’enfoncer pour que la colonne reste droite. Pour un dormeur de 60 à 90 kg, la règle du site conseille 4 à 6 sur l’échelle de fermeté. Au-delà de 90 kg, la zone monte d’un cran.',
      regles: [MATELAS, ADULTE, { champ: 'fermete_echelle', min: 4, max: 6, texte: 'de 4 à 6 sur l’échelle de fermeté' }],
      sections: [
        { h2: 'Pourquoi si peu de matelas dans cette liste ?', p: ['La plupart des matelas adulte relevés le 8 décembre 2026 sont annoncés fermes. Les marques qui vendent un matelas à deux fermetés (Tediber Signature, Doolit Maé et Dual) ne sont pas placées sur l’échelle : leur fiche décrit deux faces, l’une ferme, l’autre plus souple.', 'Pour un dormeur sur le côté, ces matelas réversibles valent le coup d’œil : on dort sur la face souple et on retourne le matelas si elle ne convient pas.'] },
      ],
    },
    {
      // Mots-clés DataForSEO du 08/12/2026 : « matelas 140x190 » et ses variantes, 90 500 recherches par mois (1re tête hors marque).
      slug: 'matelas-140x190',
      court: 'Matelas 140 × 190',
      sujet: 'en 140 × 190',
      tuile: 'La taille la plus cherchée',
      ancre: 'taille=t_140x190',
      taille: '140x190',
      titre: 'Matelas 140x190 : 12 modèles de 299 à 3 369 €',
      description: 'Matelas 140x190 comparés : 12 modèles adulte placés sur une échelle de fermeté commune, avec épaisseur, essai, garantie et prix relevé en 140 × 190.',
      intro: 'Le 140 × 190 cm est la taille de matelas la plus cherchée en France, devant le 160 × 200. Les 12 matelas adulte de cette liste se vendent dans cette taille, et tous leurs prix ont été relevés en 140 × 190 le 8 décembre 2026 : ils se comparent donc entre eux.',
      regles: [MATELAS, ADULTE, { champ: 't_140x190', egal: 'oui', texte: 'vendu en 140 × 190' }],
      sections: [
        { h2: 'Combien coûte un matelas 140x190 ?', p: ['De 299 € à 3 369 € au relevé du 8 décembre 2026. Le Someo Aurore 300 (mousse, 17 cm) ouvre la liste à 299 €. Le Simmons SW1 (ressorts ensachés, ferme) coûte 599 € et le Tediber Hybride 742,90 €.', 'Au-dessus de 1 000 € : le Tediber Hybride Premium (1 149,90 €), le Simmons SW2 (1 407 €), le Tediber Hybride Infinite (1 649,90 €), le Tediber Signature (2 279,90 €) et le Tempur Pro SmartCool (3 369 €).'] },
        { h2: 'Un 140x190 suffit-il pour deux ?', p: ['Il laisse 70 cm de large à chaque dormeur, soit la largeur d’un lit d’enfant. Le 160 × 200 en laisse 80 et ajoute 10 cm de long, utile au-delà de 1,80 m.', 'Si vous gardez le lit et le sommier, la taille est imposée : mesurez le sommier, pas l’ancien matelas, qui a pu se tasser sur les bords.'] },
        { h2: 'Quelle fermeté choisir à deux ?', p: ['La fermeté se choisit pour le dormeur le plus lourd, puis on vérifie que l’autre reste dans sa zone sur le simulateur. Si vos zones ne se croisent pas, deux matelas 70 × 190 côte à côte, ou un matelas à deux faces, règlent le problème.', 'Le Doolit Dual et le Doolit Maé sont réversibles, avec une face plus ferme que l’autre. Le Tediber Signature annonce une face ferme et une face mi-ferme.'] },
      ],
      faq: [
        { q: 'Quelle est la différence entre 140x190 et 140x200 ?', r: '10 cm de long. Un matelas 140 × 200 ne rentre pas dans un lit 140 × 190 : il dépasse au pied ou bute contre le cadre. Tediber vend ses matelas dans les deux tailles.' },
        { q: 'Les prix de cette page valent-ils pour les autres tailles ?', r: 'Non. Chaque prix a été relevé en 140 × 190 sur le site du marchand. Une autre taille a un autre prix : le marchand l’affiche au clic.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « matelas 160x200 », 60 500 recherches par mois (2e tête de taille).
      slug: 'matelas-160x200',
      court: 'Matelas 160 × 200',
      sujet: 'en 160 × 200',
      tuile: '80 cm de large par dormeur',
      ancre: 'taille=t_160x200',
      taille: '160x200',
      titre: 'Matelas 160x200 : 12 modèles de 415 à 3 885 €',
      description: 'Matelas 160x200 : 12 modèles adulte avec leur prix relevé en 160 × 200, leur place sur l’échelle de fermeté commune, l’essai et la garantie.',
      intro: 'Un matelas 160 × 200 coûte de 415 € à 3 885 € chez nos quatre marchands, au relevé du 8 décembre 2026. Chaque prix de cette liste a été lu dans la taille 160 × 200 sur la fiche du marchand : un modèle sans prix dans cette taille n’y figure pas.',
      regles: [MATELAS, ADULTE, { champ: 't_160x200', egal: 'oui', texte: 'prix relevé en 160 × 200' }],
      sections: [
        { h2: 'Combien coûte un matelas 160x200 ?', p: ['Le Someo Aurore 300 (mousse, 17 cm) ouvre la liste à 415 €. Le Doolit Maé coûte 590 €, le Simmons SW1 676 € et le Tediber Hybride 829,90 €.', 'Au-dessus de 1 000 € : Tediber Hybride Premium (1 269,90 €), Simmons SW2 (1 643 €), Tediber Hybride Infinite (1 839,90 €), Tediber Signature (2 709,90 €) et Tempur Pro SmartCool (3 885 €).'] },
        { h2: 'Combien coûte le passage du 140x190 au 160x200 ?', p: ['Sur un même modèle, de 87 € à 516 € de plus au relevé du 8 décembre 2026 : 87 € pour le Tediber Hybride (742,90 € puis 829,90 €), 116 € pour le Someo Aurore 300, 236 € pour le Simmons SW2 et 516 € pour le Tempur Pro SmartCool.', 'Pensez au sommier : il change de taille lui aussi. Un sommier 160 × 200 coûte de 199 € à 1 390 € chez nos marchands.'] },
        { h2: 'Le 160x200 rentre-t-il dans ma chambre ?', p: ['Comptez 160 cm de lit plus 60 cm de passage de chaque côté pour se lever sans gêne, soit 2,80 m de large. Sur la longueur, 200 cm de lit plus 70 cm au pied pour circuler.', 'Le 160 × 200 laisse 80 cm de large à chacun, contre 70 en 140 × 190 : la différence se sent surtout quand l’un des deux bouge la nuit.'] },
      ],
      faq: [
        { q: 'Peut-on mettre un matelas 160x200 sur deux sommiers 80x200 ?', r: 'Oui, c’est le principe du « bibloc » : deux sommiers 80 × 200 côte à côte font un 160 × 200. Tediber vend son sommier tapissier 160 × 200 en bibloc. Le matelas, lui, reste d’une pièce.' },
        { q: 'Les prix de cette page valent-ils pour le 140x190 ?', r: 'Non. Chaque prix a été relevé en 160 × 200. La page Matelas 140x190 donne les prix dans cette taille.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « matelas 90x190 », 40 500 recherches par mois.
      slug: 'matelas-90x190',
      court: 'Matelas 90 × 190',
      sujet: 'en 90 × 190',
      tuile: 'Une place, adulte ou ado',
      ancre: 'taille=t_90x190',
      taille: '90x190',
      titre: 'Matelas 90x190 : 7 modèles adulte de 219 à 1 140 €',
      description: 'Matelas 90x190 pour adulte et ado : 7 modèles avec prix relevé en 90 × 190, fermeté sur une échelle commune, essai et garantie.',
      intro: 'Un matelas 90 × 190 coûte de 219 € à 1 139,90 € dans cette liste, au relevé du 8 décembre 2026. Ce sont des matelas adulte, tous lus en 90 × 190 sur la fiche du marchand. Pour un enfant, la page Matelas enfant donne des modèles plus fins et moins chers.',
      regles: [MATELAS, ADULTE, { champ: 't_90x190', egal: 'oui', texte: 'prix relevé en 90 × 190' }],
      sections: [
        { h2: 'Combien coûte un matelas 90x190 ?', p: ['Le Someo Aurore 300 coûte 219 €. Le Tediber Hybride (479,90 €), le Simmons SW1 (485 €) et le Merinos Sweety (494,67 €) se tiennent à moins de 15 € d’écart.', 'Plus haut : Tediber Hybride Premium (749,90 €), Simmons SW2 (1 132,50 €) et Tediber Hybride Infinite (1 139,90 €).'] },
        { h2: 'Un matelas adulte pour un ado ?', p: ['Oui dès que l’enfant a dépassé le poids que vise son matelas junior. Un ado de 60 kg qui dort sur le côté tombe dans la zone 4 à 6 du simulateur, comme un adulte léger.', 'Le Tediber Grand Tedi (259,90 € en 90 × 190) et le Doolit Luny (289 €) sont vendus pour l’enfant et l’ado : ils sont sur la page Matelas enfant.'] },
      ],
      faq: [
        { q: 'Quelle est la différence entre 90x190 et 90x200 ?', r: '10 cm de long. Au-delà de 1,80 m, le 90 × 200 évite d’avoir les pieds au bord. Un matelas 90 × 200 ne rentre pas dans un lit 90 × 190.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « matelas 140x200 », 18 100 recherches par mois.
      slug: 'matelas-140x200',
      court: 'Matelas 140 × 200',
      sujet: 'en 140 × 200',
      tuile: '10 cm de plus pour les grands',
      ancre: 'taille=t_140x200',
      taille: '140x200',
      titre: 'Matelas 140x200 : 7 modèles de 339 à 2 280 €',
      description: 'Matelas 140x200 : 7 modèles adulte avec prix relevé en 140 × 200, place sur l’échelle de fermeté commune, nuits d’essai et garantie.',
      intro: 'Un matelas 140 × 200 coûte de 339 € à 2 279,90 € dans cette liste, au relevé du 8 décembre 2026. Il a la largeur du 140 × 190 et 10 cm de long en plus, utiles au-delà de 1,80 m.',
      regles: [MATELAS, ADULTE, { champ: 't_140x200', egal: 'oui', texte: 'prix relevé en 140 × 200' }],
      sections: [
        { h2: 'Le 140x200 coûte-t-il plus cher que le 140x190 ?', p: ['Pas toujours. Chez Tediber, le prix est le même dans les deux tailles (742,90 € pour l’Hybride). Le Someo Aurore 300 passe de 299 € à 339 € et le Simmons SW2 de 1 407 € à 1 467 €.', 'Le Simmons SW1 garde son prix de 599 € dans les deux longueurs.'] },
      ],
      faq: [
        { q: 'Un matelas 140x200 va-t-il sur un sommier 140x190 ?', r: 'Non : il dépasse de 10 cm au pied, et le bord sans appui finit par se creuser. Matelas et sommier doivent avoir la même taille.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « matelas 180x200 », 18 100 recherches par mois.
      slug: 'matelas-180x200',
      court: 'Matelas 180 × 200',
      sujet: 'en 180 × 200',
      tuile: '90 cm chacun',
      ancre: 'taille=t_180x200',
      taille: '180x200',
      titre: 'Matelas 180x200 : 8 modèles de 719 à 4 297 €',
      description: 'Matelas 180x200 : 8 modèles adulte avec prix relevé en 180 × 200, fermeté sur une échelle commune, essai et garantie.',
      intro: 'Un matelas 180 × 200 coûte de 719 € à 4 297 € dans cette liste, au relevé du 8 décembre 2026. Il laisse 90 cm de large à chaque dormeur, la largeur d’un lit une place.',
      regles: [MATELAS, ADULTE, { champ: 't_180x200', egal: 'oui', texte: 'prix relevé en 180 × 200' }],
      sections: [
        { h2: 'Quels matelas 180x200 coûtent moins de 1 000 € ?', p: ['Deux au relevé du 8 décembre 2026 : le Simmons SW1 (719 €) et le Tediber Hybride (915,90 €). Le Doolit Dual suit à 1 090 €.'] },
        { h2: 'Un 180x200 ou deux 90x200 ?', p: ['Deux matelas 90 × 200 côte à côte permettent deux fermetés : utile si vos zones ne se croisent pas sur le simulateur. Le prix est proche : 2 × 479,90 € pour deux Tediber Hybride en 90 × 200, contre 915,90 € pour un 180 × 200.', 'Le défaut : la jonction au milieu se sent quand on dort ensemble au centre.'] },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « matelas ressorts ensachés », 3 600 recherches par mois.
      slug: 'matelas-ressorts-ensaches',
      court: 'Ressorts ensachés',
      sujet: 'à ressorts ensachés',
      tuile: 'Air et soutien zone par zone',
      ancre: 'techno=ressorts',
      taille: '140x190',
      titre: 'Matelas ressorts ensachés : 8 modèles de 599 à 2 280 €',
      description: 'Matelas à ressorts ensachés : 8 modèles adulte, du Simmons SW1 aux hybrides Tediber, avec fermeté sur une échelle commune et prix en 140 × 190.',
      intro: 'Un matelas à ressorts ensachés coûte de 599 € à 2 279,90 € en 140 × 190 dans cette liste, au relevé du 8 décembre 2026. Chaque ressort est cousu dans sa poche de tissu : il s’enfonce seul, sans tirer ses voisins.',
      regles: [MATELAS, ADULTE, { champ: 'ressorts', egal: 'oui', texte: 'ressorts ensachés' }],
      sections: [
        { h2: 'Ressorts ensachés ou mousse : quelle différence au lit ?', p: ['Les ressorts laissent l’air circuler dans le cœur du matelas : utile si vous avez chaud la nuit. Ils suivent le corps point par point, alors qu’une mousse épaisse répartit l’appui sur une plus grande surface.', 'À taille égale, la mousse coûte moins cher : le Someo Aurore 300, tout en mousse, est à 299 € en 140 × 190, contre 599 € pour le Simmons SW1, le moins cher des matelas à ressorts de la liste.'] },
        { h2: 'Hybride ou ressorts seuls ?', p: ['Un hybride pose plusieurs couches de mousse sur les ressorts. Les quatre Tediber de la liste sont des hybrides ; leur fiche publie l’épaisseur et la densité de chaque couche.', 'Le Simmons SW1 et l’Epeda Dormeur sont annoncés fermes ; le Merinos Sweety ajoute une couche de mémoire de forme.'] },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « sommier », 33 100 recherches par mois.
      slug: 'sommier',
      court: 'Sommiers',
      sujet: 'sommier',
      tuile: 'Lattes, tapissier ou boxspring',
      ancre: 'famille=sommier',
      titre: 'Sommier : 10 modèles de 189 à 1 390 €, lattes à électrique',
      description: 'Quel sommier choisir ? 10 sommiers de 2 marchands, du cadre à lattes au sommier électrique, avec hauteur, garantie, essai et prix relevés.',
      intro: 'Un sommier coûte de 189 € (cadre à lattes en kit) à 1 390 € (sommier électrique) chez lematelas.fr et Tediber, au relevé du 8 décembre 2026. Le prix de chaque carte est celui de la taille indiquée ; les pages 140x190 et 160x200 comparent tous les modèles dans une même taille.',
      regles: [{ champ: 'famille', egal: 'sommier', texte: 'sommier' }],
      sections: [
        { h2: 'Lattes, tapissier ou boxspring : quelle différence ?', p: ['Le cadre à lattes est un simple cadre posé dans un lit ou sur des pieds : c’est le moins cher (189 € en 140 × 190 pour le Someo à lattes métal). Le sommier tapissier est un cadre recouvert de tissu, posé sur pieds, sans lit autour.', 'Le boxspring est un sommier à ressorts : il ajoute de la hauteur et de la souplesse sous le matelas. Celui de Tediber coûte 700 € en 140 × 190.'] },
        { h2: 'Faut-il changer le sommier avec le matelas ?', p: ['Pas toujours, mais un sommier usé fait vieillir le matelas neuf : lattes cassées ou affaissées, creux au milieu, grincement. Posez une règle sur les lattes : si elle ne touche pas partout, le sommier ne porte plus.', 'Vérifiez aussi ce que demande la garantie du matelas : certaines marques exigent un support plat et en bon état.'] },
        { h2: 'Quelle garantie et quel essai pour un sommier ?', p: ['Tediber applique ses 100 nuits d’essai aux sommiers. Chez lematelas.fr, les 100 nuits ne valent que pour les matelas : un sommier a 30 jours pour changer d’avis, et le retour est à vos frais.', 'Les garanties relevées vont de 2 ans (cadre Someo à lattes métal) à 5 ans pour la plupart des tapissiers.'] },
      ],
      faq: [
        { q: 'Quelle hauteur de sommier choisir ?', r: 'Elle s’additionne à celle du matelas. Un sommier de 15 cm sur des pieds de 15 cm avec un matelas de 25 cm met le couchage à 55 cm, une hauteur courante. Le Bultex extra plat fait 9 cm, le Someo Lune 13 cm, le Simmons D35V et l’Epeda Nature 15 cm.' },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « sommier 140x190 », 40 500 recherches par mois.
      slug: 'sommier-140x190',
      court: 'Sommier 140 × 190',
      sujet: 'en 140 × 190',
      tuile: 'De 189 à 790 €',
      taille: '140x190',
      titre: 'Sommier 140x190 : 9 modèles de 189 à 790 €',
      description: 'Sommier 140x190 : 9 modèles à lattes, tapissiers, boxspring et en bois, avec le prix relevé en 140 × 190, la hauteur et la garantie.',
      intro: 'Un sommier 140 × 190 coûte de 189 € à 789,90 € chez lematelas.fr et Tediber, au relevé du 8 décembre 2026. Tous les prix de cette liste ont été lus dans la taille 140 × 190.',
      regles: [{ champ: 'famille', egal: 'sommier', texte: 'sommier' }, { champ: 't_140x190', egal: 'oui', texte: 'prix relevé en 140 × 190' }],
      sections: [
        { h2: 'Quel sommier 140x190 pour moins de 300 € ?', p: ['Trois au relevé du 8 décembre 2026 : le cadre Someo à lattes métal 5 zones (189 €, en kit, pieds inclus), le cadre à lattes Tediber (234,90 €) et le tapissier Someo Lune de 13 cm (259 €, coloris le moins cher).'] },
        { h2: 'Monobloc ou bibloc en 140x190 ?', p: ['En 140 × 190, un sommier d’une seule pièce (monobloc) suffit : il passe dans la plupart des escaliers. Le bibloc (deux sommiers 70 × 190) sert surtout aux escaliers étroits.', 'Tediber vend les deux pour son tapissier : 369,90 € en monobloc, 419,90 € en bibloc.'] },
      ],
    },
    {
      // DataForSEO 08/12/2026 : « sommier 160x200 », 40 500 recherches par mois.
      slug: 'sommier-160x200',
      court: 'Sommier 160 × 200',
      sujet: 'en 160 × 200',
      tuile: 'De 199 à 1 390 €',
      taille: '160x200',
      titre: 'Sommier 160x200 : 10 modèles de 199 à 1 390 €',
      description: 'Sommier 160x200 : 10 modèles à lattes, tapissiers, boxspring, en bois et électrique, avec le prix relevé en 160 × 200 et la garantie.',
      intro: 'Un sommier 160 × 200 coûte de 199 € à 1 390 € chez lematelas.fr et Tediber, au relevé du 8 décembre 2026. Tous les prix de cette liste ont été lus en 160 × 200.',
      regles: [{ champ: 'famille', egal: 'sommier', texte: 'sommier' }, { champ: 't_160x200', egal: 'oui', texte: 'prix relevé en 160 × 200' }],
      sections: [
        { h2: 'Un sommier 160x200 ou deux 80x200 ?', p: ['Deux sommiers 80 × 200 côte à côte (bibloc) passent mieux dans un escalier et se déplacent seuls. Ils servent aussi de base au sommier électrique, où chacun règle son côté.', 'Le sommier électrique Tediber coûte 1 390 € en 160 × 200 ; la fiche annonce une inclinaison de la tête et des pieds, et des matelas en mousse compatibles.'] },
        { h2: 'Combien coûte un sommier 160x200 de moins de 500 € ?', p: ['Cinq modèles au relevé du 8 décembre 2026 : Someo à lattes métal (199 €), cadre à lattes Tediber (259,90 €), Someo Lune (319 €), tapissier Tediber (449,90 €) et Simmons D35V avec pieds (469 €).'] },
      ],
    },
  ],
  budgets: {
    un: 'matelas',
    des: 'matelas',
    slug: 'matelas',
    regles: [MATELAS, ADULTE],
    atouts: [
      { champ: 'essai_nuits', titre: 'le plus long essai chez soi', unite: 'nuits' },
      { champ: 'garantie_ans', titre: 'la plus longue garantie', unite: 'ans' },
    ],
    texteAmazon: 'Ils n’ont pas de note : le site n’a pas encore lu leur fiche.',
  },
  reculs: [],
  guide: {
    slug: 'choisir-matelas',
    titre: 'Choisir un matelas : 5 questions à se poser chez soi',
    description: 'Poids, position, matelas actuel, essai et taille : les 5 questions à se poser avant d’acheter un matelas en ligne, avec l’échelle de fermeté commune.',
    intro: 'On ne peut pas s’allonger sur un matelas vendu en ligne. On peut, en revanche, savoir dans quel sens changer : plus ferme ou plus souple que le matelas actuel, selon son poids et sa position. Puis compter sur l’essai à domicile.',
    sections: [
      { h2: 'Votre matelas actuel est-il trop mou ou trop ferme ?', p: ['Allongé sur le dos, glissez la main à plat sous le creux des reins. Si elle passe sans forcer avec de la place autour, le matelas ne porte pas le bas du dos : il est trop ferme pour vous. Si elle ne passe pas du tout, le bassin s’enfonce : il est trop mou.', 'Sur le côté, demandez à quelqu’un de regarder votre dos : la colonne doit former une ligne droite de la nuque au bassin. Si elle descend vers la taille, le matelas est trop mou ; si elle remonte, trop ferme.'] },
      { h2: 'Votre matelas est-il affaissé ?', p: ['Posez un manche à balai ou une règle en travers du matelas, à hauteur des hanches. Un creux de plus de 2 à 3 cm sous la règle montre un matelas affaissé : en changer règle souvent plus de choses qu’une nouvelle fermeté.', 'Ce repère est une règle du site, pas une norme : un creux qui se voit et qui se sent au réveil compte plus que le chiffre.'] },
      { h2: 'Quelle fermeté selon votre poids et votre position ?', p: ['La règle du site part de la position : 4 à 6 sur 10 sur le côté, 5 à 7 sur le dos, 6 à 8 sur le ventre. Elle descend d’un cran sous 60 kg, monte d’un cran de 90 à 110 kg et de deux au-delà.', 'À deux, on cherche la zone commune ; si elle n’existe pas, deux matelas de 80 ou 90 cm côte à côte ou un matelas à deux fermetés règlent la question.'] },
      { h2: 'Combien de nuits d’essai faut-il ?', p: ['Le corps met plusieurs semaines à s’habituer à un nouveau matelas : Tediber conseille d’essayer 30 nuits avant de le renvoyer. Tediber et lematelas.fr annoncent 100 nuits, Doolit 60.', 'Lisez ce que couvre l’essai : retour remboursé et gratuit chez Tediber, échange seulement chez lematelas.fr, gratuité du retour non écrite chez Doolit.'] },
      { h2: 'Quelle taille de matelas pour deux ?', p: ['140 × 190 cm laisse 70 cm de large à chaque dormeur, soit la largeur d’un lit d’enfant. 160 × 200 en laisse 80 et ajoute 10 cm de long, utile au-delà de 1,80 m.', 'Mesurez le sommier, pas l’ancien matelas : un matelas affaissé s’élargit.'] },
      { h2: 'La densité dit-elle si un matelas est ferme ?', p: ['Non. La densité (en kg/m³) dit combien de matière contient la mousse, donc sa tenue dans le temps. Une mousse dense peut être moelleuse, comme une mousse à mémoire de forme à 50 kg/m³.', 'C’est pour cette raison que l’échelle du site place les matelas d’après le mot ou l’indice de fermeté de la marque, et jamais d’après la densité.'] },
    ],
  },
  guides: {
    titre: 'Guides pour choisir son matelas et son lit',
    description: 'Échelle de fermeté, tests à faire sur son matelas actuel, essais et retours par marque, sécurité du couchage de bébé : les guides de Quel Matelas, sources à l’appui.',
    intro: 'Quelle fermeté selon son poids, comment savoir si son matelas est trop mou, ce que couvrent vraiment 100 nuits d’essai, comment coucher bébé en sécurité : réponses chiffrées et sourcées.',
    themes: [
      { slug: 'fermete', nom: 'Fermeté', titre: 'Fermeté du matelas : comprendre et choisir', description: 'L’échelle de fermeté commune, les tests à faire chez soi et la fermeté selon le poids et la position.', intro: ['Chaque marque dit « ferme » à sa façon. Ces guides donnent une échelle commune et des tests simples pour savoir dans quel sens changer.'] },
      { slug: 'acheter', nom: 'Acheter en ligne', titre: 'Acheter un matelas en ligne sans se tromper', description: 'Nuits d’essai, retours, garanties et reprise de l’ancien matelas, marchand par marchand.', intro: ['Acheter sans essayer en magasin, c’est compter sur l’essai à domicile. Ces guides comparent ce que chaque marchand promet vraiment.'] },
      { slug: 'bebe-enfant', nom: 'Bébé et enfant', titre: 'Matelas et lit de bébé et d’enfant', description: 'Couchage de bébé selon la HAS, normes des lits et matelas, lits cabanes et lits hauts.', intro: ['Pour bébé et l’enfant, les règles viennent des autorités de santé et de la réglementation : elles sont citées avec leur source et leur date.'] },
    ],
  },
  marques: [
    { id: 'tediber', nom: 'Tediber', intro: 'Tediber vend en ligne ses propres matelas (hybrides ressorts ensachés et mousses, de 25 à 31 cm), des matelas bébé et enfant et des lits en bois. Ses fiches publient la densité de chaque couche, et la marque annonce 100 nuits d’essai avec retour gratuit.' },
    { id: 'doolit', nom: 'Doolit', intro: 'Doolit vend des matelas bébé (Tiny), enfant (Luny) et adulte (Maé, Dual), souvent à deux faces de fermetés différentes. La marque annonce 60 nuits d’essai et ne vend pas de lits.' },
    { id: 'lematelas', nom: 'lematelas.fr', intro: 'lematelas.fr est un revendeur multimarque (Simmons, Epeda, Bultex, Someo, Tempur…) qui vend aussi des matelas et lits à son nom. Ses 100 nuits donnent droit à un échange, pas à un remboursement.' },
    { id: 'simmons', nom: 'Simmons', intro: 'Simmons fabrique en France des matelas à ressorts ensachés, dont les SW1 (ferme) et SW2 (très ferme) vendus par lematelas.fr.' },
    { id: 'someo', nom: 'Someo', intro: 'Someo fabrique en France des matelas en mousse, dont l’Aurore 300 pour adulte et l’Aurore 100 évolutif pour enfant, vendus par lematelas.fr.' },
  ],
  prefixeMarque: '/matelas-',
  indexMarques: {
    slug: 'marques-matelas',
    titre: 'Quelle marque de matelas choisir ? Marques et marchands',
    description: 'Tediber, Doolit, lematelas.fr, Simmons, Someo : quelle marque de matelas choisir, avec les nuits d’essai, les retours et la garantie de chaque marchand.',
    intro: 'Une marque qui vend en ligne promet un essai à domicile ; un revendeur multimarque propose plus de choix, avec d’autres conditions de retour. Les pages marque rangent leurs matelas par la même note sur 10.',
  },
  autres: {
    slug: 'matelas-amazon',
    titre: 'Autres matelas',
    description: 'Les autres matelas vendus en ligne, sans note.',
    intro: 'Les autres matelas vendus en ligne, sans note.',
  },
  noteMethode: 'Note sur 10 de l’achat à distance, tirée des fiches des marchands. Aucun matelas n’a été essayé par le site.',
  profil,
}
