/**
 * Rubrique « Abris et garages » de Quel Robot Tondeuse (mission du propriétaire du 06/12/2026, catégorie accessoires du
 * moteur). Demande Semrush du 06/12 : 1 038 requêtes, 39 150 recherches/mois (abri robot tondeuse 3 600, garage 2 400,
 * abri pour robot tondeuse 1 900, garage pour robot tondeuse 1 900, Husqvarna ≈ 2 100, bois ≈ 400).
 * Mesures des robots : mesures.json (fiches et notices officielles lues le 06/12/2026). Abris des marques : pages
 * officielles lues le 06/12/2026 (prix publics du jour).
 */
import type { RubriqueAccessoires } from '@/lib/accessoires/types'

const LU = '2026-12-06'

export const abris: RubriqueAccessoires = {
  id: 'abris',
  un: 'abri',
  des: 'abris',
  compat: { mode: 'dimensions', marge_cm: 5, margeHaut_cm: 3 },
  libelleCompat: 'Assez grand pour',
  surFiche: { titre: 'Abris compatibles', lien: 'Voir tous les abris et garages de robot tondeuse' },
  hub: {
    slug: 'abri-robot-tondeuse',
    requetes: ['abri robot tondeuse', 'abri pour robot tondeuse', 'abri pour tondeuse robot', 'abri tondeuse robot', 'abris robot tondeuse', 'abris pour robot tondeuse', 'abri robot tondeuse universel', 'abri robot tondeuse pas cher', 'abri robot tondeuse amazon', 'fabriquer abri robot tondeuse', 'abri robot tondeuse fait maison', 'plan abri robot tondeuse', 'cabane robot tondeuse', 'niche robot tondeuse', 'toit robot tondeuse', 'carport robot tondeuse'],
    titre: 'Abri robot tondeuse : lequel choisir pour votre modèle ?',
    seoTitle: 'Abri robot tondeuse : lequel pour votre modèle ?',
    description: 'Abri ou garage de robot tondeuse : les mesures publiées de 59 robots, les abris vendus sur Amazon qui leur conviennent, les abris des marques et leurs prix.',
    court: 'Abris de robot',
    intro: [
      'Choisissez un abri dont l’intérieur dépasse votre robot d’au moins 5 cm en longueur et en largeur, et de 3 cm en hauteur, station de charge comprise. Un Husqvarna Automower 305 mesure 57 × 43 × 25 cm ; un Segway Navimow X4, 85 × 61 × 35,1 cm : ils ne rentrent pas sous le même toit.',
      'Les mesures de chaque robot du tableau viennent de sa fiche ou de sa notice officielle, lues le 6 décembre 2026. Les abris viennent d’une recherche faite chaque semaine sur Amazon.fr ; leur photo et leur prix sont relus chaque nuit. Les cotes d’un abri sont celles du titre du vendeur, souvent prises à l’extérieur : gardez la marge.',
      'Un abri protège le robot du soleil, de la pluie et des feuilles pendant la saison de tonte. Il ne remplace pas l’hivernage : la plupart des marques demandent de rentrer le robot au sec et hors gel en hiver, batterie chargée.',
    ],
    retenir: [
      'Marge à garder : 5 cm en longueur et en largeur, 3 cm en hauteur.',
      'Les robots du site mesurent de 50,7 × 36,1 cm (Worx Landroid S250) à 93 × 55 cm (Automower 435X AWD NERA).',
      'Abris des marques au 6 décembre 2026 : de 119 € (Mammotion Mini Garage) à 699 € (Kress Mega garage).',
      'L’abri couvre la station : le robot doit entrer et sortir sans toucher les montants.',
      'Moins de 5 m² au sol : aucune démarche en mairie, hors secteur protégé (Code de l’urbanisme, art. R421-2).',
    ],
    sections: [
      {
        h2: 'Quelle taille d’abri pour quel robot ?',
        paragraphes: [
          'Partez des mesures du robot, pas de la surface de pelouse. Un Automower 310 Mark II (57 × 43 × 25 cm) et un Automower 450X NERA (75 × 54 × 28 cm) n’ont pas le même gabarit, alors qu’ils coûtent tous deux plus de 1 000 €. La station de charge ajoute de la longueur : le robot s’y engage par l’avant et la dépasse rarement de plus de quelques centimètres, mais sa plaque au sol doit tenir sous le toit.',
          'Le tableau plus bas donne, pour chaque robot mesuré, le nombre d’abris de la liste qui gardent la marge. Un abri sans mesure dans son titre n’y est compté pour aucun robot : lisez sa fiche avant de commander.',
        ],
      },
      {
        h2: 'Abri de la marque ou abri universel ?',
        paragraphes: [
          'L’abri de la marque est dessiné pour la station : il se clipse dessus ou s’y visse, et la liste des robots compatibles est publiée. Husqvarna vend l’Automower House en trois tailles : Small à 209 € (87 × 71 × 43 cm) pour les 305, 310 et 315 Mark II, Medium à 249 € (94 × 71 × 43 cm) et Large à 269 € (108 × 82 × 47 cm) pour le 435X AWD NERA. Segway vend quatre garages Navimow de 149 à 269 €, Mammotion trois garages de 119 à 199 €.',
          'L’abri universel coûte souvent moins cher et existe en bois, en métal ou en résine. Il se pose à côté de la station, et ses cotes ne disent pas toujours si elles sont prises dedans ou dehors. Honnêtement, pour un robot à plus de 2 000 €, l’écart de prix avec l’abri de la marque pèse peu face au risque d’un toit qui frotte sur les capteurs.',
        ],
      },
      {
        h2: 'Les abris des marques et leurs prix publics',
        paragraphes: ['Prix affichés sur la boutique de chaque marque le 6 décembre 2026, mesures quand la marque les publie.'],
        liste: [
          'Husqvarna Automower House Small, Medium et Large : 209, 249 et 269 € ; abri Aspire R4 : 164,99 € (73 × 50,3 × 33,2 cm).',
          'Segway Navimow Garage S, M, L et X : 149, 199, 249 et 269 € ; le X couvre la série X4.',
          'Mammotion Mini Garage, Garage pour la gamme LUBA et Garage standard : 119, 179 et 199 €.',
          'Kress Garage (129 €), Garage RTKⁿ et Garage EyePilot (249 €), Mega garage (699 €, 98 × 89,6 × 44,1 cm).',
          'Worx, abri pour Vision Cloud et Vision Cloud 4WD : 199 € (82 × 71 × 51 cm).',
          'Dreame, trois garages de 149 à 249 € ; MOVA, trois garages de 149 à 249 € ; Ecovacs, garage GOAT à 129,99 €.',
          'Gardena, abri pour smart SILENO : 209,99 € ; Stiga, abri de station : 247 € ; Stihl, toit de protection iMOW : 241 €.',
        ],
      },
      {
        h2: 'Où placer l’abri dans le jardin ?',
        paragraphes: [
          'Là où se trouve déjà la station, sur un sol plat et ferme. Un abri ne déplace pas la station : sur un robot à câble périphérique, la position de la station dépend du câble ; sur un robot RTK, de l’antenne et du ciel dégagé que demande la marque. Vérifiez dans la notice qu’un toit au-dessus de la station n’est pas déconseillé pour votre modèle.',
          'Laissez au moins la longueur du robot devant l’entrée, sans massif ni bordure, pour qu’il manœuvre. Sur pente, posez l’abri sur une dalle ou des pavés de niveau.',
        ],
      },
      {
        h2: 'Bois, métal ou résine : quel matériau ?',
        paragraphes: [
          'Le bois se fond dans un massif et se peint, mais demande une lasure tous les deux ou trois ans. Le métal laqué ne bouge pas et pèse peu ; un modèle léger doit être ancré au sol contre le vent. La résine ne demande aucun entretien et vieillit au soleil.',
          'Le garage fermé, avec porte, garde les feuilles dehors. Sa porte doit s’ouvrir seule au passage du robot ou rester ouverte pendant la tonte ; la page des garages détaille ce point.',
        ],
      },
      {
        h2: 'Pour qui un abri est-il un mauvais achat ?',
        paragraphes: [
          'Pour un robot rangé au garage chaque soir. Pour une station posée sous un auvent ou un débord de toit. Et pour un jardin très venté où un abri léger non ancré finit dans la haie : dans ce cas, prenez l’abri de la marque, vissé sur la station.',
        ],
      },
    ],
    liens: [
      { href: '/abri-garage-robot-tondeuse-faut-il-en-acheter-2026', label: 'Faut-il un abri pour son robot tondeuse ?' },
      { href: '/comment-hiverner-son-robot-tondeuse', label: 'Hiverner son robot tondeuse' },
      { href: '/meilleur-robot-tondeuse-2026', label: 'Le classement des robots tondeuses' },
    ],
    faq: [
      { q: 'Un abri est-il obligatoire pour un robot tondeuse ?', r: 'Non. Les robots du site sont conçus pour rester dehors pendant la saison. L’abri limite le soleil direct, la pluie sur la station et les feuilles dans les capteurs.' },
      { q: 'Faut-il une déclaration en mairie pour un abri de robot ?', r: 'Non sous 5 m² d’emprise au sol et 12 m de haut, d’après l’article R421-2 du Code de l’urbanisme. Un secteur protégé (abords d’un monument historique, site patrimonial) peut imposer une démarche : demandez à la mairie.' },
      { q: 'Quel abri pour un Husqvarna Automower 305 ?', r: 'Husqvarna le range dans l’Automower House Small (209 €, 87 × 71 × 43 cm). Le robot mesure 57 × 43 × 25 cm : un abri universel d’au moins 62 × 48 × 28 cm à l’intérieur convient aussi.' },
      { q: 'Quel garage pour un Segway Navimow X4 ?', r: 'Segway vend le Garage X à 269 € pour la série X4 (X420, X430, X450). Le robot mesure 85 × 61 × 35,1 cm, l’un des plus grands du site.' },
      { q: 'Peut-on laisser le robot dans son abri l’hiver ?', r: 'La plupart des notices demandent de le rentrer au sec et hors gel, batterie chargée. L’abri protège la station, qui peut rester dehors selon la marque.' },
      { q: 'Un abri fait maison convient-il ?', r: 'Oui, s’il garde la marge de 5 cm autour du robot et 3 cm au-dessus, laisse l’entrée libre et ne gêne ni le câble ni l’antenne. Prenez les mesures sur la fiche officielle de votre robot, reprises dans le tableau.' },
      { q: 'Le robot entre-t-il seul dans un garage fermé ?', r: 'Oui si la porte s’ouvre à son passage ou reste ouverte pendant la tonte. Certains garages ont une porte qui se lève quand le robot sort.' },
    ],
    sources: [
      { label: 'Husqvarna France, pages des abris Automower House et de l’abri Aspire R4', url: 'https://www.husqvarna.com/fr/', lu_le: LU },
      { label: 'Segway Navimow, Mammotion, Kress, Worx, Dreame, MOVA, Ecovacs, Gardena, Stiga et Stihl : pages officielles des garages', url: 'https://www.navimow.com/', lu_le: LU },
      { label: 'Fiches et notices officielles des robots (mesures du tableau)', url: 'https://www.husqvarna.com/fr/', lu_le: LU },
      { label: 'Code de l’urbanisme, article R421-2', url: 'https://www.legifrance.gouv.fr/', lu_le: LU },
    ],
  },
  sousPages: [
    {
      slug: 'garage-robot-tondeuse',
      requetes: ['garage robot tondeuse', 'garage pour robot tondeuse', 'garage pour tondeuse robot', 'garage tondeuse robot', 'garage robot tondeuse universel', 'fabriquer garage robot tondeuse', 'garage robot tondeuse fait maison', 'abri robot tondeuse avec porte automatique'],
      titre: 'Garage robot tondeuse : lequel prendre, avec ou sans porte ?',
      seoTitle: 'Garage robot tondeuse : lequel prendre ?',
      description: 'Garage pour robot tondeuse : porte, parois, taille selon les mesures publiées de votre robot, garages des marques et modèles vendus sur Amazon.',
      court: 'Garages',
      filtre: { motif: 'garage|porte|ferm[ée]' },
      intro: [
        'Un garage de robot tondeuse est un abri fermé sur trois côtés, souvent avec une porte, qui garde la pluie, les feuilles et le soleil hors de la station. Prenez-le à la taille de votre robot plus 5 cm de chaque côté et 3 cm au-dessus, et vérifiez comment la porte s’ouvre au passage.',
        'La liste garde les articles dont le titre parle de garage, de porte ou d’abri fermé ; elle vient de la recherche hebdomadaire sur Amazon.fr, avec un prix relu chaque nuit. Le tableau compte, pour chaque robot mesuré, les garages assez grands d’après les cotes du vendeur.',
      ],
      retenir: [
        'Garage = parois et toit ; abri = toit seul, ouvert sur les côtés.',
        'Porte : à ouverture par le robot, à relever pendant la tonte, ou absente.',
        'Les garages des marques coûtent de 119 € (Mammotion) à 699 € (Kress Mega garage) au 6 décembre 2026.',
        'Un garage plein chauffe au soleil : préférez des parois ajourées ou une aération.',
      ],
      sections: [
        {
          h2: 'Garage ou abri : quelle différence pour le robot ?',
          paragraphes: [
            'L’abri est un toit posé sur la station. Il arrête la pluie et le soleil de midi, laisse passer le vent et les feuilles. Le garage ferme trois côtés et parfois le quatrième : la station reste propre en automne et le robot est moins visible depuis la rue.',
            'Le garage est plus encombrant. Comptez la porte ouverte dans la place devant l’entrée, et un sol de niveau : un garage posé de travers bloque la porte.',
          ],
        },
        {
          h2: 'Comment le robot passe-t-il la porte ?',
          paragraphes: [
            'Trois systèmes existent. La porte basculante que le robot pousse en sortant et qui retombe derrière lui ; la porte que l’on relève pour la saison ; la porte motorisée, plus rare.',
            'La porte poussée par le robot frotte sur la coque et peut gêner les capteurs de collision d’un modèle léger. Lisez la liste des robots compatibles du fabricant du garage avant de choisir ce système.',
          ],
        },
        {
          h2: 'Quel garage pour un grand robot ?',
          paragraphes: [
            'Les robots à quatre roues motrices sont les plus encombrants du site : 93 × 55 × 33 cm pour l’Automower 435X AWD NERA, 85 × 61 × 35,1 cm pour le Navimow X4, 76 × 55 × 26 cm pour le Kress KR136E. Husqvarna les range dans l’Automower House Large (108 × 82 × 47 cm, 269 €), Segway dans le Garage X (269 €), Kress dans le Mega garage (98 × 89,6 × 44,1 cm, 699 €).',
            'Peu de garages universels vendus sur Amazon annoncent ces cotes. Le tableau ci-dessus le montre robot par robot.',
          ],
        },
        {
          h2: 'Pour qui un garage fermé est-il un mauvais choix ?',
          paragraphes: [
            'Pour un robot dont la station doit rester à ciel ouvert d’après sa notice, et pour un emplacement en plein soleil sans aération. Dans ces cas, un toit seul suffit et coûte moins cher.',
          ],
        },
      ],
      liens: [
        { href: '/meilleur-robot-tondeuse-2026', label: 'Le classement des robots tondeuses' },
      ],
      faq: [
        { q: 'Un garage de robot doit-il avoir une porte ?', r: 'Non. Sans porte, le robot entre et sort sans contrainte. La porte sert surtout à garder les feuilles dehors et à cacher le robot.' },
        { q: 'Quel garage pour un Mammotion LUBA 3 AWD ?', r: 'Mammotion cite la LUBA 3 dans la liste de son Garage standard à 199 €. Le robot mesure 69 × 53,3 × 27,9 cm d’après sa notice.' },
        { q: 'Un garage pour robot chauffe-t-il au soleil ?', r: 'Un garage plein exposé plein sud chauffe plus qu’un toit seul. Choisissez des parois ajourées ou placez-le à l’ombre d’une haie, sans gêner l’entrée.' },
        { q: 'Faut-il ancrer le garage au sol ?', r: 'Oui pour un modèle léger en métal ou en résine : le vent le déplace. Les garages des marques se fixent souvent sur la station.' },
        { q: 'Le garage gêne-t-il un robot RTK ?', r: 'L’antenne RTK de référence est en général posée à part, loin des toits. Lisez la notice : certaines marques demandent un ciel dégagé au-dessus de la station.' },
      ],
    },
    {
      slug: 'abri-robot-tondeuse-bois',
      requetes: ['abri robot tondeuse bois', 'abris robot tondeuse bois', 'abri bois robot tondeuse'],
      titre: 'Abri robot tondeuse en bois : lequel choisir ?',
      description: 'Abri de robot tondeuse en bois : taille selon les mesures publiées de votre robot, essence et traitement, entretien, et modèles vendus sur Amazon.',
      court: 'Abris en bois',
      filtre: { motif: 'bois|sapin|\\bpin\\b|[ée]pic[ée]a|douglas|c[èe]dre|acacia|teck|m[ée]l[èe]ze' },
      intro: [
        'Un abri en bois pour robot tondeuse se choisit comme les autres, à la taille du robot plus 5 cm de chaque côté et 3 cm au-dessus, puis sur le bois lui-même : une essence traitée pour l’extérieur (autoclave classe 3 ou 4), ou un bois à lasurer chaque année ou presque.',
        'La liste garde les abris dont le titre cite le bois ou une essence (pin, épicéa, sapin, douglas, acacia…). Elle vient de la recherche hebdomadaire sur Amazon.fr, avec un prix relu chaque nuit.',
      ],
      retenir: [
        'Bois traité autoclave : pas de lasure obligatoire, il grisaille.',
        'Bois brut : une lasure à la pose, puis tous les deux ou trois ans.',
        'Les abris des marques se fixent sur la station ; un abri en bois se pose à côté.',
        'Toit en pente ou recouvert de feutre bitumé : l’eau ne stagne pas.',
      ],
      sections: [
        {
          h2: 'Pourquoi choisir le bois plutôt que la résine ?',
          paragraphes: [
            'Pour l’aspect, d’abord : un abri en bois se peint de la couleur de la clôture ou du cabanon. Pour le poids aussi : un abri en bois massif bouge moins au vent qu’un toit en résine de quelques kilos.',
            'Le bois demande de l’entretien. Sans lasure ni traitement, il fend et noircit en deux saisons. Les panneaux fins des abris d’entrée de gamme se déforment à l’humidité.',
          ],
        },
        {
          h2: 'Quel traitement pour un abri en bois ?',
          paragraphes: [
            'Le pin traité autoclave classe 3 supporte la pluie sans contact permanent avec le sol ; la classe 4 supporte le contact avec la terre. Posez l’abri sur une dalle ou des plots : même en classe 4, le bois sèche mieux s’il ne trempe pas.',
            'Un bois brut se protège avec une lasure pour bois extérieur, sur toutes les faces avant le montage. Les vis en inox évitent les coulures noires.',
          ],
        },
        {
          h2: 'Un abri en bois fait maison : quelles cotes ?',
          paragraphes: [
            'Reprenez les mesures de votre robot dans le tableau, ajoutez 5 cm en longueur et en largeur, 3 cm en hauteur, et comptez la plaque de la station au sol. Pour un Automower 305 (57 × 43 × 25 cm), l’intérieur fera au moins 62 × 48 × 28 cm. Pour une Mammotion LUBA 3 AWD (69 × 53,3 × 27,9 cm), au moins 74 × 58,3 × 30,9 cm.',
            'Laissez l’avant ouvert sur toute la largeur. Un montant central ou un linteau trop bas bloque le robot à l’entrée.',
          ],
        },
        {
          h2: 'Pour qui un abri en bois est-il un mauvais choix ?',
          paragraphes: [
            'Pour qui ne veut aucun entretien : la résine ou le métal laqué tiennent sans lasure. Et pour un robot dont la marque vend un abri qui se fixe sur la station : il colle aux cotes du robot et ne se déplace pas au vent.',
          ],
        },
      ],
      liens: [
        { href: '/meilleur-robot-tondeuse-2026', label: 'Le classement des robots tondeuses' },
      ],
      faq: [
        { q: 'Faut-il traiter un abri de robot en bois ?', r: 'Oui s’il est vendu brut : une lasure extérieure à la pose, puis tous les deux ou trois ans. Un bois traité autoclave n’en a pas besoin.' },
        { q: 'Un abri en bois convient-il à un grand robot ?', r: 'Oui si l’intérieur garde la marge. Pour un Navimow X4 (85 × 61 × 35,1 cm), il faut au moins 90 × 66 × 38,1 cm à l’intérieur.' },
        { q: 'Un toit en bois laisse-t-il passer le signal ?', r: 'Un toit en bois ne bloque ni le Wi-Fi ni le Bluetooth de la station. Pour un robot RTK, l’antenne de référence reste posée à part.' },
        { q: 'Combien coûte un abri de robot en bois ?', r: 'Le prix relevé la nuit dernière s’affiche sur chaque carte. Les abris vendus par les marques de robots coûtent de 119 à 699 € au 6 décembre 2026.' },
        { q: 'Peut-on peindre un abri en bois ?', r: 'Oui, avec une peinture ou une lasure pour bois extérieur, de préférence avant le montage pour couvrir aussi les faces cachées.' },
      ],
    },
    {
      slug: 'abri-robot-tondeuse-husqvarna',
      requetes: ['abri robot tondeuse husqvarna', 'abri pour robot tondeuse husqvarna', 'abri tondeuse robot husqvarna', 'abri pour tondeuse robot husqvarna', 'abris robot tondeuse husqvarna', 'abris pour robot tondeuse husqvarna', 'abri robot tondeuse husqvarna 305', 'abri robot tondeuse husqvarna 310', 'garage robot tondeuse husqvarna'],
      titre: 'Abri robot tondeuse Husqvarna : quel Automower House ?',
      seoTitle: 'Abri robot tondeuse Husqvarna : quelle taille ?',
      description: 'Abri pour robot Husqvarna Automower : House Small, Medium ou Large selon le modèle, mesures publiées des robots, prix publics et abris universels compatibles.',
      court: 'Abris Husqvarna',
      filtre: { marque: 'Husqvarna' },
      intro: [
        'Husqvarna vend quatre abris pour ses robots : l’Automower House Small (209 €, 87 × 71 × 43 cm) pour les 305, 310 Mark II et 315 Mark II, la Medium (249 €, 94 × 71 × 43 cm) pour les 320, 430X et 450X NERA, la Large (269 €, 108 × 82 × 47 cm) pour le 435X AWD NERA, et un abri à 164,99 € pour l’Aspire R4. Prix et cotes lus sur husqvarna.com le 6 décembre 2026.',
        'La liste garde les abris vendus sur Amazon qui citent Husqvarna dans leur titre ou qui gardent la marge (5 cm autour, 3 cm au-dessus) pour au moins un Automower mesuré. Le tableau donne, pour chaque Automower du site, ses mesures officielles et le nombre d’abris qui lui conviennent.',
      ],
      retenir: [
        'Automower 305, 310 et 315 Mark II : 57 × 43 × 25 cm, House Small.',
        'Automower 320, 430X et 450X NERA : 75 × 54 × 28 cm.',
        'Automower 435X AWD NERA : 93 × 55 × 33 cm, House Large à 269 €.',
        'Aspire R4 : 55 × 33 × 22 cm, abri dédié à 164,99 €.',
      ],
      sections: [
        {
          h2: 'Quel Automower House pour quel robot ?',
          paragraphes: [
            'La Small couvre les petits Automower à câble : 305, 310 Mark II, 315 Mark II, ainsi que les 405X, 415X et les modèles à vision 308V, 312V et Aspire R6V d’après la liste de Husqvarna. La Medium vise les modèles NERA sans fil, du 305E NERA au 450X NERA, et les modèles à vision 410VE, 430V et 450V NERA. La Large est faite pour le 435X AWD NERA et les modèles EPOS professionnels (535 AWD, 560 et 580).',
            'La liste complète des robots compatibles figure sur la page de chaque abri chez Husqvarna. En cas de doute entre Medium et Large, comparez les mesures de votre robot dans le tableau aux cotes de l’abri.',
          ],
        },
        {
          h2: 'L’Automower House vaut-il son prix face à un abri universel ?',
          paragraphes: [
            'L’Automower House se fixe sur la station et suit son dessin : le robot entre sans frotter, le toit ne bouge pas au vent. À 209 € pour la Small, elle coûte plus que bien des abris universels vendus sur Amazon.',
            'Un abri universel convient si ses cotes intérieures gardent la marge et s’il est ancré au sol. Pour un 450X NERA à plus de 3 000 €, la différence de prix avec la Medium compte peu. Pour un 305 d’occasion, l’universel se défend.',
          ],
        },
        {
          h2: 'Faut-il un abri pour un Automower NERA ?',
          paragraphes: [
            'Ce n’est pas obligatoire. Husqvarna conçoit ses robots pour rester dehors pendant la saison. Un modèle NERA se repère par satellite avec l’antenne EPOS de référence, posée à part : lisez la notice pour savoir où la placer par rapport à un toit.',
          ],
        },
        {
          h2: 'Pour qui un abri Husqvarna est-il un mauvais choix ?',
          paragraphes: [
            'Pour un Automower rangé au garage tous les soirs, ou dont la station est déjà sous un auvent. Et pour un robot d’une autre marque : les abris Husqvarna suivent le dessin de la station Automower.',
          ],
        },
      ],
      liens: [
        { href: '/hivernage-robot-tondeuse-husqvarna', label: 'Hivernage d’un Husqvarna Automower' },
        { href: '/quel-husqvarna-automower-choisir-2026-guide-gamme', label: 'Quel Husqvarna Automower choisir ?' },
        { href: '/meilleur-robot-tondeuse-2026', label: 'Le classement des robots tondeuses' },
      ],
      faq: [
        { q: 'Quel abri pour un Husqvarna Automower 310 Mark II ?', r: 'L’Automower House Small (209 €). Le 310 Mark II mesure 57 × 43 × 25 cm, comme le 305 et le 315 Mark II.' },
        { q: 'Quel abri pour un Husqvarna 450X NERA ?', r: 'L’Automower House Medium (249 €), d’après la liste de Husqvarna. Le 450X NERA mesure 75 × 54 × 28 cm et pèse 15 kg.' },
        { q: 'L’abri Husqvarna est-il vendu sur Amazon ?', r: 'Parfois, par des revendeurs. La liste ci-dessus le montre s’il ressort de la recherche de la semaine ; sinon, il se commande chez Husqvarna ou un revendeur agréé.' },
        { q: 'Un abri universel convient-il à un Automower ?', r: 'Oui s’il garde 5 cm de marge autour du robot et 3 cm au-dessus. Le tableau compte les abris de la liste qui y arrivent pour chaque Automower mesuré.' },
        { q: 'L’Automower House se monte-t-elle sans outil ?', r: 'Elle se fixe sur la station avec la visserie fournie ; la notice de Husqvarna détaille le montage.' },
      ],
      sources: [
        { label: 'Husqvarna France, pages Automower House Small, Medium, Large et abri Aspire R4', url: 'https://www.husqvarna.com/fr/', lu_le: LU },
        { label: 'Husqvarna France, fiches techniques des Automower du tableau', url: 'https://www.husqvarna.com/fr/robots-tondeuses/', lu_le: LU },
      ],
    },
  ],
}
