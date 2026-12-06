/**
 * Rubrique « Supports » de Meilleur Vidéoprojecteur (mission du propriétaire du 06/12/2026, catégorie accessoires du
 * moteur). Demande Semrush du 06/12 : support vidéoprojecteur 590, support plafond 590 (+ 140 + 140 + 140), support
 * mural 210 + 140, sur pied et trépied 210 + 170 + 170. Poids et fixation au plafond : fiches officielles du catalogue.
 */
import type { RubriqueAccessoires } from '@/lib/accessoires/types'

const PLAFOND = { champ: 'fixation_plafond', valeurs: ['oui'] }

export const supports: RubriqueAccessoires = {
  id: 'supports',
  un: 'support',
  des: 'supports',
  compat: { mode: 'charge', marge_pct: 20 },
  libelleCompat: 'Charge annoncée suffisante pour',
  surFiche: { titre: 'Support conseillé selon le poids', lien: 'Tous les supports de vidéoprojecteur, classés par charge' },
  hub: {
    slug: 'support-videoprojecteur',
    requetes: ['support vidéoprojecteur', 'support pour vidéoprojecteur', 'support vidéoprojecteur plafond', 'support plafond vidéoprojecteur', 'fixation plafond vidéoprojecteur', 'fixation vidéoprojecteur plafond', 'support vidéoprojecteur plafond universel', 'support de vidéoprojecteur'],
    titre: 'Support vidéoprojecteur plafond : lequel choisir ?',
    description: 'Support plafond pour vidéoprojecteur : la charge à viser selon le poids publié de chaque modèle, les supports vendus sur Amazon et leurs prix du jour.',
    court: 'Supports',
    pour: PLAFOND,
    intro: [
      'Prenez un support plafond dont la charge annoncée dépasse d’au moins 20 % le poids de votre vidéoprojecteur, avec des bras réglables qui tombent sur ses trous de fixation. Pour un modèle de salon de 3 à 7 kg, un support annoncé pour 10 kg ou plus laisse de la marge.',
      'La liste ci-dessous vient d’une recherche faite chaque semaine sur Amazon.fr ; la photo et le prix sont relus chaque nuit. La charge et les mesures sont celles que le vendeur écrit dans le titre. Le tableau qui suit croise ces charges avec le poids publié par la marque de chaque projecteur du site prévu pour le plafond.',
      'Seuls les projecteurs dont la fiche officielle prévoit la fixation au plafond entrent dans le calcul. Une ultra courte focale se pose en général sur un meuble, sous l’image : l’Epson EH-LS650B et le Samsung The Premiere LPU7D, par exemple, ne se fixent pas au plafond d’après leur fiche.',
    ],
    retenir: [
      'Charge du support : au moins le poids du projecteur plus 20 %.',
      'Sur le site, les modèles prévus pour le plafond pèsent de 1 kg (XGIMI MoGo 2 Pro) à 12,3 kg (Epson EH-LS800B).',
      'Dans une plaque de plâtre seule, vissez dans une solive ou un rail, pas dans le vide.',
      'Une tige réglable abaisse l’objectif au niveau du haut de l’image et évite la correction trapézoïdale.',
      'Activez le mode « plafond » du projecteur : il retourne l’image.',
    ],
    sections: [
      {
        h2: 'Quelle charge pour quel vidéoprojecteur ?',
        paragraphes: [
          'Lisez le poids sur la fiche du fabricant, puis ajoutez 20 %. Un BenQ TK710 (3 kg) se contente d’un support annoncé pour 4 kg ; un Epson EH-TW7100 (6,9 kg) demande 8,3 kg ; l’Epson EH-LS800B (12,3 kg) demande 14,8 kg : les petits supports plats d’entrée de gamme ne suffisent plus.',
          'La marge couvre le câble HDMI et le câble secteur qui pendent du projecteur, et le serrage répété quand on règle l’angle. Elle ne remplace pas une bonne fixation au plafond : la vis la plus faible fixe la limite.',
        ],
      },
      {
        h2: 'Comment savoir si un support universel tombe sur les trous du projecteur ?',
        paragraphes: [
          'Un support universel a trois ou quatre bras qui s’écartent. Mesurez l’écart entre les trous filetés sous votre projecteur (la notice donne souvent un schéma coté) et comparez-le à l’écartement minimal et maximal du support, écrit sur sa fiche.',
          'Le diamètre des vis compte autant. Les supports universels livrent en général plusieurs tailles de vis ; la notice du projecteur indique celle qui convient. Une vis trop longue peut toucher l’intérieur du boîtier : arrêtez-vous à la profondeur donnée par la marque.',
        ],
      },
      {
        h2: 'Plafond en béton, en plâtre ou en bois : comment fixer ?',
        paragraphes: [
          'Dans le béton, une cheville adaptée au béton et une vis de la taille prévue par le support suffisent. Dans une plaque de plâtre, cherchez une solive ou un rail métallique avec un détecteur, et vissez dedans. Une cheville à bascule dans le plâtre seul tient moins qu’une vis dans le bois.',
          'Sous un plafond en lambris, vissez à travers le lambris jusque dans la charpente. Coupez le courant si une ligne électrique passe près du point de perçage.',
        ],
      },
      {
        h2: 'À quelle distance de l’écran fixer le support ?',
        paragraphes: [
          'La distance dépend du rapport de projection de votre modèle, pas du support. Calculez-la avant de percer : largeur de l’image multipliée par le rapport de projection. Chaque fiche du site affiche la taille d’image obtenue à 2,5, 3 et 4 m.',
          'En hauteur, la plupart des projecteurs de salon envoient l’image un peu au-dessus de l’axe de l’objectif. Une fois retourné au plafond, l’image part vers le bas : l’objectif doit se trouver à peu près au niveau du haut de l’écran. Une tige télescopique rattrape l’écart si le plafond est haut.',
        ],
      },
      {
        h2: 'Que vérifier avant de commander ?',
        paragraphes: ['Cinq points évitent un retour.'],
        liste: [
          'La charge annoncée, comparée au poids publié de votre modèle.',
          'L’écartement des bras, comparé à celui des trous filetés sous le projecteur.',
          'La longueur de tige, réglable ou fixe, selon la hauteur sous plafond.',
          'La rotation et l’inclinaison, pour corriger sans toucher au trapèze numérique.',
          'Une prise de courant au plafond, ou une goulotte jusqu’à la prise murale.',
        ],
      },
      {
        h2: 'Pour qui un support plafond est-il un mauvais choix ?',
        paragraphes: [
          'En location, si le bail interdit de percer. Avec une ultra courte focale, qui se pose sous l’image. Avec un portable que vous déplacez d’une pièce à l’autre : un pied réglable ou un trépied coûte moins cher et ne laisse aucun trou. Les pages des supports muraux et des pieds détaillent ces deux options.',
        ],
      },
    ],
    liens: [
      { href: '/guides/fixer-videoprojecteur-plafond', label: 'Fixer un vidéoprojecteur au plafond, étape par étape' },
      { href: '/videoprojecteur-plafond', label: 'Les vidéoprojecteurs prévus pour le plafond' },
    ],
    faq: [
      { q: 'Un support plafond est-il fourni avec le vidéoprojecteur ?', r: 'Rarement. Lisez la liste du contenu de la boîte sur la fiche du fabricant. La fixation au plafond prévue par la marque désigne le mode d’image inversée et les trous filetés, pas un support livré.' },
      { q: 'Quel support pour un Epson EH-TW7100 ?', r: 'Epson publie 6,9 kg. Visez une charge annoncée de 8,3 kg ou plus, avec des bras assez écartés pour ses trous de fixation, donnés dans la notice Epson.' },
      { q: 'Faut-il un support motorisé ?', r: 'Seulement si le projecteur doit disparaître dans un faux plafond. Un support motorisé coûte bien plus cher qu’un support fixe et demande une alimentation de plus.' },
      { q: 'Peut-on fixer un projecteur portable au plafond ?', r: 'Oui si sa fiche le prévoit : sur le site, les XGIMI MoGo 2 Pro, MoGo 3 Pro, MoGo 4 Laser et Vibe One l’annoncent. Ils pèsent de 1 à 1,4 kg ; un petit support suffit.' },
      { q: 'Le support abîme-t-il le projecteur ?', r: 'Non si les vis ont la bonne taille et la bonne longueur. Serrez à la main, sans forcer, et laissez les grilles d’aération dégagées.' },
      { q: 'Combien coûte un support plafond ?', r: 'Le prix relevé la nuit dernière s’affiche sur chaque carte. Les supports universels fixes coûtent moins cher que les modèles à tige longue ou motorisés.' },
    ],
  },
  sousPages: [
    {
      slug: 'support-videoprojecteur-mural',
      requetes: ['support mural vidéoprojecteur', 'support vidéoprojecteur mural'],
      titre: 'Support mural pour vidéoprojecteur : lequel prendre ?',
      seoTitle: 'Support mural vidéoprojecteur : lequel prendre ?',
      description: 'Support mural pour vidéoprojecteur : bras ou tablette, charge selon le poids publié, distance au mur à respecter et modèles relevés sur Amazon.',
      court: 'Support mural',
      filtre: { motif: 'mur(?:al|ale)?\\b|\\bwall\\b|tablette|[ée]tag[èe]re' },
      intro: [
        'Un support mural pour vidéoprojecteur est un bras ou une tablette vissé au mur du fond, qui tient le projecteur face à l’écran. Choisissez-le d’après deux chiffres : la charge annoncée (poids du projecteur plus 20 %) et la longueur du bras, qui fixe la distance entre l’objectif et l’image.',
        'Ce montage convient quand le plafond est trop haut, fragile ou interdit au perçage, et qu’aucun meuble ne peut accueillir le projecteur derrière le canapé. La liste vient de la recherche hebdomadaire sur Amazon.fr ; elle garde les articles dont le titre parle de mur, de bras mural ou de tablette.',
      ],
      retenir: [
        'Charge annoncée : poids publié du projecteur plus 20 %.',
        'La longueur du bras s’ajoute à la distance de projection : comptez-la.',
        'Une tablette murale accepte tous les projecteurs posés ; un bras à vis exige les bons trous filetés.',
        'Vissez dans le plein du mur (brique, béton) ou dans un montant, pas dans le plâtre seul.',
      ],
      sections: [
        {
          h2: 'Bras ou tablette : quelle différence ?',
          paragraphes: [
            'La tablette est une petite étagère inclinable. Le projecteur s’y pose, retenu par une sangle ou un rebord. Elle accepte n’importe quel modèle dont le pied tient sur le plateau.',
            'Le bras se visse sous le projecteur, comme un support de plafond. Il prend moins de place et se règle mieux en angle, mais il faut que l’écartement des bras corresponde aux trous filetés du projecteur.',
          ],
        },
        {
          h2: 'Le projecteur sera-t-il assez loin de l’écran ?',
          paragraphes: [
            'Mesurez la largeur de la pièce, retirez la longueur du bras et l’épaisseur du projecteur : vous obtenez la distance réelle entre l’objectif et le mur d’en face. Multipliez la largeur d’image voulue par le rapport de projection de votre modèle, publié sur sa fiche : ce chiffre doit tenir dans la distance disponible.',
            'Avec un rapport de 1,2:1, une image de 100 pouces (2,21 m de large) demande environ 2,66 m. Avec un zoom optique, comme celui de l’Epson EH-TW7100, la marge de placement s’élargit.',
          ],
        },
        {
          h2: 'Quelle hauteur sur le mur du fond ?',
          paragraphes: [
            'Posé à l’endroit, un projecteur de salon envoie l’image un peu au-dessus de l’axe de son objectif. Placé à hauteur de tête, il éclaire un écran situé plus haut que lui : c’est le montage le plus simple. Placé près du plafond, il doit être retourné, comme sur un support de plafond, et le mode « plafond » du menu remet l’image à l’endroit.',
          ],
        },
        {
          h2: 'Pour qui le support mural est-il un mauvais choix ?',
          paragraphes: [
            'Pour une ultra courte focale, qui se place sous l’image et contre le même mur : un meuble bas suffit. Pour un portable que l’on sort le soir : un trépied se range dans un placard.',
            'Pour un projecteur bruyant dans une petite pièce : fixé juste derrière le canapé, son ventilateur s’entend plus que posé au fond sur un meuble.',
          ],
        },
      ],
      faq: [
        { q: 'Un support mural tient-il un projecteur de 7 kg ?', r: 'Oui si sa charge annoncée atteint 8,4 kg ou plus et si les chevilles conviennent au mur. Le Valerion VisionMaster Pro2 pèse 7 kg d’après sa fiche.' },
        { q: 'Peut-on monter un support mural dans une cloison en plâtre ?', r: 'Vissez dans un montant métallique ou en bois repéré au détecteur. Dans le plâtre seul, des chevilles à bascule tiennent moins bien qu’une vis dans le montant.' },
        { q: 'Faut-il un support mural inclinable ?', r: 'C’est plus pratique : quelques degrés d’inclinaison remettent l’image droite sans passer par la correction trapézoïdale, qui réduit la netteté.' },
        { q: 'Un support mural sert-il pour un projecteur au plafond ?', r: 'Certains bras se vissent au mur comme au plafond ; la fiche du vendeur le précise. Sinon, prenez un support de plafond.' },
        { q: 'Où passer les câbles ?', r: 'Dans une goulotte peinte de la couleur du mur, du bras jusqu’à la prise et au boîtier HDMI.' },
      ],
    },
    {
      slug: 'support-videoprojecteur-sur-pied',
      requetes: ['support vidéoprojecteur sur pied', 'trépied vidéoprojecteur', 'trépied pour vidéoprojecteur', 'pied vidéoprojecteur', 'pied pour vidéoprojecteur'],
      titre: 'Support vidéoprojecteur sur pied ou trépied : lequel ?',
      seoTitle: 'Support vidéoprojecteur sur pied ou trépied',
      description: 'Pied, trépied ou pied à roulettes pour vidéoprojecteur : hauteur, plateau, charge selon le poids publié et modèles relevés sur Amazon.',
      court: 'Pied et trépied',
      filtre: { motif: 'pied|tr[ée]pied|roulettes|\\bsol\\b|stand' },
      intro: [
        'Un pied pour vidéoprojecteur est le bon choix quand rien ne se perce et que le projecteur change de place : un trépied pour un portable, un pied à plateau ou à roulettes pour un modèle de salon. Vérifiez trois chiffres sur la fiche du vendeur : la charge, la hauteur maximale et la taille du plateau.',
        'La liste garde les articles dont le titre parle de pied, de trépied, de roulettes ou de support au sol. Le poids de chaque projecteur du site vient de sa fiche officielle ; le tableau donne le nombre de pieds dont la charge annoncée le dépasse d’au moins 20 %.',
      ],
      retenir: [
        'Trépied photo : pour un portable qui a un pas de vis photo sous la base (voir sa fiche).',
        'Pied à plateau : pour un projecteur de salon posé, jusqu’à la charge annoncée.',
        'Hauteur utile : l’objectif au niveau du bas de l’image, ou un peu en dessous.',
        'Un pied derrière le canapé se heurte : le pied à roulettes avec freins se range après le film.',
      ],
      sections: [
        {
          h2: 'Trépied ou pied à plateau : lequel pour quel projecteur ?',
          paragraphes: [
            'Le trépied d’appareil photo convient aux portables légers. Sur le site, les XGIMI MoGo 2 Pro, MoGo 3 Pro et Vibe One pèsent de 1 à 1,4 kg ; le Nebula Capsule 3 Laser, 0,9 kg. Leur fiche dit s’ils ont un pas de vis sous la base.',
            'Le pied à plateau reçoit un projecteur posé, sans vis. Il accepte les modèles de salon, du BenQ TK710 (3 kg) au Valerion VisionMaster Pro2 (7 kg), si sa charge annoncée suit.',
          ],
        },
        {
          h2: 'Quelle hauteur de pied choisir ?',
          paragraphes: [
            'Un projecteur de salon posé à l’endroit envoie son image au-dessus de l’axe de l’objectif. Le haut d’un pied doit donc arriver vers le bas de l’écran, souvent entre 60 cm et 1 m selon la taille d’image et la hauteur de l’écran. Mesurez avant de commander : un pied trop haut oblige à pencher le projecteur et à corriger le trapèze, et l’image perd en netteté.',
          ],
        },
        {
          h2: 'Un pied est-il stable avec des enfants ou un chien ?',
          paragraphes: [
            'Un trépied léger avec 1,3 kg en haut bascule si on tire un câble. Écartez les pattes au maximum et faites passer les câbles au sol, le long du pied.',
            'Le pied à roulettes avec freins et base lourde reste en place. Le plateau doit dépasser du projecteur de quelques centimètres de chaque côté.',
          ],
        },
        {
          h2: 'Pour qui le pied est-il un mauvais choix ?',
          paragraphes: [
            'Pour une installation fixe dans une salle dédiée : un support de plafond libère le sol et ne se renverse jamais. Pour une ultra courte focale : elle se pose sur un meuble bas, contre le mur de l’image.',
          ],
        },
      ],
      faq: [
        { q: 'Un trépied photo convient-il à un vidéoprojecteur ?', r: 'Oui pour un portable léger qui a un pas de vis photo sous la base. La charge du trépied doit dépasser le poids du projecteur.' },
        { q: 'Quel pied pour un BenQ TK710 ?', r: 'BenQ publie 3 kg. Un pied à plateau annoncé pour 3,6 kg ou plus convient, à une hauteur qui place l’objectif vers le bas de l’image.' },
        { q: 'Un pied de vidéoprojecteur pour ordinateur portable fait-il l’affaire ?', r: 'Les pieds de présentation à deux plateaux portent un ordinateur et un projecteur. Vérifiez la charge du plateau du haut.' },
        { q: 'Le pied fait-il vibrer l’image ?', r: 'Un trépied fin vibre quand on marche sur un parquet. Une base lourde ou des pattes écartées limitent ce tremblement.' },
        { q: 'Un pied est-il plus cher qu’un support plafond ?', r: 'Les prix relevés la nuit dernière s’affichent sur chaque carte. Un trépied simple coûte en général moins cher qu’un pied à roulettes.' },
      ],
    },
  ],
}
