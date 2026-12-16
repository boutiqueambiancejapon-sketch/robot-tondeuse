/**
 * Meilleur Vidéoprojecteur : textes et règles du gabarit C (DA « C » Soirée canapé, choisie par le propriétaire le
 * 02/12/2026). Aucun essai : chaque chiffre vient d'une fiche officielle datée (catalogue.json) ou du relevé Amazon
 * (amazon.json). Les règles des pages (lumens, latence, recul) sont publiques et ne bougent pas pour un modèle.
 */
import type { DuelC, SiteC } from '@/lib/gc/types'
import intentions from './intentions.json'

/** Duels servis : les paires de la carte des intentions (une requête = une adresse), modèles notés seulement. */
const duels: DuelC[] = intentions.intentions.flatMap((i) => ('paire' in i && i.paire ? [{ a: i.paire[0], b: i.paire[1] }] : []))

export const gabaritC: SiteC = {
  metasAuto: true,
  logo: ['Meilleur Vidéo', 'projecteur'],
  nav: [
    { href: '/meilleur-videoprojecteur', label: 'Tous les modèles' },
    { href: '/videoprojecteur-4k', label: '4K' },
    { href: '/videoprojecteur-ultra-courte-focale', label: 'Ultra courte focale' },
    { href: '/videoprojecteur-portable', label: 'Portables' },
    { href: '/videoprojecteur-pas-cher', label: 'Moins de 800 €' },
  ],
  pied: {
    liens: [
      { href: '/meilleur-videoprojecteur', label: 'Classement' },
      { href: '/choisir-videoprojecteur', label: 'Bien choisir' },
      { href: '/marques-videoprojecteur', label: 'Marques' },
      { href: '/mentions-legales', label: 'Mentions légales' },
    ],
    texte: 'Les boutons « Voir sur Amazon » et « Voir à la Fnac » mènent à Amazon et à la Fnac (par Awin). Le site touche une commission si vous achetez, sans surcoût pour vous. Cela ne change ni les notes ni l’ordre.',
  },
  accueil: {
    meta: { titres: ['Comparatif vidéoprojecteur : quel modèle pour la taille de votre mur ?'], descriptions: ['Indiquez la distance entre le canapé et le mur : le site calcule la taille d’image, puis compare {n} vidéoprojecteurs notés d’après leur fiche[, dès {des}][ au prix du jour].'] },
    title: 'Comparatif vidéoprojecteur',
    description: 'Comparatif des meilleurs vidéoprojecteurs : taille d’image selon votre recul, luminosité, 4K et meilleur prix du jour entre Amazon et la Fnac.',
    titre: 'Quel vidéoprojecteur pour votre mur ?',
    texte: 'Réglez la distance entre le canapé et le mur : l’image change de taille comme chez vous. Puis comparez les modèles et leur meilleur prix du jour.',
    classementTitre: 'Les mieux notés, au prix du jour',
  },
  /** Même gamme chez la même marque : le choix « Même gamme » de la fiche. */
  gammes: [
    ['xgimi-mira', 'xgimi-mira-pro'],
    ['xgimi-mogo-3-pro', 'xgimi-mogo-4-laser'],
    ['benq-tk710', 'benq-tk710sti'],
    ['epson-eh-ls650b', 'epson-eh-ls800b'],
    ['hisense-px3-pro', 'hisense-c2-ultra'],
  ],
  produit: ['vidéoprojecteur', 'vidéoprojecteurs'],
  classement: {
    slug: 'meilleur-videoprojecteur',
    meta: { titres: ['Meilleur vidéoprojecteur : notre top {top} selon la taille de votre pièce'], descriptions: ['Quel vidéoprojecteur acheter ? Les {n} modèles notés d’après leur fiche officielle (lumens ISO ou ANSI, 4K, latence en jeu), dès {des}[ au prix du jour][ Fnac et Amazon].'] },
    titre: 'Quel est le meilleur vidéoprojecteur ?',
    title: 'Meilleur vidéoprojecteur',
    description: 'Quel vidéoprojecteur acheter ? Chaque modèle noté sur 10 d’après sa fiche : lumens ISO ou ANSI, 4K, latence en jeu et prix du jour Fnac et Amazon.',
    intro: 'La note vient des fiches officielles : lumens mesurés selon une norme (ISO ou ANSI), définition, latence en jeu, son et prix. Un critère non publié ne compte ni pour ni contre.',
  },
  usages: [
    {
      slug: 'videoprojecteur-4k',
      meta: { titres: ['Comparatif vidéoprojecteur 4K {annee} : {lequel} choisir pour le salon ?'], descriptions: ['La plupart des vidéoprojecteurs « 4K » n’ont pas de puce 4K native. La différence à l’écran, et quel modèle choisir selon la pièce et le budget[, dès {des}].'] },
      court: '4K',
      sujet: '4K',
      tuile: 'Films, grande image',
      ancre: 'image=4k',
      titre: 'Meilleur vidéoprojecteur 4K',
      quel: 'Quel vidéoprojecteur 4K choisir ?',
      reponse: '4K',
      description: 'Vidéoprojecteur 4K : aucun modèle de la liste n’a de puce 4K native. Les lumens ISO, la pose et la latence en jeu départagent les notés, au prix du jour.',
      intro: 'Tous les modèles de cette liste affichent 3 840 × 2 160 points. Aucun n’a une puce 4K native : chacun décale ses pixels, ce que les marques écrivent dans leurs notes techniques. Ils se départagent donc sur la lumière, la pose et la latence.',
      regles: [{ champ: 'definition_px', min: 3840, texte: '4K annoncée, décalage de pixels compris' }],
      amazon: {
        definition: '4K',
        titre: 'Les autres vidéoprojecteurs 4K vendus sur Amazon',
        texte: 'La définition vient du titre Amazon : vérifiez sur la fiche du fabricant que la 4K est l’image affichée et pas seulement le signal accepté.',
        ancre: 'image=4k',
      },
      sections: [
        { h2: '4K native ou décalage de pixels : quelle différence ?', p: ['Epson explique dans ses notes que la « 4K PRO-UHD » vient de trois dalles 1 920 × 1 080 dont chaque point est décalé en diagonale pour doubler la définition. BenQ écrit « True 4K » et 8,3 millions de pixels sur les TK710. XGIMI et Samsung annoncent 3 840 × 2 160 sans préciser la méthode.', 'Le site compte les deux de la même façon dans la note, et l’écrit sur chaque fiche quand la marque le précise. Une 4K native (une puce de 8,3 millions de miroirs ou trois dalles 4K) se vend à plusieurs milliers d’euros, hors du budget d’un salon.'] },
        { h2: 'Quel vidéoprojecteur 4K pour un film le soir ?', p: ['Dans une pièce noire, la règle du site demande 500 lumens pour 100 pouces : tous les modèles 4K de la liste en ont cinq fois plus. Le choix se fait ailleurs. Un zoom optique laisse placer le projecteur où l’on veut : le Valerion VisionMaster Pro2 (0,9 à 1,5:1), le BenQ W2720i (1 à 1,3:1) et l’Epson EH-TW7100 (1,32 à 2,15:1) en ont un.', 'Le triple laser (rouge, vert et bleu séparés) couvre plus de couleurs qu’un laser simple. Le Valerion, les XGIMI Mira, Horizon 20 et Horizon 20 Max et les Hisense PX3-Pro et C2 Ultra l’annoncent.'] },
        { h2: 'Combien de lumens pour une 4K en plein jour ?', p: ['Volets ouverts, la règle du site vise 1 700 lumens pour 100 pouces. Le XGIMI Horizon 20 Max annonce 5 700 lumens ISO, l’Epson EH-LS800B 4 000 et l’Epson EH-LS650B 3 600, en ultra courte focale pour les deux Epson.', 'Le Hisense C2 Ultra annonce 3 000 lumens sans norme de mesure : ce chiffre ne compte pas dans sa note.'] },
        { h2: 'Faut-il un câble ou un abonnement particulier ?', p: ['Une console ou un lecteur en 4K à 60 images par seconde passe par un câble HDMI certifié 18 Gbit/s ou plus. Pour les films en streaming, Netflix réserve la 4K à son offre la plus chère, et le projecteur doit avoir l’application officielle : le système (Google TV, Android TV, Tizen, VIDAA) est indiqué sur chaque fiche.'] },
        { h2: 'Pour qui une 4K est-elle un mauvais choix ?', p: ['Avec 2 m de recul et une image de 75 pouces, l’écart avec une 1080p se voit moins depuis le canapé. Si la pièce reste claire, le budget sert mieux à prendre des lumens.', 'Pour un projecteur à emporter, aucun portable du site n’affiche la 4K : le XGIMI MoGo 4 Laser et le Nebula Capsule 3 Laser restent en 1080p.'] },
      ],
      faq: [
        { q: 'Une 4K se voit-elle sur un mur blanc ?', r: 'Oui, si le mur est lisse et mat. Un crépi ou une peinture satinée brouille les détails fins bien avant la définition du projecteur. Une toile tendue donne un blanc régulier et des bords nets.' },
        { q: 'À quelle distance s’asseoir devant une image 4K de 100 pouces ?', r: 'Entre 3 m et 4,1 m environ : à cette distance, l’image de 2,21 m de large remplit 30 à 40 degrés du champ de vision, l’angle conseillé pour un film. Plus près, on tourne la tête pour lire les sous-titres.' },
      ],
    },
    {
      slug: 'videoprojecteur-portable',
      meta: { titres: ['Vidéoprojecteur portable : notre top {top} selon l’autonomie et le poids'], descriptions: ['Un projecteur portable perd en lumière ce qu’il gagne en poids. Notre top {top} dès {des}, avec l’autonomie annoncée sur batterie[, le poids] et les lumens ISO.'] },
      court: 'Portables',
      sujet: 'à emporter',
      tuile: 'Batterie, moins de 2 kg',
      ancre: 'type=portable',
      titre: 'Quel vidéoprojecteur portable choisir ?',
      description: 'Comparatif des meilleurs vidéoprojecteurs portables et mini projecteurs : autonomie, poids, lumens ISO ou ANSI et prix du jour.',
      intro: 'Un portable pèse moins de 2 kg et se pose sur une chaise, une table de jardin ou une valise. Entrent ici les modèles vendus comme portables par leur marque ou qui ont une batterie intégrée. Aucun n’affiche la 4K et aucun ne dépasse 600 lumens.',
      regles: [{ champ: '@type', egal: 'portable', texte: 'portable selon la marque, ou batterie intégrée' }],
      amazon: {
        format: 'Portable',
        titre: 'Les autres vidéoprojecteurs portables sur Amazon',
        texte: 'Le format vient du titre Amazon. Beaucoup de mini projecteurs à moins de 100 € annoncent « 4K » pour un signal accepté et des lumens sans norme.',
        ancre: 'format=portable',
      },
      sections: [
        { h2: 'Combien de temps tient la batterie ?', p: ['XGIMI annonce 2,5 h de vidéo en mode Éco pour le MoGo 4 Laser, avec une batterie de 71 Wh. Nebula annonce aussi 2,5 h en mode éco pour le Capsule 3 Laser, 52 Wh selon la page canadienne d’Anker. Aucune des deux marques ne publie l’autonomie à pleine luminosité.', 'Le XGIMI MoGo 3 Pro n’a pas de batterie : il faut le brancher, ou acheter le bloc externe vendu à part.'] },
        { h2: 'Quelle taille d’image le soir dans le jardin ?', p: ['La règle du site compte 150 lumens par m² d’image dans le noir complet, avec un plancher de 500 lumens. Avec 550 lumens ISO, le MoGo 4 Laser couvre 3,7 m², soit une image d’environ 115 pouces. Au crépuscule, à 300 lumens par m², il tombe à 80 pouces environ.', 'Le Capsule 3 Laser reste sous le plancher : ses 300 lumens ANSI couvrent 2 m², une image d’environ 85 pouces, et seulement dans le noir complet. Attendez la nuit noire pour lancer le film.'] },
        { h2: 'Un mini projecteur à 60 € fait-il l’affaire ?', p: ['Pour un dessin animé sur le plafond d’une chambre, parfois. Pour un film, rarement : ces modèles écrivent « 4K supportée » pour un signal qu’ils réduisent ensuite en 1080p ou moins, et leurs lumens n’ont pas de norme. Rien ne permet de les comparer à un MoGo ou un Capsule.'] },
        { h2: 'Pourquoi le Samsung The Freestyle 2 n’est-il pas dans la liste ?', p: ['Samsung le vend comme un projecteur sur socle orientable, et sa fiche n’annonce pas de batterie intégrée. Il pèse 0,8 kg et projette au mur comme au plafond ; il a sa fiche dans le classement général.'] },
        { h2: 'Le son intégré suffit-il dehors ?', p: ['Le Capsule 3 Laser annonce 8 W, le MoGo 3 Pro 10 W et le MoGo 4 Laser 12 W. C’est assez pour une chambre. Dans un jardin, une enceinte posée près de l’écran rend les dialogues audibles pour tout le monde.'] },
      ],
      faq: [
        { q: 'Peut-on brancher une console sur un vidéoprojecteur portable ?', r: 'Oui, par la prise HDMI. XGIMI annonce 20 ms de latence en mode Jeu sur le MoGo 4 Laser (1080p à 60 Hz) et 27 ms sur le MoGo 3 Pro. Nebula ne publie pas la latence du Capsule 3 Laser.' },
        { q: 'Un portable peut-il projeter au plafond ?', r: 'Les MoGo de XGIMI se fixent au plafond d’après leur fiche. Pour viser le plafond depuis une table de nuit, un socle orientable comme celui du Samsung The Freestyle 2 évite de caler le projecteur avec un livre.' },
      ],
    },
    {
      slug: 'videoprojecteur-laser',
      meta: { titres: ['Vidéoprojecteur laser : top {top}, triple laser ou hybride LED ?'], descriptions: ['Laser simple, triple laser ou hybride laser et LED : notre top {top} dès {des}, avec les lumens ISO, le bruit annoncé[ et le prix du jour][ de chaque modèle].'] },
      court: 'Laser',
      sujet: 'laser',
      tuile: 'Sans lampe à changer',
      ancre: 'lumiere=laser',
      titre: 'Meilleur vidéoprojecteur laser',
      quel: 'Quel vidéoprojecteur laser choisir ?',
      description: 'Comparatif des meilleurs vidéoprojecteurs laser : laser simple, triple laser ou hybride laser et LED, lumens ISO, bruit et prix du jour.',
      intro: 'Un vidéoprojecteur laser s’allume sans temps de chauffe et n’a pas de lampe à remplacer. Entrent ici les modèles dont la fiche annonce une source laser : laser simple, triple laser ou hybride laser + LED. Du portable de 550 lumens au projecteur de salon de 5 700 lumens.',
      regles: [{ champ: '@lumiere', egal: 'laser', texte: 'source laser annoncée : laser simple, triple laser ou laser + LED' }],
      sections: [
        { h2: 'Laser simple, triple laser ou laser + LED ?', p: ['Un laser simple produit une lumière bleue, transformée en couleurs par du phosphore. Sept fiches lues écrivent « laser » sans plus de détail : BenQ TK710 et TK710STi, Epson EH-LS650B et EH-LS800B, Samsung The Premiere LPU7D, XGIMI MoGo 4 Laser, Nebula Capsule 3 Laser.', 'Un triple laser a trois sources séparées, rouge, verte et bleue, et couvre plus de couleurs : XGIMI Mira, Mira Pro, Horizon 20 et Horizon 20 Max, Valerion VisionMaster Pro2, Hisense PX3-Pro et C2 Ultra. XGIMI mélange aussi laser et LED sur l’Aura 2 et l’Horizon S Max.'] },
        { h2: 'Un laser se remplace-t-il comme une lampe ?', p: ['Non. La source laser n’est pas vendue en pièce détachée : elle dure toute la vie du projecteur dans un usage de salon. Dans le classement, seul l’Epson EH-TW7100 fonctionne avec une lampe, dont la luminosité baisse avec les heures et qu’Epson vend en pièce de rechange.'] },
        { h2: 'Un laser fait-il moins de bruit ?', p: ['Pas forcément. Le modèle le plus discret du site est une LED : 26 dB annoncés pour le BenQ TK705i. Côté laser, les XGIMI Mira et Horizon 20 Max annoncent 28 dB, le BenQ TK710 31 dB et l’Epson EH-LS650B 36 dB. Le ventilateur compte plus que la source.'] },
        { h2: 'Pour qui le laser est-il un mauvais choix ?', p: ['Pour un budget de salon sous 1 000 €. Au relevé du 5 décembre 2026, les lasers du site vendus à ce prix étaient deux portables de 300 et 550 lumens. L’Epson EH-TW7100 à lampe annonce 3 000 lumens ISO et un zoom optique de 1,32 à 2,15:1, pour une pièce dédiée où il tourne quelques soirs par semaine.'] },
      ],
      faq: [
        { q: 'Le laser abîme-t-il les yeux ?', r: 'Pas en usage normal : la lumière sort diffusée par l’objectif. Les marques demandent de ne pas regarder dans l’objectif allumé. Avec de jeunes enfants, surveillez surtout une ultra courte focale : posée sur le meuble télé, son faisceau part vers le haut, à hauteur d’un enfant penché au-dessus.' },
        { q: 'Faut-il un écran spécial pour un projecteur laser ?', r: 'Non, la source ne change rien à l’écran. C’est la pose qui compte : une ultra courte focale laser dans un salon clair gagne à avoir un écran anti-lumière ambiante, un projecteur au fond d’une pièce noire se contente d’un mur blanc mat.' },
      ],
    },
    {
      slug: 'videoprojecteur-match',
      meta: { titres: ['Regarder un match en journée au vidéoprojecteur : {lequel} choisir ?'], descriptions: ['Volets ouverts, il faut 2 500 lumens ISO ou ANSI au moins pour garder un match lisible. Les modèles du site qui les annoncent, dès {des}[, au prix du jour].'] },
      court: 'Match',
      sujet: 'pour regarder le sport',
      tuile: 'Lumière du jour, fluidité',
      titre: 'Vidéoprojecteur pour le foot en journée : 2 500 lumens',
      description: 'Les vidéoprojecteurs du site qui annoncent 2 500 lumens ISO ou ANSI ou plus, pour regarder un match volets ouverts.',
      intro: 'Un match à 15 h se regarde souvent volets ouverts. La règle du site vise 1 700 lumens pour 100 pouces en plein jour (600 lumens par m² d’image). À partir de 2 500 lumens mesurés selon une norme, il reste de la marge.',
      regles: [{ champ: 'lumens', min: 2500, texte: '2 500 lumens ISO ou ANSI ou plus' }],
      sections: [
        { h2: 'Lumens ISO, ANSI ou sans norme : lesquels comparer ?', p: ['Les lumens ISO 21118 et ANSI se mesurent de façon proche. Un chiffre sans norme ne se compare à rien : Samsung annonce 550 « LED Lumen » sur le Freestyle 2 et Hisense 3 000 lumens sans norme sur le C2 Ultra. Ces deux chiffres ne comptent pas dans la note.'] },
        { h2: 'Faut-il un écran pour le match en plein jour ?', p: ['Un mur blanc renvoie la lumière de la fenêtre autant que celle du projecteur. Un écran anti-lumière ambiante garde le contraste, surtout avec une ultra courte focale. Sans écran, réduisez la taille d’image l’après-midi.'] },
      ],
    },
    {
      slug: 'videoprojecteur-gaming',
      meta: { titres: ['Vidéoprojecteur gaming : {lequel} choisir pour jouer sans latence ?'], descriptions: ['Pour jouer, visez 20 ms ou moins en mode Jeu. Notre top {top} des vidéoprojecteurs gaming dès {des}, avec la latence à chaque définition[ et le prix du jour].'] },
      court: 'Jeux',
      sujet: 'pour jouer',
      tuile: 'Latence basse',
      titre: 'Quel vidéoprojecteur pour jouer sans latence ?',
      description: 'Les vidéoprojecteurs du site qui annoncent 20 ms de latence ou moins en mode Jeu, avec la définition et la fréquence de la mesure.',
      intro: 'Au-delà de 20 ms entre la manette et l’image, un jeu de tir ou de course se ressent. Les marques mesurent en mode Jeu, souvent en 1080p à 120 ou 240 Hz : la définition et la fréquence sont sur chaque fiche.',
      regles: [{ champ: 'latence_ms', max: 20, texte: '20 ms ou moins annoncés' }],
      sections: [
        { h2: 'Pourquoi certaines fiches annoncent-elles 1 ms ?', p: ['XGIMI écrit « 1 ms at 1080P@240Hz » sur les Mira et l’Horizon 20 Max, en mode Jeu. En 4K à 60 Hz, l’Horizon 20 Max annonce 3 ms, le Valerion VisionMaster Pro2 15 ms et le BenQ TK710 16,7 ms.', 'Comparez deux projecteurs à la même définition et à la même fréquence, pas le plus petit chiffre de chaque fiche.'] },
      ],
    },
    {
      slug: 'videoprojecteur-courte-focale',
      meta: { titres: ['Vidéoprojecteur courte focale : {lequel} choisir pour un petit salon ?'], descriptions: ['Moins de 1,5 m entre le mur et le projecteur ? Les modèles courte et ultra courte focale du comparatif, avec la taille d’image selon le recul, dès {des}[ au prix du jour].'] },
      court: 'Petit salon',
      sujet: 'pour un petit salon',
      tuile: 'Courte focale',
      ancre: 'type=cf',
      titre: 'Vidéoprojecteur pour petit salon : moins de 1,5 m de recul',
      description: 'Les vidéoprojecteurs courte et ultra courte focale du site : rapport de projection de 0,8:1 ou moins, taille d’image selon le recul.',
      intro: 'Avec un rapport de projection de 1,2:1, il faut 2,1 m de recul pour 80 pouces. Une courte focale fait la même image à moins de 1,5 m ; une ultra courte focale se pose sur le meuble télé, à quelques centimètres du mur.',
      regles: [{ champ: 'ratio_min', max: 0.8, texte: 'rapport de projection de 0,8:1 ou moins' }],
      sections: [
        { h2: 'Courte ou ultra courte focale : quelle différence ?', p: ['Une courte focale a un rapport de projection de 0,5 à 0,8:1 environ. Elle se pose sur une table basse, à un peu plus d’un mètre du mur pour 80 pouces. Une ultra courte focale descend sous 0,4:1 et se pose sur le meuble télé, collée au mur.', 'Avec une courte focale, quelqu’un qui passe devant l’écran coupe encore le faisceau. Avec une ultra courte focale, jamais.'] },
        { h2: 'Ultra courte focale : quel mur faut-il ?', p: ['Le faisceau arrive presque à plat sur le mur : la moindre bosse se voit dans l’image. Un mur lisse ou un écran tendu évite les déformations.'] },
        { h2: 'Pour qui l’ultra courte focale est-elle un mauvais choix ?', p: ['Si le meuble télé n’est pas face au canapé ou si le mur est bosselé. Une courte focale comme le BenQ TK710STi (0,69 à 0,83:1) se pose alors sur une table basse, à 1,2 m du mur environ pour 80 pouces.'] },
      ],
    },
  ],
  // Page « Prix d'un vidéoprojecteur » (lib/prix.ts, propriétaire 06/12/2026) : fourchettes, prix médians et tranches
  // calculés depuis le catalogue et le relevé du jour. Une seule intention : « prix », pas « pas cher » (hubs budget).
  prix: {
    requetes: ['prix d’un vidéoprojecteur', 'prix du vidéoprojecteur', 'prix vidéoprojecteurs', 'vidéoprojecteur prix', 'prix vidéoprojecteur', 'combien coûte un vidéoprojecteur'],
    types: [
      { usage: 'videoprojecteur-portable', nom: 'portable' },
      { usage: 'videoprojecteur-4k', nom: '4K' },
      { usage: 'videoprojecteur-laser', nom: 'laser' },
      { usage: 'videoprojecteur-ultra-courte-focale', nom: 'ultra courte focale' },
    ],
    mesures: [
      { champ: 'lumens', titre: 'la luminosité médiane (ISO ou ANSI)', mode: 'mediane', unite: 'lumens' },
      { regle: { champ: 'definition_px', min: 3840, texte: '4K' }, titre: 'la part de modèles en 4K', mode: 'part' },
      { regle: { champ: '@lumiere', egal: 'laser', texte: 'laser' }, titre: 'la part de modèles laser', mode: 'part' },
    ],
    sections: [
      { h2: 'Que faut-il prévoir en plus du projecteur ?', p: [
        'Un écran ou une toile si le mur n’est ni lisse ni blanc mat : un crépi ou une peinture satinée brouille l’image bien avant la définition du projecteur.',
        'Un support de plafond pour un modèle de salon fixé en hauteur. La fiche de chaque modèle indique si la marque prévoit la fixation au plafond.',
        'Un câble HDMI certifié 18 Gbit/s ou plus pour une console ou un lecteur en 4K à 60 images par seconde.',
        'Une lampe de rechange, un jour, pour un modèle à lampe comme l’Epson EH-TW7100 : sa luminosité baisse avec les heures. Une source laser ou LED ne se remplace pas.',
      ] },
      { h2: 'Pourquoi un 4K laser coûte-t-il plus cher qu’un 1080p à LED ?', p: [
        'Le prix suit d’abord la lumière. En décembre 2026, tous les modèles du site qui annoncent plus de 3 000 lumens ISO ou ANSI ont une source laser, seule ou avec des LED.',
        'Le tableau des tranches donne, pour chaque tranche de prix, la luminosité médiane et la part de modèles 4K et laser, recalculées à chaque relevé.',
      ] },
    ],
  },
  // Hubs par budget générés par le moteur (lib/budgets.ts, propriétaire 06/12/2026) : tous les paliers naturels de la
  // niche, plus ceux déclarés ici pour garder une adresse ou ajouter du texte rédigé (complément du texte calculé).
  // Chiffres rédigés : catalogue.json, relevés Amazon du 05/12 et Fnac du 06/12/2026 ; à relire au prochain trimestre.
  budgets: {
    un: 'vidéoprojecteur',
    des: 'vidéoprojecteurs',
    slug: 'videoprojecteur',
    atouts: [
      { champ: 'lumens', titre: 'le plus de lumière', unite: 'lumens', complement: 'lumens_norme' },
      { champ: 'latence_ms', titre: 'la latence la plus faible pour jouer', unite: 'ms', sens: 'moins' },
    ],
    texteAmazon: 'Ils n’ont pas de note : définition et format viennent du titre Amazon. Vérifiez la définition native et les lumens ISO ou ANSI sur la fiche du fabricant.',
    paliers: [
      {
        slug: 'videoprojecteur-pas-cher',
        max: 800,
        // Recherches par mois (Semrush, 06/12/2026) : départage 800 et 1 000 € quand ils listent les mêmes modèles.
        volume: 20,
        court: 'Moins de 800 €',
        tuile: 'Les bons choix pas chers',
        ancre: 'budget=b1',
        titre: 'Meilleur vidéoprojecteur pas cher, sous 800 €',
        description: 'Comparatif des meilleurs vidéoprojecteurs pas chers à moins de 800 €, et les pièges des mini projecteurs à 60 € sur Amazon.',
        sections: [
          { h2: 'Que vaut un vidéoprojecteur à 60 € sur Amazon ?', p: ['Il affiche une image, sans plus. Ces modèles écrivent « 4K supportée » ou « compatible 4K » : ils acceptent un signal 4K, puis l’affichent en 1080p ou moins. Leurs « 9 000 lumens » n’ont pas de norme et ne se comparent à rien.', 'N’en achetez pas un pour remplacer une télé. Pour un dessin animé au plafond d’une chambre d’enfant, le risque se limite à 60 €.'] },
          { h2: 'Pourquoi aucun vidéoprojecteur 4K noté sous 800 € ?', p: ['Au relevé du 5 décembre 2026, le moins cher des modèles 4K du classement était l’Epson EH-TW7100, à 1 149 € à la Fnac. Les modèles sous 800 € de cette liste affichent tous du 1080p (1 920 × 1 080).', 'Les modèles vendus sur Amazon sous 800 € avec « 4K » dans le titre n’ont pas de note : le site ne classe un projecteur qu’après avoir lu la fiche de son fabricant.'] },
          { h2: 'Quelle image attendre pour moins de 800 € ?', p: ['La règle du site demande 500 lumens pour 100 pouces dans une pièce noire. Le TCL A1s (600 lumens ISO) et le XGIMI MoGo 4 Laser (550 lumens ISO) passent tout juste. Le Nebula Capsule 3 Laser (300 lumens ANSI) reste sous ce plancher : au calcul, ses lumens couvrent une image d’environ 85 pouces dans le noir complet. Le Samsung The Freestyle 2 n’annonce pas de lumens mesurés selon une norme.', 'En journée, aucun de ces modèles ne donne une grande image lisible : il faudrait 1 700 lumens pour 100 pouces.'] },
          { h2: 'Pour qui un vidéoprojecteur pas cher est-il un mauvais choix ?', p: ['Pour regarder le match l’après-midi dans un salon clair, et pour une image de plus de 100 pouces. Dans ces deux cas, comptez plus de 1 000 € : le BenQ TK710 annonce 3 200 lumens ANSI, le XGIMI Horizon 20 Max 5 700 lumens ISO.'] },
        ],
        faq: [
          { q: 'Un vidéoprojecteur à moins de 800 € remplace-t-il une télé ?', r: 'Le soir dans une pièce sombre, oui pour une image de 80 à 100 pouces. En journée, non : les modèles de cette liste annoncent 600 lumens au plus, trois fois moins que ce que demande une image de 100 pouces volets ouverts.' },
          { q: 'Les prix de cette page sont-ils à jour ?', r: 'Ils viennent du dernier relevé chez Amazon et à la Fnac, avec la date et l’heure sur chaque carte. Un modèle qui repasse au-dessus de 800 € quitte la liste au relevé suivant.' },
        ],
      },
      // Texte rédigé le 06/12/2026 (mission 16), gardé en complément. Tailles d'image : règle du site, 150 lumens par
      // m² d'image dans le noir et 300 en pénombre (lib/gc/salon.ts).
      {
        max: 200,
        tuile: 'Premier prix',
        sections: [
          { h2: 'Quelle image donne un projecteur de 250 lumens ?', p: ['Le XGIMI Vibe One annonce 250 lumens ISO. Avec la règle du site (150 lumens par m² d’image dans le noir), cela couvre une image d’environ 78 pouces volets fermés, lumière éteinte. En pénombre, avec une lampe allumée, l’image utile descend vers 55 pouces.', 'C’est la taille d’une grande télé. Pour un film le soir dans une chambre, ça suffit. Pour remplacer la télé du salon, non.'] },
          { h2: '« 4K supportée » : comment lire le titre d’un mini projecteur ?', p: ['Le mot qui compte est « natif ». Un titre qui dit « 4K supportée », « compatible 4K » ou « 4K 1080P » décrit le signal accepté par la prise HDMI, puis l’image est affichée dans la définition de la puce, souvent bien plus basse.', 'Les lumens posent le même problème. Un chiffre sans la mention ISO ou ANSI ne se compare à rien, et les mini projecteurs à 60 € affichent parfois plus de lumens que des modèles à 2 000 €.'] },
          { h2: 'Faut-il ajouter 50 ou 100 € ?', p: ['Pour 50 € de plus, non : le TCL C1, à 249 € sur Amazon le 5 décembre 2026, annonce 230 lumens ISO, moins que le Vibe One.', 'Pour 100 € de plus, oui si la pièce n’est pas tout à fait noire. Le XGIMI MoGo 2 Pro, à 299 €, annonce 430 lumens ISO : 1,7 fois plus de lumière, une image d’environ 100 pouces dans le noir et une latence publiée de 23 ms. Ces deux modèles sont sur la page des vidéoprojecteurs à moins de 300 €.'] },
          { h2: 'Pour qui un vidéoprojecteur à moins de 200 € suffit-il ?', p: ['Pour projeter un dessin animé au plafond d’une chambre d’enfant, pour une soirée film sur un drap tendu en vacances, pour essayer la projection avant d’y mettre 500 €. Dans ces trois cas, un mur clair et une pièce sombre comptent plus que le modèle.'] },
        ],
        faq: [
          { q: 'Existe-t-il un bon vidéoprojecteur à moins de 100 € ?', r: 'Aucun n’a de note sur le site : Amazon en vendait 20 sous 100 € au relevé du 5 décembre 2026, et le site n’a lu la fiche officielle d’aucun. Leurs lumens ne se comparent que s’ils portent la mention ISO ou ANSI. Pour un usage occasionnel dans le noir, ils affichent une image ; pour regarder un film entier, visez au moins 250 lumens ISO.' },
          { q: 'Pourquoi cette page n’a-t-elle qu’un modèle noté ?', r: 'Le site note un projecteur seulement après avoir lu sa fiche officielle, avec ses lumens ISO ou ANSI. Sous 200 €, peu de marques publient ces chiffres. La liste grandit quand un modèle noté passe sous 200 € ou quand une fiche est lue.' },
        ],
      },
      {
        max: 300,
        tuile: 'Portables à petit prix',
        sections: [
          { h2: 'Quel vidéoprojecteur à moins de 300 € choisir ?', p: ['Le XGIMI MoGo 2 Pro. Il a la meilleure note des trois (4/10) parce qu’il annonce le plus de lumière, 430 lumens ISO, et le son le plus fort, 16 W. Le TCL C1 (230 lumens ISO, 249 €) et le XGIMI Vibe One (250 lumens ISO, 198,55 €) ont 3,3/10.', 'Les trois notes restent basses. Le barème compte la définition, les lumens et la latence, et ces portables s’arrêtent à 1080p et à moins de 500 lumens.'] },
          { h2: 'Quelle taille d’image avec 230 à 430 lumens ?', p: ['Calcul avec la règle du site, 150 lumens par m² d’image dans le noir complet et 300 en pénombre :', 'MoGo 2 Pro : environ 100 pouces dans le noir, 72 pouces en pénombre. Vibe One : 78 et 55 pouces. TCL C1 : 75 et 53 pouces.', 'Au-delà, l’image s’agrandit quand même en reculant le projecteur, mais elle pâlit. Le noir devient gris dès qu’une lampe reste allumée.'] },
          { h2: 'Peut-on jouer sur un vidéoprojecteur à 300 € ?', p: ['Pour un jeu de plateforme ou de cartes, oui. Pour un jeu de tir ou de course, c’est limite : le MoGo 2 Pro annonce 23 ms de latence, au-dessus des 20 ms retenus par le site. TCL et XGIMI ne publient aucune latence pour le C1 et le Vibe One.'] },
          { h2: 'Un prix à 299 € tient-il ?', p: ['Le MoGo 2 Pro était à 299 € sur Amazon le 5 décembre 2026. Un euro de hausse au relevé suivant et il sort de cette liste ; une promotion sur un modèle à 349 € peut l’y faire entrer. Le prix et l’heure du relevé sont sur chaque carte.'] },
          { h2: 'Quand vaut-il mieux viser 400 ou 500 € ?', p: ['Quand la pièce n’est pas noire, ou pour une image de plus de 100 pouces. Le TCL A1s, à 399,99 € sur Amazon, annonce 600 lumens ISO : 40 % de plus que le MoGo 2 Pro. Le XGIMI MoGo 4 Laser, à 499 €, annonce 550 lumens ISO et 20 ms de latence. Les deux sont sur la page des vidéoprojecteurs à moins de 500 €.'] },
        ],
        faq: [
          { q: 'Un vidéoprojecteur à moins de 300 € a-t-il des applications de streaming ?', r: 'Ça dépend du modèle et du pays de vente : lisez la ligne « système » de la fiche avant d’acheter. Un projecteur sans application officielle se branche à une clé de streaming par la prise HDMI, quand il en a une.' },
          { q: 'Faut-il un écran pour un vidéoprojecteur à 300 € ?', r: 'Non. Un mur blanc mat et lisse suffit pour ces lumens. Un écran anti-lumière ambiante coûte souvent plus cher que le projecteur et ne rattrape pas une pièce trop claire.' },
        ],
      },
      {
        max: 500,
        tuile: 'Portables, laser compris',
        sections: [
          { h2: 'TCL A1s ou XGIMI MoGo 4 Laser ?', p: ['Le TCL A1s pour la lumière et le prix : 600 lumens ISO à 399,99 € sur Amazon le 5 décembre 2026. Le MoGo 4 Laser pour le jeu : XGIMI annonce 20 ms de latence, la limite retenue par le site, alors que TCL n’en publie pas pour l’A1s.', 'La source laser du MoGo 4 ne donne pas plus de lumière ici. Il annonce 550 lumens ISO, 50 de moins que l’A1s, pour 99 € de plus (499 € chez Amazon comme à la Fnac).'] },
          { h2: 'Quelle image attendre pour 500 € ?', p: ['Avec la règle du site (150 lumens par m² dans le noir, 300 en pénombre), l’A1s couvre environ 120 pouces volets fermés et 85 pouces avec une lampe allumée. Le MoGo 4 Laser : 115 et 81 pouces.', 'En plein jour, aucun modèle de cette liste ne donne une grande image lisible. Il faudrait 1 700 lumens pour 100 pouces, près de trois fois ce qu’annonce l’A1s.'] },
          { h2: 'Y a-t-il un vidéoprojecteur 4K à moins de 500 € ?', p: ['Aucun parmi les modèles notés. Sur Amazon, deux modèles vendus sous 500 € annonçaient la 4K dans leur titre au relevé du 5 décembre 2026. Le site ne les a pas notés : leur fiche officielle n’a pas encore été lue.', 'Le premier projecteur 4K noté, l’Epson EH-TW7100, coûtait 1 149 € à la Fnac le 6 décembre 2026.'] },
          { h2: 'Pour qui 500 € ne suffisent-ils pas ?', p: ['Pour regarder le match l’après-midi volets ouverts. Pour une image de plus de 120 pouces. Pour la 4K. Dans ces trois cas, la page des vidéoprojecteurs à moins de 1 500 € liste des modèles de 2 000 à 3 200 lumens.'] },
        ],
        faq: [
          { q: 'Le Nebula Capsule 3 Laser entre-t-il sous 500 € ?', r: 'Pas au relevé du 5 décembre 2026 : il était à 539,99 € sur Amazon et 758,06 € à la Fnac. Avec 300 lumens ANSI, il éclaire deux fois moins que le TCL A1s, vendu moins cher.' },
          { q: 'Un vidéoprojecteur à moins de 500 € remplace-t-il une télé ?', r: 'Le soir, dans une pièce sombre, pour une image de 80 à 100 pouces, oui. En journée, non. Comptez aussi une enceinte : les modèles de cette liste annoncent 16 W au plus.' },
        ],
      },
      {
        max: 1000,
        volume: 30,
        tuile: 'Avant la 4K',
        sections: [
          { h2: 'Existe-t-il un vidéoprojecteur 4K à moins de 1 000 € ?', p: ['Oui, sur Amazon, mais aucun n’a encore de note sur le site. Au relevé du 5 décembre 2026, 19 modèles vendus sous 1 000 € annonçaient la 4K dans leur titre, dont l’Epson EH-TW7000 à 899 €, le BenQ TK700 à 952,65 € et l’Epson EH-TW6250 à 842,07 €. Epson les vend en « 4K PRO-UHD », sa 4K par décalage de pixels.', 'Ces modèles entreront dans le classement quand leur fiche officielle aura été lue : lumens ISO, latence, rapport de projection. D’ici là, ils restent dans la grille Amazon sous la liste.'] },
          { h2: 'Que gagne-t-on à payer 1 000 € plutôt que 500 € ?', p: ['Parmi les modèles notés, rien en lumière. Le Nebula Capsule 3 Laser, à 539,99 € sur Amazon le 5 décembre 2026, annonce 300 lumens ANSI : deux fois moins que le TCL A1s à 399,99 €. Le Samsung The Freestyle 2 (520,28 € à la Fnac) n’annonce pas de lumens normés et n’a pas de note.', 'Avec 1 000 € de budget, deux choix tiennent la route : un portable noté à moins de 500 €, ou environ 150 € de plus pour l’Epson EH-TW7100, en 4K et à 3 000 lumens ISO.'] },
          { h2: 'Ultra courte focale à moins de 1 000 € : quelles options ?', p: ['Aucune parmi les modèles notés. Le moins cher, le Samsung The Premiere LPU7D, était à 1 257,07 € sur Amazon le 5 décembre 2026 ; le XGIMI Mira à 1 390 €. Sur Amazon, trois modèles courte focale passaient sous 1 000 €, sans note.', 'Une ultra courte focale se pose à quelques centimètres du mur. Sous 1 000 €, une longue focale posée au fond de la pièce donne plus de lumière pour le même prix.'] },
          { h2: 'Pour qui un vidéoprojecteur à moins de 1 000 € est-il le bon budget ?', p: ['Pour une pièce sombre et une image de 100 pouces au plus, surtout avec un portable qu’on range après le film. Pour le sport en journée ou la 4K, la page des vidéoprojecteurs à moins de 1 500 € est plus utile.'] },
        ],
        faq: [
          { q: 'Les modèles à moins de 1 000 € sont-ils les mêmes qu’à moins de 800 € ?', r: 'Au relevé des 5 et 6 décembre 2026, oui pour les modèles notés : aucun ne coûtait entre 800 et 1 000 €. Une promotion sur un modèle 4K à 1 149 € ou plus change la liste au relevé suivant.' },
          { q: 'L’Epson EH-TW7100 passe-t-il parfois sous 1 000 € ?', r: 'Le site suit son prix chaque jour chez Amazon et à la Fnac. Le 6 décembre 2026, il était à 1 149 € à la Fnac et 1 206,53 € sur Amazon. S’il passe sous 1 000 €, il apparaît ici au relevé suivant.' },
        ],
      },
      {
        max: 1500,
        tuile: 'La 4K lumineuse',
        sections: [
          { h2: 'Quel vidéoprojecteur 4K à moins de 1 500 € choisir ?', p: ['Le BenQ TK705i pour la note : 8,5/10, 3 000 lumens ANSI et 5 ms de latence annoncés, à 1 271,68 € sur Amazon le 5 décembre 2026. Son rapport de projection de 1:1 demande environ 2,2 m de recul pour 100 pouces.', 'Le XGIMI Horizon 20 (8/10, 1 290 €) pour le son et la lumière : 3 200 lumens ISO, triple laser, 24 W de haut-parleurs. Le BenQ TK710 (7,3/10, 1 339,01 €) annonce aussi 3 200 lumens ANSI, en laser, et 4,2 ms de latence.', 'L’Epson EH-TW7100 est le moins cher des 4K, à 1 149 € à la Fnac le 6 décembre 2026. C’est le seul de la liste à lampe.'] },
          { h2: 'Peut-on regarder un film en plein jour avec un projecteur à 1 500 € ?', p: ['Oui pour 100 pouces. La règle du site demande 1 700 lumens volets ouverts, et les six modèles 4K de cette liste annoncent de 2 000 à 3 200 lumens selon une norme. Le XGIMI Mira, à 2 000 lumens ISO, a le moins de marge : gardez-le pour la fin de journée ou une image plus petite.'] },
          { h2: 'Ultra courte focale à moins de 1 500 € : Samsung ou XGIMI ?', p: ['Le XGIMI Mira (7,7/10, 1 390 €) donne 80 à 120 pouces collé au mur, avec un rapport de 0,175:1. Le Samsung The Premiere LPU7D (7,1/10, 1 257,07 €) annonce plus de lumière, 2 500 lumens ISO, et 30 W de son, mais Samsung ne publie pas son rapport de projection : la taille d’image selon la distance ne se calcule pas.'] },
          { h2: 'Pour jouer, lequel prendre sous 1 500 € ?', p: ['Comparez à la même définition et à la même fréquence. XGIMI annonce 1 ms pour l’Horizon 20 et le Mira (en 1080p à 240 Hz pour le Mira) ; BenQ annonce 5 ms pour le TK705i et 4,2 ms pour le TK710. Tous passent sous les 20 ms retenus par le site.'] },
          { h2: 'Pour qui 1 500 € est-il trop ?', p: ['Pour un usage le soir dans une chambre, ou un projecteur qu’on emporte. Un portable noté à moins de 500 € fait ce travail pour trois fois moins cher, en 1080p.'] },
        ],
        faq: [
          { q: 'Pourquoi le Hisense C2 Ultra n’est-il pas dans la liste ?', r: 'Au relevé du 6 décembre 2026, son meilleur prix était de 1 513,69 € à la Fnac, 13,69 € au-dessus du palier. Il est sur la page des vidéoprojecteurs à moins de 2 000 €.' },
          { q: 'Lampe ou laser à ce prix ?', r: 'Sur les six modèles 4K de la liste, un seul a une lampe, l’Epson EH-TW7100. Les autres utilisent une source laser ou LED. Avant d’acheter un modèle à lampe, regardez le prix de la lampe de rechange sur la fiche de la marque.' },
        ],
      },
      {
        max: 2000,
        tuile: 'Ultra courte focale et laser',
        sections: [
          { h2: 'Que gagne-t-on entre 1 500 et 2 000 € ?', p: ['De la lumière, d’abord. Le XGIMI Horizon 20 Max annonce 5 700 lumens ISO à 1 990 € sur Amazon le 5 décembre 2026, presque deux fois plus que les 4K à 1 300 €. L’Epson EH-LS650B (3 600 lumens ISO, 1 699 €) et le XGIMI Mira Pro (3 000 lumens ISO, 1 690 €) donnent la même lumière qu’une longue focale à 1 300 €, mais collés au mur.', 'Le Mira Pro a la meilleure note de cette tranche, 8,3/10. Le BenQ TK710STi (7,5/10, 1 698,99 € à la Fnac) est la seule courte focale de la liste : environ 1,2 m de recul pour 80 pouces.'] },
          { h2: 'Quelle ultra courte focale entre 1 500 et 2 000 € ?', p: ['Entre 1 500 et 2 000 €, quatre modèles notés, à comparer sur trois points. La lumière : 3 600 lumens ISO pour l’Epson EH-LS650B, 3 000 pour le XGIMI Mira Pro, 3 000 lumens ANSI pour le Hisense PX3-Pro, 2 300 lumens ISO pour le XGIMI Aura 2. Le son : 60 W pour l’Aura 2, 50 W pour le PX3-Pro, 36 W pour le Mira Pro, 20 W pour l’EH-LS650B. Le jeu : 1 ms annoncée pour le Mira Pro en 1080p à 240 Hz, 20 ms pour l’Epson et l’Aura 2, jusqu’à 30 ms pour le PX3-Pro.', 'Pour un salon clair, l’Epson. Pour remplacer aussi la barre de son, l’Aura 2. Pour jouer, le Mira Pro.'] },
          { h2: 'Trois modèles à 1 990, 1 998,99 et 1 999 € : faut-il se méfier ?', p: ['Non, mais leur place ici est fragile. Le XGIMI Horizon 20 Max (1 990 €), le Valerion VisionMaster Pro2 (1 998,99 € à la Fnac) et le XGIMI Aura 2 (1 999 €) sortent de la liste au premier euro de hausse. Le prix et l’heure du relevé sont sur chaque carte.'] },
          { h2: 'Pour qui 2 000 € est-il trop ?', p: ['Pour une pièce noire et une image de 100 pouces : à partir de 500 lumens ISO, la lumière suffit, et le BenQ TK705i (8,5/10) coûtait 1 271,68 € le 5 décembre 2026. Les 700 € d’écart paient de la lumière en plus pour le jour, ou la pose contre le mur.'] },
        ],
        faq: [
          { q: 'Faut-il un écran spécial au-delà de 1 500 € ?', r: 'Pour une ultra courte focale dans un salon clair, un écran anti-lumière ambiante conçu pour ce type de projecteur garde le contraste. Pour une longue focale dans une pièce sombre, un mur blanc mat suffit.' },
          { q: 'L’Epson EH-LS800B vaut-il les 400 € de plus ?', r: 'Il annonce 4 000 lumens ISO, contre 3 600 pour l’EH-LS650B, une image jusqu’à 150 pouces et la fixation au plafond. Pour un salon qui reste clair l’après-midi, la différence se voit ; dans une pièce sombre, l’EH-LS650B suffit.' },
        ],
      },
    ],
  },
  reculs: [
    {
      slug: 'videoprojecteur-ultra-courte-focale',
      meta: { titres: ['Vidéoprojecteur ultra courte focale : {lequel} choisir pour votre mur ?'], descriptions: ['Posé à 30 à 60 cm du mur, un ultra courte focale remplace la télé sans support au plafond. Les modèles du site dès {des}[, avec la taille d’image][ et les lumens].'] },
      court: 'Ultra courte focale',
      sujet: 'ultra courte focale',
      ancre: 'type=ust',
      titre: 'Quel vidéoprojecteur ultra courte focale choisir ?',
      description: 'Comparatif des meilleurs vidéoprojecteurs ultra courte focale : taille d’image à 30 à 60 cm du mur, lumens ISO et prix du jour.',
      intro: 'Posé sur le meuble télé, à quelques centimètres du mur, le projecteur ne gêne personne et l’ombre des passants ne coupe pas l’image. Entrent ici les modèles qui donnent 80 pouces ou plus entre 30 et 50 cm du mur, d’après leur rapport de projection publié.',
      distances: [0.3, 0.4, 0.5, 0.6],
      decide: [0.3, 0.4, 0.5],
      pose: 'mur',
      sections: [
        { h2: 'Faut-il un meuble spécial pour une ultra courte focale ?', p: ['Le projecteur se pose sur le meuble télé, objectif tourné vers le mur. Le plateau doit être assez profond pour le boîtier (le Samsung The Premiere LPU7D pèse 9,2 kg, l’Epson EH-LS800B 12,3 kg) et une prise doit être à portée de câble.', 'Le bas de l’image commence juste au-dessus du projecteur : plus le meuble est haut, plus l’image monte sur le mur. La barre de son se place sur le côté ou au mur, jamais devant l’objectif.'] },
        { h2: 'D’où se mesure la distance ?', p: ['Les marques comptent le plus souvent depuis l’objectif ou l’arrière du boîtier. Quelques centimètres changent la taille d’image d’une ultra courte focale : vérifiez le schéma d’installation de la notice avant de choisir un meuble.'] },
        { h2: 'Combien de lumens dans un salon clair ?', p: ['La règle du site vise 1 700 lumens pour 100 pouces volets ouverts. L’Epson EH-LS800B annonce 4 000 lumens ISO, l’Epson EH-LS650B 3 600, le XGIMI Mira Pro 3 000 et le Hisense PX3-Pro 3 000 lumens ANSI. Le XGIMI Mira (2 000 lumens ISO) se garde pour la fin de journée.'] },
        { h2: 'Quel mur ou quel écran pour une ultra courte focale ?', p: ['Le faisceau arrive presque à plat sur le mur : la moindre bosse se voit dans l’image. Un mur lisse ou un écran tendu évite les déformations.', 'Dans un salon clair, un écran anti-lumière ambiante conçu pour l’ultra courte focale renvoie la lumière venue d’en bas vers le canapé et absorbe celle du plafond et des fenêtres. Un écran classique ou anti-lumière pour projecteur longue focale ne fait pas ce tri.'] },
        { h2: 'Pourquoi le Samsung The Premiere LPU7D manque-t-il au tableau ?', p: ['Samsung ne publie pas le rapport de projection sur sa fiche française : aucune taille d’image ne se calcule. Le LPU7D annonce 2 500 lumens ISO, 30 W de son et une image jusqu’à 120 pouces ; sa fiche est dans le classement général.'] },
        { h2: 'Pour qui l’ultra courte focale est-elle un mauvais choix ?', p: ['Si le meuble télé n’est pas face au canapé, ou si le mur est bosselé. Pour jouer aussi : le Hisense PX3-Pro annonce jusqu’à 30 ms en mode Jeu, au-dessus des 20 ms retenus par le site. Une courte focale comme le BenQ TK710STi (0,69 à 0,83:1) se pose alors sur une table basse, à 1,2 m du mur environ pour 80 pouces.'] },
      ],
      faq: [
        { q: 'Peut-on fixer une ultra courte focale au plafond ?', r: 'Rarement, et seulement si la fiche le prévoit. Parmi les modèles du site, seul l’Epson EH-LS800B l’annonce ; l’EH-LS650B et le Samsung The Premiere LPU7D ne se fixent pas au plafond.' },
        { q: 'Une ultra courte focale remplace-t-elle une télé de 85 pouces ?', r: 'Pour la taille, oui : le XGIMI Mira donne 80 à 120 pouces et l’Epson EH-LS800B jusqu’à 150 pouces. Pour le noir en plein jour, non : même avec un écran anti-lumière ambiante, une télé garde plus de contraste volets ouverts.' },
      ],
    },
    {
      slug: 'videoprojecteur-2-3-metres',
      meta: { titres: ['Vidéoprojecteur pour 2 à 3 m de recul : quelle taille d’image ?'], descriptions: ['Entre 2 et 3 m du mur, la taille d’image dépend du rapport de projection. Les modèles qui donnent 80 pouces ou plus à 2,5 m, calculés à 2, 2,5 et 3 m[, dès {des}].'] },
      court: '2 à 3 m',
      sujet: 'avec 2 à 3 m de recul',
      titre: 'Vidéoprojecteur avec 2 à 3 m de recul : la taille d’image',
      description: 'Les vidéoprojecteurs du site qui donnent 80 pouces ou plus à 2,5 m, avec la taille d’image calculée à 2, 2,5 et 3 m.',
      intro: 'Un salon courant laisse 2 à 3 m entre le meuble du fond et le mur. Entrent ici les modèles qui donnent 80 pouces ou plus à 2,5 m, d’après leur rapport de projection publié.',
      distances: [2, 2.5, 3],
      decide: [2.5],
      pose: 'salon',
      sections: [{ h2: 'Et si le recul fait moins de 2 m ?', p: ['Regardez les courtes focales : le BenQ TK710STi annonce un rapport de 0,69:1, soit environ 1,2 m pour 80 pouces.'] }],
    },
    {
      slug: 'videoprojecteur-3-5-metres',
      meta: { titres: ['Vidéoprojecteur pour 3 à 5 m de recul : {lequel} pour une grande image ?'], descriptions: ['Dans une grande pièce, le projecteur se pose loin du mur. Les modèles qui tiennent 4 m de recul dans leurs tailles d’image publiées, calculés à 3, 4 et 5 m[, dès {des}].'] },
      court: '3 à 5 m',
      sujet: 'avec 3 à 5 m de recul',
      titre: 'Vidéoprojecteur avec 3 à 5 m de recul : grande image',
      description: 'Les vidéoprojecteurs du site qui tiennent 4 m de recul dans leurs tailles d’image publiées, calculs à 3, 4 et 5 m.',
      intro: 'Avec 4 m de recul, un rapport de 1,2:1 donne 150 pouces. Encore faut-il que la marque annonce une image aussi grande : le Freestyle 2 s’arrête à 100 pouces, le Capsule 3 Laser à 120.',
      distances: [3, 4, 5],
      decide: [4],
      pose: 'salon',
      sections: [{ h2: 'Pourquoi un zoom optique aide-t-il ici ?', p: ['Le zoom réduit l’image sans bouger le projecteur. Avec 5 m de recul, l’Epson EH-TW7100 (1,32 à 2,15:1) garde une image de 100 pouces environ ; sans zoom, il faudrait avancer le projecteur.'] }],
    },
    {
      slug: 'videoprojecteur-plafond',
      meta: { titres: ['Vidéoprojecteur au plafond : bien le choisir selon la distance au mur'], descriptions: ['Vous voulez fixer le vidéoprojecteur au plafond et libérer le salon ? Retrouvez les modèles prévus pour, la distance au mur pour 100 pouces et le prix du jour.'] },
      court: 'Au plafond',
      sujet: 'à fixer au plafond',
      // Search Console 06-09/12/2026 : « projecteur plafond » et « videoprojecteur plafond » (44 impressions, position 35 à 43) ;
      // l'ancien titre « … à fixer au plafond » séparait les deux mots. « projecteur image plafond » : position 4,5.
      titre: 'Vidéoprojecteur au plafond',
      reponse: 'à fixer au plafond',
      description: 'Vidéoprojecteur au plafond : les modèles dont la fiche prévoit la fixation, la distance au mur pour 100 pouces et le prix du jour Amazon et Fnac.',
      intro: 'Fixé au plafond, le projecteur libère la table basse. Entrent ici les modèles dont la fiche prévoit la fixation au plafond (projection inversée) et qui donnent 80 pouces ou plus à 3 m.',
      distances: [2.5, 3, 3.5, 4],
      decide: [3],
      pose: 'plafond',
      sections: [
        { h2: 'Que prévoir avant de percer ?', p: ['Un support adapté (vérifiez s’il est fourni), une prise au plafond et un câble HDMI assez long. Le poids publié sur chaque fiche dit quel support prendre.'] },
        { h2: 'Le ventilateur s’entend-il au-dessus du canapé ?', p: ['Oui, si le projecteur est fixé juste au-dessus des têtes. Les fiches officielles annoncent 26 dB pour le BenQ TK705i et 32 dB pour l’Epson EH-TW7100 en mode normal : 6 dB d’écart, qui s’entendent dans un dialogue calme.', 'Fixez-le plutôt au-dessus du mur du fond et réglez la taille avec le zoom. Le XGIMI Horizon S Max et le Valerion VisionMaster Pro2 ne publient aucun niveau sonore.'] },
        { h2: 'Peut-on projeter l’image sur le plafond ?', p: ['Oui, avec un projecteur orientable posé au sol ou sur une table de nuit, pour un film allongé. Le Samsung The Freestyle 2 pivote sur son socle et pèse 0,8 kg, mais reste en 1080p. Cette liste garde les projecteurs fixés au plafond et tournés vers le mur.'] },
      ],
    },
  ],
  guide: {
    slug: 'choisir-videoprojecteur',
    meta: { titres: ['Choisir un vidéoprojecteur : les 4 mesures à prendre chez vous'], descriptions: ['Recul, lumière, pose et usage : les 4 mesures à prendre chez vous avant d’acheter un vidéoprojecteur, avec les chiffres des fabricants[ et les modèles qui vont avec].'] },
    titre: 'Choisir un vidéoprojecteur : 4 mesures à prendre chez vous',
    description: 'Recul, lumière, pose et usage : les 4 mesures à prendre chez vous avant d’acheter un vidéoprojecteur, avec les chiffres des fabricants.',
    intro: 'Mesurez la pièce avant de comparer les fiches. Le recul et la lumière du jour écartent la moitié des modèles, et ils se prennent avec un mètre ruban et un coup d’œil aux fenêtres.',
    sections: [
      { h2: 'Combien de recul faut-il pour 100 pouces ?', p: ['Largeur d’image = distance ÷ rapport de projection. Avec un rapport de 1,2:1, 100 pouces (2,21 m de large) demandent 2,66 m de recul. Une ultra courte focale à 0,25:1 fait la même image à 55 cm du mur.', 'Le rapport de projection figure sur chaque fiche officielle. Sans lui, aucune taille d’image ne se calcule.'] },
      { h2: 'Combien de lumens selon la pièce ?', p: ['La règle du site compte 150 lumens par m² d’image dans une pièce noire, 300 en pénombre et 600 en plein jour. Pour 100 pouces, cela fait 500, 800 et 1 700 lumens.', 'Ne comparez que des lumens mesurés selon une norme (ISO 21118 ou ANSI). Un « 9 000 lumens » sans norme sur un mini-projecteur à 60 € ne veut rien dire.'] },
      { h2: 'Table, plafond ou meuble télé ?', p: ['Sur une table au fond de la pièce, tous les modèles classiques conviennent. Au plafond, il faut une fixation prévue par la marque. Contre le mur, seule une ultra courte focale fait une grande image.'] },
      { h2: 'Quelle latence pour jouer ?', p: ['20 ms ou moins en mode Jeu, à la définition de votre console. BenQ annonce 16,7 ms en 4K 60 Hz sur le TK710, Valerion 15 ms sur le VisionMaster Pro2.'] },
      { h2: 'Quelle taille d’image pour la distance du canapé ?', p: ['Pour un film, l’image doit remplir 30 à 40 degrés de votre champ de vision. Assis à 3 m, cela donne une image de 1,6 à 2,2 m de large, soit 73 à 99 pouces. À 4 m, on passe à 97 à 131 pouces.', 'Plus petit, on regarde une télé posée loin. Plus grand, on tourne la tête pour suivre les sous-titres.'] },
      { h2: 'Laser, LED ou lampe : laquelle choisir ?', p: ['Une lampe s’use : sa luminosité baisse avec les heures et il faut la remplacer, avec une pièce de rechange vendue par la marque. Un laser ou des LED durent en général toute la vie du projecteur dans un salon, et s’allument sans temps de chauffe.', 'Le triple laser (rouge, vert et bleu séparés) couvre plus de couleurs qu’un laser simple, qui passe par une roue de phosphore. La source figure sur chaque fiche.'] },
      { h2: 'Un mur blanc suffit-il ?', p: ['Dans le noir, un mur blanc mat et lisse donne déjà une belle image avec un projecteur posé au fond de la pièce. Une toile ajoute un blanc régulier et des bords nets.', 'Dans un salon clair avec une ultra courte focale, un écran anti-lumière ambiante renvoie la lumière du projecteur vers le canapé et absorbe celle des fenêtres. Le noir redevient noir en plein après-midi.'] },
      { h2: 'Faut-il ajouter une barre de son ?', p: ['Les haut-parleurs intégrés vont de quelques watts sur un portable à 30 W sur le Samsung The Premiere LPU7D. Pour un film d’action, une barre de son branchée en HDMI ARC ou eARC change la soirée, si le projecteur a cette prise : elle est indiquée sur la fiche du fabricant.'] },
      { h2: 'Que veut dire « 4K par décalage de pixels » ?', p: ['La plupart des projecteurs 4K grand public ont une puce 1080p dont l’image bouge très vite, quatre fois par image, pour afficher les 8,3 millions de points de la 4K. Vu du canapé sur 100 pouces, l’écart avec une 4K native reste faible. L’écart de prix, lui, se compte en milliers d’euros.'] },
      { h2: 'Quel piège éviter sur Amazon ?', p: ['« 4K supporté » veut dire que le projecteur accepte un signal 4K, puis l’affiche en 1080p ou moins. N’achetez pas un modèle qui ne publie ni sa définition native ni ses lumens normés.'] },
    ],
  },
  guides: {
    titre: 'Conseils pour choisir et installer son vidéoprojecteur',
    description: 'Quel vidéoprojecteur choisir, à quelle distance le poser, mur ou toile, lumens ANSI ou ISO : nos guides et comparatifs, chiffres des fabricants à l’appui.',
    intro: 'Quelle taille d’image à 3 m, comment fixer le projecteur au plafond, que valent les lumens annoncés sur Amazon : on répond avec les chiffres publiés par les fabricants.',
    themes: [
      {
        slug: 'choisir',
        nom: 'Choisir',
        titre: 'Quel vidéoprojecteur choisir ?',
        description: 'Des sélections courtes pour un besoin que les classements du site ne couvrent pas, avec un lien vers le classement qui va avec.',
        intro: [
          'Ces guides répondent à un besoin précis qu’aucun classement du site ne couvre encore. Pour un vidéoprojecteur 4K, portable, laser ou à moins de 800 €, la bonne page reste le classement de cette famille : il est trié par note et mis à jour au prix du jour.',
          'Chaque sélection donne ses règles d’entrée en chiffres et renvoie vers le classement d’où viennent les modèles.',
        ],
      },
      {
        slug: 'installer',
        nom: 'Installer',
        titre: 'Installer son vidéoprojecteur',
        description: 'Distance au mur, fixation au plafond, mur ou toile, réglages et son : les guides pour installer un vidéoprojecteur chez vous, avec les mesures.',
        intro: [
          'Un vidéoprojecteur bien choisi déçoit s’il est mal placé. Le recul fixe la taille de l’image, la surface fixe le contraste, et une fixation au plafond se prépare avant de percer.',
          'Ces guides donnent les mesures à prendre et les calculs à faire, modèle par modèle quand la fiche du fabricant publie le rapport de projection.',
        ],
      },
      {
        slug: 'comprendre',
        nom: 'Comprendre',
        titre: 'Lire la fiche technique d’un vidéoprojecteur',
        description: 'Lumens ANSI et ISO, rapport de projection, DLP et LCD, laser et LED, décalage de pixels, HDR, keystone : les mots des fiches expliqués avec des chiffres.',
        intro: [
          'Les fiches de vidéoprojecteurs mélangent les unités et les noms de marque. Un « 4K » peut être une image affichée ou un signal accepté, et deux chiffres de lumens ne se comparent que s’ils suivent la même norme.',
          'Ces guides expliquent chaque terme avec les chiffres publiés par Epson, BenQ, XGIMI ou Hisense, pour lire une fiche sans se faire avoir.',
        ],
      },
      {
        slug: 'comparer',
        nom: 'Comparer',
        titre: 'Comparatifs vidéoprojecteur',
        description: 'Duels entre deux vidéoprojecteurs notés et comparaisons de technologies : tableau côte à côte, notes, prix du jour et verdict selon la pièce et le budget.',
        intro: [
          'Les duels opposent deux modèles du classement, ceux que les acheteurs mettent face à face avant de payer. Le tableau reprend les fiches officielles ligne à ligne, la note vient du même barème que le classement, et le verdict change selon la lumière de la pièce, le recul et l’usage.',
          'Les guides de ce thème comparent aussi des technologies, quand la question porte sur la façon dont l’image est fabriquée plutôt que sur un modèle.',
          'Le verdict de chaque duel est calculé, jamais écrit à la main : celui qui a le plus de lumens normés gagne la pièce claire, la plus faible latence publiée gagne les jeux, le prix relevé le jour même départage les budgets. Une valeur que la marque ne publie pas ne fait gagner personne.',
        ],
      },
      {
        slug: 'usages',
        nom: 'Usages',
        titre: 'Un vidéoprojecteur pour jouer, le foot ou le jardin',
        description: 'Jeux vidéo, match en journée, chambre, soirée dehors : ce que demande chaque usage en lumens, en latence et en taille d’image.',
        intro: [
          'Un match à 15 h, une partie en ligne et un film dans le jardin ne demandent pas le même projecteur. Le premier veut des lumens, la deuxième une latence courte, le troisième une batterie.',
          'Ces guides chiffrent chaque usage et renvoient vers le classement de la famille qui y répond.',
        ],
      },
    ],
  },
  duels,
  marques: [
    {
      id: 'xgimi',
      nom: 'XGIMI',
      // Titre, méta et texte écrits le 11/12/2026 (Search Console : « videoprojecteur xgimi », position 26 à 28). Faits : fiches fr.xgimi.com lues les 2 et 6/12/2026.
      meta: { titres: ['Vidéoprojecteur XGIMI : Mira, Horizon ou MoGo, lequel choisir ?'], descriptions: ['Mira Pro : 100 pouces à 39 cm du mur, 3 000 lumens ISO. Horizon 20 : zoom optique, 3 ms en 4K. MoGo 4 Laser : 2,5 h sur batterie[. Dès {des} au prix du jour].'] },
      titre: 'Vidéoprojecteur XGIMI : Mira, Horizon ou MoGo, lequel choisir ?',
      description: 'XGIMI Mira Pro : 100 pouces à 39 cm du mur, 3 000 lumens ISO. Horizon 20 : zoom optique, 3 ms en 4K. MoGo 4 Laser : 2,5 h sur batterie.',
      intro: 'Contre le mur, sur le meuble télé, le XGIMI Mira Pro donne 100 pouces à 39 cm avec 3 000 lumens ISO : c’est le mieux noté de la marque. Si le canapé fait face au mur à 2,7 m ou plus, l’Horizon 20 garde 3 200 lumens ISO et ajoute un zoom optique. Les MoGo, en 1080p, vont dans la chambre ou au jardin.',
      texte: [
        { h2: 'Mira Pro ou Horizon 20 : lequel pour votre salon ?', p: ['Le Mira Pro se pose au pied du mur, avec un rapport de 0,175:1. Il n’a pas de zoom optique : pour agrandir l’image, on le recule de quelques centimètres sur le meuble, qui doit donc être assez profond.', 'L’Horizon 20 se place derrière le canapé ou au plafond, sa fiche prévoyant la fixation. Son zoom de 1,2 à 1,5:1 donne 100 pouces entre 2,66 m et 3,32 m du mur, sans déplacer le projecteur. Les deux affichent une 4K par décalage de pixels, d’après leurs fiches.'] },
        { h2: 'Quel XGIMI pour jouer sur console ?', p: ['Le Mira, le Mira Pro, l’Horizon 20 et l’Horizon 20 Max annoncent 1 ms en 1080p à 240 Hz, en mode Jeu. En 4K à 60 Hz, le rythme d’une PS5, seuls les deux Horizon publient un chiffre : 3 ms.', 'Les MoGo annoncent 20 à 27 ms en 1080p à 60 Hz, avec la correction automatique du trapèze coupée. Activée, elle porte le délai jusqu’à 60 ms d’après XGIMI.'] },
        { h2: 'Pourquoi éviter le MoGo 3 Pro pour projeter dehors ?', p: ['Il pèse 1,1 kg mais n’a pas de batterie : il faut une prise, ou un bloc externe vendu à part. Il n’était plus en vente chez Amazon ni à la Fnac au relevé du 10/12. Pour le jardin, le MoGo 4 Laser annonce 2,5 h de vidéo en mode Éco, avec 550 lumens ISO.', 'Autre piège, le bruit. XGIMI annonce 28 dB pour les Mira, mais mesurés en « mode faible bruit » d’après la fiche, ce qui ne se compare pas au mode normal des autres marques.'] },
      ],
    },
    {
      id: 'epson',
      nom: 'Epson',
      // Méta écrite le 16/12/2026 (Search Console : « projecteur epson », 22 affichages, position 51).
      meta: {
        titres: ['Projecteur Epson : ultra courte focale, de salon ou portable ?'],
        descriptions: ['EH-LS800B : 4 000 lumens ISO posé contre le mur. EH-TW7100 : 4K par décalage de pixels, au fond du salon. EF-61W : 700 lumens, à emporter[. Dès {des}][ au prix du jour].'],
      },
      intro: 'Epson fabrique des projecteurs 3LCD : ultra courtes focales laser EH-LS, projecteurs à lampe EH-TW et petits Lifestudio Pop à LED (EF-61W). Sa 4K « PRO-UHD » vient d’un décalage de pixels, écrit dans ses notes.' },
    { id: 'benq', nom: 'BenQ', intro: 'BenQ publie la latence à plusieurs fréquences, de 4,2 ms en 1080p 240 Hz à 16,7 ms en 4K 60 Hz sur les TK710. Gammes W (cinéma) et TK (salon et jeux).' },
    { id: 'hisense', nom: 'Hisense', intro: 'Hisense vend des projecteurs triple laser sous VIDAA : PX3-Pro en ultra courte focale, C2 Ultra sur pied orientable.' },
    {
      id: 'samsung',
      nom: 'Samsung',
      // Titre et méta écrits le 08/12/2026 (Search Console : « projecteur samsung », « retroprojecteur samsung », position 20 à 26).
      meta: { titres: ['Vidéoprojecteur Samsung : The Premiere ou The Freestyle 2, dès {des}', 'Vidéoprojecteur Samsung : The Premiere ou The Freestyle 2 ?[ Avis]'], descriptions: ['The Premiere LPU7D : ultra courte focale 4K laser, 2 500 lumens ISO, posée contre le mur. The Freestyle 2 : 0,8 kg en 1080p, orientable vers le plafond.'] },
      titre: 'Vidéoprojecteur Samsung : The Premiere ou The Freestyle 2 ?',
      description: 'The Premiere LPU7D : ultra courte focale 4K laser, 2 500 lumens ISO, posée contre le mur. The Freestyle 2 : 0,8 kg en 1080p, orientable vers le plafond.',
      intro: 'Pour le salon, c’est le Samsung The Premiere LPU7D : une ultra courte focale 4K laser de 2 500 lumens ISO, posée sur le meuble télé contre le mur. Pour projeter au plafond d’une chambre, The Freestyle 2 pèse 0,8 kg et pivote sur son socle, mais reste en 1080p. Les deux tournent sous Tizen, le système des téléviseurs Samsung.',
      texte: [
        { h2: 'À qui le Samsung The Premiere LPU7D ne convient-il pas ?', p: ['Aux joueurs, d’abord : Samsung ne publie pas sa latence, et le filtre « Jeux » du site demande 20 ms au plus. Pour une console, le BenQ TK710 annonce 16,7 ms en 4K à 60 Hz.', 'À ceux qui veulent calculer leur image avant d’acheter, ensuite : Samsung ne donne pas le rapport de projection du LPU7D, seulement une image de 120 pouces au plus. Sans ce chiffre, la distance au mur pour 100 pouces ne se calcule pas. Il pèse 9,2 kg et ne se fixe pas au plafond d’après sa fiche.'] },
        { h2: 'Pourquoi The Freestyle 2 n’a-t-il pas de note ?', p: ['Samsung annonce 550 « LED Lumen », une unité maison qui n’est ni la norme ISO ni la norme ANSI. Le site note un projecteur seulement avec des lumens mesurés selon une norme : The Freestyle 2 reste donc sans note.', 'Sa fiche officielle, lue le 2 décembre 2026, donne un rapport de 1,2:1 (100 pouces à 2,66 m), 5 W de son et 30 dB. Samsung l’y marque « non disponible à la vente » ; Amazon et la Fnac le vendaient encore au relevé du 7 décembre.'] },
      ],
    },
    { id: 'tcl', nom: 'TCL', intro: 'TCL vend de petits projecteurs sous Google TV en 1080p natif : le C1 et le C2 GO, sur un cardan orientable de 285°, et l’A1s. Ses fiches publient les lumens ISO mais pas la latence.' },
    { id: 'nebula', nom: 'Nebula', intro: 'Nebula (groupe Anker) vend des portables à batterie, dont le Capsule 3 Laser.' },
    { id: 'xiaomi', nom: 'Xiaomi', intro: 'Xiaomi vend le Smart Projector L1 Pro, un 1080p sous Google TV de 2 kg. Sa fiche française annonce 400 lumens ISO, avec le numéro du rapport de mesure ISO 21118.' },
    { id: 'wanbo', nom: 'Wanbo', intro: 'Wanbo vend de petits projecteurs LED sous VIDAA ou Android TV, dont le Cube 2S sur rotule orientable de 230°. Sa fiche publie les lumens ANSI, pas la latence.' },
    { id: 'viewsonic', nom: 'ViewSonic', intro: 'ViewSonic vend des projecteurs de bureau (gammes PA et LS) et de petits LED sur batterie comme le M1X. Ses fiches européennes donnent les lumens LED du M1X, sans norme ANSI ni ISO.' },
    { id: 'formovie', nom: 'Formovie', intro: 'Formovie vend la gamme Xming, des 1080p sous Google TV. L’Episode Two annonce 300 lumens ISO et 10 ms de latence en HDMI 2.1.' },
    {
      id: 'valerion',
      nom: 'Valerion',
      intro: 'Valerion vend des projecteurs triple laser 4K avec zoom optique, dont le VisionMaster Pro2.',
      texte: [{ h2: 'Le Valerion VisionMaster Pro2 est-il fait pour jouer ?', p: ['Valerion annonce 4 ms de latence en 1080p à 240 Hz, 8 ms à 120 Hz et 15 ms en 4K à 60 Hz. Sur une console en 4K, comptez donc 15 ms : moins que les 20 ms du filtre « Jeux » du site.', 'Son zoom optique (rapport de 0,9 à 1,5:1) laisse le choix de la place : 100 pouces entre 2 m et 3,3 m du mur, sur une étagère ou au plafond.'] }],
    },
  ],
  autres: {
    slug: 'videoprojecteurs-amazon',
    titre: 'Autres vidéoprojecteurs vendus sur Amazon',
    description: 'Les vidéoprojecteurs vendus sur Amazon.fr hors classement : photo, prix relevé chaque nuit, filtre par marque, prix, 4K ou Full HD, format et courte focale.',
    intro: 'Le classement note chaque modèle d’après sa fiche officielle. Amazon.fr en vend bien plus : les voici, une fiche par modèle (les couleurs sont regroupées), avec la photo et le prix relevés cette nuit. Ils n’ont pas de note. Format, définition et focale viennent du titre Amazon, à vérifier sur la fiche du fabricant avant d’acheter : beaucoup de mini projecteurs à moins de 150 € écrivent « 4K » pour un signal accepté, pas pour l’image affichée.',
  },
  prefixeMarque: '/videoprojecteur-',
  indexMarques: {
    slug: 'marques-videoprojecteur',
    meta: { titres: ['Quelle marque de vidéoprojecteur choisir ? XGIMI, Epson, BenQ…'], descriptions: ['XGIMI, Epson, BenQ, Hisense, Samsung, Nebula ou Valerion : quelle marque de vidéoprojecteur choisir, modèle par modèle[ et au prix du jour][, avec la note de chacun].'] },
    titre: 'Quelle est la meilleure marque de vidéoprojecteur ?',
    description: 'XGIMI, Epson, BenQ, Hisense, Samsung, Nebula ou Valerion : quelle marque de vidéoprojecteur choisir, modèle par modèle et au prix du jour.',
    intro: 'Chaque marque publie ses chiffres à sa façon : lumens ISO ou ANSI, latence à 60 ou 240 Hz. Les pages marque rangent leurs modèles par la même note sur 10.',
    sections: [
      {
        h2: 'Quelle marque fait quel genre de vidéoprojecteur ?',
        p: [
          'Epson, BenQ, Optoma, ViewSonic et Acer viennent du projecteur de bureau et de salle de cours. Epson utilise trois panneaux LCD, les autres une puce DLP. Leurs modèles de salon se posent au fond de la pièce ou se fixent au plafond.',
          'XGIMI, Dangbei, Formovie, Wanbo et Yaber vendent des projecteurs connectés, avec les applications de streaming intégrées, du petit modèle sur batterie à l’ultra courte focale.',
          'Samsung, LG et Hisense viennent de la télévision et reprennent le système de leurs téléviseurs : Tizen chez Samsung, webOS chez LG, VIDAA chez Hisense.',
          'La marque ne fait pas la note. Chez XGIMI, plus de 6 points séparent le mieux noté du moins bien noté, parce que la gamme va du petit portable à 450 lumens au projecteur de salon à 5 700 lumens.',
        ],
      },
    ],
  },
  // Pages Promo / Black Friday + marque et Idée cadeau (propriétaire, 11/12/2026) : lancement progressif, XGIMI, Epson et
  // BenQ d'abord ; Samsung, Hisense et TCL à ajouter quand elles auront 3 modèles notés (rédaction VP).
  promos: {
    marques: ['xgimi', 'epson', 'benq'],
    criteres: 'la pièce, le recul et l’usage',
    cadeau: {
      budgets: [300, 500, 1000],
      motsProfils: 'jeux, films, petite pièce, voyage',
      choisir: {
        h2: 'Comment choisir un vidéoprojecteur à offrir ?',
        p: [
          'Trois questions suffisent : où sera-t-il utilisé (salon, chambre, dehors), à quelle distance du mur, et pour quoi faire (films, jeux, sport) ? La réponse dirige vers un profil ci-dessus.',
          'Si vous ne connaissez pas la pièce, un modèle portable ou orientable se pose partout et pardonne une mauvaise estimation du recul.',
        ],
      },
      profils: [
        { nom: 'Pour un ado qui joue', usage: 'videoprojecteur-gaming', question: 'Quel vidéoprojecteur offrir à un ado qui joue ?', phrase: 'Pour un ado qui joue sur console : 20 ms de latence ou moins annoncés en mode Jeu, mesure à lire sur chaque fiche.', lien: 'Tous les vidéoprojecteurs pour jouer' },
        { nom: 'Pour un cinéphile', usage: 'videoprojecteur-4k', question: 'Quel vidéoprojecteur offrir à un cinéphile ?', phrase: 'Pour les films : une image 4K, décalage de pixels compris, et des lumens normés pour garder le contraste.', lien: 'Tous les vidéoprojecteurs 4K' },
        { nom: 'Pour un petit salon', usage: 'videoprojecteur-courte-focale', question: 'Quel vidéoprojecteur offrir pour un petit salon ?', phrase: 'Pour une pièce sans grand recul : une courte focale fait une grande image à moins de 1,5 m du mur.', lien: 'Tous les vidéoprojecteurs courte focale' },
        { nom: 'Pour un nomade', usage: 'videoprojecteur-portable', question: 'Quel vidéoprojecteur offrir à un nomade ?', phrase: 'Pour le jardin, la chambre ou les vacances : un portable, avec batterie intégrée ou annoncé portable par la marque.', lien: 'Tous les vidéoprojecteurs portables' },
      ],
    },
  },
  noteMethode: 'Note sur 10 tirée des fiches des fabricants. Aucun projecteur n’a été essayé par le site.',
}
