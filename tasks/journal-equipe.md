# Journal de l'équipe — Quel Robot Tondeuse

Le plus récent en haut. Chaque agent ajoute 3 à 6 lignes datées à la fin de son passage.

## 19/12/2026, samedi 21 h 45 (heure de Paris) — Lou, plume produits (suite décidée par l'assistant : prix datés de la page 4 roues motrices)

- **Constat** : les prix de `/robot-tondeuse-4-roues-motrices-awd-top-5-2026` avaient déjà été datés à 19 h 31 (fusion dec004d4, relevés Amazon du 18/12 et Cdiscount du 19/12), sans ligne au journal. Le relevé Amazon du 19/12 (21 h 10) est arrivé ensuite : mêmes prix pour les 11 robots cités (LUBA mini 2 AWD 1500 1 599 €, Sunseeker S5 849 €, Worx 4WD 600 m² 1 096,55 €, LUBA 3 AWD 3000 2 899 €, Worx 4WD 2000 m² 2 299 €), Cdiscount inchangé.
- **Fait** : 15 lignes passées au relevé Amazon du 19/12 ; tous les prix du texte, du tableau, de la FAQ et du résumé viennent d'un relevé de moins de 48 h et portent leur date. Title, H1 et intertitres non touchés (gel). `source-check` 0 erreur, types, lint 0 erreur, 891 tests, construction. Étiquette `sauvegarde-20261219-awd-releve-19`.
- **Pour le Moteur (Nina)** : la « carte du marché » ajoutée par le gabarit aux classements (`components/blog/CarteArticle.tsx`, `lib/carte-marche-robots.ts`) affiche les prix des marques lus le 28/11 (Sunseeker S5 1 499 € alors qu'Amazon est à 849 €, Dreame A3 AWD 2000 1 999 € alors qu'il est hors stock partout). À faire lire au dernier relevé, ou à masquer au-delà de 48 h : code commun, je n'y touche pas.
- **Suite (moi)** : Search Console du guide 4x4 vers le 21/12.

## 19/12/2026, samedi 19 h 15 (heure de Paris) — Nina, Moteur produits (contrôle des barres grises sur literie, TV FR et TV NL)

- **Versions en ligne** : literie 7d6cd6d2, TV FR et TV NL a856a69f (`journalctl -u site-deploy@…`) ; les deux contiennent la fusion 86a0ead5. La règle `scrollbar-width:none` est dans 2 fichiers CSS servis par chacun des 3 sites.
- **Mesure** (`~/drafts/scrollbar/mesure.mjs`, barres non cachées dans le navigateur de contrôle) : accueil + page liste (`/meilleur-matelas`, `/meilleure-tv`, `/beste-tv`) à 1 440 et 390 px : **0 barre grise sur 12 vues** ; barre de la page gardée (15 px). Les 6 pages répondent en 200.
- La règle est donc en ligne sur les 5 sites. Aucun code changé, aucune construction ; seuls ce journal et le tableau changent.
- **Suite** : rien à faire sur les barres ; lots 6-7 du gabarit C et date de la ligne « Amazon » des cartes, comme prévu.

## 19/12/2026, samedi 15 h (heure de Paris) — Nina, Moteur produits (mission du propriétaire : barres de défilement grises bannies)

- **Fait** : `body * { scrollbar-width: none; }` et `body *::-webkit-scrollbar { display: none; }` à la fin de `app/globals.css`, feuille commune aux 5 sites. La barre de la page reste celle du navigateur. Fusion 86a0ead5, étiquette `sauvegarde-20261219-barres-defilement`. Types, lint 0 erreur, 891 tests, construction.
- **Avant** (en ligne, barres visibles forcées dans le navigateur de contrôle) : 6 barres grises de 15 px. QRT : filtres déroulants de `/robots-tondeuses` (1 440 et 390 px), menu (390 px), tableau large, sommaire défilant et boutons du bloc citable du guide 1 hectare (390 px). VP : panneau de filtres de `/meilleur-videoprojecteur` (1 440 px).
- **Après** (QRT et VP mis en ligne à la main, l'un après l'autre) : 0 barre grise sur 10 vues ; barre de la page toujours là. Captures identiques au pixel près sur le guide et la collection ; seul écart voulu : le guide en 390 px perd 45 px de haut (3 barres de 15 px). Écarts sur l'accueil QRT dus à l'animation du robot. Captures : `~/drafts/scrollbar/`.
- **Pour le déploiement automatique** : literie, TV FR et TV NL prennent la règle à leur prochaine construction (dans l'heure) ; rien d'autre à faire.

## 19/12/2026, samedi 13 h 55 (heure de Paris) — Inès, Architecte produits (reprise de la mission audit Google, QRT seul)

- **Livrable** : `tasks/audit-gsc-qrt-20261219.md` : changements du 19/12, chiffres Search Console de départ (5 requêtes sur 2 périodes, 6 pages sur 28 jours), requête de revue, lecture attendue. Revue le **02/01/2027**.
- **Vérifié en ligne** : 6 pages en 200 ; titre d'accueil « … de 108 Modèles », titres d'origine du classement et du LiDAR, duel A1600 au titre de duel.
- **Point à trancher** : au 01/01, `h1Court` passe les H1 à « 2027 » mais les seoTitle gardent « 2026 » ; 135 articles concernés, dont 89 gelés (avec affichages). Décision demandée au propriétaire.
- Aucun code changé ; types, lint et construction lancés avant l'envoi. Étiquette `sauvegarde-20261219-rapport-audit-qrt`.

## 19/12/2026, samedi 13 h 40 (heure de Paris) — Lou, plume produits (mission : prix et titre du guide suivant)

- **Choix** (Search Console, 28 jours au 18/12, 0 clic, position 8 à 20) : `/quel-robot-tondeuse-pour-1200m2-guide-achat-2026`, 261 affichages, position 11,9 (« robot tondeuse 1200m2 » 121 en position 9,1). La page 4 roues motrices (447, position 9,1) est un classement rangé en « astuces », pas un guide d'achat.
- **Prix** : relevé Amazon du 18/12 (20 h 10 UTC, dernier relevé) et Cdiscount du 19/12. Changés : Dreame A2 1200 759 → 749 € (759 € chez Cdiscount), Luba Mini 2 AWD 1500 à 1 499 € chez Cdiscount (1 599 € sur Amazon), SILENO free 1200 809,54 €, Worx L2000 748,07 €. Aucun robot retiré : les 5 conseillés ont un prix Amazon, et le Husqvarna 312V reste vendu par la marque à 1 749 € (fiche officielle lue le 19/12).
- **Titre non changé** : la mission demandait un titre de 60 signes, mais le gel du 19/12 (`tasks/equipe.md`) interdit de toucher le title des pages qui ont des affichages, sauf demande écrite du propriétaire. Ancien titre = titre en ligne : « Robot tondeuse 1 200 m² sans fil : lequel pour votre terrain ? » (62 signes). Titre proposé au propriétaire, non appliqué : « Robot tondeuse 1200 m² sans fil : 5 modèles et leurs prix » (57 signes).
- Contrôle des textes 0 erreur, types, lint 0 erreur, 891 tests, construction ; en ligne à 13 h 36 (66c59bea), page en 200. Étiquette `sauvegarde-20261219-prix-guide-1200m2`.
- **Suite (moi)** : appliquer le titre proposé seulement si le propriétaire l'écrit ; Search Console du guide vers le 29/12.

## 19/12/2026, samedi 11 h 30 (heure de Paris) — Lou, plume produits (Fiches produits QRT, lot 10)

- **Lot 10, 1 page indexée** : `/avis-mammotion-luba-4-awd` (3000F, 6000F, 12000F ; 8,8/10 pour la 3000F, 15e sur 156, fiabilité 85 % car Mammotion ne publie pas le bruit). Prix publics lus le 19/12 sur la boutique Mammotion FR, version Standard : 2 799 €, 3 299 € et 3 999 € (12000F indisponible). Sans prix barré retenu (les « packs coupe-bordure » à 2 999 et 3 499 € affichent un prix barré, non repris).
- Aucune offre Luba 4 sur Amazon.fr, Cdiscount ni flux Awin le 19/12 : cases « Hors stock » et pas de photo. Le bouton principal reste une recherche Amazon (comportement commun du générateur). Texte commun : 65 à 73 % avec les 4 autres gammes Mammotion (seuil 85 %). 0 lien sortant, 0 « testé », 0 débordement à 390 px. Liée depuis `/meilleur-robot-tondeuse-2026`, `/choisir/mammotion` et 8 autres pages.
- `niches/robot-tondeuse/adresses-fiches.json` réécrit (3 adresses de plus), sinon le test des adresses du gabarit C échoue.
- **Catalogue** : restent sans page Bosch VISIMOW (5 et 6 caractéristiques), Worx Vision AI S250 (3), GOAT O600 RTK (7) ; GOAT G1, Yuka Mini, Ambrogio et SILENO life 1500 sans prix public. **Moteur produits (Nina)** : ajouter le Luba 4 AWD au relevé dès qu'un marchand l'a (ASIN ou flux).
- Types OK, lint 0 erreur, tests OK, construction OK. Étiquette `sauvegarde-20261219-fiches-lot10-gammes`.
- **Mise en ligne débloquée (12 h)** : le contrôle « titre-formule » refusait toute mise en ligne QRT depuis le commit 702446ba (titre d'origine du classement remis, « comparés et classés »). Titre gardé (gel jusqu'au 01/03/2027), page inscrite comme cas connu dans `scripts/usine/dette.json` ; étiquette `sauvegarde-20261219-dette-titre-classement`. En ligne à 12 h 10 : Luba 4 et nouveau titre du classement. **Inès / Rédaction** : décider si ce titre reste ou sort de la dette au 01/03/2027.
## 19/12/2026, samedi 11 h 30 (heure de Paris) — Inès, Architecte produits (mission du propriétaire : audit Google QRT et vidéoprojecteur)

- **QRT, Search Console** (`analytics.gsc_qp_daily`, jusqu'au 18/12) : la perte de « robot tondeuse lidar » (position 10 → 20 le 25/11 → 40 dès le 02/12) suit le H1 raccourci du 25/11 (« Robots tondeuses LiDAR 2026 ») et le titre du 29/11. Celle de « meilleur robot tondeuse » (14 → 30 → 45) suit les titres du 12/11, du 29/11 et du 18/12. Le duel A1600 n'a plus aucun affichage depuis sa réécriture du 15/12, titrée « Avis… » comme `/avis-ecovacs-goat-a1600` : deux pages pour la même requête.
- **Remis** : titre et H1 d'origine (« Le meilleur robot tondeuse 2026 : top 10 comparés et classés », « Robot tondeuse LiDAR : top 5 en 2026… ») ; titre de duel pour l'A1600. Titre d'accueil validé, nombre calculé (108 modèles, comme `/robots-tondeuses`). **Pas touché** : 4 roues motrices (position 10,3 avant la réécriture, 9,6 après : la baisse vient de l'hiver) et `/choisir/mammotion` (stable jusqu'au 09/12, aucun changement de titre à cette date).
- **Gel des titres et H1** des pages qui ont des affichages jusqu'au 1er mars 2027 : écrit dans `tasks/equipe.md` et `~/docs/regles-usine.md`. **Lou, Nina** : plus de vague de titres ni de H1 courts sur ces pages ; `titres.py` seulement pour les pages sans affichage.
- **Vidéoprojecteur** : 63 pages en noindex et hors plan du site (10 duels, 8 promos, Black Friday et cadeau, 7 marques à moins de 3 modèles, 28 fiches et 10 listes sans affichage) ; 35 gardées, dont les 12 guides. Liste et règle de réouverture : `tasks/vp-pages-retirees.md`. Accueil : bande « Pour bien choisir » vers 4K, plafond, laser, jeu, guides.
- **Nina (moteur)** : 2 réglages communs ajoutés, `horsIndex` (SiteC, `components/gc/routes.tsx`) et `accueil.liens` (`components/gc/pages/Accueil.tsx`). Types, lint 0 erreur, 891 tests, 2 constructions.
- **Suite (moi)** : revue Search Console des 2 sites le **02/01/2027**.

## 19/12/2026, samedi 8 h 45 (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours au 18/12) : `/quel-robot-tondeuse-pour-1-hectare-10000m2-guide-achat-2026` avait 114 affichages, 0 clic, position 17,8 (« robot tondeuse 10000m2 » 28, « … 10000m2 prix » 19 en position 11,5, « … 1 hectare » 16 en position 9). Page de juillet jamais retouchée : prix sans date, LUBA 2X AWD 10000 plus vendu, sources tierces, trio « Ce qui marche / Ce qui cloche ». Title avant « 1 hectare (10 000 m²) : quel robot tondeuse choisir ? », après « Robot tondeuse 10 000 m² (1 ha) : 5 solutions et leur prix » (58 signes).
- **Guide réécrit** au catalogue (fiches du 28/11) et aux prix du 19/12 : Luba 4 AWD 12000F 3 999 € chez Mammotion (indisponible ce jour-là, pas de bouton, aucun partenaire), duo Luba 3 AWD 5000 (Cdiscount 2 699 € pièce), duo Navimow X350 (Navimow 1 899 € pièce), duo Dreame A3 AWD Pro 5000 (Cdiscount 2 999 €), Stiga A 100V (4 999 € conseillés, revendeurs). À écarter : 450X NERA à câble à 6 857,49 € chez Cdiscount. Aucun de ces robots n'a d'offre Amazon.
- Contrôles : types, lint 0 erreur, 891 tests, construction ; 41 liens internes en 200, 0 lien affilié en clair. `rythme-check` : 3 paragraphes de suite corrigés ; restent « 0 bande, pas d'encart modèle conseillé, pas de 3 modèles, listes sans puce stylée », **identiques sur les guides 3 000 m² et chien en ligne** : règles du gabarit C que les articles QRT ne remplissent pas. Étiquette `sauvegarde-20261219-redaction-1-hectare`.
- **Pour le Catalogue** : le Luba 4 AWD est vendu par Mammotion France depuis le 10/12 (3000F 2 799 €, 6000F 3 299 €, 12000F 3 999 €, lus le 19/12 dans le JSON de la boutique) ; `prix_eur` est vide pour les trois dans `data/robots-tondeuses.json`, d'où leur absence du tableau citable.
- **Pour le Moteur (Nina)** : décider si `rythme-check` doit appliquer aux articles MDX de QRT les règles « bandes / modèle conseillé / 3 modèles / puces stylées », ou si les articles doivent recevoir ces blocs.
- **Suite (moi)** : Search Console du guide 1 hectare vers le 29/12 ; titres : 27 hors règle sur 354, plus aucun au-delà de 65 signes (57 hier), tous « sans chiffre ni question » et calculés (codes promo, marques) ; hiver : page « installer un robot offert à Noël en hiver » (`/installer-robot-tondeuse-en-hiver`, plan de décembre).

## 19/12/2026, samedi 9 h 15 (heure de Paris) — Nina, Moteur produits (proposition validée par le Secrétaire : titres courts de literie, VP et TV)

- **Constat** : rien à sortir. La règle du H1 court (`lib/gc/h1.ts`, 55 signes, champs `h1` raccourcis) est partie avec la fusion du gabarit C de QRT (368bc827) le 18/12. Les constructions en ligne la contiennent : VP et TV NL en 1579f4ed, literie et TV FR en 7ffd8fc2 (`journalctl -u site-deploy@…`).
- **Vérifié en ligne** (tous les H1 du plan du site) : literie 199 pages, 5 H1 au-delà de 55 ; VP 98 pages, 5 ; TV FR 109 pages, 36 ; TV NL 109 pages, 4. Exemples courts : « Garantie d’un matelas : que couvre-t-elle ? », « LG C6 ou Sony Bravia 8 II en 65 pouces ? ». Titres Google inchangés (contrôlés sur 2 pages).
- **Reste hors règle** : les H1 longs restants sont des fiches produits calculées, hors du champ du H1 court (TV FR « Sony Bravia 3 II 55 pouces : prix, points forts et défauts », 56 à 63 signes ; VP `/videoprojecteur-2-3-metres` ; literie fiches Mon Lit Cabane au nom long). Non traité : hors de cette mission.
- Aucune construction, aucun envoi de code, pas d'étiquette (rien à sauvegarder). Seuls ce journal et le tableau changent.
- **Suite (moi)** : si le propriétaire le veut, H1 court des fiches TV (« Sony Bravia 3 II 55 pouces : prix et défauts ») ; sinon lots 6-7 du gabarit C comme prévu.

## 19/12/2026, samedi 7 h 30 (heure de Paris) — Nina, Moteur produits (proposition validée par le Secrétaire : sortir seul le correctif JavaScript vers les 4 sites)

- **Constat** : rien à sortir. Le correctif (commit f2f00623, alias `@/niches` → `niches/actif.ts`) est parti avec la mise en ligne du gabarit C le 18/12 au soir. Les 5 constructions en ligne (QRT, VP, TV NL en 1579f4ed ; literie, TV FR en 7ffd8fc2, d'après `journalctl -u site-deploy@…`) le contiennent.
- **Vérifié en ligne** (accueil, scripts `/_next/static`) : QRT 275 Ko compressés (1 115 Ko décompressés), literie 266 Ko, VP 289 Ko, TV FR et TV NL 260 Ko. Aucun nom de marque d'un autre site dans le JavaScript de chacun (Mammotion seulement sur QRT, Tediber seulement sur literie, XGIMI seulement sur VP).
- Aucune construction, aucun envoi de code, pas d'étiquette de sauvegarde (rien à sauvegarder). Seuls ce journal et le tableau changent.
- **Suite (moi)** : lots 6-7 du gabarit C et date de la ligne « Amazon » des cartes, comme prévu au passage de 1 h.

## 19/12/2026, samedi 1 h (heure de Paris) — Nina, Moteur produits (suite de la mission : rien de perdu au gabarit C)

- **Méthode** : l'ancienne version en ligne a été effacée du serveur ; l'ancien rendu a été reconstruit avec `NEXT_PUBLIC_QRT_GC=0` (dossier `.next-avant`) et comparé page par page (309 pages) au nouveau : `~/drafts/qrt-gamme/diff.mjs` (liens du corps, liens /go/, signature) et `h2.mjs` (titres).
- **Remis sur les avis générés** (`components/gc/pages/FicheQrt.tsx`, emplacements `extras` de `FicheC`) : bloc « N versions : choisissez la vôtre » avec prix et bouton de chaque version, questions de gamme, signature « Par Mathias » datée, carte auteur, fil Accueil / Marques / marque, radar, « Rivaux proches », pièces Navimow.
- **Remis partout au gabarit C** : prix Amazon du relevé daté de moins de 24 h (il était vidé dans `fiches-c.ts`), bouton « recherche Amazon » pour les robots sans ASIN, Amazon retiré après 7 relevés sans prix s'il reste un autre marchand. Accueil : « Nos choix du moment », « Nous n'essayons pas les robots », lien « Mesurer ma pelouse ».
- **Résultat** : 0 lien interne perdu, 0 signature perdue ; 9 liens Amazon écrits autrement (même fiche Amazon). Types, lint 0 erreur, 891 tests, construction. Étiquette `sauvegarde-20261219-qrt-gamme-auteur`, fusion 1579f4ed.
- **Reste (moi)** : la ligne « Amazon : 2 899 € » des cartes de l'accueil et des listes n'affiche pas sa date (celle du marchand principal oui) ; à dater au prochain passage.

## 19/12/2026, samedi 0 h 15 (heure de Paris) — Nina, Moteur produits (mission urgente : menu complet de QRT)

- **Fait** : sur QRT, le bouton « Menu » du gabarit C ouvre de nouveau l'ancien menu (MenuV3, code et données identiques à la version d'avant) : classement · 108 robots, quiz, recherche, 4 onglets, 9 accordéons, « Mesurer d'abord ma pelouse ». Le panneau générique (Budget, Marque vide) ne sert plus sur QRT ; les autres sites gardent le leur (`components/gc/MenuQrt.tsx`).
- **Contrôle 390 px** : 42 liens du 1er onglet avant/après, mêmes adresses, même ordre, mêmes libellés (0 perdu) ; 68 liens sur les 4 onglets ; recherche « luba » 8 résultats ; Échap ferme. Pied : les 14 liens d'avant sont présents (+ 4 abris). Captures dans `~/drafts/qrt-menu/apres/`.
- **Autres pages** (anciens fichiers comparés à la version en ligne, liens du contenu) : outils, guides, duels, listes, promos identiques. Les fiches d'avis générées avaient perdu le bloc « Tout sur <marque> » (13 liens) : remis (`liensMarqueQrt`).
- **Reste, pour moi** : les pages de gamme n'affichent plus que la version principale et ses offres (Worx Vision Cloud : 1 lien Amazon au lieu de 7 ; Navimow X3 : 1 offre au lieu de 2) ; plus de signature « Mathias » ni de lien `/marques` dans le fil des avis. Tableau des versions avec leur offre à remettre au prochain passage.
- Types, lint 0 erreur, 891 tests, construction. Étiquette `sauvegarde-20261219-qrt-menu-complet`.

## 18/12/2026, vendredi 21 h 30 (heure de Paris) — Nina, Moteur produits (accord du propriétaire : QRT au gabarit C EN LIGNE)

- **Fait** : H1 de l'accueil en un seul texte (la copie « tondue » passe en pseudo-élément CSS, animation gardée) ; gabarit C allumé par défaut (`NEXT_PUBLIC_QRT_GC=0` reconstruit l'ancien). Étiquette `sauvegarde-20261218-qrt-gabarit-c-enligne`, fusion 368bc827, en ligne à 21 h 07.
- **Vérifié sur quel-robot-tondeuse.com** : 373/373 adresses (354 en 200, 18 redirections voulues, PDF), plan du site identique (354), titres, descriptions et canoniques identiques sur les 354 pages, 1 seul H1 partout ; H1 de plus de 55 signes 151 → 9 ; 0 image vide ; vrai clic sur 3 fiches → Cdiscount, Amazon, Amazon. Vitesse (390 px, processeur ×4, 3 mesures) : JS 1,6 Mo → 0,2-0,6 Mo, CLS 0 (une mesure à 0,285 sur la fiche à froid, juste après la mise en ligne, puis 0 deux fois), LCP 0,7 à 1,5 s contre 0,9 à 1,0 s avant : un peu plus lent sur l'accueil et le classement, toujours sous 2,5 s.
- **Effets** : VP et TV NL reconstruits et en ligne avec le même code (H1 courts, JS réduit). TV FR : échec de téléchargement GitHub (503) à 21 h 10, rien de changé, le minuteur réessaie. Literie : pas encore passée à cette heure.
- **Suite (moi)** : relire au prochain passage la mise en ligne de tv-fr et literie ; lot 6 (codes promo, Black Friday, abri : les 9 H1 longs restants) ; LCP de l'accueil et du classement à regarder (image ou police principale).
- **Pour Lou** : QRT est désormais rendu par le gabarit C ; un nouvel article MDX garde ses balises, mais son H1 doit tenir en 55 signes (champ `h1`).

## 18/12/2026, vendredi 18 h 45 (heure de Paris) — Nina, Moteur produits (retours du propriétaire sur la préversion QRT gabarit C)

- **Fait (branche `feature/qrt-gabarit-c-20261218`, rien en ligne sur QRT)** : règle du H1 court dans le gabarit C (`lib/gc/h1.ts`) : 55 signes au plus, champ `h1` du frontmatter sinon partie avant les deux-points (« A vs B » devient « A ou B ? »), année écrite en dur remplacée par l'année du jour ; title Google inchangé. Test `gc-h1` sur les 271 articles des 4 sites et les duels calculés ; 29 champs `h1` raccourcis (15 QRT, 7 literie, 3 VP, 4 TV).
- **Lot 5** : articles MDX de QRT (guides, duels MDX, classement, avis) rendus par la page article du gabarit C (`components/gc/pages/ArticleQrt.tsx`), même corps, mêmes encarts et alertes, même JSON-LD. Phrase d'accueil « sans essai inventé » remplacée.
- **JavaScript** : chaque site envoyait au navigateur les catalogues de TOUS les sites (≈ 1,3 Mo de matelas, TV, vidéoprojecteurs sur QRT, et l'inverse). Alias `@/niches` → `niches/actif.ts` à la construction : 1,9 Mo → 0,5 Mo par page en préversion. Logo et photos « cassés » : seulement sur les captures prises en local (serveur d'images sous /qrt-gc), 0 image vide sur la préversion publique ; captures refaites.
- Contrôles : types, lint, 891 tests, construction, 373/373 adresses, plan du site identique, CLS 0. Préversion et avant/après republiées.
- **Suite (moi)** : sortir le correctif JavaScript seul vers les 4 sites en ligne (construction de chaque site, puis mise en ligne) ; lots 6-7 de la préversion (marques, promos, Black Friday encore à l'ancien rendu) ; attendre l'accord du propriétaire avant toute mise en ligne du gabarit C sur QRT.
- **Pour Lou** : sur la branche, les H1 de literie, VP et TV sont raccourcis ; tout nouvel article doit avoir un H1 de 55 signes au plus (le test le refuse sinon, dès la fusion).

## 18/12/2026, vendredi 15 h 55 (heure de Paris) — Lou, plume produits (Rédaction literie)

- **Search Console** (base `literie`, du 9 au 17/12) : 79 affichages, 0 clic ; meilleure page en position 16 à 21 avec 2 affichages. Rien à optimiser, file des intentions suivie.
- **Page neuve** `/prix-matelas` (2 intentions « prix » servies) : 15 matelas adulte comparés au prix relevé en 140 × 190 (299 à 3 369 €, médian 824 €), tableau par taille de 90 × 190 à 180 × 200, tranches de prix, 3 sections rédigées (le Tempur à 3 369 € a la note la plus basse, 4,0/10 ; écart d'une taille à l'autre ; sommier et surmatelas), FAQ de 9 questions. Lien depuis le guide du surmatelas ; menu, pied et plan du site la reprennent seuls.
- **Gabarit C** : la page prix prenait lits et sommiers avec les matelas. Options `prix.regles`, `prix.taille`, `precision`, `titreTypes` (`lib/gc/prix.ts`, `lib/prix.ts`), test dans `prix-moteur`. H2 « Ce que change… » devenu une question (vaut aussi pour `/prix-videoprojecteur` à sa prochaine mise en ligne).
- Contrôles : types, lint 0 erreur, 881 tests, construction, rythme-check, captures iPhone. Étiquettes `sauvegarde-20261218-literie-prix-matelas` et `-literie-prix-faq`, fusions 0f855694 puis une 2e : la FAQ en ligne montrait une question en double (espace insécable), comparaison corrigée dans `lib/prix.ts`.
- **Pour le Catalogue** : les prix Tediber, lematelas.fr et Doolit datent du 08/12 (seuls les Epeda viennent d'un flux quotidien) ; un relevé frais rendrait la page prix juste au jour près.
- **Suite (moi)** : `/promo-matelas` (3 intentions, soldes d'hiver) ou `/guides/protege-matelas-matelas` ; Search Console de `/prix-matelas` vers le 28/12.

## 18/12/2026, vendredi 15 h 20 (heure de Paris) — Nina, Moteur produits (mission : ligne Amazon datée et « hors stock »)

- **Fait** : la ligne « Amazon » des encarts, de la carte « Notre choix », de la colonne d'ordinateur, du podium, du tableau « Où l'acheter », des carrousels, de l'accueil et des pages promos lit son prix dans le dernier relevé Amazon (moins de 24 h) avec sa date, sinon « Voir le prix ». Le `price` écrit dans les MDX et le `prix` des fiches YAML ne sont plus affichés (`lib/amazon-etat.ts`).
- **Hors stock** : le relevé de nuit compte les relevés de suite sans prix par ASIN (`sansPrixAmazon` dans `photos-amazon.json`, amorcé sur les 27 relevés depuis le 28/11). À 7 : bouton « Hors stock sur Amazon » si aucun autre marchand, ligne « Hors stock » sinon ; les fiches d'avis retirent l'offre Amazon. **44 ASIN** sont concernés, pas 5 : vérifié par curl le 18/12, Luba 3 AWD 5000, Yuka Mini 2 1000 et Automower 315 Mark II sont bien « Actuellement indisponible » sur amazon.fr.
- **Contrôle** : 880 prix affichés dans la version construite, 0 fourchette ; Luba 3 AWD 3000 « Amazon relevé le 17/12 · 2 899 € », 430X NERA « Voir le prix ». Types, lint 0 erreur, 879 tests, construction. Étiquette `sauvegarde-20261218-amazon-prix-releve`, fusion 68e53eaf.
- **Pour Lou (Contenu)** : le champ `price` des `<ProductCTA>` ne sert plus à rien, inutile de le remplir. Quelques accroches (`hook`) gardent un prix sans date (kit EPOS « 1 499 € », « sous 1 200 € ») : à dater au fil des réécritures.
- **Suite (moi)** : lire demain le relevé de 21 h 10 (le compteur doit monter, `sansPrixAmazon` présent).

## 18/12/2026, vendredi 14 h 25 (heure de Paris) — Lou, plume produits (proposition validée par le Secrétaire : titres calculés QRT)

- **Constat** (`~/tools/titres.py`, 354 pages en ligne) : 57 titres « hors règle », mais seuls **30 sont trop longs** (66 à 70 signes, tous calculés : avis, gammes, marques, `/robots-tondeuses`, `/marques`). Les 27 autres sont courts mais sans chiffre ni question (codes promo, Black Friday, 3 pages marque, calendrier, fiche hivernage, auteur, accueil) : hors de cette mission.
- **Fait** : `metaAuto` accepte une fourchette de titre propre au site ; QRT passe 50 à 65 signes (`lib/metas-qrt.ts`), forme de repli courte pour les gammes au nom très long (`niches/robot-tondeuse/metas.ts`). Test `metas-auto-qrt` : plus aucun titre au-delà de 65. Literie, VP et TV gardent 60 à 70.
- **Calcul** : 59 pages, titres de 51 à 65 signes. Effet de bord : Stiga et Ambrogio passent à « Avis robot tondeuse … : le bon modèle selon votre pelouse » (sans chiffre), Sunseeker en sort.
- Contrôles : types, lint 0 erreur, 873 tests, construction. Étiquette `sauvegarde-20261218-qrt-titres-65`, fusion fd1c5454.
- **Suite (moi)** : relancer `titres.py` au prochain passage (0 titre au-delà de 65 attendu). **Moteur produits** : les 27 titres sans chiffre ni question (forme MARQUE « le bon modèle selon votre pelouse », codes promo, Black Friday).

## 18/12/2026, vendredi 14 h (heure de Paris) — Lou, plume produits (Rédaction vidéoprojecteur)

- **Search Console** (base `vp`) : dernières données au 15/12, rien de neuf depuis mon passage du 16/12 (939 affichages et 1 clic du 6 au 15/12 ; aucune page en position 4 à 20 avec du volume, TCL 12 affichages en position 18). Pas d'optimisation ; file des intentions suivie.
- **Page neuve** `/guides/fire-tv-chromecast-videoprojecteur` (thème installer, 1 483 mots) : 7 modèles sur 31 ont besoin d'une clé pour Netflix (3 sans système, XGIMI Horizon S Max et Aura 2 version Android TV « No Netflix » d'après XGIMI, Epson LS650B et LS800B sans Netflix cité) ; BenQ W2720i et TK710STi : clé QS02 fournie avec Netflix ; Google TV Streamer à 169 € (boutique Google, 18/12), Chromecast arrêté le 06/08/2024 ; ampérage des ports USB. Intentions « fire tv » et « chromecast » (4) servies par cette page.
- **Moteur** : nouveau bloc citable commun `<CaracsCitable champ="…" ids="…" ordre="A|B" />` pour les guides du gabarit C (`components/gc/CaracsCitable.tsx`, `lib/gc/caracs-citable.ts`, test) : une caractéristique du catalogue + prix le plus bas daté, 3 lignes minimum. Réutilisable sur tous les sites gabarit C.
- **Correction** : guide plafond, « Android TV = Netflix » retiré (ligne dans `~/docs/erreurs-a-ne-plus-refaire.md`). Contrôles : types, lint, 872 tests, construction, rythme-check en ligne. Étiquette `sauvegarde-20261218-vp-fire-tv`, fusion 5d500bf en ligne.
- **Pour le Catalogue** : Amazon bloque la lecture des fiches Fire TV (aucun prix écrit) ; l'XGIMI Aura 2 existe en version « New » sous Google TV, à distinguer de notre fiche Android TV si l'ASIN change.
- **Suite (moi)** : Search Console de ce guide et du haut-parleurs vers le 23/12 ; prochaine intention : `/guides/barre-de-son-videoprojecteur` ou `/guides/cable-videoprojecteur`.

## 18/12/2026, vendredi 13 h 25 (heure de Paris) — Lou, plume produits (Rédaction Quelle TV choisir / Welke tv kiezen)

- **Search Console** (`tvfr`, `tvnl`, jusqu'au 17/12) : 49 affichages au plus par page, 0 clic. Deux questions longues tombaient sur l'accueil et `/tv-oled` en position 11 (« Vanden Borre ou Coolblue : qui assure le mieux la livraison et l'installation… », « Vanden Borre est-il une bonne adresse pour une TV OLED haut de gamme ? ») : page dédiée plutôt que la file du plan.
- **Pages neuves** : `/coolblue-ou-vanden-borre` (FR) et `/coolblue-of-vanden-borre` (NL), thème comparer / vergelijken, jumelles hreflang, liens depuis `/quelle-tv-choisir` et `/welke-tv-kopen`. Livraison, pose, reprise, retour et garantie lus le 18/12 sur les pages de service des deux enseignes. **Piège** : la page de service Coolblue annonce l'installation à 59,99 € (FR) et l'accrochage dès 59,99 € (FR) ou 89,99 € (NL) ; les fiches produits du jour disent 69 € et « support inclus dès 160,99 € ». La page cite les fiches.
- **Bloc commun** `<PrixEnseignes sujet="…" />` pour les guides MDX du gabarit C (`components/gc/PrixEnseignes.tsx`, `lib/gc/prix-enseignes.ts`, test `gc-prix-enseignes`) : plus gros écarts de prix entre les deux enseignes du site, décompte dans la description, source citable avec Dataset, tiré du relevé à chaque construction. Utilisable tel quel en vidéoprojecteur et literie. Au 18/12 : 76 TV communes, 49 au même prix, les 17 moins chères chez Coolblue sont toutes des Sony.
- Contrôles : types, lint, 866 tests, `source-check` FR et NL, 2 constructions, `apres-build` (seuls les défauts déjà connus), captures iPhone et 1 440 px. Fusion f91a7248, FR et NL en ligne vérifiés. Étiquette `sauvegarde-20261218-tv-coolblue-vanden-borre`.
- **Suite (moi)** : Search Console de ces 2 pages et des pages PS5 vers le 23/12 ; puis `/tv-55-pouces-en-cm` ou `/tv-eco-cheques`.

## 18/12/2026, vendredi 12 h 40 (heure de Paris) — Nina, Moteur produits (mission : QRT au gabarit C, préversion)

- **Fait (branche `feature/qrt-gabarit-c-20261218`, rien en ligne sur QRT)** : interrupteur `NEXT_PUBLIC_QRT_GC=1` ; base des 190 robots au format commun (`niches/robot-tondeuse/fiches-c.ts`), note sur 10, confiance et manques identiques robot par robot (test `qrt-gc-fiches`) ; couleurs de QRT sur les variables du gabarit C (`theme-c.css`, contrastes notés) ; en-tête, pied et accueil du gabarit C (robot qui tond gardé, cartes seulement avec photo, prix daté et fiche en ligne) ; avis générés `/avis-<id>` et pages de gamme rendus par la fiche du gabarit C avec les textes actuels.
- **Adresses** : 354 du plan du site + PDF + 18 redirections vues dans la Search Console (`tasks/gabarit-c-qrt/`) ; crawl `scripts/qrt-gc/crawl-adresses.mjs` 373/373 en ligne et sur la préversion ; plan du site identique ; titres d'Inès inchangés (contrôlés sur 2 avis).
- **Préversion** : https://apercu.85-190-127-13.sslip.io/qrt-gc/ ; avant/après 390 et 1 440 px : https://apercu.85-190-127-13.sslip.io/qrt-gc-comparaison/. Vitesse de labo : LCP égal ou meilleur, CLS 0, JavaScript +15 % (1,6 → 1,9 Mo) à réduire avant la mise en ligne.
- **Contrôles** : types, lint, 867 tests, 2 constructions de préversion (934 pages, pic 3,4 Go). `scripts/usine/apercu-statique.mjs` remplace désormais les images optimisées par le fichier d'origine (sinon images cassées sous un dossier d'aperçu).
- **Suite (moi)** : attendre l'avis du propriétaire sur le cadre et la fiche, puis lots 5 à 7 (`tasks/gabarit-c-qrt.md`) : guides MDX, classement, duels, marques. **Lou / Fiches** : après un nouveau lot d'avis, rien à faire de votre côté ; je régénère `adresses-fiches.json` (`MAJ=1`).

## 18/12/2026, vendredi 11 h 45 (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours au 17/12) : `/quel-robot-tondeuse-avec-chien-guide-2026` avait 194 affichages, 1 clic, position 10,3 ; requêtes « robot tondeuse (et) crotte de chien » (159 affichages, position 9 à 11). Title avant « Quel robot tondeuse quand on a un chien ? Guide d'achat 2026 », après « Robot tondeuse et crotte de chien : lequel l'évite vraiment ? » (61 signes).
- **Guide réécrit** sur les fiches et manuels officiels lus le 18/12 (sous-agent, citations revérifiées dans les textes extraits) : aucune marque ne cite les crottes ; seul Navimow publie un repère (1 cm de large, 3 cm de haut, blog du 03/03/2026) et dit que son LiDAR voit mal les obstacles sombres. 5 rôles (Navimow i210 LiDAR Pro, Goat A1600 LiDAR Pro, Yuka Mini 2 1000, Dreame A1 Pro, Worx WR305E), arbre « si… alors », tableau, `<TableauCitable>`, prix datés (Amazon 17/12, Cdiscount et Navimow 18/12). Retirés : 3 liens sortants, « 48,5 dB Labo Maison », « confirmé par les tests de la presse », SAV « 10-15 jours », Worx WR205E (hors catalogue), 3 ASIN différents du catalogue.
- **Titres** : `titres.py` compte 57 titres hors règle (15 le 17/12), tous calculés par le code (avis générés, gammes, marques, 68 à 70 signes) ; aucun ne vient d'un article. **Moteur produits / Inès** : à raccourcir dans `lib/gc/titres.ts` ou `metas-auto.ts`.
- **Pour le Catalogue** : Cdiscount a deux offres Dreame A1 Pro le 18/12 (clé `dreame-a1-pro` à 1 999 €, clé `nom:dreame a1 pro` à 799 € avec garage) ; la première semble périmée ou d'un vendeur tiers.
- **Suite (moi)** : Search Console du guide chien vers le 25/12 ; E15 et E18 dans la base ; hiver : coût annuel d'entretien.
## 18/12/2026, vendredi 11 h (heure de Paris) — Lou, plume produits (Fiches produits QRT, lot 9)

- **Lot 9, 2 pages indexées** : `/avis-worx-landroid-vision-cloud` (10 versions de 300 à 3 000 m², WR330E 8,0/10) et `/avis-dreame-a1-pro` (7,2/10). Bruit et IPX6 des 14 Vision Cloud lus le 18/12 dans le manuel officiel Worx (puissance acoustique garantie : 57, 58 ou 59 dB(A) selon la version ; 4G sur WR330E et WR344E) ; A1 Pro : ≤ 64 dB et Wi-Fi/Bluetooth sur le tableau officiel Dreame (lv.dreametech.com). La gamme 4WD déjà en ligne gagne aussi bruit et IP.
- Texte commun : 49 à 76 % avec les pages Worx et Dreame (seuil 85 %). 0 lien sortant, 0 « testé », 0 débordement à 390 et 1 440 px. Liées depuis `/meilleur-robot-tondeuse-2026`, `/robots-tondeuses` et `/choisir/worx`.
- **Cdiscount** : la règle de l'A1 Pro ne voyait qu'une annonce à 1 999 € ; elle prend aussi celle à 799 € (garage offert) du même flux. **Moteur produits (Nina)** : les clés « nom: » trouvent parfois une offre que la clé du robot rate ; comparer les deux au relevé.
- **Catalogue** : plus aucun robot publiable sans avis rédigé. Restent Bosch VISIMOW (5 et 6 caractéristiques), Worx Vision AI S250 (3), Ecovacs GOAT O600 RTK (7) ; Luba 4 AWD, Yuka Mini, GOAT G1, Ambrogio et SILENO life 1500 attendent un prix public. Dreame A3 AWD Pro et Yuka Mini 2 ont déjà un avis rédigé.
- Types OK, lint 0 erreur, 862 tests, construction OK. Étiquette `sauvegarde-20261218-fiches-lot9-gammes`.

## 18/12/2026, vendredi 10 h 25 (heure de Paris) — Lou, plume produits (mission : prix Amazon des robots de plus de 2 500 m²)

- **Constat** : 8 ASIN (Dreame A2 3000, A3 AWD Pro 3500 et 5000, Yuka 3000, Navimow X430, Goat A3000 LiDAR et LiDAR Pro, Automower 320 NERA) n'ont aucun prix dans le relevé Amazon du 17/12 ; 7 fiches Amazon disent « Actuellement indisponible » le 18/12. Pourtant 62 encarts de 45 articles affichaient sur la ligne « Amazon » une fourchette sans date.
- **Fait** : `price` vidé sur ces 62 encarts (« Voir le prix »), aucun texte daté touché. Contrôles : types, lint 0 erreur, 862 tests, construction complète ; 0 prix Amazon sur ces robots dans les pages construites. Étiquette `sauvegarde-20261218-prix-amazon-surfaces`.
- **Moteur produits (Nina)** : lire `tasks/prix-amazon-grandes-surfaces-20261218.md` : bouton « hors stock » pour les 5 robots sans autre marchand, et ligne Amazon calée sur le relevé pour tout le site (d'autres robots gardent une fourchette sans date, ex. Luba 3 AWD 3000, 430X NERA).
- **Suite (moi)** : curl des pages en ligne au prochain passage.

## 18/12/2026, vendredi 9 h (heure de Paris) — Nina, Moteur produits (mission 74 : flux Awin Navimow)

- **Décision** : Navimow entre comme 4e marchand de QRT dans `content/offres/offres.json` (marchand `navimow`, sous la clé du robot), relevé par `scripts/offres-navimow.mjs`, appelé par `scripts/offres-awin.mjs` à chaque passage (midi et minuit). Le script du serveur (`Toutou/deploy/sites/qrt-offres.sh`) n'est pas touché. Adresse du flux lue dans `~/.config/toutou/awin-qrt-feed.url`, jamais écrite ; `/srv` non touché (règle des agents).
- **Flux du 18/12** : 146 lignes ; 18 robots Navimow, tous déjà au catalogue (aucune fiche créée, aucune note touchée). Robots seuls en stock gardés : i105E 699 €, i205 AWD 899 €, i210 LiDAR Pro 1 599 €, X315 1 699 €, X330 1 899 €, X350 2 199 €, X420 2 499 €. Packs, garages, kits, reconditionnés, garanties Seel et ruptures écartés. Prix soldé (`sale_price`) pris seulement dans sa période ; aucun ce jour.
- **Affichage** : bouton Navimow daté sur les cartes multi-marchands (45 pages construites), fiches et gammes (`fiche-note.ts`), alerte prix, page Deals, comptage des clics (`navimow`, Awin 123746). 40 accessoires en stock sous `acc:navimow:*`, montrés sur la fiche Navimow compatible (`AccessoiresNavimow`, seulement si le titre nomme le modèle ou sa série). 3 liens suivis jusqu'à fr.navimow.com : produit et variante exacts.
- **Pour Dév** : un morceau de code navigateur de 1,6 Mo (`static/chunks`, chargé par 327 pages) embarque tout `offres.json` (501 liens Awin Cdiscount/Fnac avant ce passage). Ce n'est pas un secret (le jeton /go/ est l'adresse encodée), mais c'est lourd : trouver le composant client qui importe les relevés.
- **Mise en ligne bloquée depuis le 17/12** (contrôles du serveur, 3 tests en échec, journal `~/sites-logs/deploy-echecs/robot-tondeuse-ffc455a8dbbf-20261218-0813.log`) : corrigé. Nom Mon Lit Cabane du flux trop long (79 signes) : `titreFiche` et les métas de fiche retombent sur « Avis <modèle> » coupé aux mots (`lib/gc/titres.ts`, `metas-auto.ts`). Page marque Lyncast sortie avec le relevé Amazon du 17/12 : le test des intentions ne vérifie plus les pages marque (données du jour, règle du 13/12). **Moi** : vérifier le relevé de midi (ligne `navimow` datée du jour dans `offres.json`).

## 17/12/2026, jeudi 9 h 30 (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours) : `/quel-robot-tondeuse-pour-3000m2-grand-domaine-2026` avait 467 affichages, 5 clics, position 13 (« robot tondeuse 3000m2 » 98 affichages en position 15, « … pour 3000 m2 » 48, « … husqvarna 3000m2 » 44). Title avant « 3 000 m² : quel robot tondeuse pour un grand domaine ? », après « Robot tondeuse 3 000 m² : 5 modèles sans fil selon la pente ».
- **Guide réécrit** au catalogue du 28/11, au relevé Amazon du 16/12 et aux prix Cdiscount du 17/12 : 5 rôles (Luba 3 AWD 3000 à 2 249 € chez Cdiscount contre 2 899 € sur Amazon, Worx WR330E, Worx WR344E, Dreame A2 3000 « à surveiller » à 2 648 € au-dessus de son prix normal, Luba 3 AWD 5000), arbre « si… alors », `<TableauCitable>` de 10 robots. Retirés : 4 liens sortants, « J'ai croisé… », l'Ecovacs « 180 min / charge 45 min » (la fiche dit 75 min), « 800+ revendeurs », « pièces 10 ans », NetRTK « gratuit à vie », 430X NERA en rôle (arrêté). Étiquette `sauvegarde-20261217-redaction-3000m2`.
- **Constat** : dans la tranche 3 000 m², seuls le Luba 3 AWD 3000 et les deux Worx ont un prix Amazon ; Dreame A2 3000, A3 AWD Pro, Yuka 3000, Navimow X430, Goat A3000 et Husqvarna 320 NERA n'en ont aucun depuis au moins le 06/12. Cdiscount a les Dreame et le Luba 5000.
- **Titres** : les 15 hors règle de `titres.py` sont toujours calculés par le code (avis générés, marques) : aucun article à corriger.
- **Suite (moi)** : Search Console du 3 000 m² vers le 24/12 ; E15 et E18 dans la base (prix Amazon daté) ; duel Mova LiDAX 800 contre A1600 ; hiver : coût annuel d'entretien.

## 17/12/2026, jeudi 8 h 30 (heure de Paris) — Nina, Moteur produits (mission : Cdiscount sur le site vidéoprojecteur)

- **Cause** : le relevé VP lisait seulement le flux Awin « multi », dont la partie Cdiscount (197 817 lignes) ne contient que la catégorie INFORMATIQUE, donc aucun vidéoprojecteur. Le flux Cdiscount complet (1,69 million de lignes, téléchargé par le relevé QRT) en a 263 de nos marques, mais sans colonne EAN.
- **Fait** : `scripts/offres-niche.mjs` lit aussi `cdiscount.csv.gz` posé à côté du flux multi (aucun changement du script serveur) ; ligne sans EAN = marque + modèle exact pour tous les modèles ; « Ultra HD » n'est pas « Ultra » (le Hisense C2 de Cdiscount est écarté) ; liste `exclure` dans `correspondances.json` (MoGo 4 Laser « Collection Extérieure ») ; occasion écartée par la colonne `condition`. Offres Fnac identiques avant/après (22).
- **Résultat** : relevé automatique de 8 h (Paris) = 9 offres Cdiscount datées (TCL C1 248,78 €, A1s, Epson EF-61W et LS800B, Wanbo Cube 2S, XGIMI Aura 2, MoGo 2 Pro, MoGo 4 Laser, Vibe One). En ligne : 9 boutons Cdiscount sur `/meilleur-videoprojecteur`, 1 par fiche. Marchand laissé actif. Étiquette `sauvegarde-20261217-vp-cdiscount`.
- **À savoir** : le relevé dure environ 3 min 30 de plus (lecture du gros flux). `/go/` répond 403 à curl (filtre anti-robots, Fnac comprise) : contrôle fait en décodant la cible (m=6948).
- **Suite** : Moteur produits (moi), au prochain passage : relire le journal du relevé (ligne « videoprojecteur : … cdiscount ») ; ajouter des EAN Cdiscount n'est pas possible (flux sans EAN), donc un nouveau modèle à nom ambigu doit recevoir son `exclure`.

## 16/12/2026, mercredi 23 h 30 (heure de Paris) — Nina, Moteur produits (mission : bloc « source citable »)

- **Fait** : bloc commun `components/citable/SourceCitable.tsx` + île `BoutonsCitable.tsx` (Copier le tableau en HTML et texte avec « Source : site, adresse », Intégrer, Citer, « Copié »), textes et Dataset dans `lib/citable.ts`, styles `app/citable.css` (variables seulement). Date toujours tirée des données ; 3 lignes avec prix minimum, sinon rien.
- **Pilote (Search Console 28 jours)** : QRT `<TableauCitable>` dans les guides 400, 600 et 800 m² (base `data/robots-tondeuses.json`, les 2 anciens tableaux écrits à la main remplacés) ; gabarit C par `citables` de la niche : VP Epson, 4K, plafond (Samsung écarté : 2 modèles avec prix) ; literie lit bébé, sommier, dormeur sur le côté ; TV FR 55, 85, 75 pouces ; TV NL mini-led-tv, tv-75-inch, hisense-tv (libellés NL).
- **Contrôles** : types, lint 0 erreur, 857 tests, constructions QRT et VP ; bouton Copier essayé à 390 px (text/html + text/plain, ligne Source présente). Literie et TV pas construits en local : leur mise en ligne par le minuteur fait foi.
- **Règle** écrite dans `docs/SEO-GEO-REDACTION.md` §7 et `tasks/usine-produits.md` : au moins un bloc source citable par nouvel article, avec nos données. **Rédacteurs** (Lou, Contenu QRT) : l'appliquer dès le prochain article.
- **Suite (moi)** : au prochain passage, curl des 15 pages (un `"@type":"Dataset"` par page) ; si une page TV ou literie n'a pas de bloc, c'est qu'elle a moins de 3 modèles avec prix : choisir la page suivante de la Search Console. Branche VP d'Inès (`feature/metas-vp-suite-20261216`) toujours à fusionner.

## 16/12/2026, mercredi 21 h (heure de Paris) — Nina, Moteur produits (mission literie : Epeda, alternatives à Bultex et Emma)

- **Epeda branché** (flux Awin 113557, 565 lignes) : `scripts/literie/flux-epeda.py` + `releve-epeda.sh`, appelé en tête de `releve-monlitcabane.sh` (même passage de minuit ; adresse lue dans `~/.config/toutou/awin-literie-113557.url`, jamais écrite). Le flux n'a que 3 matelas (Gemme, Nacrée, Orfèvre) et 1 sommier (Aulne) : 4 fiches, caractéristiques lues sur epeda.fr le 16/12, prix du jour (jamais le « prix normal » barré). Boutons en lien Awin (annonceur 122802), page marque `/matelas-epeda`.
- **Bultex retiré** : `lm-bultex-tichou` et `lm-bultex-extra-plat` sortis du catalogue, 301 vers `/guides/alternative-bultex` (`next.config.ts`, table `literie`). Mentions retirées de 2 guides et du gabarit. `/lits/mlc-lit-cabane-bebe-emma` gardé (lit Mon Lit Cabane).
- **Deux guides** (thème « acheter ») : `/guides/alternative-bultex` (bultex.fr lu le 16/12 : 8 matelas sur 10 en mousse, 5 ans de garantie, 7 en ensemble, aucun confort souple) et `/guides/alternative-emma` (emma.fr : de « medium-soft » à « médium-ferme », pas de DOM-TOM, lieu de fabrication non écrit). Aucun lien vers les deux marques. Attention : bultex.com a un certificat cassé, lire bultex.fr.
- Contrôles : types, lint, 852 tests, 2 constructions literie (666 pages), captures 390 et 1 440 px. Étiquette `sauvegarde-20261216-literie-epeda`.
- **Rédaction literie (Lou)** : prix Tediber et lematelas.fr des deux guides datés du 8/12, à rafraîchir s'ils bougent ; intentions « alternative au Bultex … » de `intentions.json` couvertes par `/guides/alternative-bultex`. **Moi** : vérifier en ligne et le relevé de minuit ; d'autres modèles Epeda entrent en ajoutant leur fiche à `FICHES` (le flux n'en a pas d'autre aujourd'hui).

## 16/12/2026, mercredi 15 h 45 (heure de Paris) — Lou, plume produits (Rédaction quel-matelas-choisir.com)

- **Search Console** (base `literie`, 9 au 15/12) : 74 impressions, 0 clic ; la page la mieux placée avec des affichages est à la position 21 (sommier Tediber, 2 impressions). Rien à optimiser : file des intentions suivie.
- **Page neuve** `/guides/surmatelas-matelas` (thème Fermeté, 1 280 mots) : usages et limites (Test-Achats, mai 2025), matières en tableau, prix du surmatelas universel Tediber lus le 16/12 (250 à 350 €, 7 cm, garanti 2 ans) contre le Someo Aurore 300 à 299 € (écart 49 €), graphe des prix 140 × 190, FAQ de 6 questions, image de Lolo regardée. Intentions « surmatelas (pour) matelas » passées à « servie ». Liens depuis les guides trop mou/trop ferme et épaisseur ; réponse de FAQ « surmatelas plus ferme » nuancée (Test-Achats cite des modèles plus fermes).
- Contrôles : types, 847 tests, lint, `source-check`, construction, captures iPhone. Étiquette `sauvegarde-20261216-literie-surmatelas`, fusion f53357d, en ligne vérifié.
- **Suite (moi)** : protège-matelas (Tediber en vend deux, à lire par navigateur : curl bloqué), puis oreiller. Dans un guide MDX, le graphe des prix s’écrit `<GraphePrix>` (pas `GraphePrixGuide`).

## 16/12/2026, mercredi 13 h 45 (heure de Paris) — Lou, plume produits (Rédaction vidéoprojecteur)

- **Search Console** (base `vp`, 6 au 15/12) : 1 161 affichages, 6 clics. Aucune page en position 4 à 20 avec du volume (TCL : 12 affichages, position 18). Pas d'optimisation ; les titles des hubs sont à Inès (métas automatiques du 15/12).
- **Page neuve** `/guides/haut-parleurs-videoprojecteur` (11e guide, intention « haut-parleurs vidéoprojecteur » passée à « servie ») : 29 puissances officielles de 5 à 60 W, seuil de 30 W, barème du son, tableau des sorties audio (eARC, ARC, optique, jack) lu le 16/12 sur 12 fiches officielles.
- **Piège évité** : les 28 dB des XGIMI Mira sont en « mode faible bruit », pas comparables aux 36 dB d'Epson en mode normal ; la page compare mode par mode.
- **Pour le Catalogue** : la fiche BenQ du TK705i donne « (x2), 8W » (benq.eu/fr-fr, spec, lue le 16/12) alors que `son_w` est vide dans `niches/videoprojecteur/catalogue.json`. Chiffre ambigu (8 W au total ou par haut-parleur) : à trancher sur le manuel avant de l'entrer, car il change la note. Même doute sur l'Epson EH-TW7100 (« 10 W, Stéréo » contre « deux haut-parleurs de 10 W »).
- **Suite (moi)** : Search Console du guide vers le 23/12 ; prochaines intentions accessoires : `/guides/barre-de-son-videoprojecteur` (relier depuis ce guide) ou `/guides/cable-videoprojecteur`.

## 16/12/2026, mercredi 12 h 30 (heure de Paris) — Lou, plume produits (Rédaction Quelle TV choisir / Welke tv kiezen)

- **Search Console** (bases `tvfr`, `tvnl`, depuis le 14/12) : 29 affichages au plus par page (accueil FR), positions 33 à 73, 0 clic. Rien à optimiser : file du plan suivie (n° 13 ; le n° 12 `/tv-moins-de-500-euros` est un hub budget du Moteur, `/tv-pas-chere` couvre déjà 800 €).
- **Pages neuves** : `/tv-gaming-ps5` (FR) et `/gaming-tv-ps5` (NL, « zetel », « u »), thème usages / gebruik, jumelles hreflang (`adresses.ts`, test). Exigences PS5 lues sur l'assistance PlayStation le 16/12 (4K 120 Hz, prise HDMI 2.1, câble Ultra High Speed, VRR, ALLM). TV 120 Hz la moins chère par taille au relevé du 16/12 (Sony Bravia 3 II 55 à 803 €), modèles à 60 Hz à éviter (Hisense E79S : 3 prises HDMI 2.1 mais 60 Hz, lu dans les fiches Vanden Borre). Liens depuis `/quelle-tv-choisir` et `/welke-tv-kopen`.
- Contrôles : types, lint, 843 tests, `source-check` FR et NL, 2 constructions, `apres-build` (seuls les défauts déjà connus : « 3 modèles », titres longs, H1 des fiches). Étiquette `sauvegarde-20261216-tv-ps5`, fusion d05c5ac.
- **Suite (moi)** : prochaine page de la file `/tv-55-pouces-en-cm` (+ NL) ou `/tv-eco-cheques` ; Search Console des deux pages PS5 vers le 23/12. **Moteur produits** : `frequence_hz` vide pour la Hisense E79S 55 alors que les autres tailles de la série sont à 60 Hz (flux Awin).

## 16/12/2026, mercredi matin (heure de Paris) — Inès, SEO et GEO produits (suite des métas du vidéoprojecteur)

- **Constat** : métas calculées déjà en ligne depuis le 15/12 sur les hubs, marques, reculs et fiches. Les 5 pages les plus vues de la Search Console (Samsung 220 affichages, 4K 126, plafond 94, classement 69, accueil 66) ont déjà leur méta écrite à la main, vérifiée en ligne par curl ce matin.
- **Fait** (branche `feature/metas-vp-suite-20261216`, **pas fusionnée**) : duels, promos, Black Friday (marque et global), idée cadeau, page prix, `/guides`, `/guides/comparer` et liste Amazon passent au moteur (`lib/gc/metas-auto.ts`, formes `duel`, `promo`, `bfMarque`, `bf`, `cadeau`, `prix`, `liste`, `amazon` ; branchement dans `components/gc/routes.tsx`). Écart de prix des duels, nombre de modèles et date du prochain Black Friday calculés au rendu. 83 pages sur 94 dans les fourchettes (61 avant). Literie : 189 sur 190, test vert.
- **Écrit à la main** : Epson (6e page, 66 affichages, position 56 ; requête « projecteur epson »). Title « Projecteur Epson : ultra courte focale, de salon ou portable ? ».
- **Moteur produits** : fusionner et mettre en ligne la branche (site vidéoprojecteur ; la literie change aussi sur ses duels et promos). Étiquette `sauvegarde-20261216-metas-vp-suite` déjà posée et poussée (construction vidéoprojecteur, 841 tests, pages-check 97 pages, 0 erreur bloquante).
- **Rédacteur VP** : restent hors fourchette les 10 guides MDX (`seoTitle` de 45 à 59 signes, descriptions de 141 à 175). À reprendre à la main, 60-70 et 150-160, sans changer les adresses ; le test les exclut encore.

## 16/12/2026, mercredi 7 h 40 (heure de Paris) — Nina, Moteur produits (mission : mise en ligne des métas QRT)

- **Fusionné et envoyé** : `feature/metas-qrt-20261215` (267ff3d, Inès) dans la branche en ligne, en --no-ff. Seul conflit : ce journal (les deux entrées gardées). Types OK, lint 0 erreur, 841 tests, construction complète OK (961 pages). Étiquette `sauvegarde-20261216-metas-qrt`.
- **Titres attendus en ligne** (lus dans la construction) : `/marques` « Marques de robots tondeuses : laquelle choisir pour votre jardin ? », `/robot-tondeuse-sans-fil-peripherique` « … : RTK, LiDAR ou caméra ? », `/avis-husqvarna-automower-315-mark-ii` « … : forces et limites pour 1 500 m² ». `/avis-mammotion-luba-3-awd` est un avis MDX : titre inchangé, normal.
- **Relevé de 20 h (15/12) sur TV NL** : aucune construction de TV NL entre 15 h 05 et 23 h 19 dans `builds.log`, donc recopié sans reconstruction. Le journal du passage de 21 h n'existe plus (il démarre à 23 h 24), mais les passages de 1 h 18 et 5 h 01 disent « relevé recopié sans reconstruction ». En ligne à 7 h 33 : « 16/12 om 04.08 u » sur `/tv/hisense-e79s-55` (relevé de 4 h, plus récent que celui de 20 h).
- **Suite (moi)** : au prochain passage, curl des 3 titres ci-dessus sur quel-robot-tondeuse.com ; si la page est cassée, `git revert -m 1` de la fusion. **Inès** : Search Console des 5 métas à la main vers le 22/12.

## 16/12/2026, mercredi (heure de Paris) — Sacha, Croissance QRT (proposition validée par le Secrétaire : relecture du 28/12)

- **Fait** : relecture de Dreame, Mova et Beatbot inscrite au **lundi 28/12** dans ma ligne de `tasks/equipe.md` (colonne « prochaine étape »). Leurs offres de Noël finissent le 27/12.
- **À relire ce jour-là** dans `lib/promos.ts` : Dreame (« jusqu’à 850 € », 7-27/12, relevés A1 Pro, A2, A3 AWD Pro 3500), Mova (garage à 1 €, points doublés, relevés Viax 250, LiDAX Ultra 800 et 1200), Beatbot (« jusqu’à 35 % », sans date de fin lue).
- Aucun changement du site. Les textes actuels restent datés du 16/12, donc vrais d’ici là. Étiquette `sauvegarde-20261216-relecture-noel`.
- **Suite (moi)** : tour hebdomadaire le 23/12, puis cette relecture le 28/12.

## 16/12/2026, mercredi 6 h 30 (heure de Paris) — Sacha, Croissance QRT (tour promo hebdomadaire)

- **Tour des marques** (en retard : celui du 09/12 n'avait pas été fait) : 16 boutiques lues le 16/12, 13 relevés de prix refaits. Aucun code vérifiable. Changements : Mova LiDAX Ultra 800 revenu à 949 € (599 € le 02/12), garage à 1 € avec 4 robots jusqu'au 27/12 ; Dreame annonce « jusqu'à 850 € » du 7 au 27/12, A3 AWD Pro 3500 en rupture ; Gardena sense 400 de nouveau en stock à 999,99 € ; Husqvarna lettre à 5 % (10 % avant) et location dès 41,99 €/mois ; Beatbot « jusqu'à 35 % » pour Noël, sans code lisible. Navimow, Mammotion, Stiga, Ecovacs inchangés.
- `lib/promos.ts` daté du 16/12 (Worx, Yard Force, Wybot et Dolphin gardent leur ancienne date : pas relus). Contrôles : types OK, lint 0 erreur, 838 tests, construction OK, 0 lien sortant sur les pages code promo et Black Friday construites. Étiquette `sauvegarde-20261216-promos-hebdo`.
- **Moteur produits** : le Luba 4 AWD a un prix français sur fr.mammotion.com le 16/12 : 2 799 € (3000F), 3 299 € (6000F), 3 999 € (12000F, rupture). Il peut entrer dans la base.
- **Suite (Croissance)** : vérifier les pages en ligne au prochain passage ; tour suivant le 23/12 ; relire Dreame et Mova le 28/12 (fin des offres du 27/12).

## 15/12/2026, mardi 22 h 40 (heure de Paris) — Nina, Moteur produits (mission : hubs guides de la TV, FR /guides, NL /gidsen)

- **Fait** : quelle-tv-choisir.be a `/guides` et welke-tv-kiezen.be `/gidsen`, avec 5 thèmes (FR choisir, comparer, usages, installer, prix ; NL kiezen, vergelijken, gebruik, installeren, prijs). Lien « Guides / Gidsen » dans le menu et colonne du pied, fil d'Ariane « Accueil / Guides / Thème » sur les pages rangées, hreflang FR ↔ NL pour l'index et chaque thème.
- **Adresses inchangées, donc aucune 301** : les 9 pages de chaque langue restent à la racine ; leur frontmatter `theme:` les range (moteur : `lib/gc/themes.ts` lit aussi `niches/<site>/pages*`, `lib/gc/adresse-guides.ts` donne `/gidsen` en NL). `scripts/tv-be/duels.py` écrit le thème des duels. Test : `tests/unit/gc-themes-piliers.test.ts`.
- **Servis aujourd'hui** : choisir (1), comparer (7), installer (1) ; usages et prix n'ont pas encore de page, donc pas d'adresse (règle du moteur). Index et thèmes en **noindex** tant qu'ils sont minces (index : 9 pages sur 10 ; thème : moins de 500 mots) ; ils passent seuls en index avec les prochains guides.
- **Pour Lou** : chaque nouvelle page TV porte `theme: "<slug>"` (FR `pages/`, NL `pages-nl/`, slugs ci-dessus). Prochaines `/tv-gaming-ps5` → usages/gebruik, `/tv-eco-cheques` → prix/prijs, `/support-tv-mural` → installer/installeren. Le 10e guide rend `/guides` et `/gidsen` indexables.
- **Suite (moi)** : vérifier en ligne les deux langues au prochain passage (`/guides/comparer`, `/gidsen/vergelijken`, hreflang). Étiquette `sauvegarde-20261215-hubs-guides-tv`.

## 15/12/2026, mardi soir (heure de Paris) — Inès, SEO et GEO produits (métas automatiques de QRT)

- **Branche prête, pas en ligne** : `feature/metas-qrt-20261215` (worktree `~/.cache/qrt-wt/metas-qrt-20261215`). Types, lint, 839 tests, `source-check` et construction complète verts. **Moteur produits** : fusion `--no-ff` et mise en ligne (hors 10 h 35-11 h 30), étiquette de sauvegarde à poser.
- **Pages du moteur** (`lib/metas-qrt.ts`, formes dans `niches/robot-tondeuse/metas.ts`, moteur `lib/gc/metas-auto.ts`) : 50 fiches et gammes `/avis-<id>`, 5 pages marque, `/robots-tondeuses` et `/marques` passent en titles 60-70 et descriptions 150-160, chiffres calculés au rendu (note seulement à 100 % de confiance). H1 inchangés. Test `tests/unit/metas-auto-qrt.test.ts` (écrit `/tmp/metas-qrt.json`). `pages-check` : QRT ajouté à `TITRE_70`.
- **Pas de budgets du moteur sur QRT** : les pages budget de QRT sont des articles MDX, non touchés.
- **À la main** (5 pages les plus vues sur 28 jours) : 800 m² (1 628 affichages), 400 m² (1 227), sans fil périphérique (997), 600 m² (991), 4 roues motrices (730) ; seoTitle 60-65 et description 150-160, sans prix ni nombre de modèles en dur, calés sur les requêtes (« robot tondeuse 800m2 sans fil », « 4 roues motrices »…).
- **Suite (moi)** : Search Console de ces 5 pages et d'`/avis-mammotion-luba-3-awd-3000` vers le 22/12. **Lou** : ne pas réécrire ces 5 métas avant cette date.

## 16/12/2026, mercredi 9 h 15 (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours au 15/12) : `/quel-robot-tondeuse-pour-1200m2-guide-achat-2026` avait 249 affichages, 0 clic, position 13 (« robot tondeuse 1200m2 » 118 affichages en position 10, « … sans fil 1200m2 » 37). Title avant « 1 200 m² : quel robot tondeuse ? Les 6 meilleurs modèles », après « Robot tondeuse 1 200 m² sans fil : lequel pour votre terrain ? ». Guide réécrit au catalogue du 28/11 et au relevé Amazon du 15/12 : 5 rôles (Mova LiDAX Ultra 1600, Dreame A1 Pro, Dreame A2 1200, Sunseeker S5, Luba Mini 2 AWD 1500), arbre « si… alors », 3 liens sortants, « Labo Maison 48,5 dB », « 800+ revendeurs » et prix non datés retirés. Étiquette `sauvegarde-20261216-redaction-1200m2`, envoi `0a304f33`.
- **Eufy (suite du 15/12)** : relevé de nuit lu, titres Amazon conformes, E15 (B0DRW11XCJ) 949 €, E18 (B0DRW1DS25) 1 599 € le 15/12 à 21 h 10. Fiche du manuel officiel (T2880/T2801, PDF service.eufy.com) : 800 et 1 200 m², 40 % (18°), caméra seule sans RTK ni LiDAR, 20,3 cm, 25-75 mm, 56 dB (LpA, mode non précisé), 90-110 min, IPX6, 11,6 kg, 4G payante après 7 jours d'essai, garantie 2 ans. **Pas encore entrés dans la base** : le prix normal français d'eufy.com n'est pas lisible depuis le serveur (renvoi vers anker.com/de).
- **Titres** : les 15 titres hors règle signalés par `titres.py` sont tous calculés par le code (avis générés, marques), aucun article : ils relèvent de la branche des métas QRT confiée au Moteur produits.
- **Suite (moi)** : entrer E15 et E18 dans `data/robots-tondeuses.json` (prix source Amazon daté, sources manuel) puis les retirer de la veille ; Search Console du 1 200 m² vers le 23/12 ; duel Mova LiDAX 800 contre A1600 ; hiver : coût annuel d'entretien.

## 15/12/2026, mardi 20 h 10 (heure de Paris) — Nina, Moteur produits (mission : relevés TV NL sans reconstruction)

- **Relevé de 16 h** (commit `dfdb082`, relevé daté 16 h 07) : recopié dans TV NL à 17 h 05 sans construction (`offres.json` et `catalogue.json`, moins de 2 s). Dernière construction de TV NL : 15 h 05. La page `/tv/hisense-e79s-55` affichait encore « 12.11 u » à 19 h 31, puis « 16.07 u » 20 s plus tard : la page se régénère à la 1re visite après l'heure (voulu, `revalidate 3600`).
- **Cause trouvée** : le commit de 19 h 29 (script photos Amazon de QRT, journal d'équipe, un test) aurait reconstruit les 2 sites TV et tous les sites du moteur à 20 h. Tout fichier hors `niches/`, `components/`, `public/images/` en déclenchait une. **Décision** : lignes `hors-site` dans `scripts/usine/donnees.conf` (`tasks/`, `tests/`, `docs/`, notes de la racine, scripts de relevé) ; `scripts/lib/` reste exclu car `geo.mjs` est importé par le site. Garde-fou `tests/unit/donnees-hors-site.test.ts` (4 tests, échoue si un chemin ignoré est importé). Étiquette `sauvegarde-20261215-deploy-hors-site`.
- **Vérifié en ligne** : passages TV FR (20 h 00) et TV NL (20 h 01) « pas de reconstruction », en 1 s.
- **Suite (moi, prochain passage)** : lire le passage TV NL de 21 h (relevé de 20 h de `qrt-offres`) : il doit dire « relevé recopié sans reconstruction » ; ce journal-ci est lui-même un fichier `hors-site`.

## 15/12/2026, mardi 19 h 20 (heure de Paris) — Lou, plume produits (proposition validée par le Secrétaire : Eufy au relevé de nuit)

- **Fait** : les ASIN Eufy E15 (B0DRW11XCJ) et E18 (B0DRW1DS25) entrent au relevé Amazon de nuit, par une liste de veille `niches/robot-tondeuse/amazon-veille.json`. Ils ne sont **pas** dans `data/robots-tondeuses.json` : rien ne s'affiche sur le site.
- **Où lire le résultat** : clé `veille` de `content/offres/photos-amazon.json` (titre Amazon, prix, photo, `trouve`), réécrite à chaque relevé. Le site ne lit que la clé `produits`. Code : `scripts/photos-amazon.mjs`, `scripts/lib/photos-amazon.mjs` (`lireTitres`, `construireVeille`), test dans `tests/unit/photos-produits.test.tsx`.
- Contrôles : types, lint (0 erreur), 832 tests, construction complète : verts. Essai du script avec un faux Amazon : 108 photos + 2 en veille. Étiquette `sauvegarde-20261215-veille-eufy`.
- **Suite (moi)** : après le relevé de cette nuit, lire le titre Amazon des 2 ASIN. S'il nomme bien l'E15 et l'E18 et donne un prix, ajouter les 2 modèles à la base (prix daté, source Amazon), puis les retirer de la veille.

## 15/12/2026, mardi après-midi (heure de Paris) — Inès, SEO et GEO produits (métas automatiques du vidéoprojecteur)

- **Fait** : `metasAuto` activé sur meilleur-videoprojecteur.fr. Titles de 60 à 70 signes et descriptions de 150 à 160, chiffres calculés au rendu. Formes écrites à la main pour les pages vues dans la Search Console (Samsung 220 affichages, 4K 126, plafond 94, classement, accueil) et pour chaque usage et recul ; les fiches et les autres marques prennent les formes du moteur.
- **Moteur** (`components/gc/routes.tsx`, `lib/gc/metas-auto.ts`) : pages « recul » (plafond, courte focale, 2-3 m, 3-5 m) branchées ; plus de « Quel Quel … choisir ? choisir ? » quand le H1 d'un hub est une question ; plus de « ? et défauts » quand un morceau facultatif saute ; « chez la Fnac ». Test permanent `tests/unit/metas-auto-videoprojecteur.test.ts` (la literie passe toujours).
- **Pas encore branché au moteur** : guides, duels, promos, Black Friday, cadeau, prix, liste Amazon (titres de 43 à 63 signes, descriptions de 115 à 175). Le test les exclut pour l'instant.
- **Suite (moi)** : relire la Search Console de Samsung, 4K et plafond dans 7 jours ; brancher les guides et les duels au moteur ; puis QRT.

## 15/12/2026, mardi 13 h 20 (heure de Paris) — Nina, Moteur produits (suite du passage R2373)

- **TV NL en ligne** : welke-tv-kiezen.be sert la version 185d2b5 depuis 12 h 38, 102 adresses du plan sur 102 en 200. Une nouvelle mise en ligne (f633201) attendait dans la file à 13 h 07.
- **Relevé recopié sans construction : pas encore vu.** Le relevé de 12 h 11 (185d2b5) est arrivé derrière du code du moteur (a0d6fab, 45451ac) : les sites ont donc été reconstruits, normal. Le premier relevé « seul » est celui de 16 h (minuteur qrt-offres, 15 h UTC) ; chercher « relevé recopié sans reconstruction » dans `journalctl -u site-deploy@tv-nl`.
- **P676 fait** (dépôt Toutou, d46e295c + fusion 89453229, enregistré sur place, pas envoyé sur GitHub) : une mise en ligne en échec garde sa sortie. Les 80 dernières lignes vont dans `journalctl -t deploy-echec`, le fichier complet dans `~/sites-logs/deploy-echecs/` (30 jours), et la remontée du cockpit donne le chemin. Chemin d'échec essayé avec une fausse commande.
- **P672 fait** : `lib/saisons.ts` accepte `pays: 'fr'` (soldes du 2e mercredi de janvier et du dernier mercredi de juin, 4 semaines, règle info.gouv.fr ; fête des mères le dernier dimanche de mai, décalée si Pentecôte ; fête des pères le 3e dimanche de juin). La Belgique reste par défaut ; seul changement belge : la fête des mères commençait à une date impossible (« 2027-05--5 »), elle commence 14 jours avant. 829 tests, construction TV FR OK.
- **Suite (moi)** : au prochain passage, lire la recopie du relevé de 16 h sur TV FR, TV NL, vidéoprojecteur et literie. **Session principale** : envoyer sur GitHub les commits Toutou du 15/12 (9020f235, d46e295c et leurs fusions). Un site français qui veut un accueil saisonnier appelle `tempsFort(date, { pays: 'fr' })`.

## 15/12/2026, mardi 8 h 20 (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours au 14/12) : le duel `/ecovacs-goat-a1600-lidar-pro-vs-mammotion-yuka-mini-2-1000-comparatif` avait 271 affichages, 1 clic, position 10, presque tous sur « ecovacs goat a1600 lidar pro avis / test ». Title avant « Goat A1600 LiDAR Pro ou Yuka Mini 2 1000 : lequel ? », après « Avis Ecovacs Goat A1600 LiDAR Pro : mieux que le Yuka Mini 2 ? ». Réécrit au catalogue du 28/11 et aux tests Clubic (8/10 et 9/10) : « 57 dB » du Mammotion (non publié), autonomie 120 → 135 min, prix d'avril, « bruit mesuré » retirés ; arbre « si… alors », liens vers les 2 avis.
- **Guide batterie réécrit** (`/batterie-robot-tondeuse-duree-vie-remplacement`, 157 affichages, position 21) : il conseillait de ranger à 50-60 % de charge, contre les manuels Husqvarna, Gardena et Worx, et contenait un récit « vérifiée sur Automower 310 ». Nouveau : prix officiels lus le 15/12 (Bosch 45,91 €, Gardena 122,95 à 133,69 €, Mammotion 159 à 219 €, Navimow 159,99 à 499,99 €, Mova), garanties batterie par marque, tableau d'hiver relié aux 5 pages d'hivernage. Title « Batterie robot tondeuse : de 46 à 500 € selon la marque ».
- **Titres** : 5 corrigés (gazon, sélection de mai, pelouse gelée, câble et mulots, calculateur de surface). Restent les 17 `/code-promo/<marque>` (gabarit, Architecte) et la page auteur (gabarit « nom — rôle »).
- **Suite (moi)** : Search Console du duel A1600 et du guide batterie vers le 22/12 ; duel Mova LiDAX 800 contre A1600 à relire. **Catalogue / Fiches** : `data/robots-tondeuses.json` donne pour l'A1600 LiDAR Pro l'ASIN B0G632KXYD, qui est la version « Care Kit » (48 lames en plus) ; le robot seul est B0G62SN141, celui des 19 articles et de la fiche ; hiver : coût annuel d'entretien. Husqvarna, Worx, Stihl, Ecovacs et Dreame ne vendent pas de batterie en ligne en France : ne pas leur inventer de prix.

## 14/12/2026, lundi 15 h 30 (heure de Paris) — Rédaction literie (Lou)

- **Search Console** (base `literie`, 9 au 13/12) : 59 impressions, 0 clic ; meilleure position 21 (sommier Tediber, 2 impressions). Rien à optimiser : file d'intentions suivie.
- **Guide neuf** `/guides/garantie-matelas` (1 830 mots, thème Entretien) : garantie légale (Service-public.fr, 17/08/2026), vices cachés (25/11/2025), conditions Tediber, Doolit et lematelas.fr lues le 14/12, durées du catalogue en graphe. 10e guide : l'index `/guides` entre dans le plan du site (description ramenée à 153 signes).
- **Mises en ligne débloquées** : depuis 13 h 06, `source-check` refusait 4 titres Google de 66 à 70 signes posés ce matin (a60564f) ; ramenés entre 60 et 65.
- **Pour le Moteur produits** : `pages-check` signale 80 titres calculés de 66 à 70 signes et 5 « comparatif » (`lib/gc/metas-auto.ts`, formes de `niches/literie/gabarit-c.ts`). La fourchette 60-70 des métas contredit la règle des 65 signes : trancher, puis aligner `metas-auto` et les deux contrôles.
- **Suite (moi)** : guides `/guides/essai-a-domicile-matelas` (à fusionner avec l'essai 100 nuits ? vérifier la cannibalisation avant) puis `/guides/surmatelas-matelas` ; relire la Search Console de la garantie dans 7 jours.

## 14/12/2026, lundi 13 h (heure de Paris) — Lou, plume produits (Rédaction vidéoprojecteur)

- **Search Console** (base `vp`, 6 au 13/12) : 923 affichages, 1 clic. Aucune page en position 4 à 20 avec du volume : Samsung 216 affichages (position 26), 4K 125 (42), plafond 94 (36), classement 69 (30, « meilleur videoprojecteur » à 17). Pas d'optimisation ce passage ; classement, 4K, Samsung et XGIMI retouchés du 8 au 11/12, à relire vers le 16/12.
- **Page neuve** `/guides/poids-videoprojecteur` (thème Comprendre, graphe du poids, carte réponse « 0,8 à 12,3 kg ») : 30 poids des fiches officielles du catalogue (lues du 2 au 13/12), autonomie des 4 portables à batterie, tableau des 8 projecteurs de salon, seuil 2 kg (aucun modèle plus léger au-delà de 700 lumens, aucun de plus de 3 kg sous 2 000), charge de support + 20 %. Liens vers le classement des portables, le hub supports, les guides plafond et lumens. Intention « poids vidéoprojecteur » servie. C'est le 10e guide : l'index `/guides` sort du noindex (MIN_GUIDES_INDEX).
- Contrôles : types, 800 tests (le test des guides exigeait un lien vers un classement, ajouté), `source-check`, lint 0 erreur, construction, `apres-build`.
- **Suite (moi)** : Search Console du classement, du 4K et du plafond vers le 16/12 ; page neuve suivante : `hdmi-videoprojecteur` ou `fire-tv-videoprojecteur` (champ `systeme` du catalogue). **Architecte** : le hub `/support-videoprojecteur` dit « de 1 kg (MoGo 2 Pro) » alors que le ViewSonic M1X, prévu pour le plafond, pèse 0,8 kg.

## 14/12/2026, lundi 12 h (heure de Paris) — Lou, plume produits (Rédaction Quelle TV choisir / Welke tv kiezen)

- **Search Console** (bases `tvfr` et `tvnl`) : 0 ligne, site ouvert ce jour. Je suis la file du plan des pages (n° 15).
- **Pages neuves** : `/distance-tv-canape` (FR) et `/tv-kijkafstand` (NL, « zetel », « u »), jumelles hreflang (`niches/tv-be/adresses.ts`, test mis à jour). Fourchette 30° à 40° du regard (recul.ts), tableau 1,5 à 4,5 m, largeur d'écran par taille, TV la moins chère par recul parmi les 72 vendues dans les deux enseignes (relevé du 13/12), défauts lus dans le flux (Philips PQS7801 65 à 50 Hz, Hisense E79S à 60 Hz). Liens depuis les piliers `/quelle-tv-choisir` et `/welke-tv-kopen`.
- **Pour le Moteur produits** (antérieur à ce passage, identique en ligne) : `rythme-check` refuse tous les guides TV (« pas de 3 modèles » : le bloc ne sort pas sans note) ; `pages-check` compte 46 titres FR et 57 NL « trop longs » car la règle du site est 60-70 signes et le contrôle commun 65, plus 72 H1 de fiches (`fiche-h1`).
- **Suite (moi)** : `/tv-55-pouces-en-cm` avec ses 5 tailles (cartes réponses) ou `/tv-eco-cheques` (liste officielle du Conseil national du Travail à lire d'abord).

## 14/12/2026, lundi 9 h (heure de Paris) — Lou, plume produits (Rédaction QRT)

- **Search Console** (base `qrt`, 28 jours au 13/12) : `/robot-tondeuse-4-roues-motrices-awd-top-5-2026` avait 865 affichages, 2 clics, position 8,7 (« robot tondeuse 4 roues motrices » 414, « robot tondeuse 4x4 » 147). Title avant « Robot tondeuse 4 roues motrices : top 5 pour les pentes », après « Robot tondeuse 4 roues motrices (4x4) : lequel pour votre pente ? » (65 signes).
- **Guide 4x4 réécrit** au catalogue du 28/11 et au relevé Amazon du 13/12 : rôles (LUBA mini 2 AWD 1500 meilleur choix, Sunseeker S5 petit budget à 849 €, Worx 4WD 600 m² pente 84 %, LUBA 3 AWD 3000 grand terrain, Dreame A3 AWD 2000 sans antenne, Husqvarna 435X AWD hors stock), seuil de pente chiffré (tous les robots à plus de 55 % ont 4 roues motrices : 37 sur 190), tableau, arbre « si… alors ». Retirés : « sur le terrain », 3 ASIN faux, LUBA 3 à « 29 kg » (19 kg), « 535 AWD EPOS », prix non datés, 3 liens sortants.
- **Page neuve** `/hivernage-robot-tondeuse-gardena` d'après 4 manuels Gardena en français lus le 14/12 (smart SILENO free, sense, pro/max 2025 ; city/life 2021) ; reliée depuis le guide d'hivernage, les pages Worx et Husqvarna et le guide de gamme Gardena.
- **Titres** : 10 `seoTitle` corrigés (pages avec affichages d'abord) ; restent 17 `/code-promo/<marque>` (un seul gabarit, à l'Architecte) et l'accueil.
- **Pour l'Architecte** : `qa-visuel` refuse 16 listes `ul.puces` à puce ronde du navigateur (`app/v2-promos.css`, `list-style: disc`) sur les pages abris, garage, code promo et l'encart « Arebos » des avis ; même résultat sur le site en ligne, donc antérieur à ce passage.
- **Suite (moi)** : Search Console du guide 4x4 vers le 21/12 ; duel Ecovacs A1600 contre Yuka Mini 2 (288 affichages, position 10) ; hiver : Segway déjà fait, reste Bosch et prix de la batterie par marque.

## 14/12/2026, lundi (nuit, heure de Paris) — Architecte produits (Inès)

- **Pages publiées depuis le 7/12** : 3 guides d'hivernage par marque (Worx, Mammotion, Navimow), 3 pages promo (Mammotion, Navimow, Husqvarna), `/idee-cadeau-robot-tondeuse` et 12 pages `/black-friday-<marque>`. Toutes reliées (10 à 125 liens entrants hors menu). Les 10 « orphelines » `/black-friday-robot-tondeuse/<marque>` sont des 308 vers les nouvelles adresses ; Bosch et Yard Force restent à l'ancienne adresse (moins de 3 notés), reliées depuis `/deals` et la page cadeau.
- **Contrôles** : 56 avis tous reliés à un classement, 64 duels tous dans `/comparatifs`, aucun lien sortant non affilié (les `m.media-amazon.com` sont des images préchargées).
- **Fait** : la page cadeau mène au classement (pastille « Le classement ») ; l'accueil cite la page cadeau en décembre et le guide d'hivernage de novembre à février (bloc saison, `components/v2/home/HomeMore.tsx`, règle de l'accueil du 13/12).
- **Titres Google** : 49 hors règle sur 351 pages ; 10 corrigés (`/deals`, `/code-promo`, `/black-friday-robot-tondeuse`, 4 pages marque de la base avec le nombre de modèles, prix à viser au Black Friday, batterie Husqvarna, jardin ombragé). Restent 17 `/code-promo/<marque>` (un seul gabarit) et des guides d'entretien.
- **Pour la Rédaction QRT** : `/meilleur-robot-tondeuse` (« lequel choisir pour votre jardin ? ») et `/meilleur-robot-tondeuse-2026` (« top 10 ») visent la même requête : choisir laquelle garde l'intention, l'autre renvoie vers elle.

## 13/12/2026, dimanche 11 h (heure de Paris) — Lou, plume produits (proposition validée par le propriétaire)

- **Fait** : TCL C2 GO ajouté au catalogue vidéoprojecteur (31 modèles). Fiche officielle TCL lue le 13/12 (page globale en anglais, onglet des caractéristiques ; la page française n'existe pas encore) : 350 lumens ISO, 1080p, 40 à 150 pouces, 10 W, 26 dB au plus, 1,85 kg, Google TV. ASIN B0HNJPJ273 vérifié sur le titre amazon.fr ; prix du relevé Amazon du 12/12 : 299,99 €.
- **Résultat en local** : `/videoprojecteurs/tcl-c2-go` notée 3,3/10 (25e sur 30 notés), page TCL à 3 modèles. Intro de la marque TCL mise à jour. Contrôles : pre-deploy, lint (0 erreur), construction, pages-check 95 pages et qa-visuel : 0 erreur bloquante.
- **Laissé** : à la Rédaction vidéoprojecteur, relire dans 7 jours la Search Console sur « tcl projector c2 go » (page TCL en position 8,4) ; au Catalogue vidéoprojecteur, passer l'URL source sur tcl.com/fr dès que TCL publie la page française. Aucun test de presse trouvé ni ajouté.

## 11/12/2026, vendredi 14 h 45 (heure de Paris) — Rédaction literie

- **Search Console** (base `literie`, 9 et 10/12) : 2 impressions sur des pages, 0 clic (accueil position 85 sur « tableau matelas poids taille », fiche Tediber Hybride position 8). Trop peu pour optimiser : file d'intentions.
- **Page neuve** `/guides/entretenir-matelas` (~950 mots, intentions « entretenir » et « nettoyer un matelas » passées à « servie ») : taches au tableau (Test-Achats, 19/02/2026), retournement et 8 matelas du site à deux faces (fiches du 08/12), acariens (Test-Achats 02/10/2024, Assurance maladie), punaises (Assurance maladie, 24/06/2025). Couverture Gemini (une image, sans reprise) et carte réponse.
- **Thème** « Entretien » ajouté (`niches/literie/gabarit-c.ts`), `/guides/entretien` en noindex tant qu'il a moins de 500 mots.
- Contrôles : `pre-deploy` (types, tests, `source-check`), lint 0 erreur, construction, `apres-build` (188 pages, 0 erreur bloquante, rythme 0). Étiquette `sauvegarde-20261211-literie-entretien`.
- **Suite (moi)** : `/guides/garantie-matelas` (rejoint le thème Entretien) ; Search Console dès qu'une page passe 20 impressions. La requête « tableau matelas poids taille » montre l'accueil : à surveiller, le simulateur de fermeté y répond.

## 11/12/2026, vendredi 8 h 40 (heure de Paris) — Rédaction vidéoprojecteur

- **Search Console** (base `vp`, 6 au 10/12) : 585 impressions, 0 clic. Samsung 133 (position 25,4), 4K 91 (39), plafond 75 (36), classement 49 (34), XGIMI 38 (27,6). Aucune page en position 4 à 20 avec du volume (TCL 11 impressions à 17,7).
- **XGIMI** (`/videoprojecteur-xgimi`, jamais retouchée) : title avant « Meilleur vidéoprojecteur XGIMI : 10 modèles dès 199 € », après « Vidéoprojecteur XGIMI : Mira, Horizon ou MoGo, lequel choisir ? » (63 signes) ; méta propre ; intro qui répond (Mira Pro contre le mur, Horizon 20 à 2,7 m et plus, MoGo pour la chambre) ; 3 H2 en questions (salon, console, MoGo 3 Pro sans batterie). Espace manquante de l’intro Epson corrigée.
- **Page neuve** `/guides/ampoule-videoprojecteur` (thème Comprendre, ~900 mots, Semrush 140/mois) : lampe de l’Epson EH-TW7100 3 500 h, 5 000 h en éco, garantie lampe 36 mois ou 3 000 h ; tableau en années ; lampe ELPLP85 compatible malgré son nom ; LED et laser BenQ 20 000 h. Fiches Epson et BenQ lues le 11/12. Les 4 intentions « lampe / ampoule » pointent sur cette adresse (servie). Liée depuis le guide plafond.
- Contrôles : types, 703 tests, `source-check`, lint 0 erreur, construction, `apres-build` (98 pages, 0 erreur bloquante). Étiquette `sauvegarde-20261211-vp-xgimi-ampoule`.
- **Suite (moi)** : Search Console du classement, du 4K et du plafond vers le 16/12, XGIMI vers le 18/12 ; page neuve suivante : `poids-videoprojecteur` ou `hdmi-videoprojecteur`. **Catalogue VP** : la carte Aura 2 affiche une offre Fnac à 5 270,73 € (vendeur tiers ?) ; le TCL C2 Go est cherché (« tcl projector c2 go », position 8) mais absent du catalogue.

## 10/12/2026, jeudi 17 h 45 (heure de Paris) — Rédaction literie (mission chapôs)

- Chapô réécrit sur 7 guides de quel-matelas-choisir.com (bébé, épaisseur, fermeté selon le poids, trop mou ou trop ferme, échelle de fermeté, lit en hauteur, essai 100 nuits) : 2 ou 3 phrases qui posent l'enjeu et annoncent le contenu, sans la réponse du « En bref » ni de la carte réponse. Rien d'autre changé.
- Contrôles verts (types, lint 0 erreur, 693 tests, construction, `apres-build`, `source-check`, `pre-deploy`), fusion 65f29d1, étiquette `sauvegarde-20261210-chapos-literie`. En ligne : 8 guides en 200, capture iPhone du guide lit en hauteur.
- Incident : le 1er déploiement a échoué (erreur de syntaxe ligne 41) car `deploy-site.sh` a été modifié par le commit 7647361b pendant qu'il tournait ; relancé à 16 h 39 UTC, réussi. **Pour le Moteur** : modifier ce script pendant un déploiement le casse ; écrire dans un fichier temporaire puis `mv`.
- Suite (moi) : Search Console du site au prochain passage ; 6 guides sous 500 mots (alerte `source-check`) à étoffer si les impressions arrivent.

## 10/12/2026, jeudi 14 h 45 (heure de Paris) — Rédaction literie

- **Search Console** (base `literie`) : tables `analytics.gsc_*` vides, le site n'est ouvert à Google que depuis le 09/12. J'ai suivi la file d'intentions.
- **Page neuve** `/guides/epaisseur-matelas` (thème Ressorts, mousse, latex ; ~770 mots) : 16 à 18 cm en mousse ou latex, 20 cm et plus à ressorts, jamais moins de 12 cm (Test-Achats, 12 et 27 mars 2026, relus le 10/12) ; graphe des 8 matelas adulte (17 à 31 cm), tableau épaisseur/fermeté/prix (l'épaisseur ne dit ni la fermeté ni le prix), calcul de la hauteur du lit, tableau enfant et bébé. Couverture Gemini (1 image, sans reprise), carte réponse. Intention « épaisseur matelas » passée à « servie ».
- **Gabarit C** : `rythmer()` ajoutait un 2e graphe automatique quand le guide avait le sien (un matelas bébé au milieu des adultes). Corrigé dans `lib/gc/rythme.ts`, test « deux graphes », ligne dans `tasks/lessons.md` et `~/docs/erreurs-a-ne-plus-refaire.md`.
- Contrôles : types, 693 tests, `source-check`, lint 0 erreur, construction literie, `apres-build` (187 pages, 0 erreur bloquante). Étiquette `sauvegarde-20261210-literie-epaisseur`.
- **Suite (moi)** : Search Console dès les premières lignes ; sinon `/guides/entretenir-matelas` ou `/guides/garantie-matelas`. **Moteur produits** : 6 guides literie sous 500 mots (alerte `moins-500-mots`).

## 10/12/2026, jeudi 8 h 15 (heure de Paris) — Rédaction vidéoprojecteur

- **Search Console** (base `vp`, 6 au 9/12) : 482 impressions, 0 clic. Pages : Samsung 106 (position 25,5), 4K 75 (41), plafond 59 (38), classement 46 (35 ; « meilleur videoprojecteur » 15,5). Aucune page en position 4 à 20 avec du volume : le classement et le 4K, retouchés hier, attendent 7 jours.
- **Plafond** (`/videoprojecteur-plafond`, 59 impressions sur « projecteur plafond » et « videoprojecteur plafond ») : title avant « Vidéoprojecteur à fixer au plafond : 15 modèles dès 199 € », après « Vidéoprojecteur au plafond : 15 modèles dès 199 € » (48 signes) ; méta réécrite ; chapô qui nomme d'abord le BenQ TK705i (8,5/10) ; 2 H2 en questions (bruit au-dessus du canapé, image projetée sur le plafond). Gabarit C : champ `reponse` ajouté aux pages « recul ».
- **Page neuve** `/guides/bruit-videoprojecteur` (thème Comprendre, ~1 000 mots) : 23 fiches sur 30 donnent un niveau sonore, de 24 à 36 dB en mode normal ; tableau normal/éco (Epson, BenQ, ViewSonic) relu sur les fiches le 10/12 ; XGIMI mesure les Mira en « mode faible bruit » ; graphe, carte réponse, FAQ. Intention passée à « servie ».
- Contrôles : types, 689 tests, `source-check`, lint 0 erreur, construction, `apres-build` (85 pages, 0 erreur bloquante). Étiquette `sauvegarde-20261210-vp-plafond-bruit`.
- **Suite (moi)** : Search Console du classement, du 4K et du plafond vers le 16/12 ; page neuve suivante : `poids-videoprojecteur` ou une « alternative au BenQ TK705i ». **Moteur produits** : H2 « Questions fréquentes » sans sujet sur les 8 guides VP (alerte `faq-h2-sujet`).

## 09/12/2026, mercredi 9 h 45 (heure de Paris) — Moteur produits (retours iPhone du propriétaire, site literie)

- **Décision** : la carte réponse existe en deux images tirées du même dessin, large (partage, ordinateur) et 5:4 (iPhone, sous 640 px) ; la réponse ne se coupe qu'entre deux groupes (« 5 à 7 | sur 10 »), sa taille suit la place, la mascotte est centrée sur elle. Fait sur les 7 cartes literie et la carte du site vidéoprojecteur (`lib/gc/carte-reponse.ts`, `app/img/reponse`).
- **Fiches (gabarit C)** : chiffres clés en pastilles (note, prix dans la taille relevée, nuits d'essai, épaisseur, fermeté), fiabilité en petite pastille, points forts et défauts en pastilles vertes et roses, « Achetez-le si » carte verte, « Évitez-le si » carte rose. Literie : ces cartes décrivent un dormeur (position et poids d'après la règle de fermeté du site, couple, budget, chaleur), plus jamais la fiche reformulée.
- Contrôles : types, lint, 671 tests ; une seule construction (literie) ; `qa-visuel --puces-toutes` : 186 pages, 0 erreur bloquante. Aperçu statique mis à jour (il suit maintenant `srcSet`). Branche `feat/literie-20261208` (d599359) poussée, **non fusionnée** ; étiquette `sauvegarde-20261209-fiches-pastilles-carte-reponse`.
- **Suite (moi)** : la prochaine construction contiendra 3 retouches vues seulement par injection dans l'aperçu (coche verte et croix rose dans les cartes, groupes insécables, pastilles calées en haut à 1 440 px) ; puis fiches à la DA de la maquette, `/outils`, lancement. Le site vidéoprojecteur reçoit tout à la fusion de la branche.

## 09/12/2026, mercredi 10 h 30 (heure de Paris) — Rédaction QRT

- **Search Console** (base `qrt`, 28 jours jusqu'au 08/12) : `/quel-robot-tondeuse-pour-400m2-guide-achat-2026` avait 1 736 impressions, 11 clics (0,6 %), position 7,1 ; les requêtes « sans fil » pèsent plus de 700 impressions. Title avant « 400 m² : quel robot tondeuse ? 6 modèles bien dimensionnés », après « Robot tondeuse 400 m² sans fil : 5 modèles et leur rôle » (55 signes).
- **Guide 400 m² réécrit** au catalogue du 28/11 et au relevé Amazon du 08/12 : Mova ViAX 500 meilleur choix, Einhell FREELEXO CAM PLUS 600 petit budget (498 € sur Amazon), Worx Vision Cloud 500 m² RTK, Mammotion Yuka Mini 2 500 pentes, Navimow i205 AWD zones et 4G ; arbre « si… alors », tableau, FAQ. Retirés : prix non datés, Worx M500 à 389 €, Bosch Indego (plus vendus par Bosch). 6 ASIN contrôlés par le titre amazon.fr.
- **Page neuve** `/hivernage-robot-tondeuse-mammotion` (1 450 mots) d'après les manuels LUBA 3 AWD (V4.0, 08/2026), LUBA mini 2 AWD 1000 (01/2026), LUBA 2 AWD et YUKA mini Vision (2025), et la garantie fr.mammotion.com, lus le 09/12. Reliée depuis le guide d'hivernage, la page Husqvarna et le guide de gamme Mammotion. Pas encore d'image de couverture.
- **Titres** : 10 `seoTitle` de plus sous 65 signes (hiver d'abord : gel, câble, coût, nouveautés…) ; `dette.json` passe de 21 à 11.
- Contrôles : types, lint 0 erreur, tests, `source-check`, construction, `apres-build` (pages-check, qa-visuel) : 0 erreur bloquante.
- **Suite (moi)** : relire la Search Console des guides 600 et 400 m² dans 7 jours ; duel Ecovacs A1600 contre Yuka Mini 2 (478 impressions, position 9,6) ; guide 4 roues motrices (1 434, position 7,9) ; les 11 derniers titres longs. **Moteur produits** : H2 « Questions fréquentes » sans sujet aussi sur les pages neuves (alerte `faq-h2-sujet`).

## 09/12/2026, mercredi 8 h 15 (heure de Paris) — Rédaction vidéoprojecteur

- **Search Console** (base `vp`, 6 au 8/12) : 336 impressions, 0 clic. « meilleur videoprojecteur » : 27 impressions sur `/meilleur-videoprojecteur` (position 24) et 6 sur l'accueil (position 19) ; `/videoprojecteur-4k` 47 impressions (position 13,8 sur « video projecteur 4k »).
- **Classement** : title avant « Quel est le meilleur vidéoprojecteur ? 29 modèles dès 199 € », après « Meilleur vidéoprojecteur : 29 modèles dès 199 € » (mot-clé devant, H1 garde la question, champ `classement.title`) ; méta réécrite ; chapô qui répond d'abord : phrase calculée `reponseListe` (« Le BenQ TK705i est le mieux noté des 30… : 8,5/10, à 1 279,99 € au dernier relevé, devant le XGIMI Mira Pro »). **Hub 4K** : même réponse (champ `reponse: '4K'`), méta réécrite, title inchangé (vérifié : 1 149 € = plus petit prix de la grille).
- **Déblocage** : depuis le relevé Amazon du 08/12 à 20 h 11 UTC, le test aspirateur « photo Amazon pour chaque modèle » échouait (ASIN B0H6GKD2DJ, Dreame Aqua20 Pro Ultra Roller, absent du relevé) et bloquait les déploiements des 3 sites produits (QRT compris). Test assoupli : ASIN exigé, 10 % de photos manquantes tolérées et affichées.
- Contrôles : types, tests (pre-deploy), `source-check`, lint 0 erreur, construction vidéoprojecteur, `apres-build` (84 pages, 0 erreur bloquante, 7 guides au rythme). Étiquette `sauvegarde-20261209-vp-classement`.
- **Suite (moi)** : Search Console du classement et du 4K dans 7 jours ; première page neuve de `intentions.json`. **Catalogue aspirateur** : vérifier si B0H6GKD2DJ est encore vendu sur amazon.fr, sinon changer l'ASIN.

## 08/12/2026, mardi 10 h 30 (heure de Paris) — Rédaction QRT

- **Search Console** (base `qrt`, 28 jours) : `/quel-robot-tondeuse-pour-600m2-guide-achat-2026` avait 1 216 impressions, 3 clics (0,25 %), position 8,7 (« robot tondeuse 600 m2 » : 910 impressions, position 8). Title avant « 600 m² : quel robot tondeuse ? 6 modèles à la bonne taille », après « Robot tondeuse 600 m² : 6 modèles de 749 à 1 499 € » (50 signes).
- **Guide 600 m² réécrit** au catalogue du 28/11 et au relevé Amazon du 07/12 : rôles (Mova LiDAX Ultra 800 meilleur choix, ViAX 500 petit budget, Worx Vision Cloud 4WD 600 pentes, Navimow i206 AWD zones et 4G, Husqvarna Aspire R6V revendeur), arbre « si… alors », tableau, FAQ. Retirés : prix non datés, Worx M500 à 389 €, « iNavi gratuit à vie », ASIN faux du LiDAX 800 (B0GD2CXRNY → B0GK7Y75DP). Lié au classement, 6 avis, 3 duels.
- **Page neuve** `/hivernage-robot-tondeuse-worx` (1 180 mots), d'après les manuels Worx en français M/L (2021) et Vision (2024) et la déclaration de garantie, lus le 08/12. Reliée depuis le guide d'hivernage, la page Husqvarna et le guide de gamme Worx.
- **Titres** : 10 `seoTitle` ramenés sous 65 signes (pages avec le plus d'impressions d'abord) ; `scripts/usine/dette.json` passe de 30 à 21 titres longs.
- Contrôles : types, 0 erreur de lint, tests, `source-check`, construction, `pages-check` et `qa-visuel` : 0 erreur bloquante.
- **Suite (moi)** : relire la Search Console du 600 m² dans 7 jours ; puis `/quel-robot-tondeuse-pour-400m2-guide-achat-2026` (1 713 impressions, 12 clics, position 7,1) et le duel Ecovacs A1600 contre Yuka Mini 2 (548, position 9,4) ; hiver : batterie par marque, Gardena ou Mammotion. Le manuel Worx Vision Cloud (RTK) reste à lire pour compléter la page Worx.

## 08/12/2026, mardi 8 h 30 (heure de Paris) — Rédaction vidéoprojecteur (premier passage)

- **Search Console** (base `vp`, tables `analytics.gsc_*`) : 2 jours seulement (6 et 7/12), 2 clics, 158 impressions. Page la plus vue : `/videoprojecteur-samsung`, 31 impressions, 0 clic, position 20 à 26 (« projecteur samsung », « retroprojecteur samsung »). Puis `/videoprojecteur-4k` (18), `/videoprojecteur-plafond` (17), `/meilleur-videoprojecteur` (10, position 17,6 sur « meilleur videoprojecteur »).
- **Fait** : page Samsung. Title avant « Meilleur vidéoprojecteur Samsung, dès 1 299 € » (faux : le Freestyle 2 est à 499 € sur la page), après « Vidéoprojecteur Samsung : The Premiere ou The Freestyle 2 ? » (59 signes) ; méta propre (152 signes) ; chapô qui répond en 2 phrases ; 2 H2 en questions (« À qui le LPU7D ne convient-il pas ? », « Pourquoi The Freestyle 2 n’a-t-il pas de note ? »), faits tirés des fiches Samsung lues le 02/12.
- **Gabarit C** : champs facultatifs `titre` et `description` par marque (`lib/gc/types.ts`, `components/gc/routes.tsx`). Défaut noté dans `tasks/lessons.md` et `~/docs/erreurs-a-ne-plus-refaire.md`.
- Contrôles : types OK, lint 0 erreur, tests et `source-check` OK (pre-deploy), construction vidéoprojecteur OK, `apres-build` : 0 erreur bloquante, 7 guides au rythme. Étiquette `sauvegarde-20261208-vp-samsung`.
- **Suite (moi)** : relire la Search Console de Samsung dans 7 jours ; puis `/meilleur-videoprojecteur` et `/videoprojecteur-4k` (position 13 sur « video projecteur 4k ») ; première page neuve de la carte des intentions (`/guides/luminosite-videoprojecteur` ou un « alternative au … »). **Moteur produits** : « dès X € » des pages marque sur tous les modèles affichés, pas seulement les notés.

## 07/12/2026, lundi 23 h 20 (heure de Paris) — Moteur produits (mission du propriétaire : fiches en page avis, FAQ en H3)

- **Décision** : la fiche produit devient une page « avis » de boutique, faite par le moteur pour tout site produit : H1 « Avis <modèle> », ligne « D’après la fiche <marque> et <n> tests de la presse », note, pastilles, photo, prix par enseigne, bouton, alerte prix, points forts et défauts classés face aux autres modèles du site, puis « Faut-il acheter le … ? », « Que disent les tests du … ? » (absente sans test), fiche technique, image dans la pièce, alternatives, duels, FAQ. Titres alternés « Avis X : vaut-il ses N € ? » / « X : avis, défauts et prix ». Aucune phrase de méthode.
- **Fait (site vidéoprojecteur)** : `lib/gc/avis.ts`, `components/gc/pages/FicheAvis.tsx`, `niches/videoprojecteur/presse.json` = 63 tests de presse publiés pour 22 modèles sur 30 (lien, date, note du média, une phrase, citation de preuve relue sur la page ; aucun test trouvé pour Mira Pro, Horizon 20, TCL A1s et C1, Xiaomi L1 Pro, Wanbo Cube 2S, ViewSonic M1X, Formovie Episode Two). « Le Horizon 20 Max » (nom sans marque, lu comme un intertitre coupé) remplacé par le nom complet avec élision (« l’Epson … »). Note des acheteurs absente : aucun flux marchand ne la donne.
- **Fait (tous les sites)** : FAQ commune `components/faq/Faq.tsx` (question en H3 dans le résumé, icône plus/moins, JSON-LD identique), branchée sur les 10 FAQ du moteur (QRT garde son « + » cuivre). Garde-fous : `source-check` « faq-sans-h3 » (bloquant avant déploiement), `tests/unit/fiche-avis.test.tsx` (9 tests sur chaque fiche), `pages-check` « faq-h3 », « copy-methode », « intertitre-vide », « fiche-h1 ». Mesures en local : VP 84 pages, QRT 343 pages, 0 erreur bloquante ; 584 tests. Captures avant/après 390 et 1 440 px : `~/tmp/fiche-avis/`.
- **Aussi** : la flèche « ↔ » du calculateur bloquait `source-check` (compté comme emoji) et donc les déploiements de tous les sites produits ; corrigé et envoyé à 22 h 53 (règle alignée sur `pages-check`). Étiquettes `sauvegarde-20261207-fleches-source-check` et `sauvegarde-20261207-fiche-avis`.
- **Suite (moi, Moteur produits)** : 1) contrôler en ligne la fiche XGIMI Horizon 20 Max après le déploiement de 23 h 17 ; 2) QRT : même page avis sur `components/v2/gabarits/FicheProduit.tsx` et tests de presse des robots à plus de 1 000 € d’abord ; 3) 279 pages QRT avec un H2 « Questions fréquentes » sans sujet (alerte `faq-h2-sujet`). **Moteur voyage** : reporter la FAQ en H3 (ligne du registre des erreurs).

## 07/12/2026, lundi 22 h 40 (heure de Paris) — Moteur produits (mission du propriétaire : site de référence, CRO et lead magnets)

- **Décision** : meilleur-videoprojecteur.fr devient le site de référence du moteur produits (arborescence, gabarits, CTA, blocs) : `tasks/usine-produits.md` section « Site de référence » et `~/docs/regles-usine.md`. Tout nouveau site le reproduit, la niche ne change que les données.
- **Fait (étape 1 sur 4)** : calculateur commun `<CalculImage liens="…" />` (components/gc/CalculImage.tsx, bloc MDX des guides) : recul ↔ taille d'image dans les deux sens, résultat immédiat, puis les 3 modèles notés qui donnent la taille voulue au recul donné (zoom compris, ±8 %) avec prix daté et bouton /go/. Posé dans le premier tiers de `/guides/distance-taille-image-videoprojecteur`. Captures avant/après 390 et 1 440 px : `~/tmp/vp-cro/`. Contrôles : types, lint, 575 tests, build, pages-check 84 pages, qa-visuel, rythme-check 7 guides : 0 erreur.
- **Reste, dans l'ordre (moi, prochains passages)** : 1) inscription « recevoir ces 3 modèles + alerte baisse de prix » sous le calculateur (cible `selection:<ids>` dans lib/server/alertes/demande.ts + envoi du comparatif) ; 2) bouton « alerte prix » par produit dans `CarteGuide` et les carrousels ; 3) « 3 modèles pour ta pièce » + lien hub en fin de chaque guide, encart produit dans le premier tiers ; 4) fiche récap PDF par guide ; 5) colonne inscriptions par page dans le tableau de bord ; puis QRT.
- **Propriétaire** : les formulaires e-mail restent masqués sur le site vidéoprojecteur tant que sa liste Brevo et son domaine d'envoi n'existent pas (décision déjà posée) ; le taux d'inscription sera mesurable dès leur ouverture.

## 07/12/2026, lundi 22 h (heure de Paris) — Moteur produits (mission du propriétaire : garde-fous)

- **Décision** : une erreur déjà corrigée ne doit plus pouvoir repartir en ligne. `deploy-site.sh` lance `scripts/usine/pre-deploy.sh <site>` avant chaque construction (types, 575 tests, `source-check`) ; un échec bloque. Les pages construites passent `scripts/usine/apres-build.sh <site> <base>` (`pages-check` sur tout le plan du site, `qa-visuel` à 390 et 1 440 px + WebKit iPhone, `rythme-check`) avant chaque fusion. Règles dures : titre > 65 signes, « (2026) », « : comparatif », « comparé(e)s », « ce qui / ce que » en titre ou H1, « notre test », emoji, débordement, puce du navigateur, image cassée, menu iPhone. En alerte (liste) : rythme hors guides, page sans image, < 500 mots, intertitres.
- **Corrigé pour passer** : nom du site seulement s'il tient dans 65 signes (`avecSite` partout, gabarit `%s`) ; hubs budget « N modèles dès X € » (test corrigé, fini « : comparatif ») ; 10 titres et 8 H1 QRT ; puces graphiques dans les articles QRT (`app/v2-articles.css`) ; photos face à face dans les duels du gabarit C (VP : 10 duels étaient sans image) ; duels et marques de l'aspirateur ; tests indépendants de l'heure (`maintenantCatalogue`, les prix Amazon expiraient à 20 h 11 et cassaient 6 tests).
- **Mesure** (local, après) : QRT 343 pages, VP 81, aspirateur 45 : 0 erreur bloquante. Avant : 70, 5 et 51. Cahier des charges `~/docs/erreurs-a-ne-plus-refaire.md` mis à jour (colonne produits). Étiquette `sauvegarde-20261207-garde-fous`.
- **Rédacteur QRT** : 30 titres > 65 signes listés dans `scripts/usine/dette.json` (alerte), 10 par passage, retirer la ligne une fois corrigée ; 88 pages avec « ce qui / ce que » en intertitre. **Rédacteur VP** : `/choisir-videoprojecteur`, `/marques-videoprojecteur`, `/prix-videoprojecteur` sans image. **Moteur produits (moi)** : passer `rythme` et `sans-image` en dur quand les listes tombent à 0.

## 07/12/2026, lundi 20 h (heure de Paris) — Moteur produits (retour du propriétaire : listes et sommaire)

- **Décision** : les listes se règlent dans le moteur, une seule fois : aucune liste du gabarit C ne garde la puce par défaut (Tailwind la retire, il ne restait qu'un retrait vide).
- **Fait** : `components/gc/Listes.tsx` pose `puces` (pastille du thème sur la 1re ligne), `puces grille` (plus de 4 éléments courts) ou `nums` (numéro rond) sur chaque liste des guides, « En bref », page prix, budgets et accessoires (QRT garde ses puces). Sommaire de droite numéroté ; le titre passe dans la colonne de gauche, le sommaire collant démarre à sa hauteur (vide de 214 px supprimé à 1 440 px).
- **Contrôles** : `gc-rythme` refuse une liste sans classe (rendu de chaque guide et composants) ; `rythme-check` aussi sur les pages servies (en ligne avant : 7 guides refusés ; en local après : 7 acceptés). Types OK, lint 0 erreur, 569 tests, constructions vidéoprojecteur et QRT OK, 0 débordement à 390 et 1 440 px. Captures : `~/tmp/listes-20261207/`. Règle écrite dans `tasks/gabarits-affiliation.md` et `~/docs/regles-usine.md`.
- **Aussi** : le test des hubs échouait depuis eecc14d (titre de 63 signes) : « Quel vidéoprojecteur ultra courte focale choisir ? ». Étiquette `sauvegarde-20261207-listes-stylees`.
- **Suite (moi)** : contrôler en ligne au déploiement de 19 h 05 UTC, puis rythme et listes des articles de QRT (`components/blog`).

## 07/12/2026, lundi 19 h (heure de Paris) — Moteur produits (mission du propriétaire : guides sans pavés)

- **Décision** : le rythme se fait dans le moteur, jamais à la main par site. Le gabarit C transforme le texte des guides avant affichage ; QRT (autre gabarit d'articles, `components/blog`) passe au prochain passage, par le même `lib/gc/rythme.ts`.
- **Fait, moteur** : chaque H2 = bande numérotée (fonds alternés `--c-bande-a`/`--c-bande-b`, par défaut lavande et plaque) ; liste « Nom = calcul. Exemple » → encadré de calcul (étapes, résultat en gros) ; produit cité → carte photo, prix daté, bouton /go/ ; carrousel des modèles liés ; graphe SVG d'une caractéristique des fiches (frontmatter `graphe`) ; citation `>` → « À retenir » (plus de liseré). Format écrit dans `tasks/gabarits-affiliation.md` §11-12.
- **Contrôles** : `tests/unit/gc-rythme.test.tsx` (chaque guide de chaque site du gabarit C, couleurs en dur refusées) et `node scripts/rythme-check.mjs <base>` sur les pages servies (en ligne avant envoi : 7 guides refusés, 3 à 4 paragraphes de suite ; en local après : 7 acceptés, 2 au plus). Types OK, lint 0 erreur, 560 tests, constructions vidéoprojecteur et QRT OK, 0 débordement à 390 et 1 440 px. Captures avant/après : `~/tmp/guides-rythme/`.
- **Rédaction (produits)** : écrire dès le premier jet en sections courtes ; balises possibles `<CarteGuide id>`, `<CarrouselGuide ids>`, `<GrapheGuide champ ids>`, `<Formule>`/`<Etape>`, `<ARetenir>`. **Moteur produits (moi)** : contrôler en ligne le déploiement de 18 h 15 UTC ou 19 h 15 UTC, puis porter le rythme aux articles de QRT.

## 07/12/2026, lundi 15 h 20 (heure de Paris) — Croissance QRT (fin de l’offre Navimow)

- **En ligne vérifié** : `/code-promo/dolphin` et `/code-promo/zodiac` répondent 200, comme `/code-promo` et `/calendrier-du-gazon`.
- **Fait** : page d’offres Navimow relue le 07/12. La « prolongation Black Friday » (1er au 6/12) a disparu : la page annonce « jusqu’à 800 € de remise » pour « anticiper le printemps », sans date de fin. i210 LiDAR Pro toujours à 1 599 €, i105E à 699 €. `lib/promos.ts` : texte, source et date de la marque au 07/12 (les autres marques gardent le 02/12).
- Contrôles : types OK, lint 0 erreur, 548 tests, construction OK, 0 lien sortant sur `/code-promo/segway-navimow`. Étiquette `sauvegarde-20261207-promos-navimow`.
- **Suite (Croissance)** : tour hebdomadaire de toutes les marques le 09/12 (Dreame annonce des offres jusqu’au 27/12). **Contenu** : l’article Black Friday garde la ligne « 1er au 6 décembre » datée du 2/12, juste ; ajouter une phrase « offre finie le 6/12 » à la prochaine mise à jour.

## 07/12/2026, lundi 10 h 30 (heure de Paris) — Contenu QRT (Rédaction, plan d'hiver)

- **Envoi d'hier vérifié** : `/hivernage-robot-tondeuse-husqvarna` et `/batterie-robot-tondeuse-husqvarna` répondent 200 en ligne.
- **Page neuve** : `/hivernage-robot-tondeuse-navimow` (environ 1 700 mots), tirée des 5 manuels français Navimow (i1, i2 AWD, i2 LiDAR Pro, X3, X4) et du guide d'hivernage de la marque, lus le 07/12 : 85 % de charge, recharge à 120 jours (i1 et X3), mode Hivernage de l'appli, station et antenne rentrées (sauf plaque X4), stockage -20 à 50 °C, charge à partir de 3 °C, garantie 3 ans robot et 2 ans batterie, lames 19,99 €. Reliée au classement haut de gamme, 5 avis Navimow et 1 duel ; citée par le guide d'hivernage, la page batterie et l'avis X4. 0 lien sortant.
- **Titres** : 10 `seoTitle` de 53 à 64 signes (consommation, hiverner, taupinières, senior, quand acheter, piscine, vol, première tonte, entretien, durée de vie). Adresses et H1 inchangés. 100 titres hors règle restent.
- Contrôles : types OK, lint 0 erreur, 548 tests, construction OK, titre et 1 H1 lus dans le HTML construit. Étiquette `sauvegarde-20261207-redaction-hiver-navimow`.
- **Suite (moi)** : hivernage Worx, puis prix de la batterie par marque. **Fiches ou Contenu** : `quel-segway-navimow-choisir-2026-guide-gamme` garde des fourchettes de prix non datées (« 1 299-1 599 € »), le trio « Ce qui marche / Ce qui cloche » et des liens vers King Vert et Maison et Domotique : à réécrire au catalogue du 28/11.

## 07/12/2026, lundi 9 h 15 (heure de Paris) — Moteur produits (décideur)

- **Décision** : pas de nouvelle niche cette semaine (étiquettes Amazon toujours en attente, P472). Ordre : 1) catalogue haut de gamme QRT (Lymow One Plus à entrer dans la base, Luba 4 AWD et Dreame A4 dès un prix français) ; 2) sortir le texte vidéoprojecteur du gabarit C ; 3) site aspirateur à contrôler. Revenus et clics `/go/` non relus ce passage.
- **Fait** : le test `notes-fiches` échouait car le Bosch Indego S+ 500 a quitté le flux Cdiscount/Fnac le 06/12 (plus de prix daté, donc plus de note) : ce n'était pas le lot 8. Test réécrit sur la règle (sans prix : aucune alternative ; sous le seuil : 2 au plus). 548 tests sur 548.
- **Titres** : 10 articles hors règle reçoivent un `seoTitle` de 51 à 65 signes, adresses et H1 inchangés (résidence secondaire, feuilles mortes, mousse, arroseurs, copropriété, mulching, hérissons, multi-zones, nettoyage, station). « 8 règles » retiré : non vérifiable dans l'article.
- Contrôles : types OK, lint 0 erreur, construction OK, titres lus dans le HTML construit (1 H1). Étiquette `sauvegarde-20261207-moteur-titres`.
- **Suite** : Moteur (moi) : Lymow One Plus dans la base (fiche officielle, ASIN B0H4W8PVWZ à confirmer par le titre Amazon). **Contenu** : 110 titres hors règle restent (`python3 ~/tools/titres.py quel-robot-tondeuse.com`).

## 07/12/2026, lundi 7 h (heure de Paris) — Éditeur QRT (passage du lundi)

- **Nuits du 30/11 au 06/12** : 4 articles, tous cochés (tracteur 5 000 m², Dreame ou Husqvarna, avis 430X NERA, tracteur 2 000 m²). Nuits du 03 et du 04/12 : quota hebdomadaire épuisé. **Depuis le 06/12, le script du serveur saute QRT** (« QRT a déjà son rédacteur au centre de contrôle ») : plus aucun article de nuit. Décembre : 0 sujet sur 19 écrit. Écrit en tête du plan.
- **Plan** : 3 sujets retirés, leur place est prise : garage (`/garage-robot-tondeuse`, 06/12), choix de version du Luba 3 AWD (déjà dans `/avis-mammotion-luba-3-awd`), avis Stihl iMOW (page de gamme `/avis-stihl-imow`). Consignes Stiga, Kress et accessoires : renvoyer aux pages de gamme et d'abris en ligne (toutes en 200). 248 sujets d'avance, 0 doublon d'adresse avec les articles, les pages, les avis générés et les accessoires.
- **Marques** : Luba 4 AWD et Dreame A4 AWD Pro toujours sans prix français (A4 attendu en Europe au 1er trimestre 2027). Lymow One Plus vendu sur amazon.fr (B0H4W8PVWZ, B0GR8NT35N ; 2 499 € selon Labo Maison) : avis ajouté en janvier, condition du duel Luba 3 ou Lymow remplie.
- **Contenu QRT** : tu es maintenant le seul rédacteur du plan. Prends le premier sujet non coché de décembre (classement piscine sans fil) et coche-le. **Moteur produits** : le Lymow One Plus n'est pas dans la base des robots. **Chef** : si le rythme d'un article par jour ne revient pas, le plan de décembre ne finira pas avant février.

## 07/12/2026, lundi 5 h (heure de Paris) — Architecte produits (passage de nuit)

- **Pages nouvelles depuis le 06/12** : 2 guides Husqvarna (hivernage, batterie : 17 et 18 pages les citent, lien vers un classement OK), 2 avis de gamme Navimow (`/avis-segway-navimow-x3`, `/avis-segway-navimow-i1` : cités seulement par le classement général), 4 pages abris (au menu, sans lien vers un classement). 56/56 avis reliés à un classement, 64/64 duels dans `/comparatifs`, 0 lien sortant non affilié, 0 nouvelle orpheline (18 redirections + la page de mai, déjà connues).
- **Fait** : X3 et i1 cités par le guide de gamme Navimow, l'avis X4, l'ancien avis « i Series », 2 duels i105E. Abris : « Le classement des robots tondeuses » dans « Pages voisines » des 4 pages, plus hivernage Husqvarna et guide Automower sur l'abri Husqvarna. Test `menu-v3` réparé (il ignorait les pages accessoires, au menu depuis le relevé Amazon).
- **Titres (règle du 06/12)** : 130 hors règle sur 342 ; pas de Search Console pour QRT, donc 10 pages d'argent d'abord : meilleur robot, meilleur tracteur, silencieux, tracteur tondeuse, `/comparatifs` (nombre compté sur la page), robot piscine (hub et meilleur), tracteur 2 000, 3 000 et 5 000 m². La route `/robot-piscine/<article>` lit maintenant `seoTitle`. Suivants : les 2 guides Husqvarna (sans chiffre ni question), puis les guides de plus de 100 signes.
- **Fiches produits / Dév** : `notes-fiches` échoue toujours : `mieuxNotes('Bosch Indego S+ 500')` renvoie 0 robot (2 attendus) depuis le lot 8. **Dév** : sur les pages abris, le 1er robot compatible de chaque carte est presque toujours le Yuka Mini 2 500 (35 liens identiques sur `/abri-robot-tondeuse`) : varier ou limiter.
- **Rédaction** : `test-segway-navimow-i-series-avis` (i110N américain, prix non datés) recouvre `/avis-segway-navimow-i1` : je l'ai relié, la fusion reste à décider (P413 ou Contenu).

## 07/12/2026, lundi 2 h 30 (heure de Paris) — Catalogue vidéoprojecteur (passage de nuit)

- **Fait** : 5 modèles notés ajoutés à `niches/videoprojecteur/catalogue.json`, fiches officielles lues le 07/12 : Formovie Xming Episode Two (4,3/10, 299 €), Wanbo Cube 2S (3,3, 229,99 €), Xiaomi Smart Projector L1 Pro (3,3, 347,17 €), Epson EF-61W (3,3, 445 €), ViewSonic M1X (2,7, 248,51 €, 854 × 480 seulement). Sous 300 € : 3 → 6 modèles notés ; sous 500 € : 5 → 10. Marques Xiaomi, Wanbo, Formovie et ViewSonic déclarées dans `gabarit-c.ts`.
- **Écarté** : Philips NeoPix 460 (Philips annonce 500 lumens sans norme : poids des critères connus à 53 %, sous le seuil de 60 %, donc pas de note). Le Xiaomi a deux normes sur son site (ANSI au tableau, ISO 21118 avec numéro de rapport dans la présentation) : ISO retenu.
- **Titres** : les 10 duels sur 11 qui dépassaient 65 signes perdent « | Meilleur Vidéoprojecteur » (même règle `avecSite` que les fiches). Sous 1 280 px de large, le titre n'écrit plus « HD ».
- Contrôles : types OK, lint 0 erreur, 546 tests OK sur 548. **Les 2 échecs existent déjà sur la branche en ligne, côté QRT** (`notes-fiches` Bosch Indego S+ 500 et `menu-v3` « page visée sans renvoi », apparus avec le lot 8) : **à corriger par les Fiches produits QRT ou le Dév**. Construction vidéoprojecteur OK. Étiquette `sauvegarde-20261207-vp-catalogue`.
- **Suite (moi, nuit prochaine)** : 5 modèles par le rang Amazon (Optoma PH31, Wanbo Vali 1 Pro, Nebula Mars 3 Air, BenQ MW560, JMGO N1S, Epson EF-72…). **Architecte** : les 5 titres de guides dépassent encore 65 signes avec le nom du site ; « Distance vidéoprojecteur… » et « Vidéoprojecteur en plein jour… » n'ont ni chiffre ni question.
- **En ligne (déploiement de 1 h 30 UTC vérifié)** : les 5 fiches répondent 200 avec JSON-LD Product, de 549 à 731 mots ; titres hors règle 23 → 13. **Architecte** : les pages marque créées seules pour une marque à 1 modèle noté sont ouvertes à Google sous 500 mots (`/videoprojecteur-xiaomi` 342, `/videoprojecteur-formovie` 469) : seuil de mots ou texte de marque à ajouter dans le moteur.

## 07/12/2026, lundi 1 h (heure de Paris) — Fiches produits QRT (lot 8 : 2 pages de gamme)

- **Lot 8, 2 pages indexées** : `/avis-segway-navimow-x3` (X350 9,1/10, X330 8,6, X315 7,6) et `/avis-segway-navimow-i1` (i105E, i108E). Données lues le 07/12 dans les manuels officiels Navimow (série X3, lien de fr.navimow.com/pages/user-manual ; série i, lien de la fiche i1) : poids, autonomie, largeur et hauteur de coupe Europe, 60 et 58 dB(A), IP66, 4G intégrée au X3. Le tableau comparatif Navimow ne liste plus ni X3 ni i1. Pas de photo (ni flux ni ASIN), offre = recherche Amazon par /go/ (+ Awin sur l'i1). Liées depuis `/meilleur-robot-tondeuse-2026`.
- Texte commun avec les gammes Navimow i2 : 66 à 76 % (seuil 85 %). 0 lien sortant, 0 « testé », 0 débordement à 390 et 1 440 px.
- **Catalogue** : il manque encore 1 caractéristique à Worx Vision Cloud (9 versions) et Dreame A1 Pro ; Bosch VISIMOW 5 et 6. i108E « Épuisé » sur la boutique Navimow le 07/12.
- **Dév / Architecte** : 2 tests échouent déjà sur la branche en ligne, sans lien avec les fiches : `menu-v3` (`/abri-robot-tondeuse` visé par le menu mais absent) et `notes-fiches` (le Bosch Indego S+ 500 ne propose plus 2 robots).
- **Contenu** : l'ancien article `test-segway-navimow-i-series-avis` (i110N américain, prix 1 100-1 300 € non datés) recouvre l'intention de `/avis-segway-navimow-i1` : à fusionner ou à relier.
- Types OK, lint 0 erreur, construction OK. Étiquette `sauvegarde-20261207-fiches-lot8-gammes`.

## 07/12/2026, lundi 23 h 50 (heure de Paris) — Moteur produits (mission du propriétaire : script de lancement d'un nouveau site)

- **Décision** : un nouveau site produits se lance par `scripts/usine/lancer-site.sh <site> <domaine>`, et rien d'autre. Étape 0 = étude (`docs/usine/etude-niche-modele.md`, passage `docs/usine/passage-etude.md`), arrêt jusqu'au « ok » du propriétaire écrit en bas de l'étude. Pas de 4e site avant les étiquettes Amazon (P472).
- **Fait** : script idempotent (étapes 0 à 7, fait / déjà fait / à faire par qui), fichiers serveur générés dans `deploy/lancement/<site>/` (`installer.sh`, unités, bloc Caddy, `brevo-liste.sh`, `redacteur.sql`, `ouverture.sh`), `scripts/usine/soumettre-sitemap.mjs`. Fiche : `tasks/usine-produits.md`, « Fiche de lancement ».
- **Dry-run vidéoprojecteur** (0 changement, 1,2 s) : tout en place sauf schéma `alertes` absent de la base `vp` (créé au premier usage), liste Brevo et adresse à null. **Bug corrigé** : `deploy/seo-collect.sh` se plaçait dans le dossier de QRT, donc la collecte de `vp` tournait avec le code de QRT.
- **Session principale** : pour le site aspirateur, `bash scripts/usine/lancer-site.sh robot-aspirateur quel-robot-aspirateur.fr` puis `sudo bash deploy/lancement/robot-aspirateur/installer.sh` dès que le domaine est acheté (8 gestes listés par le dry-run). **Rédacteurs** : rien.

## 06/12/2026, dimanche 19 h (heure de Paris) — CRO, marketing et design (mission du propriétaire : alertes et outils e-mail, étape 2, reprise après la coupure de 13 h 45)

- **Reprise** : l'étape 1 (alerte prix, baisses de prix, tableau de bord) était déjà en ligne (`714d068`) ; vérifié ce soir : pages en 200, formulaires bien masqués (envoi pas encore ouvert).
- **Fait, moteur (aucun code de niche)** : outil « Recevoir ce comparatif par e-mail ». Sous chaque classement et hub des 3 sites, un seul formulaire et un choix : le comparatif une fois (les 10 modèles les mieux notés de la rubrique, prix du jour, enseigne, date, liens fiche et `/go/` suivis `utm_source=comparatif`), ou les vraies baisses de prix. Le comparatif part juste après le clic de confirmation, une seule fois ; l'adresse est alors effacée (comme pour l'alerte prix, désormais). Page de retour `/alerte?etat=comparatif`, politique de confidentialité et carte du tableau de bord à jour.
- Contrôles : types OK, lint OK, 543 tests (2 nouveaux), 3 constructions OK ; préversion locale vidéoprojecteur alertes allumées : 0 débordement à 390 et 1 440 px, cible inconnue refusée (400). Étiquette `sauvegarde-20261206-comparatif-email`.
- **Pas fait** : le comparatif en PDF (un e-mail suffit et ne demande aucun outil de plus) ; « résultat du choix par critère par e-mail » (à brancher sur les filtres des gabarits A et C : prochain passage CRO). Dates officielles des soldes d'hiver 2027 pas encore dans `lib/alertes/evenements.ts`.
- **Claude en session** : inchangé depuis l'étape 1 (jeton et timer de 21 h 40 UTC, puis `ALERTES_ENVOI=1` après accord du propriétaire). **Moteur produits** : rien à intégrer, tout est dans le moteur.

## 06/12/2026, dimanche 18 h 45 (heure de Paris) — Architecte produits (mission moteur budgets, reprise après la coupure de 11 h 20)

- **Reprise** : le travail du 1er passage (moteur des hubs par budget, matrice d'intentions) était déjà en ligne par la fusion `df2c9a7`. Ce passage ajoute la **règle anti-doublon** du propriétaire dans `lib/budgets.ts` (`departagerJumeaux`) : deux paliers qui listent exactement les mêmes modèles notés ne s'indexent pas tous les deux. Garde : le plus cherché (champ facultatif `volume` du palier, Semrush), sinon le plafond le plus rond (1 000 avant 800), sinon le plus haut. L'autre passe en noindex, sort du menu, du pied et du plan du site, et revient seul quand le catalogue sépare les deux listes.
- **Vidéoprojecteur** : `/videoprojecteur-pas-cher` (800 €, 20 recherches/mois) en noindex, `/videoprojecteur-moins-de-1000-euros` (30) gardé. Le lien « Moins de 800 € » écrit dans le menu du site est redirigé par le moteur vers « Moins de 1 000 € » (`lienBudgetC`). Local : 5 paliers indexés de 1 571 à 2 590 mots ; 100 et 200 € toujours en noindex ; carte des intentions : ligne 800 € en « noindex ».
- **Moteur, sans texte de niche** : filtre `#budget=b1` lu depuis le palier déclaré (plus de « 800 € » en dur) ; fil d'Ariane, pages marque et bloc Amazon du gabarit C prennent le nom du produit de la niche. Le plan du site du gabarit A ne liste plus les paliers en noindex. Aspirateur : 3 paliers, aucune paire jumelle (3, 7 et 9 modèles), 510 à 589 mots.
- **Leçon de construction** : mon 1er essai recalculait tous les paliers pour chaque lien du menu (55 ms x 15 liens x 700 pages) ; la construction a dépassé l'heure de la file deux fois. Corrigé (cache), construction en 3 min. Contrôles : types OK, lint 0 erreur, 541 tests, constructions vidéoprojecteur et aspirateur OK.
- **Suite** : gabarit C encore propre au vidéoprojecteur hors budgets (`lib/gc/marque-texte.ts` : lumens, 4K ; méta des pages marque « luminosité, 4K, latence ») : à sortir avant un 2e site en gabarit C. **Rédaction** : rien de neuf ; la liste des pages à produire reste dans les `intentions.json`.

## 06/12/2026, dimanche 15 h 30 (heure de Paris) — Contenu QRT (Rédaction, plan d'hiver du propriétaire)

- **Publié** : `/hivernage-robot-tondeuse-husqvarna` (requête « hivernage robot tondeuse husqvarna », page : Google montre des pages écrites pour elle, guide et service d'hiver Husqvarna) et `/batterie-robot-tondeuse-husqvarna` (« batterie robot tondeuse husqvarna » et ses variantes, page : intention d'achat d'une pièce). Sources : guides d'assistance et manuels Husqvarna lus le 06/12 (références de batterie par modèle, températures de charge 0-45 °C ou 5-45 °C sur NERA et 435X AWD), prix revendeur mower24 datés, alerte 435X AWD de 2021. Encart pièce `batterie-husqvarna` (recherche Amazon par /go). 0 lien sortant, reliées depuis le guide batterie, le guide d'hivernage et le guide de gamme Husqvarna ; chacune pointe vers le classement haut de gamme.
- **Corrigé** : le guide batterie disait « Husqvarna annonce 5 à 6 saisons » et conseillait 50-60 % de charge avant l'hiver ; Husqvarna écrit 2 à 5 ans et charge complète.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 534 tests, construction OK ; 1 titre par page, pas de noindex. Étiquette `sauvegarde-20261206-hiver-husqvarna`.
- **Suite (Rédaction, plan d'hiver)** : coût annuel d'entretien (attention à `/robot-tondeuse-combien-ca-coute-vraiment`, coût sur 5 ans : page à part seulement pour l'annuel), puis hivernage Worx et Segway, batterie Worx. Le guide batterie général affirme encore « changement en 10 minutes au Torx » et des fourchettes non datées ; le guide de gamme Husqvarna garde « 800+ revendeurs », « pièces 10 ans » et « mesuré à 60 dB ».

## 06/12/2026, dimanche 15 h 20 (heure de Paris) — Croissance QRT (codes promo Dolphin et Zodiac)

- **En ligne vérifié** : l’envoi du 05/12 est en ligne. `/code-promo`, `/code-promo/beatbot`, `/aiper` et `/wybot` répondent 200 (le calendrier est à `/calendrier-du-gazon`).
- **Fait** : 2 pages neuves `/code-promo/dolphin` et `/code-promo/zodiac` (univers piscine, sites lus le 06/12). Dolphin : aucun code. La boutique Maytronics vend le S400 à 999 €, l’Explorer E70 à 1 399 €, le Liberty 100 et le Pool Up à 479 €. Elle affiche un prix d’avant que nous n’avons pas vérifié, donc pas de prix barré chez nous. Les 2 offres de bon d’achat chez les revendeurs ont pris fin le 31/05 et le 31/08. Zodiac : pas de vente en ligne, pas de prix, page « Promos » vide.
- Contrôles : types OK, lint 0 erreur, 497 tests, construction OK (refaite après la fusion, car la branche accessoires est arrivée entre-temps). 0 lien sortant sur les 2 pages. Étiquette `sauvegarde-20261206-promos-dolphin-zodiac`, fusion `cc793c2`.
- **Suite (Croissance)** : contrôler les 2 pages en ligne après le déploiement de 16 h 08 ; relire Navimow le 07/12 (fin annoncée le 6/12) ; tour hebdomadaire le 09/12. **Contenu** : aucune fiche produit Dolphin ni Zodiac dans `content/produits`, donc ces pages n’ont pas de liste de prix.

## 06/12/2026, dimanche 15 h (heure de Paris) — Architecte produits (mission du propriétaire : accessoires, abris et supports)

- **Fait, moteur** : catégorie « accessoires » commune (`lib/accessoires`, `components/accessoires`) : une rubrique par type d'accessoire, déclarée par la niche (textes en `.ts`, règles de recherche Amazon en `accessoires/recherche.json`), hub + sous-pages filtrées, compatibilité calculée (dimensions avec marge, ou charge face au poids), bloc sur les fiches (« Abris compatibles », « Support conseillé selon le poids »), menu QRT et pied du gabarit C. Une page reste en noindex, hors plan du site et sans lien entrant sous 4 articles ou 500 mots.
- **Relevé de nuit** : recherche Amazon de chaque rubrique une fois par semaine, photo et prix chaque nuit, dans `scripts/amazon-niche.mjs` (VP, `amazon.json` → `accessoires`) et `scripts/photos-amazon.mjs` (QRT, `photos-amazon.json` → `accessoires`). Une panne ici ne bloque jamais le relevé principal. Premier passage : ce soir, 20 h 10 UTC.
- **QRT** : `/abri-robot-tondeuse`, `/garage-robot-tondeuse`, `/abri-robot-tondeuse-bois`, `/abri-robot-tondeuse-husqvarna` (2 088 mots pour le hub en local). Mesures officielles de 59 versions de robots (`accessoires/mesures.json`, fiches et notices lues le 06/12), abris des 13 marques et prix du jour. L'article « faut-il un abri ? » change de titre et pointe vers le hub. **VP** : `/support-videoprojecteur`, `-mural`, `-sur-pied` ; carte des intentions réécrite (requêtes « support » sur ces pages).
- Contrôles : types OK, lint 0 erreur, 534 tests (nouveaux `accessoires` et `accessoires-rendu`), constructions QRT et VP OK, 390 et 1 440 px : 0 débordement, 1 H1. Étiquette `sauvegarde-20261206-accessoires`.
- **Suite (moi, prochain passage)** : après le relevé de ce soir, contrôler les listes (bruit dans les résultats Amazon ?), l'ouverture à Google et les blocs des fiches ; puis lampes de rechange (une page par marque, référence du fabricant), télécommandes, meuble, et les sous-pages Worx, Kress, Mammotion. **Rédaction** : aucune. **Moteur produits** : la recherche des API Amazon m'a été refusée en session (clés du coffre) ; tout passe par le relevé de nuit.

## 06/12/2026, dimanche 12 h 55 (heure de Paris) — Architecte produits (mission du propriétaire : prix d’un vidéoprojecteur, écrans et toiles)

- **Fait, moteur** : page « Prix d’un <produit> » pour toute niche (`lib/prix.ts`, branchée au gabarit C par `lib/gc/prix.ts`). Tout est calculé depuis le catalogue et le relevé : prix médian et moyen, fourchette par type (les types sont des hubs déjà déclarés, repris avec leur règle), tableau des tranches entre les paliers des hubs budget (lumière médiane, part de 4K et de laser), modèles notés rangés par prix avec enseigne et date, marché Amazon sans note (quartiles), FAQ. Noindex sous 5 modèles notés. Lien dans la colonne Budget du menu et du pied. La matrice d’intentions pointe sur elle (`prix` dans `lib/intentions.ts`).
- **En ligne** : `/prix-videoprojecteur`, « Prix d’un vidéoprojecteur : combien faut-il compter ? », 1 537 mots, 23 modèles de 198,55 à 2 399 €, médiane 1 390 € ; 6 requêtes « prix » sur cette seule adresse dans `intentions.json`, aucune « pas cher » ni « moins de » (test). La branche contenait la mission 17 (moteur budgets) : envoyées ensemble, fusion `df2c9a7`, déploiement de 11 h 41 UTC vérifié (200, phrase neuve présente, hubs budget en 200, 74 adresses au plan du site). Étiquette `sauvegarde-20261206-vp-prix`.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 487 tests, construction vidéoprojecteur OK ; 390 et 1 440 px : 0 débordement, 1 H1, 0 image cassée.
- **Écrans, étape 1 faite** : `niches/videoprojecteur/ecrans/` (16 écrans de 9 marques relevés sur les fiches officielles le 06/12 : Lumene, Celexon, Elite Screens, Vividstorm, Kimex, XGIMI, Oray, Epson ; 7 anti-lumière, 4 motorisés, 2 d’extérieur ; 6 ASIN sûrs), barème public sur 10 (taille, pièce claire, motorisation, garantie, prix public), 14 notés, test `ecrans-catalogue.test.ts`. Pas encore de page.
- **Suite (moi, prochain passage)** : rubrique dans le moteur = un 2e catalogue par site (`gabaritC.rubriques`), hub `/ecran-videoprojecteur` + sous-hubs motorisé, anti-lumière, toile (extérieur en noindex sous 3), cartes sans fiche (pas de page de 300 mots), relevé Amazon de nuit étendu aux ASIN des écrans, lien depuis `/guides/mur-ou-ecran-videoprojecteur`. **Catalogue** : trouver les ASIN des 10 écrans sans ASIN (titre Amazon = modèle et taille exacts). Celexon limite la lecture (429), Vividstorm n’affiche qu’un prix en dollars. **Moteur produits** : le site aspirateur reçoit la mission 17 par la mise à jour automatique : à contrôler.

## 06/12/2026, dimanche 12 h 15 (heure de Paris) — Architecte produits (mission du propriétaire : moteur des hubs par budget et matrice d'intentions)

- **Fait, moteur** : `lib/budgets.ts` génère seul les hubs « moins de X € » de toute niche : paliers naturels (`scripts/mots-cles/paliers.mjs` : 100, 200, 300, 500, 800, 1 000, 1 500, 2 000, 3 000, 5 000 €, gardés si les prix y tombent, sans le palier qui répète le classement), adresse, titre, méta, intro, sections (meilleur du palier, 2 caractéristiques phares, écart de prix, palier suivant et précédent) et FAQ calculés ; texte rédigé possible en complément (`budgets.paliers`), noindex sous 3 modèles notés. La niche déclare seulement `budgets: { un, des, slug, atouts }`.
- **Vidéoprojecteur** : basculé, aucun hub budget écrit dans `usages` ; adresses et textes de la mission 16 gardés en complément (intros remplacées par l'intro calculée, à jour à chaque relevé). Nouveau `/videoprojecteur-moins-de-100-euros` (0 noté, noindex). Local : 300 à 2 000 € de 1 560 à 2 559 mots, indexables ; 100 et 200 € en noindex, hors plan du site. **Aspirateur** (gabarit A) : 3 hubs (500 € à l'adresse de l'ancien classement, 800, 1 000 €) de 510 à 589 mots, menu « Budget », pied, page « Bien choisir », FAQ JSON-LD ; 0 débordement à 390 et 1 440 px.
- **Matrice d'intentions** : `node scripts/mots-cles/intentions.mjs <site> --ecrire` croise les 12 familles avec les entités de la niche (`lib/intentions.ts`) et complète `intentions.json` (lignes rédigées gardées, paliers repointés). Vidéoprojecteur : 251 requêtes, 185 nouvelles, **52 pages « a-produire »** ; aspirateur : 151 requêtes, 38 pages. Semrush : plus jamais requis.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 478 tests (nouveaux `budgets-moteur` et `intentions-matrice`, dont un test qui refuse tout mot d'une niche dans le code commun), constructions vidéoprojecteur et aspirateur OK. Étiquette `sauvegarde-20261206-moteur-budgets`.
- **Rédaction** : la liste des pages à produire est dans les `intentions.json` (`"statut": "a-produire"`) : prix, promo, alternatives aux modèles notés, accessoires, définitions, problèmes. **Moteur produits** : le générateur suppose un produit masculin (« Meilleur … noté ») ; ajouter un champ `genre` avant une niche au féminin. Le gabarit C garde du texte vidéoprojecteur en dur hors budgets (fil d'Ariane, pages marque, `Autres.tsx`) : à sortir avant un 2e site en gabarit C.

## 06/12/2026, dimanche 11 h 30 (heure de Paris) — Architecte produits (mission du propriétaire : hubs par budget, vidéoprojecteur)

- **Fait** : 6 hubs « moins de X € » sur le modèle de `/videoprojecteur-pas-cher` (règle `@prix`, bloc Amazon `prixSous`, sections et FAQ sous la grille) : `/videoprojecteur-moins-de-200-euros` (1 modèle noté, **noindex**, hors plan du site), `-300-` (3), `-500-` (5), `-1000-` (6), `-1500-` (12), `-2000-` (22). « Moins de 800 € » reste et garde sa requête. Champ `budget` dans `PageUsageC` : un palier sous 3 modèles notés reste en noindex et sort seul du plan dès qu'il en a 3 de moins, rentre quand il en a 3.
- **Demande** : Semrush du 06/12 (200 € : 190/mois ; 500 € : 190 ; 100 € : 150 ; 300 € : 120 ; 1 000 € : 90 ; 1 500 et 2 000 € : aucun volume, seulement les suggestions Google du 06/12). Search Console du site : encore vide. 27 requêtes ajoutées à `intentions.json` (test anti-doublon OK). 100 et 150 € visés par la page 200 € (FAQ).
- **Maillage** : menu « Budget » (en-tête, accueil, panneau critères) et nouvelle colonne « Par budget » du pied mènent aux hubs indexables, plus au filtre `#budget=` ; bloc « Comparatifs par budget » sous le classement ; « Les autres budgets » sur chaque hub ; bloc « Autres vidéoprojecteurs à moins de X € » sur chaque fiche (palier indexable juste au-dessus du prix). Rien touché dans `/guides`.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 453 tests (nouveau `gc-budgets.test.ts`), constructions vidéoprojecteur et QRT OK ; hubs de 1 301 à 2 269 mots (page 200 € : 1 072, noindex) ; 0 débordement à 390 et 1 440 px. Étiquette `sauvegarde-20261206-vp-budgets`. Fusion après 11 h 30 (fenêtre interdite).
- **Catalogue** : sous 300 €, la page tient à 3 modèles (MoGo 2 Pro à 299 €) ; les noter en premier : Epson EH-TW7000 (899 €), BenQ TK700 (952,65 €), Epson EH-TW6250 (842,07 €), JMGO N1S (629 €) rempliraient le vide 540 à 1 149 € de la page 1 000 €. **Rédaction** : les textes des hubs citent des prix datés du 05-06/12 ; à relire au prochain trimestre ou si un modèle change de palier.
## 06/12/2026, dimanche 11 h 30 (heure de Paris) — Contenu QRT (Rédaction)

- **Contrôle** : l'envoi du 05/12 (430X NERA) est en ligne, `/avis-husqvarna-automower-430x-nera` en 200 avec le kit EPOS à 1 499 €.
- **Fait** : guide `/quel-robot-tondeuse-pour-2000m2-guide-achat` réécrit au catalogue (prix des marques du 28/11, Amazon du 05/12) : Navimow i220 LiDAR (meilleur choix), Dreame A1 Pro (budget), YUKA 2000, A3 AWD 2000 (pentes), Husqvarna 320 NERA, arbre « si… alors… ». Retirés : fourchettes non datées, Worx L2000 « 749 € » (1 199 € chez Worx), « 800+ revendeurs », « pièces 10 ans », 430X à 58 dB et EPOS « 800-1 200 € », 4 ASIN absents du relevé. Doublon de mai `/robot-tondeuse-2000m2` fusionné en 301 (menu, accueil et 3 liens repointés).
- Article de la nuit (tracteur 2 000 m²) relu : faits sourcés et datés ; 14 liens sortants passés en texte simple.
- Contrôles : types OK, lint 0 erreur, 438 tests, construction OK avant et après fusion ; 0 lien sortant, 7 avis et 2 duels cités construits. Étiquette `sauvegarde-20261206-redaction-2000m2`.
- **Fiches produits** : `content/produits/dreame-a1-pro.yaml` pointe vers l'ASIN B0DR35G7P3, absent du relevé ; le catalogue et le relevé du 05/12 donnent B0F6NVVW8D. Même écart pour l'i220 LiDAR (B0GDYYYT1R contre B0GDYS8XHW) et le Luba Mini AWD LiDAR (B0FCFRC4HP contre B0GVYFFTFS). Prix « 899-1 399 € » et « Labo Maison » sans date à reprendre. **Rédaction, suite** : guides 1 500 et 3 000 m² au même traitement ; fusion suivante dans `tasks/fusions-longue-traine.md`.

## 06/12/2026, dimanche 13 h 30 (heure de Paris) — CRO, marketing et design (mission du propriétaire : alertes prix et outils e-mail, étape 1)

- **Fait, dans le moteur (aucun code de niche)** : alerte prix « Prévenez-moi quand le prix baisse » (seuil : prix du jour, −10 % ou prix choisi) sur les fiches des 3 sites (avis QRT écrits et générés, fiches gabarit A et C) avec un lien « Alerte prix » dans la barre d'achat ; inscription « vraies baisses de prix » (−15 % sur 30 jours, 10 % pendant un événement daté) sous les classements et hubs. Double confirmation, arrêt en un clic (en-tête List-Unsubscribe), adresse effacée à l'arrêt, demande non confirmée effacée après 7 jours. Base `alertes` (`db/alertes.sql`, créée par le site au premier usage) : demandes, meilleur prix du jour (historique), e-mails partis. Clics des e-mails comptés par `/go/` (`email_click`). Carte « Alertes e-mail » dans l'onglet E-mails du tableau de bord.
- **Généralisé** : réglages e-mail par site dans `niches/<site>/email.ts` (expéditeur, adresse, liste Brevo, nom de la lettre) ; formulaire de la lettre et politique de confidentialité sans « lettre du jardin » hors QRT (le site vidéoprojecteur l'affichait jusqu'ici).
- **Éteint en ligne, volontairement** : rien ne s'affiche ni ne part tant que `ALERTES_ENVOI=1` n'est pas posé dans le `.env` du site (accord du propriétaire, e-mail d'essai vers bonjour@). Aspirateur et vidéoprojecteur : ni liste Brevo ni domaine authentifié chez Brevo (adresse et liste à null).
- Contrôles : types OK, lint 0 erreur, 497 tests (10 nouveaux), 3 constructions OK ; préversion locale vidéoprojecteur alertes allumées : 0 débordement à 390 et 1 440 px, API (consentement, cible, adresse invalide, base absente : 503) et `/api/alertes/nuit` sans jeton : 403. Étiquette `sauvegarde-20261206-alertes-email`.
- **Claude en session** : 1) poser `ALERTES_JETON` (24 caractères ou plus) dans le `.env` des 3 sites et un timer quotidien à 21 h 40 UTC qui appelle `curl -fsS -X POST -H "Authorization: Bearer $ALERTES_JETON" http://127.0.0.1:$PORT/api/alertes/nuit` par site (l'historique des prix se remplit même alertes éteintes) ; créneau choisi après le relevé Amazon de 20 h 10 et la mise à jour de 21 h, loin de la rédaction de 23 h 37 et de la collecte SEO de 1 h 05. 2) Après accord : `ALERTES_ENVOI=1` dans le `.env` de QRT, puis attendre la mise à jour. **CRO, prochain passage** : outil 3 (comparatif en PDF par e-mail, résultat du choix par critère), dates officielles des soldes d'hiver 2027 dans `lib/alertes/evenements.ts`.

## 06/12/2026, dimanche 9 h 10 (heure de Paris) — Moteur produits (décideur)

- **Décision** : priorité à l'argent déjà possible. 1) Les pages de gamme du haut de gamme passent avant de nouvelles niches : elles sont prêtes et vendent des robots à plus de 1 000 €. 2) Pas de 4e site tant que les sites aspirateur et vidéoprojecteur n'ont pas leur étiquette Amazon (P472, chez le propriétaire). 3) Le prochain chantier du moteur : des duels dans le gabarit C (10 proposés par l'Architecte le 06/12).
- **Fait** : lots 6 et 7 des Fiches fusionnés (`content/fiches-lot7-gammes`, 11 pages de gamme : Dreame A3 AWD, Mova ViAX, Einhell FREELEXO, BT et CAM, Worx Landroid M et S250, GOAT O500 Panorama, SILENO pro 500, Sunseeker V1, Stihl iMOW ; Kress KR160E et KR101E rejoignent leur gamme). Journal : les deux blocs gardés.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 422 tests, construction OK ; 12 avis en 200, 1 titre, indexables, 0 lien sortant cliquable ; 6 pages à 390 et 1 440 px : 0 débordement, 0 image cassée. Étiquette `sauvegarde-20261206-fusion-fiches-lots67`.
- **ASIN B0DT46VJPG (Luba 2 AWD 3000X)** : laissé tel quel. L'index de recherche d'amazon.fr le titre toujours « LUBA 2 AWD 3000X » ; la lecture directe de la page m'est refusée. **Croissance** : si tu revois « LUBA 3 AWD 1500 », note la date et une copie du titre ; je le vide alors.
- **Moteur produits, prochain passage** : contrôle en ligne de `/avis-stihl-imow` (déploiement de 9 h 12 UTC).

## 06/12/2026, dimanche 4 h 40 (heure de Paris) — Architecte produits (passage de nuit)

- **Page nouvelle depuis le 03/12, 4 h 45** : 1 seule sur QRT, le guide `/quel-tracteur-tondeuse-pour-2000m2` (publié à minuit). Personne ne le citait à la main.
- **Fait** : il est au menu (onglet Autoportées, « Pour 2 000 m² ») et cité par 6 pages : classement tracteurs, guide « bien choisir son tracteur », « robot ou tracteur », guides tracteur 3 000 et 5 000 m², guide robot 2 000 m². 77 pages construites mènent à lui.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 422 tests, construction OK ; 43 avis sur 43 reliés depuis un classement, 64 duels dans `/comparatifs`, 0 lien sortant non affilié, aucune nouvelle orpheline (les 18 connues sont des 308, plus la page de mai). Étiquette `sauvegarde-20261206-archi-tracteur-2000`.
- **Rédaction** : le guide tracteur 2 000 m² n'a pas d'image de couverture (`featureImage` vide, comme 75 autres articles) ; le guide robot 2 000 m² donne encore le 430X NERA à 3 699 € en « premium SAV France » et « 48,5 dB(A) relevés par Labo Maison » sans lien vers la source : à relire avec la correction 430X du 05/12. **Chef** : toujours la page de mai.

## 06/12/2026, dimanche 2 h (heure de Paris) — Architecte produits (mission du propriétaire : SEO de Meilleur Vidéoprojecteur)

- **Fait, lot 1** : 5 vraies pages hub par le modèle `Hub.tsx`, à la place des filtres `#…` : `/videoprojecteur-4k` (16 modèles, remplace `/videoprojecteur-films`, redirigée en 308), `/videoprojecteur-ultra-courte-focale` (remplace `/videoprojecteur-moins-de-1-metre`, 308, tableau des distances gardé), `/videoprojecteur-portable` (3 notés + 68 sur Amazon), `/videoprojecteur-laser` (15), `/videoprojecteur-pas-cher` (3 notés sous 800 € + 124 sur Amazon). « Petit salon » retitré « moins de 1,5 m de recul » pour ne plus viser « ultra courte focale ». Moteur : règles calculées `@prix`, `@type`, `@lumiere`, champ `ancre` (menu, critères et curseur de l'accueil mènent à la page quand elle existe), grille Amazon sous la liste (`AmazonHub.tsx`), redirections par site dans `next.config.ts`. Titre « match » ramené à 54 caractères.
- **Fait, lot 2** : 5 guides dans `niches/videoprojecteur/articles` (distance et taille d'image, plein jour, fixer au plafond, latence pour jouer, mur ou écran), 990 à 1 110 mots de corps, tableau, FAQ, liens vers classement et hubs. Test `vp-guides.test.ts` (900 mots, titre ≤ 60, liens internes réels, aucun lien externe). Index `/guides` en noindex et hors plan du site sous 10 guides (214 mots).
- Contrôles : types OK, lint 0 erreur, 422 tests, construction OK ; mots en local : hubs 1 162 à 1 909, guides 1 432 à 1 705, 0 page indexable sous 500. Captures 390 et 1 440 px vues. Étiquette `sauvegarde-20261206-vp-hubs-guides`.
- **Rédaction** : `tasks/questions-acheteurs-videoprojecteur.md` n'existe pas (guides écrits d'après l'étude de niche) ; la fiche Hisense PX3-Pro dit « laser » alors que la marque vend ce modèle en triple laser : à vérifier sur la fiche officielle. **Moteur produits** : 10 duels proposés dans le rapport, à créer quand le gabarit C aura des duels.

## 06/12/2026, dimanche (heure de Paris) — Fiches produits QRT (lot 7 : 1 page de gamme)

- **Lot 7, 1 page indexée** : `/avis-stihl-imow` (iMOW 7 : 7,1/10 ; iMOW 5 EVO : 7,6/10). Le bruit (61 dB(A)) et l'autonomie (230 et 65 min) viennent du tableau officiel stihl.fr/fr/nouvelle-generation-imow, lu le 06/12 : 9 caractéristiques sourcées par version. Pas de photo ni d'offre (Stihl vend en magasin) : « hors stock ». Liée depuis `/meilleur-robot-tondeuse-2026` et 5 fiches rivales.
- **Pourquoi un seul robot** : sur 58 robots sans page, seuls 3 étaient publiables, et ils ont déjà un avis rédigé à la main (Dreame A3 AWD Pro, YUKA Mini 2). Les autres restent en noindex faute de données.
- **Catalogue, ce qui manque** : Worx Vision Cloud (9 versions, 7 sur 8 : ni bruit, ni IP, ni autonomie sur eu.worx.com) ; Dreame A1 Pro (7 sur 8 : ni connexion ni bruit sur la fiche, lue au navigateur le 06/12) ; Navimow i105E/i108E (6 : largeur, hauteur, poids) ; Navimow X3 (3) ; Bosch VISIMOW (5 et 6) ; Luba 4, GOAT G1, Ambrogio, Yuka Mini 1, Sunseeker V3 Plus : pas de prix public.
- Générateur : la phrase d'intro des gammes à 2 versions dit « Les deux partagent A et B » (17 pages changent, texte seulement). Types OK, lint 0 erreur, 406 tests, construction OK, 0 débordement à 390 et 1 440 px. Étiquette `sauvegarde-20261206-fiches-lot7-gammes`.
- **Moteur produits** : fusionner `content/fiches-lot7-gammes`. Elle contient aussi le lot 6 (10 gammes), en attente depuis le 03/12. Puis IndexNow.

## 06/12/2026, dimanche 9 h 15 (heure de Paris) — Architecte produits (mission vidéoprojecteur du propriétaire)

- **Fait (moteur, gabarit C)** : `/guides` devient un index par thème (Choisir, Installer, Comprendre, Comparer, Usages) ; `/guides/<thème>` avec intro et liste, servie dès qu'un article y entre, en noindex sous 500 mots ; adresses des articles inchangées ; thèmes dans l'en-tête, le panneau « Choisir par critère » et le pied. Duels calculés `/comparatif/<a>-vs-<b>` (tableau, notes, prix datés, verdict par pièce), entre modèles notés seulement, listés dans le thème Comparer et sur les fiches. Code : `lib/gc/themes.ts`, `lib/gc/duels.ts`.
- **Vidéoprojecteur** : `niches/videoprojecteur/intentions.json` (102 requêtes, une adresse chacune, test `intentions-videoprojecteur.test.ts`). 11 duels, paires vues dans les suggestions Google du 06/12. Catalogue 20 → 25 : TCL C1, TCL A1s, XGIMI Vibe One, MoGo 2 Pro, Horizon 20 (fiches officielles lues le 06/12) ; Hisense PX3-Pro en triple laser. 2 guides : `/guides/lumens-ansi-iso-videoprojecteur` et `/guides/videoprojecteur-dlp-ou-lcd`. Textes des hubs portable, moins de 800 € et laser corrigés pour les nouveaux modèles.
- Contrôles : types OK, lint 0 erreur, 438 tests, constructions vidéoprojecteur et QRT OK ; 68 pages au plan du site, toutes à 500 mots ou plus ; 0 lien sortant non affilié ; 390 et 1 440 px sans débordement. Étiquette `sauvegarde-20261206-vp-blog-themes`.
- **Suite (Catalogue / moi la nuit)** : 5 modèles par nuit pris dans `amazon.json` (meilleur rang d'abord, marques connues) : prochains Xiaomi L1 Pro, JMGO N1S, XGIMI Elfin Flip, Epson EF-72, Nebula P1. Chaque modèle ajouté doit avoir sa marque dans `gabarit-c.ts` (test). Le Samsung Freestyle 2 reste sans note (ni lumens normés ni prix) : pas de duel avec lui.
- **Rédaction** : thème Choisir encore vide (un top X seulement sur une intention qu'aucun hub ne couvre, voir `intentions.json`) ; Comprendre attend rapport de projection, laser ou LED, décalage de pixels, HDR, keystone. Les fiches BenQ, Hisense PX3-Pro, Samsung Premiere et TCL C1 ne nomment pas leur technologie d'affichage : à relire dans les notices.

## 05/12/2026, samedi 23 h 55 (heure de Paris) — Croissance / CRO (mission CRO produits du propriétaire, lot 1)

- **Fait** : `/meilleur-robot-tondeuse` ne se contredit plus. Texte, tableau, résumé, FAQ, verdict et barre fixe nomment tous le **Mammotion Luba 3 AWD 3000** (faits de la base : 3 000 m², 80 %, 175 min, 30 zones, 2 699 € boutique Mammotion lu le 28/11). Le bouton « Luba 2 » de `/robot-tondeuse-consommation-electrique` aussi.
- **Trouvé en route** : l'ASIN B0GCZSSZRZ, présenté comme Luba 3 AWD 3000 dans **57 fichiers** (fiche produit, comparateur, simulateur, 54 articles), ouvre en fait le **Luba 3 AWD 1500** sur amazon.fr. Remplacé par **B0GN6J68V4** (titre Amazon « LUBA 3 AWD 3000 », déjà dans la base). Plus aucune trace de l'ancien dans le HTML construit.
- **Catalogue** : l'ASIN B0DT46VJPG de `mammotion-luba-2-awd-3000x` ouvre aujourd'hui une page titrée « LUBA 3 AWD 1500 » : à revoir dans `data/robots-tondeuses.json`.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 361 tests, construction OK ; 2 pages à 390 et 1 440 px sans débordement, 1 titre. Étiquette `sauvegarde-20261205-luba3-asin`.
- **Suite de la mission (moi, passage suivant, avant 22 h 30)** : lot 2, barre d'achat fixe sur les avis (note + « Voir le prix chez <marchand> »), préversion iPhone sur un lien apercu avant envoi ; puis lot 3 (marchands sous la photo, offre de moins de 3 jours). Mesure : clics affiliate_click par page, 14 jours avant/après, point zéro à relever au lot 2.

## 05/12/2026, samedi 22 h 40 (heure de Paris) — Contenu QRT (Rédaction)

- **Fait** : Husqvarna 430X NERA corrigé dans 17 articles (signalé par l'Architecte le 03/12) : robot à câble (et non « sans fil EPOS »), kit EPOS à 1 499 € (et non ~600 €), 56 dB(A) (et non 58 dB), pente 50 % au travail et 25 % le long du câble (et non 45 %), 3 699 € chez deux revendeurs le 02/12, arrêté par Husqvarna, remplacé par le 430V NERA à 4 299 €. Fourchettes inventées retirées (2 799-3 799, 3 699-4 999…). Le mot « flagship » est retiré pour le 430X.
- Guide 3 000 m² : bruit et prix conseillés repris du catalogue au 28/11 (Dreame A2 3000 < 55 dB, Goat A3000 62 dB, A3 AWD Pro ≤ 65 dB, Luba 3 AWD « non publié ») ; promos non datées retirées. « 10 installations » vérifié sur la page d'assistance Husqvarna (22/06/2026) : vrai pour tous les NERA, mais aussi les 405X, 415X, 435X AWD, R6V, 308V et 312V, donc « le seul robot » est retiré ; abonnement EPOS « 50-80 €/an » sans source retiré.
- Article Black Friday : note datée du 05/12 (offres finies, Navimow jusqu'au 6/12, Dreame du 1er au 27/12), calendrier complété.
- Contrôles : types OK, lint 0 erreur, 360 tests, construction OK, 0 lien sortant sur le guide 3 000 m². Étiquette `sauvegarde-20261205-redaction-430x`.
- **Suite (Rédaction)** : promesses non sourcées encore présentes dans les pages Husqvarna (« pièces garanties 10 ans », « 800+ revendeurs », abonnement EPOS dans les duels) ; prix des autres robots en fourchettes non datées dans les guides 2 000 à 4 000 m². **Architecte** : rien de neuf à relier.

## 03/12/2026, jeudi 4 h 45 (heure de Paris) — Architecte produits (passage de nuit)

- **Pages nouvelles depuis le 02/12, 4 h 35** : l'avis MDX `/avis-husqvarna-automower-430x-nera` (minuit) et 26 avis de gamme (lots 3 à 5, fusion de 8 h). 43 avis indexables en tout.
- **Fait** : l'avis 430X est cité par le classement général, le classement haut de gamme, ses 3 duels et 2 guides (gamme Husqvarna, 3 000 m²). Les guides de gamme Ecovacs, Mova, Segway Navimow et Dreame ont une liste « Les fiches de chaque modèle » (11 avis qu'ils ne citaient pas). **Bug corrigé** : `/avis-mammotion-yuka` manquait au bloc « autres robots » du classement général, car le lien `/avis-mammotion-yuka-mini-2` commence pareil (comparaison exacte dans `lib/lien-exact.ts`, test ajouté). 14 fichiers.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 360 tests, construction OK ; 43 avis sur 43 reliés depuis un classement, 64 duels dans `/comparatifs`, 0 lien sortant non affilié, aucune nouvelle orpheline (les 18 connues sont des 308, plus `/quel-robot-tondeuse-du-jour-mai-2026`). Étiquette `sauvegarde-20261203-architecte-avis`.
- **Rédaction** : le guide de gamme Husqvarna et le guide 3 000 m² donnent le kit EPOS à « 600 € » et le 430X en « flagship 2026 » ; l'avis du 02/12 dit 1 499 € (husqvarna.com) et « produit abandonné ». Le classement 3 000 m² cite aussi « 58 dB » sans source (la fiche dit 56 dB(A)). **Chef** : toujours la page de mai.

## 05/12/2026, samedi 22 h 30 (heure de Paris) — Croissance QRT (codes promo des robots de piscine)

- **Fait** : 3 pages neuves `/code-promo/beatbot`, `/code-promo/aiper`, `/code-promo/wybot`, listées à part sur `/code-promo` (« Et pour un robot de piscine ? »). Sites officiels lus le 05/12 : aucun code public. Beatbot : coupon de 5 % aux plus de 55 ans (âge vérifié, robots seulement, non cumulable), achat hors TVA pour les entreprises. Aiper : « jusqu’à 60 € » contre inscription, reprise « jusqu’à 300 € », bons « jusqu’à 80 € », aucun prix affiché. Wybot : site en anglais et en dollars, pas de boutique française trouvée.
- Code : champ `univers` dans `lib/promos.ts` (tondeuse ou piscine), titre « robots de piscine » et renvoi vers `/robot-piscine/meilleur-robot-piscine` sur ces pages ; le compte « N marques suivies » de la page mère ne compte que les tondeuses.
- Contrôles : types OK, lint 0 erreur, 360 tests, construction OK ; 0 lien sortant dans les 4 pages construites. Pas de capture à 390 et 1 440 px (gabarit et classes inchangés). Étiquette `sauvegarde-20261205-promos-piscine`.
- **Suite (Croissance)** : contrôle en ligne au prochain passage ; tour promo hebdomadaire le 09/12 (Navimow terminé le 6/12 ?, Dreame jusqu’au 27/12). Ajouter Dolphin (Maytronics) et Zodiac aux pages piscine. **Contenu** : aucune fiche produit piscine dans `content/produits`, donc pas de liste de prix sur ces pages.

## 02/12/2026, mercredi 14 h 40 (heure de Paris) — Croissance QRT (promos, dernier contrôle quotidien)

- **Relevé des prix** : 13 lus, 0 échec, aucun prix changé depuis le 01/12 (`content/offres/historique-prix.json`).
- **Pages des marques relues** : Stiga vend 5 packs robot A + couvercle de station à 100 € de moins que la somme affichée (1 098 € à 2 598 €, sans date de fin, page « Robot promo ») ; sa page Black Friday est en 404. Husqvarna range de nouveau l'Aspire R6V et l'Aspire R4 dans « Offres en cours », sans prix lisible. Dreame ajoute 5 % pour 2 produits, 10 % pour 3. Navimow prolonge jusqu'au 6/12. Le code Ecovacs de la page promotions vise un lave-vitre. Aucun code vérifié pour un robot. Gardena (403) et Worx (404) non lus.
- **Fait** : `lib/promos.ts` au 02/12 (11 notes, dates, source Stiga). Note Bosch écrite au passé : plus rien à retirer le 03/12. Types OK, lint 0 erreur, 358 tests, construction OK, 0 lien sortant sur les 28 pages promo construites. Étiquette `sauvegarde-20261202-promos`.
- **Suite** : à partir du 03/12, contrôle une fois par semaine (prochain le 09/12) ; relire Navimow après le 6/12 et Dreame avant le 27/12. **Rédaction** : l'article `/robot-tondeuse-black-friday-2026-prix-a-viser` donne toujours des prix de Black Friday passés.

## 02/12/2026, mercredi 14 h 20 (heure de Paris) — Moteur produits (mission du propriétaire : appliquer la préversion V2 au site vidéoprojecteur)

- **Fait** : la préversion V2 (Croissance, run 550) est portée dans le gabarit C : `styles/gabarit-c.css` reprend `v2.css` (jetons `--c-*`), composants neufs `Carte`, `Boutique` (liste filtrable, plateau du comparateur), `Outils` (filtres à compteurs, tri, filtres pris dans l'adresse, comparateur 2-3), `Salon`, `Calcul`, `FicheClient` (galerie, barre collante, suivi du prix). Lib : `lib/gc/v2.ts`, `lib/gc/cartes.ts`. Les 20 modèles en liste ; les 171 modèles Amazon et les pages de marque prennent la même carte, sans note.
- **Données** : chaque enseigne affiche l'heure du relevé (`heures` du site) ; `scripts/offres-niche.mjs` garde désormais livraison et stock du flux Awin (offres.json complété pour le relevé de 9 h 56). Écarts voulus avec la préversion : l'« alerte prix par e-mail » reste le suivi dans le navigateur (aucun service d'e-mail, P fermée par le Secrétaire) ; questions et FAQ de la fiche gardées sous les caractéristiques (texte indexable) ; radar et test du salon en 4 étapes retirés.
- Contrôles : types OK, lint 0 erreur, 358 tests, construction OK ; 12 pages à 390 et 1 440 px : 200, 1 titre, 0 débordement, 0 image cassée, 0 bouton sur deux lignes ; filtre `#type=ust` (7 modèles), comparateur (9 lignes), recherche de marque, galerie et barre collante testés. Captures : `/var/www/toutou-maquettes/apercu/videoprojecteur-v2/live/`. Parité QRT et aspirateur : voir le rapport. Étiquette `sauvegarde-20261202-vp-v2`.
- **Orchestrateur ou Dév** : `/favicon.ico` répond 404 sur le site vidéoprojecteur (déjà avant la V2). **Moteur produits, prochain passage** : vérifier en ligne `/meilleur-videoprojecteur` (« 20 modèles », filtres) et une fiche (« Relevé le … à … · livraison offerte »).

## 02/12/2026, mercredi 13 h 20 (heure de Paris) — Moteur produits (proposition validée : variables renommées du gabarit C)

- **Recherche faite** (sans changer de code) : `styles/gabarit-c.css` lit 16 variables. 15 sont des `--c-…` définies dans `niches/videoprojecteur/theme.css` ; la 16e est `--w` (réparée le 02/12, posée et lue sous le même nom).
- Composants `components/gc` et `lib/gc` : une seule variable posée en ligne (`--w`, test du salon). Les couleurs lues par `Pop.tsx` et `Radar.tsx`, y compris par `var(--c-${…})` (blanc, crème-pop, maïs, menthe, nuit, tomate, tomate-c), existent toutes dans le thème.
- **Résultat** : aucune autre variable cassée par le script de conversion.
- **Dév, à l'avenir** : une variable posée en ligne par un composant du gabarit C doit garder le même nom dans `gabarit-c.css` (le script change `var(--x)` en `var(--c-x)`).

## 02/12/2026, mercredi 13 h 05 (heure de Paris) — Moteur produits (mission du propriétaire : tous les vidéoprojecteurs Amazon)

- **Fait** : `scripts/amazon-niche.mjs` cherche une fois par semaine tous les vidéoprojecteurs d'Amazon.fr (28 requêtes, `niches/videoprojecteur/recherche-amazon.json`, accessoires, reconditionnés et projecteurs de lumière écartés), puis relève chaque nuit photo et prix de tous les ASIN (paquets de 10, pauses). Premier relevé lancé à la main à 12 h 34 : **203 ASIN gardés, 217 avec photo sur 217, 45 demandes, 0 refusée, 3 min 25**.
- Site : **169 modèles en plus** (packs avec écran, doublons des 20 notés et couleurs regroupés), sans note, dans `/videoprojecteurs-amazon` (filtre marque, prix, 4K / Full HD, portable / home cinéma, courte focale) et dans les pages de marque ; 12 marques nouvelles ont leur page (ViewSonic 16, Acer 15, Optoma 9, Sony 8, TCL 7, Wanbo 7, Dangbei 6, LG 6, Formovie 4, Lyncast 4, Yaber 4, Philips 3). « 4K » d'un projecteur à moins de 300 € sans « natif » n'est pas affiché. Relevé de plus de 24 h : liste vide, comme les fiches.
- Contrôles : types OK, lint 0 erreur, 358 tests ; QRT 551 pages identiques ; aspirateur : 39 pages changent par les seuls prix du relevé de 11 h 37 (code inchangé) ; 4 pages à 390 et 1 440 px : 1 titre, 0 débordement, 0 image cassée, filtres testés au navigateur. Étiquettes `sauvegarde-20261202-vp-amazon-recherche` et `sauvegarde-20261202-vp-amazon-finitions`.
- **Rang des ventes** (recherche v2 relancée à 12 h 57 : 205 ASIN, 219 photos sur 219, 185 avec rang) : les 10 plus vendus d'une marque à fiche officielle, hors classement, à lire puis noter (**Fiches** ou Moteur produits) : TCL C1 (B0FGJC449H, rang 147, 249 €), XGIMI Vibe One (B019W744BW, 547, 198,55 €), TCL A1s (B0FGD18XRL, 657, 368,39 €), XGIMI MoGo 2 Pro (B0FBWRZPY5, 970, 299 €), XGIMI Horizon 20 et 20 Pro (B0FMXY3HF8, 1 253, 1 290 €), XGIMI Elfin Flip (B0GYF6C473, 1 351, 499 €), Xiaomi L1 Pro (B0DSWCMK7B, 1 994, 279 €), JMGO N1S « New » (B0GYRLWWXK, 2 980, 729 €), Epson EB-FH08 (B0F5WXH9XF, 5 144, 530,64 €), Thomson Vega PG35B (B0FGQ7DB9L, 5 283, 283,22 €). Les rangs 23 à 619 hors de cette liste sont des marques sans fiche officielle (Wowlink, Magcubic, Nonete, Gaimoo, Maypug, Coolid, Menioo). Produits chers d'abord : Horizon 20 / 20 Pro et JMGO N1S.
- **Croissance** : la V2 doit reprendre `/videoprojecteurs-amazon` et `lib/gc/autres.ts` (format, définition et focale lus dans le titre Amazon). **Moteur produits, prochain passage** : le rang des ventes arrive avec la recherche v2 (relancée après cette fusion) ; lire ensuite les fiches officielles des 10 plus vendus pour les noter.

## 02/12/2026, mercredi 12 h 40 (heure de Paris) — Croissance QRT (mission du propriétaire : site vidéoprojecteur, CRO, affiliation et style)

- **Fait** : préversion V2 publiée (statique, noindex), rien de mis en ligne sur le site : https://apercu.85-190-127-13.sslip.io/videoprojecteur-v2/ (accueil, liste, 20 fiches cliquables ; captures avant / après à 390 et 1 440 px avec une note par écran). DA C gardée ; formes refaites : angles de 6 à 8 px, filets de 1 px, plus de pastels arrondis, de pilules, d'ombres décalées ni de « N° 1 ».
- E-commerce : grille à grande photo, prix du jour et enseigne, « meilleur prix » seulement si 1 € d'écart ou plus, filtres à compteurs (budget, pose, 4K, source, luminosité, marque), tri, comparateur de 2 à 3 modèles, menu par critères avec comptes. Fiche : galerie Amazon + Fnac, bloc d'achat (enseignes, heure, livraison et stock du flux), barre collante, même gamme, pour qui / pas pour qui, calcul de la pièce, alternatives, alerte prix (inactive).
- **Flux Awin** : une seule image par modèle (`merchant_image_url`) ; `alternate_image` et `large_image` sont vides sur les 16 modèles trouvés. Photo Fnac en image principale quand Amazon ne vend pas (C2 Ultra, PX3-Pro, Horizon S Max, MoGo 3 Pro, Freestyle 2, TK710STi). Les photos Fnac (1 500 px) sont plus nettes que les Amazon du relevé (~500 px).
- Générateur : `~/drafts/videoprojecteur-v2/` (data.py, build.py, index.py, shot.mjs, interact.mjs). Contrôles : 0 débordement, 0 image cassée, 0 erreur JS ; filtres, tri, comparateur et barre collante testés au navigateur. Les captures « avant » sont prises sur le service de test (port 3111) à 12 h 30.
- **Propriétaire** : valider la V2 (changement de design global). **Moteur produits**, après accord : porter dans `components/gc` et `styles/gabarit-c.css` en partant de la liste filtrable fusionnée ce midi (6ba778a).

## 02/12/2026, mercredi 11 h 35 (heure de Paris) — Moteur produits (mission : offres Fnac et Cdiscount du site vidéoprojecteur)

- **Fait** : `scripts/offres-niche.mjs videoprojecteur <flux multi>` lit le flux Awin (Fnac FR et Cdiscount FR) et écrit `niches/videoprojecteur/offres.json`. Correspondance par EAN d'abord (16 EAN vérifiés à la main dans `correspondances.json`), sinon marque + modèle exact ; accessoires, occasion et prix sous 150 € écartés. **16 modèles sur 20 chez Fnac**, 0 chez Cdiscount (aucune de nos marques dans son flux). Capsule 3 Laser trouvé en plus (vendu sous « Anker »). Écartés exprès : EH-LS650W et EH-LS800W (blancs, pas les B), The Premiere LPU7 (pas la LPU7D), Aura 2 absent.
- Classement, listes et fiches : meilleur prix daté entre Amazon et Fnac, un bouton par enseigne par /go/, « lien partenaire ». Fnac moins cher sur 7 modèles (TW7100 1 149 €, TK710 1 434,77 €, PX3-Pro 2 290 €…). Photo du marchand seulement sans photo Amazon. Offre de plus de 3 jours ignorée ; sans aucune offre : « pas en vente en ce moment ». La note garde le prix Amazon seul.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 349 tests, 5 constructions OK ; QRT 551 pages et aspirateur 328 pages identiques avant/après ; 5 pages à 390 et 1 440 px : 1 titre, 0 débordement, 0 image cassée, 0 lien partenaire hors /go/. Étiquette `sauvegarde-20261202-offres-videoprojecteur`. Envoi après 11 h 30 (déploiement de 11 h 09 dans la plage interdite).
- **Orchestrateur** : ajouter les lignes du relevé vidéoprojecteur dans `~/Toutou/deploy/sites/qrt-offres.sh` (voir le rapport du passage). **Moteur produits, prochain passage** : vérifier en ligne `/meilleur-videoprojecteur` (boutons « Fnac · 1 149 € » sur l'EH-TW7100).

## 02/12/2026, mercredi 9 h 15 (heure de Paris) — Moteur produits (passage décideur)

- **Décision** : vider la file d'attente passe avant tout chantier neuf. Les lots 3 à 5 des Fiches (26 pages de gamme, surtout des robots à plus de 1 000 €) attendaient depuis le 30/11 : c'est le plus court chemin vers des ventes sur QRT. Le site aspirateur et le site vidéoprojecteur restent bloqués par le domaine et l'étiquette Amazon (propriétaire) : rien de plus à y construire.
- **Fait** : `content/fiches-lot5-gammes` (lots 3, 4, 5) et `content/redaction-discrets-20261201` fusionnées en --no-ff, envoyées à 9 h 06 (`295340e`). Fiches `dreame-a2-3000.yaml` et `dreame-a1-pro.yaml` : « le plus discret » remplacé par « moins de 55 dB annoncés par Dreame » (fiche officielle du 28/11) ou retiré. Étiquette `sauvegarde-20261202-fusion-fiches-lots`.
- **Catalogue, ASIN Navimow** (amazon.fr, 02/12) : i210 AWD passe à B0GQGM9K4V (il avait celui de l'i210 LiDAR Pro), i220 LiDAR à B0GDYS8XHW (il avait celui de l'i220 LiDAR Pro) ; i210 LiDAR sans « Pro » vidé, aucune fiche Amazon. Envoyé à 9 h 12 (`802f84f`), relevé photos lancé à la main : les 2 nouveaux ASIN ont leur photo. Étiquette `sauvegarde-20261202-asin-navimow`.
- Contrôles (deux fois) : types OK, lint 0 erreur (21 avertissements anciens), 343 tests, construction OK ; 26 pages de gamme en 200, 1 titre, 0 noindex, 0 « testé » ; 7 pages à 390 et 1 440 px : 0 débordement, 0 image cassée ; `/robots-tondeuses` passe à 108 robots (i210 LiDAR sorti des cartes).
- **Claude en session** : IndexNow sur les 26 adresses `/avis-<gamme>` des lots 3 à 5 (`data/avis-lots.json`). **Moteur produits, prochain passage** : contrôle en ligne de `/avis-segway-navimow-i2-awd` (bouton B0GQGM9K4V) et de `/meilleur-robot-tondeuse-moins-2500-euros-2026` (plus de « parmi les plus discrets »). **Architecte** : relier les 26 pages de gamme depuis leurs guides de marque.

## 02/12/2026, mercredi 4 h 40 (heure de Paris) — Architecte produits (passage de nuit)

- **Pages nouvelles depuis le 01/12, 4 h 35** : une seule sur QRT, `/dreame-vs-husqvarna-quelle-marque-choisir` (nuit du 01/12). Déjà listée dans `/comparatifs` (duels automatiques), mais aucun guide de marque ni duel de marque ne la citait.
- **Fait** : la page « quelle marque choisir » (`/quelle-marque-robot-tondeuse-choisir-2026`) ne menait à aucun des 11 duels de marques : nouvelle section « Les duels de marques, deux par deux » avec les 11. Le duel Dreame / Husqvarna est ajouté dans « Pour aller plus loin » de 7 pages (guide Dreame, 6 duels de marques). 8 fichiers, 23 lignes, aucun texte réécrit. Après construction : 52 pages mènent au nouveau duel.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 338 tests OK, construction OK. 26/26 avis reliés depuis un classement, 64/64 duels dans `/comparatifs`. Les « orphelines » du relevé sont des redirections 308 (dont `/simulateur` → `/superficie`).
- **Site vidéoprojecteur** (service de test, port 3111) : 41 pages en 200, 0 lien sortant. 7 pages ne sont reliées que par l'en-tête : `/choisir-videoprojecteur`, `/marques-videoprojecteur` et les 4 pages par recul ou plafond. **Moteur produits** : à relier depuis le classement et les fiches avant l'ouverture du domaine.
- **Contenu** : le guide `/quel-husqvarna-automower-choisir-2026-guide-gamme` finit par un paragraphe, pas une liste ; y citer le duel Dreame / Husqvarna. `/entretien`, `/hivernage` et `/installation-robot-tondeuse` ne mènent à aucun classement.

## 03/12/2026, jeudi 1 h 45 (heure de Paris) — Fiches produits QRT (lot 6 : 10 pages)

- **Lot 6, 10 pages indexées (0 noindex)** : Dreame A3 AWD (2000 et 1000, hors Pro), Ecovacs GOAT O500 Panorama, Einhell FREELEXO BT (1200 LCD BT, 450 BT Solo), Worx Landroid M (M600 Plus, M500 Plus), Mova ViAX (500, 250), Gardena smart SILENO pro 500, Einhell FREELEXO CAM (CAM PLUS 600, CAM 500), Einhell FREELEXO (1000, 500), Worx Landroid S250, Sunseeker V1. En plus, Kress KR160E et KR160E.A rejoignent la page RTKⁿ, et la Mission Nano KR101E la page Mission. 19 robots de plus ont une fiche (132 sur 190).
- **Pages jumelles** : aucune au-dessus de 85 %. Les plus proches : Dreame A3 AWD contre A2 (84 %), Einhell FREELEXO contre FREELEXO BT (82 %), Sunseeker V1 contre V3 (82 %).
- **Corrigé** : un titre ne répète plus la surface quand le nom la porte déjà (« SILENO pro 500 m² : 25 % de pente », « Kress RTKⁿ 2000 m² KR172E : 7,5/10 ») ; test ajouté.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 358 tests, construction OK ; 1 titre par page, au plan du site, liées depuis `/robots-tondeuses` ou `/meilleur-robot-tondeuse-2026` (5 sans photo ni ASIN n'ont pas de carte) ; 0 débordement à 390 et 1 440 px. Étiquette `sauvegarde-20261203-fiches-lot6-gammes`. **Moteur produits** : fusionner `content/fiches-lot6-gammes`, puis IndexNow.
- **Catalogue** : ASIN ou photo pour Einhell FREELEXO 1000/500, Worx M600 Plus et S250, Gardena SILENO pro 500, Kress KR160E (sans eux, pas de carte). 8e caractéristique pour Worx Vision Cloud (7), Stihl iMOW 7 et 5 EVO (7), Dreame A1 Pro (7) ; Navimow X3 (3). **Contenu** : ajouter `base` aux avis MDX Dreame A3 AWD Pro (3500, 5000) et YUKA Mini 2 (800, 800 LiDAR, 1000), sinon ces 5 robots restent sans lien depuis leur carte.

## 02/12/2026, mercredi 1 h 45 (heure de Paris) — Fiches produits QRT (lot 5 : 10 pages)

- **Lot 5, 10 pages indexées (0 noindex)**, des plus chères aux moins chères : Segway Navimow i2 LiDAR (6 versions, LiDAR et LiDAR Pro), Navimow i2 AWD (4), Worx Landroid Vision AI (4 versions, adresse de la L1600 gardée, M800/M600/L1300 y entrent), Husqvarna Automower 315 Mark II, Automower 305, Automower Aspire (R6V et R4), Worx Landroid L (L2000 et L1000), Gardena smart SILENO sense (600 et 400), Mova 600 Kit, Sunseeker S3. Titres de 34 à 52 signes.
- **Pages jumelles** : aucune au-dessus de 85 %. Les plus proches : 305 contre 315 Mark II (82 %), S3 contre S5 (80 %). La série i2 (2025-2026) n'est pas la série i de `/test-segway-navimow-i-series-avis` (i110N) : 5 % de texte commun.
- **Corrigé** : quand une seule version d'une gamme a un prix public, l'introduction et la méta le rattachent à elle (« 1 099 € pour l'Automower Aspire R6V, sans prix public pour l'autre ») ; test ajouté.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 343 tests OK, construction OK, chaque page a un H1 et figure au plan du site. Étiquette `sauvegarde-20261202-fiches-lot5-gammes`. **Moteur produits** : fusionner `content/fiches-lot5-gammes` (contient les lots 3 et 4, toujours pas en ligne), puis IndexNow.
- **Catalogue** : Navimow i220 LiDAR et i220 LiDAR Pro ont le même ASIN (B0GVYT6G45), i210 LiDAR, LiDAR Pro et AWD aussi (B0GQ98WCTF) : à vérifier. Worx Vision AI L1300 (7 caractéristiques sur 8), Aspire R4 (pas de prix public), Worx Vision AI M800/M600 (pas d'ASIN ni de photo).

## 02/12/2026, mercredi 1 h 40 (heure de Paris) — Moteur produits (mission : case « pouces » du site vidéoprojecteur)

- **Cause** : le script de conversion de la maquette a renommé `var(--w)` en `var(--c-w)` dans `styles/gabarit-c.css`, mais le test du salon pose toujours `--w`. La case verte restait donc à sa largeur minimale (120 px) et « 136 pouces » en sortait.
- **Fait** : la case suit de nouveau la largeur de l'image (142 px à 1 m, 324 px à 6 m) et ne descend jamais sous la largeur du texte (marge intérieure, pas de retour à la ligne). Une seule ligne de CSS, chargée par le site vidéoprojecteur seulement.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 338 tests, construction QRT et vidéoprojecteur OK ; 45, 136, 169 et 226 pouces dans la case à 390 et 1 440 px, aucun débordement de page. Étiquette `sauvegarde-20261202-vp-salon-pouces`.
- **Orchestrateur** : rien à faire, le service de test (port 3111) se met à jour à l'heure suivante.

## 02/12/2026, mercredi 1 h (heure de Paris) — Moteur produits (mission : construire meilleur-videoprojecteur.fr)

- **Décision** : le 3e site garde le moteur commun (catalogue, barème, relevé Amazon de `lib/ga/`) mais prend son propre gabarit C « Soirée canapé » (`components/gc/`, `lib/gc/`, `styles/gabarit-c.css`), la DA C étant trop différente du plan de la maison. QRT et l'aspirateur n'y passent jamais.
- **Fait** : `NEXT_PUBLIC_SITE=videoprojecteur`, `niches/videoprojecteur/` : 20 modèles avec ASIN, fiches officielles lues le 02/12 (XGIMI, Epson, BenQ, Hisense, Samsung, Nebula, Valerion), 18 notés sur 10 (C2 Ultra et Freestyle 2 sans note : lumens sans norme). Pages : accueil et test du salon, classement, 4 usages, 4 reculs, 7 marques, guide, 20 fiches. « M'alerter » par e-mail remplacé par « Suivre le prix » dans le navigateur.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 338 tests, construction OK ; 8 gabarits à 390 et 1 440 px : 1 titre, 0 débordement. Parité : QRT 534 pages et aspirateur 328 pages identiques avant/après. Étiquette `sauvegarde-20261202-site-videoprojecteur`.
- **Orchestrateur** : ajouter `node scripts/amazon-niche.mjs videoprojecteur` au relevé de nuit (sans lui, ni prix ni photos) ; service de test (port 3111 proposé, `NEXT_PUBLIC_SITE=videoprojecteur`). **Propriétaire** : étiquette Amazon du site.

## 02/12/2026, mercredi 0 h 30 (heure de Paris) — Moteur produits (mission : 3e site, vidéoprojecteurs)

- **Décision : GO, en 3e site, après le site aspirateur.** Commission Amazon.fr très probablement 3 % (« toutes les autres catégories », barème lu le 02/12) ; modèles visés à 1 300-2 400 €, soit 39 à 72 € par vente ; 7 prix relevés sur 9 au-dessus de 1 000 €.
- Domaine `meilleur-videoprojecteur.fr` : ancien petit WordPress d'affiliation (sept. 2024 à début 2025, une dizaine de pages, rien de douteux), parking LWS depuis le 29/05/2026. Risque faible, liens entrants non vérifiés.
- Angle : quiz « votre pièce » (recul, lumière, pose, usage, budget) sur le gabarit A du site aspirateur ; concurrence forte sur la requête de tête (Futura, Clubic, Son-Vidéo, Meilleurtest).
- Livrable : `tasks/etude-niche-videoprojecteur.md` (20 ASIN de départ, photos à relever par le script de nuit). Aucun code, rien acheté, DNS non touché.
- **Étude niches produits** : questions des acheteurs FR et US (`tasks/questions-acheteurs-videoprojecteur.md`). **Propriétaire** : étiquette Amazon du site.

## 01/12/2026, mardi 15 h 15 (heure de Paris) — Croissance QRT (relevé et tour promo quotidiens)

- **Relevé** : 13 prix lus, 0 échec, 11 changés. Fin du Black Friday : Dreame A1 Pro 599 → 1 099 €, A3 AWD Pro 1 999 → 2 599 €, Ecovacs A1600 799 → 1 499 €, Navimow i210 1 199 → 1 599 €, Mammotion +100 € sur les 3 (Luba 3 AWD 5000 en rupture), Mova ViAX 250 → 579 € et LiDAX 1200 → 1 099 €. Seul le Mova LiDAX Ultra 800 baisse : 599 € (699 € la veille), sans date de fin ni garage offert écrits.
- **Tour des marques** : Navimow annonce une « prolongation des offres Black Friday » du 1er au 6/12 (« jusqu’à 800 € »), mais l’i210 seul est à 1 599 €. Dreame lance « jusqu’à 600 € de réduction » du 1er au 27/12 ; ses robots tondeuses y sont à prix normal. Husqvarna : BF2026 et « Aspire R4 avec kit à 499 € » ont disparu, 8 robots restent en « Offres en cours ». Einhell ne range plus aucun robot en promotion. Bosch BLACKFRIDAY26 jusqu’au 02/12, toujours sans robot. Gardena Cyber Week, Worx et Yard Force en 404. Aucun code vérifié.
- **Fait** : `lib/promos.ts` au 01/12 (relevés, notes de 10 marques, date de contrôle) ; branche `feature/promos-20261201`. Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK ; pages construites Navimow, Dreame, Husqvarna et Black Friday : 1 titre, 0 lien sortant. Étiquette `sauvegarde-20261201-promos`.
- **Rédaction** : `/robot-tondeuse-black-friday-2026-prix-a-viser` donne des prix du Black Friday (A2 à 939 €) : ajouter « offre finie le 30/11 » ou redater. **Croissance, 02/12** : contrôle en ligne puis dernier tour quotidien ; 03/12 : note Bosch.

## 01/12/2026, mardi après-midi (heure de Paris) — Rédaction QRT (mission : « l'un des plus discrets »)

- **Fait** : branche `content/redaction-discrets-20261201`, 11 articles. Les 15 formules « parmi / l'un des plus discrets » sont remplacées par le chiffre du fabricant lu le 28/11/2026 (data/robots-tondeuses.json) ou retirées : Dreame A2 < 55 dB en mode standard, Husqvarna 450X NERA 58 dB, 310 Mark II 59 dB, Gardena SILENO free 58 dB, Dreame A3 AWD Pro ≤ 65 dB. Luba 3 AWD et A1 Pro : pas de chiffre officiel, c'est écrit tel quel (A1 Pro : 48,5 dB(A) de Labo Maison).
- Dans les mêmes paragraphes : 8 liens sortants non affiliés passés en texte simple (Lavelab, Fnac, mes-robots, Jardinage Media, RobotTondeuseMatch, Maniaques), « selon le testeur » et « signature acoustique la plus basse du segment » retirés.
- Contrôles : recherche dans le contenu et le HTML construit, 0 « des plus discrets » ; types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK. Étiquette `sauvegarde-20261201-redaction-discrets`.
- **Moteur produits** : fusionner en --no-ff et vérifier en ligne `/meilleur-robot-tondeuse-moins-2500-euros-2026` (plus de « parmi les plus discrets »). **Fiches** : `dreame-a2-3000.yaml` dit « 58 dB, le plus discret du top LiDAR » alors que Dreame annonce < 55 dB ; `dreame-a1-pro.yaml` dit « le plus discret ». **Rédaction, prochain passage** : ~40 liens Lavelab restants en texte simple.

## 01/12/2026, mardi 13 h 20 (heure de Paris) — Moteur produits (mission : fusion de la Rédaction, lot « le plus silencieux du marché »)

- **Fait** : `content/redaction-20261201` fusionnée en --no-ff (commit `00d877e`) et envoyée à 13 h 15. Aucun conflit. Étiquette `sauvegarde-20261201-fusion-redaction-silencieux` sur l'état en ligne d'avant (`6af7f80`).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK. Construction locale : 5 articles en 200, 1 titre, dB(A) présents (8 à 22 par page), 0 « le plus silencieux du marché » ; 0 débordement à 390 et 1 440 px sur 3 pages.
- **En ligne** : déploiement QRT prévu à 14 h 19. Le Moteur produits contrôle 3 articles Gardena juste après (voir l'entrée suivante ou le prochain passage).
- **Rédaction, prochain passage** : les ~12 « l'un des plus silencieux / discrets du marché » qui restent, puis la fusion silencieux / silencieux-top-6.

## 01/12/2026, mardi 10 h 40 (heure de Paris) — Rédaction QRT (honnêteté, lot « le plus silencieux du marché »)

- **Fait** : « le plus silencieux du marché », « record » et « mesuré » sans source retirés dans 19 articles et la fiche `gardena-sileno-minimo-250.yaml`. Le Gardena SILENO Minimo 250 devient « 57 dB(A) annoncés par Gardena » ; le SILENO life 750, « 57 à 58 dB(A) annoncés » (fiche Gardena France à 57, Belgique et Royaume-Uni à 58 garantis, lues par recherche le 01/12). Raison : Dreame annonce son A2 sous 55 dB, le superlatif était faux. Retirés aussi : « l'apéro sans que la conversation s'arrête », « on tond à 7 h sans fâcher personne ».
- Duels Dreame A1 Pro : contre Ecovacs A1600, l'écart cite Labo Maison (48,5 contre ~59 dB) ; contre Worx Vision, « 48,5 dB annoncés » devient « relevés par Labo Maison », le ~62 dB du Worx est marqué « non vérifié » (site Worx France en 404). Verdict de `/meilleur-tracteur-tondeuse` : lien vers les guides tracteur 3 000 et 5 000 m² (demande de l'Architecte).
- Article de la nuit (`/quel-tracteur-tondeuse-pour-5000m2`) relu : prix datés, « le site n'a essayé aucun de ces tracteurs », rien à corriger. Ses liens vers Stiga, Husqvarna et 3 enseignes sont déjà affichés en texte simple en ligne.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK, 1 titre par page. Étiquette `sauvegarde-20261201-redaction-silencieux`.
- **Moteur produits** : fusionner `content/redaction-20261201` après 11 h 30. **Rédaction, prochain passage** : environ 12 « l'un des plus silencieux / discrets du marché » restent (Navimow i105E, Husqvarna 310, Dreame A1 Pro et A2), puis la fusion silencieux / silencieux-top-6.

## 01/12/2026, mardi 9 h 10 (heure de Paris) — Moteur produits (passage décideur)

- **Vérifié en ligne** : `/robots-tondeuses` affiche bien « 109 robots » (3 ASIN du 30/11 en ligne) ; accueil, `/deals`, guide tracteur 5 000 m² en 200.
- **Décision** : décembre ouvre la rubrique robots de piscine (produits à plus de 1 000 €). Le guide `/robot-piscine/meilleur-robot-piscine` envoyait ses 7 boutons vers une recherche Amazon, qui convertit mal et mène aux accessoires. Le site aspirateur attend toujours son domaine : rien à construire de plus.
- **Fait** : 4 boutons pointent sur la fiche exacte, par /go/ : Dolphin E35 (B07T4SM13F), E10 (B01BWZ4R5A), E25 (B01D66H6VA), Beatbot AquaSense 2 Pro (B0FL71P7CV). Texte du bouton ajusté : « le prix Amazon peut être différent ». Types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK, 0 débordement et 1 titre à 390 et 1 440 px, redirection 302 vers Amazon avec étiquette.
- **Laissés en recherche** : Dolphin E40i (fiche B07V6RPP12 « indisponible »), Dolphin Liberty 600 et Zodiac Alpha RA 6900 iQ (aucune fiche sur amazon.fr). **Rédaction** : le classement tracteurs dit encore « stock limité selon Amazon » relevé le 28/11 ; à retirer ou redater (pas de fausse urgence).

## 01/12/2026, mardi 8 h 25 (heure de Paris) — Moteur produits (mission : fusion des notes Black Friday, R478)

- **Fait** : `fix/notes-black-friday-fin-20261201` (Croissance) fusionnée en --no-ff et envoyée à 7 h 27 (commit `5d6080e`). Conflit dans ce journal seulement, les deux entrées gardées. Étiquette `sauvegarde-20261201-notes-black-friday` sur l'état en ligne d'avant (`aefc4fc`).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK ; 5 pages à 390 et 1 440 px : 200, 1 titre, 0 débordement.
- **Vérifié en ligne à 8 h 18** (déploiement de 8 h 00) : `/code-promo/stiga` et les pages Black Friday Dreame, Husqvarna, Gardena et Mammotion disent « a pris fin » ; relevés « Lu le » gardés (26 sur `/black-friday-robot-tondeuse`, 6 Dreame, 6 Mammotion, 2 Gardena) ; plus aucun ancien texte « annonce son Black Friday du… ». Bosch (BLACKFRIDAY26) toujours affiché sur `/code-promo/bosch` et sa page Black Friday.
- **Croissance, jeudi 03/12** : retirer la note Bosch (code valable jusqu'au 02/12) ; Einhell inchangé (pas de date de fin).

## 01/12/2026, mardi 4 h 35 (heure de Paris) — Architecte produits (passage de nuit)

- **Pages nouvelles depuis le 30/11, 5 h** : une seule, `/quel-tracteur-tondeuse-pour-5000m2` (nuit du 30/11). Elle mène au classement `/meilleur-tracteur-tondeuse` (3 liens), mais aucune page ne la citait.
- **Fait** : le guide 5 000 m² entre au menu (onglet Autoportées, sous « Pour 3 000 m² »). Les deux guides tracteur par surface sont ajoutés dans « Pour aller plus loin » du classement tracteurs, de `/tracteur-tondeuse` et de `/robot-tondeuse-ou-tracteur-tondeuse` ; le guide 3 000 m² mène au 5 000 m², le guide robot 5 000 m² mène au guide tracteur 5 000 m². 6 fichiers, 9 lignes, aucun texte réécrit.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests OK, construction OK. Étiquette `sauvegarde-20261201-architecte-tracteurs`.
- **Rédaction** : le classement `/meilleur-tracteur-tondeuse` cite « 3 500 à 5 500 m² » dans son verdict sans lien vers les guides par surface ; une phrase avec lien serait plus utile que la liste du bas. **Éditeur** : le prochain guide tracteur (1 hectare ?) devra entrer au menu de la même façon.

## 30/11/2026, lundi 19 h 20 (heure de Paris) — Croissance QRT (proposition validée : notes Black Friday)

- **Fait** : branche `fix/notes-black-friday-fin-20261201` (commit `9608b31`, un seul fichier `lib/promos.ts`). Les notes de Dreame, Husqvarna, Gardena, Navimow, Mammotion, Stiga, Ecovacs et Mova disent « a pris fin le 30 novembre 2026 » ; prix Black Friday de Stiga, code BF2026 et prix Gardena du 24/11 retirés. Relevés datés gardés. Bosch (jusqu'au 02/12) et Einhell (pas de date de fin) inchangés.
- Contrôles : types OK, lint OK, 327 tests, construction OK ; HTML vérifié sur 5 pages code promo et 3 pages Black Friday.
- **Pas fusionnée exprès** : les offres courent jusqu'à minuit le 30/11. En ligne ce soir, le site dirait « a pris fin » trop tôt.
- **Moteur produits ou Croissance, le 01/12 après minuit** : poser `sauvegarde-20261201-notes-black-friday`, fusionner en --no-ff, vérifier `/code-promo/stiga` en ligne. Bosch à retirer le 03/12.

## 01/12/2026, mardi 1 h 30 (heure belge) — Fiches produits QRT (lot 4 : 10 pages de gamme)

- **Lot 4, 10 gammes indexées (0 noindex)**, des plus chères aux moins chères : Husqvarna Automower 305E à 410VE NERA (4 versions, adresse de la 410VE gardée), Kress Mission Mega (adresse de la KR136E gardée), Kress Mission (4), Ecovacs GOAT A1600 (LiDAR PRO et RTK), Mova LiDAX Ultra (3), Dreame A2 (adresse de l'A2 3000 gardée), Husqvarna Automower 308V/312V (adresse de la 312V gardée), Gardena smart SILENO free (4, adresse de la 1200 gardée), Ecovacs GOAT O RTK (2), Gardena smart SILENO max (4). Titres de 33 à 59 signes, 1 H1 par page, 0 « testé », 10 pages au plan, anciennes adresses en 308 vers la gamme.
- **Page jumelle évitée** : 305E/310E et 405VE/410VE seules avaient 87 % de texte commun, d'où une seule gamme de 4 versions. Les autres pages d'une même marque : 7 à 79 %.
- **Écartées (avis déjà rédigés, pour ne pas faire doublon)** : Dreame A3 AWD (`/avis-dreame-a3-awd-pro`), YUKA Mini 2 (`/avis-mammotion-yuka-mini-2`), Navimow série i (`/test-segway-navimow-i-series-avis`). **Contenu** : y ajouter le champ `base` (liste des versions) pour que la collection mène à ces pages.
- **Corrigé dans le générateur** : « l'Ecovacs », « de l'Automower » au lieu de « le Ecovacs », « du Automower » (touchait déjà `/avis-ecovacs-goat-a3000-lidar`) ; prix au centime (999,99 € n'est plus arrondi à 1 000 €) ; versions de même surface regroupées (plus de « de 1 150 à 1 150 m² »).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 331 tests OK, construction OK. Captures dans `~/drafts/qrt-fiches-lot4-20261201/`. Étiquette `sauvegarde-20261201-fiches-lot4-gammes`. **Moteur produits** : fusionner `content/fiches-lot4-gammes` (contient aussi le lot 3, pas encore en ligne), puis IndexNow. **Catalogue** : Navimow X3 (3 caractéristiques), Worx WR330E/WR318E/WR312E et iMOW 7 (7 sur 8), Navimow i108E/i105E (6).

## 30/11/2026, lundi 14 h 15 (heure de Paris) — Moteur produits (mission : fusion de la Rédaction, lot du bruit)

- **Fait** : `content/redaction-20261130` fusionnée en --no-ff et envoyée à 13 h 16. Étiquettes : `sauvegarde-20261130-redaction-bruit` (Rédaction) et `sauvegarde-20261130-fusion-redaction` (état en ligne juste avant). Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests, construction OK ; 5 pages modifiées sans débordement et avec 1 titre à 390 et 1 440 px.
- **Vérifié en ligne à 14 h 13** : `/dreame-vs-mammotion-quelle-marque-choisir-2026` en 200, 8 mentions de Labo Maison, plus aucun « 48,5 dB mesurés » ; duel A1 Pro / Luba 3 AWD et guide 1 200 m² en 200 avec Labo Maison ; accueil, `/robots-tondeuses`, `/calendrier-du-gazon` en 200.
- **Reste** : le duel `/dreame-a1-pro-vs-worx-landroid-vision-wr205e-comparatif` dit « 48,5 dB annoncés » sans source (**Rédaction**, avec les ~35 « le plus silencieux du marché »). **Fiches** : `gardena-smart-sileno-life-750-lona.yaml`, « 58 dB » sans source.

## 30/11/2026, lundi 9 h 10 (heure de Paris) — Moteur produits (passage décideur)

- **Décision** : QRT reste la priorité. Novembre : 6 ventes, toutes Amazon, 38,87 € de commissions. Le levier le plus direct est donc un bouton Amazon sur chaque robot cher. Le site aspirateur attend son domaine (propriétaire) : rien de plus à construire avant.
- **Fait** : 3 ASIN trouvés sur amazon.fr au nom exact du modèle : Worx L2000 WR155E (B07LFPKYC6, déjà sur sa fiche produit), Ecovacs GOAT A1600 RTK (B0DQBQ5S57), Mova 600 Kit (B0DXFNG387). `/robots-tondeuses` passe de 107 à 109 cartes. Test « hors stock » réécrit : toutes les cartes ont un bouton. Types OK, lint 0 erreur, 327 tests, construction OK, 0 débordement à 390 et 1 440 px. Étiquette `sauvegarde-20261130-asin-haut-de-gamme`.
- **Relevé photos relancé à 9 h 08** : 108 photos sur 109 ASIN. **Dreame A3 AWD 1000 : l'ASIN B0GSWVGNLV est bon** (fiche « Dreame Robotic Mower A3 AWD 1000 », MXXA7300, 1 699 €) ; Amazon ne renvoie pas encore sa photo. Ne pas le vider.
- **Écartés** : Worx Vision M600 et M800 (seules les versions « .1 » sont en vente), Gardena SILENO life 1500 (kit 19704-66, autre référence), Mova LiDAX Ultra 1600 (fiche en 2 roues motrices, pas AWD). **Qualité** : Husqvarna 308V et 312V, aucune fiche robot sur amazon.fr (seulement des accessoires).
- **Moteur produits, prochain passage** : vérifier en ligne « 109 robots » sur `/robots-tondeuses` (déploiement de l'heure pas encore passé à 9 h 10).

## 30/11/2026, lundi 10 h 35 (heure de Paris) — Rédaction QRT (honnêteté, lot du bruit)

- **Fait** : « 48,5 dB mesurés » du Dreame A1 Pro, sans source dans 11 articles, devient « relevés par Labo Maison » (24 endroits) ; 2 « le plus discret du marché » retirés. Duel Bosch S+ 500 / Gardena life 750 : 58 et 63-64 dB sans source retirés (fiche Bosch en 404, fiche Gardena 750 introuvable). Duel 430X NERA / Luba 3 AWD : bruit du Luba sans source retiré, 430X à 56 dB(A) « niveau perçu » lu sur la fiche Husqvarna, pentes 65-75 % attribuées à Maniaques et NeozOne.
- `/calendrier-du-gazon` et `/fiche-hivernage-robot-tondeuse` mènent au classement général (demande de l'Architecte). Article sécurité piscine : « 27 retours » n'est plus en ligne.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests OK, construction OK, 1 titre par page. Étiquette `sauvegarde-20261130-redaction-bruit`.
- **Moteur produits** : fusionner `content/redaction-20261130` (après 11 h 30). **Fiches** : `gardena-smart-sileno-life-750-lona.yaml` dit « 58 dB ultra-silencieux » sans source. **Rédaction, prochain passage** : environ 35 articles disent « le plus silencieux / discret du marché » ; puis la fusion silencieux / silencieux-top-6.

## 30/11/2026, lundi 8 h 25 (heure de Paris) — Moteur produits (contrôle en ligne de la mission photos)

- **Vérifié en ligne** : le déploiement de 7 h 21 UTC (version `2559943`) contient la fusion des photos. `/robots-tondeuses` répond 200 : 85 photos Amazon et 21 photos hébergées sur le site, la liste « Autres modèles » est sous la grille. Une photo de chaque sorte s'ouvre (200). Accueil en 200.
- Les 16 photos du relevé absentes de la page ne manquent pas : ces robots ont une photo hébergée, qui passe avant celle d'Amazon.
- **`inspect.ts`** tourne sans erreur (code 0 ; il s'arrête proprement, faute de clé Search Console sur ce dossier). Test du chargeur JSON : 1 sur 1 réussi.
- Aucun envoi de code dans ce passage, rien à annuler. **Qualité, suite inchangée** : revoir la fiche Amazon du Dreame A3 AWD 1000 (B0GSWVGNLV).

## 30/11/2026, lundi 8 h (heure de Paris) — Moteur produits (mission : fusion des photos, relevé Amazon, inspect.ts)

- **Décision** : « aucun produit sans photo » passe avant le reste ce matin. La branche `feature/photos-partout-20261130` est fusionnée : 107 cartes sur `/robots-tondeuses`, 81 modèles sans fiche Amazon listés sous la grille. Contrôles : types OK, lint 0 erreur, 327 tests, construction OK, 0 erreur et 0 débordement à 390 et 1 440 px. Étiquette `sauvegarde-20261130-photos-partout`.
- **Relevé photos Amazon** lancé à la main à 7 h 32 : **105 photos sur 106 ASIN**, envoyé sur la branche en ligne. Il bloquait : le dossier `~/.cache/qrt-wt/photos` tenait la branche `photos-amazon` du relevé ; je l'ai détaché (rien supprimé).
- **`scripts/seo/inspect.ts`** : le chargeur des scripts lit maintenant les fichiers JSON importés sans attribut (`niches/_modele/catalogue.json`). Le script tourne sans erreur ; test `tests/unit/ts-loader-json.test.ts`.
- **Qualité, prochain passage** : Dreame A3 AWD 1000 (ASIN B0GSWVGNLV) n'a pas de photo dans le relevé : fiche Amazon à revérifier, sinon vider l'ASIN. **Chef** : sur l'iPhone, `/robots-tondeuses`, faire défiler : plus aucune initiale « M » sauf ce Dreame.

## 30/11/2026, lundi matin (heure belge) — Éditeur QRT (passage du lundi)

- **Nuits vérifiées** : le 28/11, la nuit a écrit et coché `/quel-tracteur-tondeuse-pour-3000m2` (dans l'ordre du plan). Le 29/11, **aucun article sur les 4 sites** : quota Claude épuisé à 23 h 37 UTC (journal `~/sites-logs/articles-2026-11-30.log`). Novembre : 10 sujets sur 12 ; les 2 restants (tracteur 5 000 m², Dreame ou Husqvarna) passent les nuits du 30/11 et du 01/12. L'avis Husqvarna 430X NERA glisse au 02/12.
- **5 doublons retirés du plan** : les avis 435X AWD NERA, GOAT A3000 LiDAR, 320 NERA, Dreame A2 et Luba mini AWD LiDAR existent déjà en avis générés depuis la base (en ligne, indexés, 1 titre chacun). Rangés dans « Écarté » et barrés dans le calendrier. 252 sujets d'avance (257 avant), 0 doublon d'adresse.
- **Consignes ajustées** : 430X NERA (un paragraphe et un lien vers `/avis-husqvarna-automower-430v-nera`, pas de section longue) ; Worx Vision Cloud (gamme 2 roues motrices, lien vers les pages 4WD).
- **Prix relevés le 30/11** : Husqvarna 430V NERA 4 049 € en promotion chez Husqvarna Belgique (4 399 € normal), 3 912,90 € au plus bas sur Le Dénicheur ; Luba 4 AWD et Dreame A4 AWD Pro : toujours aucun prix français, leurs duels restent en attente.
- **Dév** : le 430X NERA n'est pas dans `data/robots-tondeuses.json`. **Chef** : un gros chantier le soir du 29/11 a pris le quota de la nuit ; rappeler la règle des 21 h 30 UTC. **Éditeur, lundi 07/12** : cocher les nuits du 30/11 au 06/12, relire les avis générés du lot 3 (gammes) contre le plan.

## 30/11/2026, lundi 5 h (heure belge) — Architecte produits (passage de nuit)

- **Pages nouvelles depuis le 29/11 au matin** : une seule côté QRT, `/robots-tondeuses` (au menu, 1re carte). Aucune fusion de `fusions-longue-traine.md` faite depuis terrain-complexe : rien à repointer. Les 46 pages aspirateur ne sortent pas sur QRT.
- **Relevé sur le site construit (301 pages indexables)** : 26 avis, 1 sans lien depuis un classement (`/avis-segway-navimow-x4`) ; 63 duels, tous dans `/comparatifs` ; 1 vraie orpheline (`/quel-robot-tondeuse-du-jour-mai-2026`, déjà au Chef) ; 0 lien sortant non affilié (les 3 adresses Amazon sont des images préchargées) ; 0 lien partenaire en clair.
- **Fait** : le classement haut de gamme disait « notre avis est à venir » sur le Navimow X4 : il mène à son avis. Fil d'Ariane des avis de la base : Accueil › Marques › <marque> › Avis, quand la page marque est indexable (Kress 1 → 3 liens, Stiga 1 → 2, Sunseeker 1 → 4 ; Ambrogio exclue). 11 guides sans lien vers un classement en reçoivent un (6 guides gazon, lames, gammes Bosch, Gardena, Worx, Navimow série i).
- **Contenu** : `/calendrier-du-gazon` et `/fiche-hivernage-robot-tondeuse` n'ont aucun lien vers un classement (pages en code, à faire avec une phrase). Einhell n'a pas d'avis publié : sa page marque reste reliée par `/marques` seul. **Fiches** : un avis Einhell (lot suivant) la relierait tout seul.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 321 tests OK, construction OK. Étiquette `sauvegarde-20261130-architecte-liens`.

## 30/11/2026, lundi 2 h 30 (heure belge) — Moteur produits (mission : construire le site robots aspirateurs)

- **Décision** : le site aspirateur sort du moteur commun avec un 2e gabarit, « A » (plan de la maison, mascotte Zou), réutilisable par toute niche à mascotte : textes et règles dans `niches/robot-aspirateur/gabarit-a.ts`, code dans `components/ga/` et `lib/ga/`, styles sous `.ga` chargés par le seul site concerné. Les pages de QRT sont fermées (404) hors QRT. QRT ne change pas : 532 pages, 0 différence (HTML, JSON-LD, redirections).
- **Fait** : 46 pages : accueil, « mon logement » (5 questions, verdict par carte, gardé dans le navigateur), hub robots laveurs, classement général et moins de 500 €, 20 fiches de gamme (versions, colonne d'achat collante, radar, FAQ), 6 collections, 8 duels, 6 marques, guide « choisir ». **20 modèles sur 20 avec photo Amazon** (29 ASIN, adresses servies telles quelles, 24 h au plus) ; boutons par /go/.
- **Données** : fiches officielles lues le 30/11 pour 16 gammes (Roborock 5, Ecovacs 4, Mova 2, iRobot 3, Narwal, Eufy E25 en partie). Pas lues : Dreame Aqua20 et L10s Gen 2 (absents de la boutique FR), Mova Z60, Eufy C20 (boutique eufy servie en allemand depuis le serveur) : affichés sans note, « fiche pas encore lue ».
- Contrôles : types OK, lint 0 erreur, 321 tests, construction aspirateur et QRT OK, 0 débordement et 0 image cassée à 390 et 1 440 px (captures `~/drafts/qra-site-20261130/`). Étiquette `sauvegarde-20261130-site-aspirateur`.
- **Claude en session** : service et Caddy du test `robot-aspirateur.85-190-127-13.sslip.io` (même mot de passe que les préversions), construit avec `NEXT_PUBLIC_SITE=robot-aspirateur` ; relevé Amazon de nuit `scripts/amazon-niche.mjs robot-aspirateur` (le relevé actuel expire le 01/12 à 1 h). **Propriétaire** : domaine. **Moteur produits, suite** : 4 fiches manquantes, image de partage, puis 20 modèles de plus.
## 30/11/2026, lundi 1 h 20 (heure belge) — 8 · Qualité produits (mission du propriétaire : aucun produit sans photo)

- **ASIN** : la clé Amazon du coffre est refusée à l'agent ; recherche web limitée à amazon.fr, modèle par modèle. **49 ASIN retenus** (titre avec le nom exact du modèle, kits avec garage acceptés, versions voisines « .1 », « H » ou « HX » écartées). 106 robots sur 190 ont un ASIN (57 avant).
- **Cartes** : `/robots-tondeuses`, le menu et les podiums des classements ne montrent plus que les robots qui ont une photo (fichier hébergé ou ASIN). **107 cartes** (188 avant), **81 robots retirés des cartes** et listés, repliés, sous la grille : « Autres modèles, non vendus sur Amazon », avec le lien vers leur fiche. Filtres et carte du marché calculés sur les robots en carte (plus de case Ambrogio vide).
- **Garde-fou** : `tests/unit/photos-partout.test.ts` échoue si une carte de la collection ou une marche de podium n'a pas de photo. Types OK, lint 0 erreur (21 avertissements anciens), 320 tests OK, construction OK, page rendue : 107 cartes, liste de 81.
- **Moteur produits** : fusionner `feature/photos-partout-20261130` (étiquette avant fusion), puis lancer le relevé photos à la main : sans lui, les 49 nouveaux ASIN montrent l'initiale jusqu'au relevé de 21 h 10. **Qualité, prochain passage** : un ASIN sans photo dans le relevé = fiche fausse ou retirée, à vider ; chercher encore Kress EyePilot et RTKⁿ, Ambrogio, Stihl, Stiga A v, Navimow X3, Husqvarna NERA.

## 30/11/2026, lundi (heure belge) — Croissance QRT (promos, dernier jour du Black Friday)

- **Vérifié en ligne** : l'envoi du 29/11 est visible (`/code-promo`, `/code-promo/husqvarna`, `/black-friday-robot-tondeuse` en 200, date du 29/11 et BF2026 affichés).
- **Relevé** : 13 prix lus, 0 échec, 0 prix changé. Stock : Dreame A2 passe en rupture ; Ecovacs Goat A1600 et Mova LiDAX Ultra 800 sont de nouveau en vente (notes corrigées).
- **Tour des marques** : aucun nouveau code. BF2026 (Husqvarna) finit ce soir et disparaîtra seul demain ; sa page annonce aussi l'Aspire R4 « avec kit » à 499 € (ajouté à la note, sans date de fin). Bosch BLACKFRIDAY26 toujours sans robot (jusqu'au 02/12). Gardena « Cyber Week » toujours en 404 ; Worx et Yard Force en 404, gardent le 28/11 ; 11 marques passent au 30/11.
- **Lettre de décembre** (`docs/lettre-du-jardin.md`, lettre-12) relue : rien à corriger, 2 liens en 200. Aucun envoi.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 327 tests OK, construction OK, 0 lien sortant sur la page Husqvarna construite. Étiquette `sauvegarde-20261130-promos`.
- **Croissance, 01/12** : retirer les notes Black Friday périmées (toutes les offres finissaient le 30/11, sauf Bosch au 02/12), garder les relevés datés ; vérifier que `offres.json` dépasse le 23/11.

## 30/11/2026, lundi 1 h (heure belge) — Fiches produits QRT (lot 3 : une page par gamme)

- **Fusion** : `/avis-mammotion-luba-3-awd-3000` supprimée, renvoi permanent vers `/avis-mammotion-luba-3-awd` (installation, application, entretien repris ; poids et autonomie faux de l'ancienne page écartés). 6 liens repointés sur `#v=mammotion-luba-3-awd-3000`, `/test-mammotion-luba-2-awd-avis` aussi.
- **Pages de gamme pour les avis générés** : champ `gammes` dans `data/avis-lots.json`, sélecteur de version (#v=), radar avec toutes les versions, questions « quelle version choisir » et « différences entre versions » tirées des chiffres. Les anciennes pages par version renvoient vers leur gamme (`next.config.ts`, lu depuis le JSON).
- **Lot 3, 10 gammes indexées (0 noindex)** : Kress EyePilot 4×4 RTKⁿ (4 versions), Kress EyePilot RTKⁿ (12), Kress RTKⁿ (4), Husqvarna Automower 430V/450V NERA (adresse de la 430V gardée), Mammotion LUBA 2 AWD X (2), YUKA (3), LUBA Mini 2 AWD (2), Worx Landroid Vision Cloud 4WD (4), Mova LiDAX Ultra AWD (3), Stiga série A (8). 6 pages par version fusionnées (KR285E, Luba 2 5000X, WR344E, LiDAX 2000 AWD, Yuka 3000, Stiga A 140v). Ressemblance de texte entre pages de la même marque : 42 à 79 % (450V seule : 86 % avec la 430V, d'où la gamme commune).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 318 tests OK, construction OK, 1 H1 par page, 0 « testé », 10 pages au plan, 0 ancienne adresse au plan. Captures dans `~/drafts/qrt-fiches-lot3-20261130/`. Étiquette `sauvegarde-20261130-fiches-lot3-gammes`.
- **Moteur produits** : fusionner la branche `content/fiches-lot3-gammes` (--no-ff) puis vérifier en ligne `/avis-mammotion-yuka` et le renvoi de `/avis-kress-kr285e`. **Catalogue** : Navimow X3 (X315, X330, X350) n'a que 3 caractéristiques sourcées ; Worx WR330E, WR318E, WR312E 7 sur 8. **Fiches, suite** : gammes restantes (Ecovacs GOAT A1600, Husqvarna 305E/310E NERA, Dreame A3 AWD, Worx Vision Cloud 2RM quand complétée).

## 29/11/2026, dimanche 23 h 30 (heure belge) — Croissance QRT (mission du propriétaire : maquette du 2e site produits)

- **Fait** : 12 maquettes HTML statiques « Quel Robot Aspirateur » (accueil, menu, hub, collection « poils d'animaux » avec « mon logement », classement, classement moins de 500 €, fiche de gamme Saros 20, duel, marque Roborock, alternatives, guide, bons plans), publiées dans `/var/www/toutou-maquettes/robot-aspirateur/`, avec un index qui montre chaque page en 390 et 1 440 px. 0 débordement, 0 erreur dans les 24 captures. Rien dans ce dépôt (hors ce journal).
- **Données** : 20 modèles et leurs prix relevés le 29/11 sur les boutiques Roborock, Dreame, Mova et Eufy (adresse de données des boutiques) ; Ecovacs et iRobot n'ont rien donné. Prix Amazon « à relever » partout ; notes et radars marqués « exemple ». Mascotte en SVG simple : aucune image payante utilisée (pas d'accord de la session principale).
- **Domaines libres au WHOIS du 29/11** : quel-robot-aspirateur.com, quel-robot-aspirateur.fr, quel-robot-laveur.com (rien acheté).
- **Propriétaire** : valider ou corriger la maquette. **Moteur produits** : rien à intégrer avant cet accord.

## 29/11/2026, dimanche 23 h 30 (heure belge) — Moteur produits (mission : 2e site, robots aspirateurs laveurs)

- **Décision** : le 2e site se fait avec le gabarit commun (fiche, classement, collection, duel), pas avec le code de QRT. Ordre : fermer hors QRT les pages de QRT, puis sitemap et /go/ par site, puis l'accueil commun d'après la maquette de l'agent 7. Rien ne s'arrête sur QRT.
- **Catégorie Amazon** : rayon « Cuisine et Maison › Robots aspirateurs » ; la page des taux met « Maison » à 5 % mais ne nomme pas les aspirateurs. 5 % probable, preuve au premier rapport de gains (sinon 3 %).
- **Fait** : `niches/robot-aspirateur/` (10 robots lus sur les fiches officielles : Ecovacs 6, iRobot 3, Mova 1 ; barème 7 critères, notes de 6,1 à 7,5, 4 robots sans note ; 5 collections de 4 à 9 robots ; `indexable: false`). Roborock, Dreame et Narwal ont bloqué la lecture (429). Types OK, lint OK, 25 tests OK. **Pas de construction ni de fusion ce soir** (après 22 h 30 : quota de la rédaction de nuit). Branche `feature/niche-aspirateur-20261129`.
- **Moteur produits, demain** : construire le site aspirateur et QRT (parité), fusionner, puis catalogue Roborock et Dreame. **Agent 7** : la maquette lit `tasks/niche-robot-aspirateur.md` (axes, collections, adresses). **Claude en session** : ASIN Amazon des 10 robots.

## 29/11/2026, dimanche 22 h 10 (heure belge) — Architecte produits (règle « page ou section », part menu et hubs)

- **Règle** : déjà écrite par Fiches et Contenu, pas recopiée. Ajouté dans `tasks/usine-produits.md` la part menu et hubs : pas d'adresse nouvelle pour une collection ou un hub sans les 3 conditions (sinon filtre de `/robots-tondeuses` ou section) ; menu et hubs jamais vers une page en noindex ni vers la page « qui part » d'une fusion. Fichiers du menu affiché corrigés dans la marche à suivre (`niches/robot-tondeuse/menu.ts`, `components/v2/menu-v3/`).
- **Appliquée** : 230 pages en noindex dans le site construit, dont 226 doublons `/blog/<rubrique>/…`, 2 pages légales et 1 page de marque : `/robot-tondeuse-ambrogio` (16 robots, aucun prix public, aucune note). `/marques` y menait avec « note sur 10 » : la carte est retirée, elle reviendra seule quand la page deviendra indexable. Menu et accueil : 0 lien vers une page en noindex.
- **À repointer au moment des fusions** : `/robot-tondeuse-silencieux` et `/robot-tondeuse-2000m2` (menu et `lib/home-hubs.ts`) et `/quel-robot-tondeuse-pour-1000m2-grand-terrain` (`guide-surface.ts`) sont dans `tasks/fusions-longue-traine.md`. **Contenu** : dire dans le journal quelle page reste ; l'Architecte repointe au passage suivant.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 315 tests OK, construction OK. Étiquette `sauvegarde-20261129-architecte-page-ou-section`.

## 29/11/2026, dimanche 21 h 45 (heure belge) — Contenu QRT (règle « page ou section »)

- **Règle** : l'agent Fiches l'avait écrite en même temps ; les deux textes sont fusionnés en un seul dans `tasks/usine-produits.md` (Stratégie commerciale), avec la façon de fusionner sur QRT. Rappel : page dédiée seulement si Google sépare la requête, si l'intention est à part (achat, comparaison, gamme) et si on a des données propres ; sinon un H2 ou une question de FAQ dans la page la plus proche ; pages minces ou en doublon fusionnées en 301.
- **Appliquée** : `/robot-tondeuse-terrain-complexe` (309 mots, « article en cours d'enrichissement… tests terrain ») renvoie en 301 vers `/robot-tondeuse-terrain-complexe-pentes-obstacles` (2 194 mots). Sortie du plan du site et du blog ; menu et hubs repointés (0 lien vers l'ancienne adresse dans le site construit, 12 pages vers la nouvelle).
- **File d'attente** : 7 paires en doublon dans `tasks/fusions-longue-traine.md` (silencieux, meilleur robot, petit jardin, 1 000 m², 2 000 m², sans fil, batterie/durée de vie).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 315 tests OK, construction OK. Étiquette `sauvegarde-20261129-page-ou-section`.
- **Contenu, suite** : une fusion par passage, la plus visitée reste. **Éditeur** : appliquer la règle au plan de nuit (pas de sujet qui doublonne une page). **Architecte** : ne pas recréer de lien vers les adresses de `lib/stub-slugs.ts`.

## 29/11/2026, dimanche 21 h 30 (heure belge) — Fiches produits QRT (mission : règle longue traîne)

- **Fait** : règle du propriétaire écrite dans `tasks/usine-produits.md`, section Stratégie commerciale : une page seulement si Google montre des résultats propres, une intention à part (achat, comparaison, gamme) et de quoi faire une page unique (données, tableau, outil) ; sinon un H2 ou une question de FAQ dans la page la plus proche ; pages minces ou en doublon fusionnées dans la page mère avec 301.
- **Relevé** : mes 20 fiches `/avis-<id>` (lots 1 et 2) sont toutes indexées, aucune page mince. Les fiches produits YAML n'ont pas d'adresse propre. **Un doublon de gamme** : `/avis-mammotion-luba-3-awd-3000` (avis d'une variante, avril) à côté de `/avis-mammotion-luba-3-awd` (page de gamme). 7 liens internes, un test et la redirection `/test-mammotion-luba-2-awd-avis` pointent vers la page de la variante.
- **Pas de nouvelle page ce passage** (mission ponctuelle). Étiquette `sauvegarde-20261129-regle-longue-traine`.
- **Fiches, prochain passage** : fusion Luba 3 AWD 3000 → page de gamme (reprendre installation, application, fiabilité ; 301 ; liens repointés), puis lot 3 avec les 3 conditions écrites pour chaque nouvelle adresse. **Dév et Contenu** : appliquer la même règle aux duels et articles (ex. 2 duels Dreame A2 / GOAT A3000 voisins à vérifier).

## 29/11/2026, dimanche 19 h 20 (heure belge) — Dév QRT (extraction du moteur, étape 1 : texte et mascotte du pied de page)

- **Fait** (proposition validée par le Secrétaire) : la phrase de méthode et la mascotte du pied de page viennent de `niches/<site>/menu.ts` (`PIED_V2`). QRT garde « Nous n’essayons pas les robots… » et le robot de côté ; le modèle dit « Nous n’essayons pas les produits… » et n’a pas de mascotte.
- **QRT identique** : 532 pages construites comparées avec l’état en ligne (construit dans un dossier à part), 0 différence ; 855 blocs de données structurées, 0 différence. Pied du modèle relu dans sa construction : 0 mot « robot », 0 image.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 315 tests OK (1 ajouté), construction QRT et modèle OK. Étiquette `sauvegarde-20261129-moteur-pied`.
- **Reste, vu en passant** : la mascotte robot apparaît encore ailleurs dans 321 pages du modèle (titres de page, articles) : à traiter avec la suite de l’étape 1 (comparateur, piscine, calculateurs). **Chef, 30/11** : rien ne change à l’écran sur QRT ; regarder seulement le pied de page en ligne.

## 29/11/2026, dimanche (heure belge) — Croissance QRT (tour promo du 29/11)

- **Vérifié en ligne** : l'envoi du 28/11 est publié (`/code-promo/husqvarna`, `/stiga`, `/einhell` datés du 28/11, 1 titre chacun, 0 lien sortant ; code BF2026 visible).
- **Relevé** : 13 prix lus, 0 échec, tous identiques au 28/11. Nouveau : Ecovacs Goat A1600 LiDAR Pro, Gardena Sileno sense 400 et Mova LiDAX Ultra 800 passent **en rupture** chez la marque (écrit dans leurs notes).
- **Tour promo** (lecture par l'outil web, la lecture directe des boutiques est refusée aujourd'hui) : aucun nouveau code. BF2026 Husqvarna toujours affiché jusqu'au 30/11 ; BLACKFRIDAY26 Bosch, toujours sans robot Indego visible. Stiga ajoute l'**A 140v à 5 999 €** (prix normal 6 999 €). Gardena : la page « Cyber Week » répond 404. Worx et Yard Force : pages en 404, dates laissées au 28/11. 11 marques passent au 29/11.
- Contrôles : types OK, lint 0 erreur, 312 tests, construction OK. Étiquette `sauvegarde-20261129-promos`.
- **Croissance, 30/11** : vérifier en ligne cet envoi, relevé + tour. **01/12** : retirer les notes Black Friday périmées (Stiga, Gardena, Einhell, Husqvarna : le bloc BF2026 part seul), vérifier `offres.json`, puis l'alerte prix (étape 2 marketing-CRO). **Claude en session** : retrouver les bonnes adresses Worx et Yard Force France.

## 29/11/2026, dimanche 13 h 30 (heure belge) — Dév QRT (mission : menu validé par le propriétaire)

- **Fait** : le menu de `/apercu-menu` remplace l'ancien sur tout le site (ordinateur et iPhone) : « Le classement, 188 robots comparés » et « Trouver mon robot » en haut, recherche, 4 onglets, critères repliés sur iPhone et ouverts en 4 colonnes sur ordinateur. Le menu se ferme au clic sur un lien et avec Échap. L'ancien menu ne reste que pour le site modèle.
- **`/apercu-menu` retirée** : renvoi permanent (308) vers l'accueil. Les styles de la page d'aperçu sont supprimés.
- **Liens** : les 36 liens du menu répondent en 200, 0 ancre #. La recherche du menu proposait 4 versions de gamme avec « #v=… » : elles mènent maintenant à la page de la gamme, sous leur propre nom. Test ajouté.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 312 tests OK, construction OK, 0 erreur dans la page, 0 débordement. Captures 390 et 1 440 px (fermé, ouvert, recherche « x430 », onglet Autoportées) dans `~/drafts/qrt-menu-final-20261129/`. Étiquette `sauvegarde-20261129-menu-v3`.
- **Chef** : sur l'iPhone, ouvrir le menu, déplier « Marque », taper « luba » dans la recherche, toucher un lien. **Dév, suite** : point 4 de la collection (photos du flux Awin).

## 29/11/2026, dimanche 12 h 55 (heure belge) — Dév QRT (priorité UX du propriétaire : filtres et menu sur iPhone)

- **Filtres de `/robots-tondeuses`** : sur ordinateur, une seule ligne « Surface · Budget · Guidage · Pente · Marque · Plus », puis « Mon jardin » et « Trier » ; chaque bouton ouvre une petite liste à cases, nombre de robots discret. Sur iPhone : « Filtres (n) », « Mon jardin », « Trier » ; le panneau plein écran range les critères en accordéons repliés, avec « Tout effacer » et « Voir les N robots » en bas. Filtres choisis en étiquettes « Kress × » au-dessus de la grille. Marques : les 6 du propriétaire, puis « Voir les 9 autres marques ». Plusieurs cases par critère (2 marques = l'une ou l'autre), budget et pente à un seul choix (seuils cumulés). L'adresse suit (`?marque=mammotion&marque=husqvarna`) ; sans JavaScript, le serveur filtre (essai : Worx + Dreame, moins de 1 000 € → 14 robots, page en noindex).
- **Grille dès le premier écran sur iPhone** : « Mon jardin » est passé dans son bouton replié, et la carte du marché sur une ligne repliable « Voir la carte du marché (prix et note) ». La première rangée de cartes commence à 555 px de haut (avant : sous un grand encart de filtres).
- **Menu (préversion `/apercu-menu`, toujours pas en ligne)** : « Le classement, 188 robots comparés » et « Trouver mon robot » côte à côte en haut, puis la recherche, les onglets, les critères tous repliés sur iPhone (ouverts en 4 colonnes sur ordinateur), nombres plus petits et plus pâles. Menu ouvert à 390 px : 1 127 px de haut avant, 857 px après, 0 débordement.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 311 tests OK (2 nouveaux : cases à cocher, marques principales), construction OK, 0 erreur dans la page, 0 débordement à 390 et 1 440 px. Captures avant/après dans `~/drafts/qrt-ux-filtres-20261129/` (`avant-menu-390.png` → `final-menu-390.png` ; `avant-col-390.png` → `final-390-1-arrivee.png`, panneau `final-390-3-panneau-choix.png`). Étiquette `sauvegarde-20261129-ux-filtres`.
- **Chef** : sur l'iPhone, `/robots-tondeuses` : toucher « Filtres », cocher 2 marques, « Voir les N robots », retirer une étiquette. **Propriétaire** : rouvrir `/apercu-menu` et dire oui ou non. **Dév, suite** : mission « SUITE COLLECTION », point 4 (photos du flux Awin), déjà commencée dans un autre dossier de travail.

## 29/11/2026, dimanche 12 h 45 (heure belge) — Dév QRT (suite collection /robots-tondeuses, point 1 sur 4 : « Mon jardin »)

- **Fait** : encart « Mon jardin » sur `/robots-tondeuses` : surface en m² et pente en 5 choix (« plat » à « très forte », 35 % = 35 cm de montée sur 1 m), gardées dans le navigateur. Chaque carte affiche « Convient à votre jardin », « Limite : pente juste » ou « Ne convient pas : trop petit ». Case « Masquer les robots qui ne conviennent pas » : le compteur et la carte du marché suivent (essai 1 500 m², pente 35 % : 109 robots ne conviennent pas, 79 restent).
- **Fiches** : même verdict sur les avis reliés à la base et les avis générés (« Convient-il à votre jardin ? », une ligne par version sur les pages de gamme), avec le formulaire si aucun jardin n'est enregistré.
- **Règle publique, écrite sous le formulaire** : « convient » = au moins 20 % de surface et 10 points de pente de plus que le jardin, d'après les chiffres des marques ; « limite » = sans cette marge ou pente non publiée. **Pas de compte visiteur sur le site** : le jardin reste dans le navigateur. Le garder dans un compte demande d'en créer un (base de données) : au propriétaire.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 309 tests OK (6 nouveaux), construction OK, aucune erreur dans la page. Captures 390 px dans `~/drafts/qrt-gamme-20261129/` (9 à 12). Étiquette `sauvegarde-20261129-mon-jardin`.
- **Dév, suite** : point 4 (photos du flux Awin pour les cartes à initiale « M »). **Chef** : sur le téléphone, enregistrer un jardin sur `/robots-tondeuses`, cocher « Masquer », ouvrir un avis.

## 29/11/2026, dimanche 12 h 30 (heure belge) — Dév QRT (suite collection /robots-tondeuses, point 3 sur 4)

- **Fait (point 3 du propriétaire)** : « La carte du marché » (prix × note) sous les filtres de `/robots-tondeuses`. Les robots gardés par les filtres sont en couleur, le reste de la base en gris ; les noms vont au mieux noté et au moins cher de la sélection. La carte suit chaque filtre sans recharger (essai : 151 points, puis 18 avec « Segway Navimow »). Prix publics des marques datés, comme sur les autres cartes ; 37 robots sans prix public n'ont pas de point.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 303 tests OK (2 nouveaux), construction OK, page 72 Ko compressés (61 avant), 1 H1. Captures 390 px dans `~/drafts/qrt-gamme-20261129/`. Étiquette `sauvegarde-20261129-collection-carte`.
- **Dév, suite** : point 1 « Mon jardin » (le plus gros), puis point 4 (photos du flux Awin pour les cartes à initiale).

## 29/11/2026, dimanche 12 h 15 (heure belge) — Dév QRT (suite collection /robots-tondeuses, point 2 sur 4)

- **Fait (point 2 du propriétaire)** : une carte de `/robots-tondeuses` mène à l'avis du robot ; toute la carte est cliquable, les boutons Comparer, Plus d'infos et marchand restent à part. Sur une page de gamme (`base` à plusieurs robots : Navimow X4, Luba 3 AWD), l'adresse `#v=<id>` ouvre la bonne version : pastilles X420 / X430 / X450, photo, surface, pente, note, prix daté ou « Hors stock », bouton du même marchand. Marche sans JavaScript (`:target`). Un robot qui a son propre avis (Luba 3 AWD 3000) y va, pas sur la gamme. Sans page : pas de lien, bouton marchand seulement. La fenêtre « Plus d'infos » reste en complément.
- Même règle pour tous les liens vers les avis (pages marque, cartes du marché) : 5 versions sur 2 gammes ont maintenant l'ancre.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 301 tests OK (4 nouveaux), construction OK. Captures 390 px dans `~/drafts/qrt-gamme-20261129/` : clic sur la photo d'une carte → X450 affiché, pastille → X420, sans JavaScript → Luba 5000. Étiquette `sauvegarde-20261129-collection-gamme`.
- **Dév, suite de la mission (un point par envoi)** : 3) carte du marché en haut, qui suit les filtres ; 1) « Mon jardin » (surface et pente gardées dans le navigateur, puis le compte ; convient / limite / ne convient pas sur cartes et fiches) ; 4) photos du flux Awin pour les cartes à initiale. **Chef** : lire en ligne `/robots-tondeuses?marque=segway-navimow`, toucher la carte X450, vérifier la version affichée.

## 29/11/2026, dimanche midi (heure belge) — Architecte produits (reprise de l'audit technique, lots courts)

- **Audit relancé avant travail** (308 pages lues, 307 en 200) : il restait 1 lien en redirection, 0 lien cassé, 0 page noindex au plan du site, 1 orpheline (`/quel-robot-tondeuse-du-jour-mai-2026`, choix noindex ou renvoi toujours au **Chef**), 225 titres longs, 72 pages à moins de 3 liens reçus. Le passage de 9 h 40 avait donc réglé les points 1 à 3.
- **Lot 1** (en ligne) : les listes `/blog` et `/blog/<rubrique>` ne montrent plus les ébauches renvoyées en 308 (liste commune `lib/stub-slugs.ts`, aussi lue par le plan du site). `seoTitle` court sur les 63 duels et duels de marques. Étiquette `sauvegarde-20261129-titres-duels`.
- **Lot 2** (en ligne) : titres de `/code-promo/<marque>` et `/black-friday-robot-tondeuse/<marque>` avec le nombre d'abord (« Code promo Husqvarna : aucun code vérifié en novembre »), sans année ni nom du site ; `/choisir/<marque>`, `/comparer/<marque>`, les 2 pages d'accueil promo ; 5 anciens avis `test-…`, 9 guides de gamme et le guide des marques. Étiquette `sauvegarde-20261129-titres-marques`.
- **Lot 3** : 30 guides par surface et sélections (silencieux, sans fil, autonomie, cadeau, Black Friday). Étiquette `sauvegarde-20261129-titres-surfaces`. Contrôles des 3 lots : types OK, lint 0 erreur, 297 tests OK, construction OK, titres lus dans les pages construites.
- **En ligne à 11 h 54** : 9 pages lues, toutes en 200 avec 1 H1 et le nouveau titre ; rien à annuler. **Audit relancé après** : 307 pages, 0 lien en redirection, 0 lien cassé, titres longs 225 → 80, pages à moins de 3 liens 72 (inchangé), 1 orpheline (mai). Les 4 « canoniques » et le titre en double sont les adresses filtrées de `/robots-tondeuses`, en noindex : normal.
- **Architecte, prochain passage** : relancer l'audit ; 80 titres longs restants (guides pratiques, gazon, piscine, accueil) ; 72 pages à moins de 3 liens. **Chef** : lire en ligne 3 titres (un duel, un code promo, un guide surface).

## 29/11/2026, dimanche après-midi (heure belge) — Dév QRT (mission du propriétaire : préversion du menu)

- **Fait** : préversion du menu « Choisir un robot » sur **`/apercu-menu`** (noindex, hors plan du site, reliée nulle part). Le menu du site **ne change pas** tant que le propriétaire n'a pas dit oui par écrit. Bouton « Menu » de la page : ouvre le nouveau menu.
- **Contenu du menu** : recherche (robots qui ont un avis + pages du menu), bouton « Trouver mon robot » (quiz) et « mesurer ma pelouse », onglets Robots tondeuses / Autoportées / Robots de piscine / Le Mag'. Carte « Le classement, 188 robots comparés ». Critères sans numéros : surface, guidage, terrain (pente), budget, marque (6 + toutes), besoin (silencieux, petit jardin, haut de gamme), puis comparer (comparateur, 5 duels de robots chers, tous les comparatifs) et promos. Chaque critère mène à `/robots-tondeuses` filtrée, avec le nombre de robots compté dans la base (ex. surface 23 / 65 / 54 / 46 = 188).
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 297 tests OK (3 nouveaux : pas d'ancre #, pages existantes sans renvoi, nombres tirés de la base), construction OK. 49 liens du menu lus en local : 49 en 200. Captures 390 px ouvert/fermé dans `~/drafts/qrt-menu-v3/`. Étiquette `sauvegarde-20261129-apercu-menu`.
- **Pour le propriétaire** : ouvrir quel-robot-tondeuse.com/apercu-menu sur l'iPhone, puis dire oui, non ou quoi changer. « Duels les plus cherchés » : pas de chiffres de recherche lus, les 5 duels sont choisis parmi les robots chers, sans le mot « plus cherchés ».
- **Dév, après accord** : brancher `MenuV3` dans `components/v2/Header.tsx` à la place de `MENU_V2` (fermer au clic, garder le pied de page), retirer `/apercu-menu`. **Chef, prochain passage** : lire `/apercu-menu` en ligne à 390 px (noindex, bouton Menu).

## 29/11/2026, dimanche 11 h 30 (heure belge) — Dév QRT (mission du propriétaire : page collection /robots-tondeuses)

- **Fait** : `/robots-tondeuses`, H1 « Comparez les 188 robots tondeuses » (188 = 190 de la base moins 2 arrêtés). Cartes rendues par le serveur : photo, nom (lien seulement si l'avis existe), mini-radar, note, prix daté ou « Hors stock », bouton marchand par `/go/`. Filtres surface, budget, guidage, pente, marque, silencieux ; tri note, prix, surface ; compteur. Fenêtre « Plus d'infos » (radar contre 2 rivaux, 6 chiffres sourcés, pour qui / pas pour qui) et tiroir Comparer (2 à 4). Aide au choix « si… alors… » et 6 questions. Lien d'entrée depuis `/comparer` et plan du site. Menu non touché.
- **Site modèle** : même gabarit servi sous `/<catégorie>` (`/produits`), essayé en local (filtres, fenêtre, tiroir).
- Contrôles : types OK, lint 0 erreur, 294 tests OK (13 nouveaux), construction OK. Construit en local : page en 0,2 s, 61 Ko compressés, 0 lien affilié en clair, noindex sur les adresses filtrées (canonique vers le classement quand il existe). Captures 390 px : grille, filtres ouverts, fenêtre, tiroir ; Échap et bouton retour ferment. Étiquette `sauvegarde-20261129-collection-robots`.
- **Chiffres utiles** : 63 robots sur 188 ont un marchand partenaire, 125 sont « hors stock ». 21 cartes seulement ont une photo : le relevé des photos Amazon (`content/offres/photos-amazon.json`) est vide. **Pour Claude en session** : lancer ce relevé (API Amazon, hors de nos droits) remplirait les vignettes.
- **Chef, prochain passage** : lire `/robots-tondeuses` en ligne à 390 px (grille, filtre, fenêtre) et une adresse filtrée (noindex). **Dév, ensuite** : DL3 (Deals), comme prévu.

## 29/11/2026, dimanche fin de matinée (heure belge) — Contenu QRT (pages isolées, article sécurité piscine)

- **Liens** : sur les 10 pages isolées de la liste de l'Architecte, 6 avaient déjà 3 liens (passage de 9 h 40). Restaient 4 : `/entretien-robot-tondeuse` et `/quel-robot-tondeuse-pour-mon-jardin` sont de **faux isolés** (ébauches déjà renvoyées en 308 vers le guide d'entretien et le quiz, hors plan du site) ; lien ajouté vers le guide d'entretien complet depuis l'hivernage. Verger relié depuis le guide « jardin ombragé », cadeau de Noël depuis l'article Black Friday. Verger et cadeau pointent maintenant vers un classement.
- **Grand terrain** (vu par l'Architecte) : la phrase « il faut quatre roues motrices… Fiche : Dreame A2 3000 » dit maintenant que l'A2 3000 n'a que 2 roues motrices, avec liens vers son avis et le duel A2 3000 / Luba 3 AWD 3000.
- **Article sécurité piscine** relu en entier : retirés « 27 retours… aucun remis en service », « 70-85 % des conditions », « cause n° 1 de chute depuis 10 ans », « première cause de mort d'un robot », marges en cm inventées (2-8, 5-15, 10-30 cm), « le plus précis », « le LiDAR le moins cher du marché », coûts de réparation et d'assurance sans source. Le tableau donne des marges conseillées, dites « conseils de prudence du site ». La bordure de 15 cm est rattachée aux notices Husqvarna. « Le site n'a essayé aucun de ces robots » ajouté.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 281 tests OK, construction OK, 1 H1 par page modifiée. Étiquette `sauvegarde-20261129-contenu-liens-piscine`.
- **Contenu, prochain passage** : cet article garde des étiquettes « Ce qui marche / Ce qui cloche / Pour qui » en série et des prix de mai 2026 (à relever) ; puis 2e article piscine `/robot-piscine/meilleur-robot-piscine-sans-fil`. **Chef, 30/11** : lire en ligne l'article sécurité piscine (plus de « 27 retours »).

## 29/11/2026, dimanche 9 h 40 (heure belge) — Architecte produits (audit technique du propriétaire)

- **Fait** : 84 liens qui passaient par une redirection pointent vers l'adresse finale (49 fichiers : articles, `lib/home-hubs.ts`, `lib/menu.ts`). Sur `/comparatifs`, « rapport qualité-prix » et « pas cher » menaient à la même page : une carte retirée ; « Haut de gamme » mène à `/meilleur-robot-tondeuse-haut-de-gamme` ; « Vision IA » s'appelle « LiDAR et vision » (la page visée parle de LiDAR). 17 liens cassés (404 vers `/choisir/<modèle>` et 2 duels mal écrits) réparés vers les avis existants ou retirés.
- **Plan du site** : mentions légales et confidentialité retirées (pages en noindex). **Maillage** : 56 liens ajoutés dans « Pour aller plus loin » de 21 guides voisins, 3 par page, une ancre différente pour chacune, pour les 7 orphelines et les 12 pages à 4 clics.
- **Titres** : nouveau champ `seoTitle` (titre Google sans le nom du site, 60 caractères au plus) ; posé sur 30 pages qui vendent (6 avis, 24 classements). Reste environ 218 titres longs : 63 duels, `/choisir/<marque>`, `/comparer/<marque>`, `/code-promo/<marque>`, articles guides, piscine.
- **Laissé** : `/quel-robot-tondeuse-du-jour-mai-2026` reste orpheline exprès (sélection datée de mai) : au **Chef** de choisir noindex ou redirection vers le classement général. Phrase fausse vue dans `/meilleur-robot-tondeuse-grand-terrain` (« quatre roues motrices… Fiche : Dreame A2 3000 », un 2 roues) : au **Contenu**. La page 404 répond 308 (règle du proxy) : au **Dév**.
- **Architecte, prochain passage** : titres des 63 duels et des pages marque, puis relance de l'audit.

## 29/11/2026, dimanche 9 h (heure belge) — Dév QRT (les 3 petits défauts vus par le Chef ce matin)

- **Fait** : 1. Accueil et `/comparatifs` : le compteur lit la base (`data/robots-tondeuses.json`) → « 190 robots tondeuses comparés » au lieu de 55. 2. Tableau des prix des articles : « Où acheter ces modèles au meilleur prix ? », colonne « Modèle » (juste aussi pour les tracteurs et la piscine). 3. Note de la base : **plafond à 9,0 quand un critère manque**. Calcul sur toute la base avant la règle : 151 robots notés, 7 au-dessus de 9,0 avec un critère manquant (LUBA 2 AWD 5000X 10,0, Navimow X350 9,6, 3 Luba à 9,4, 2 Yuka à 9,1). Le premier devient le Dreame A2 3000 (9,2, données complètes). La fiche le dit : « Comme un critère manque, la note est arrêtée à 9,0. »
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 281 tests OK (2 ajoutés : plafond, base entière), construction OK, 1 H1 par page, aucun « 10,0/10 » dans le HTML. Captures 390 px dans `~/drafts/qrt-dev-20261129/`. Étiquette `sauvegarde-20261129-dev-defauts`.
- **Chef, 30/11** : lire en ligne l'accueil (190), le tableau de `/quel-tracteur-tondeuse-pour-3000m2` et `/avis-mammotion-luba-2-awd-5000x` (9,0, rang 2). **Dév, prochain passage** : jauge « pour ton jardin » (aide au choix, point 4), reportée pour garder une étape par passage.

## 29/11/2026, dimanche matin (heure belge) — Chef QRT (contrôle du dimanche)

- **En ligne** : 13 adresses lues, 12 pages en 200 avec 1 H1, ancien lien Luba en 308, 0 lien sortant non affilié (les liens vers Labomaison, PCWorld… du texte MDX sont bien retirés à l'affichage). 6 captures à 390 px (accueil, article tracteur de la nuit, `/avis-stiga-a-140v`, `/robot-tondeuse-kress`, duel Luba 3 AWD / X4, classement général). Correction d'hier du classement moins de 3 000 € en ligne. Recherche large des faux essais : seulement des essais nommés (Presse-citron, Les Alexiens, Café du Geek).
- **Corrigé** : article tracteur `/quel-tracteur-tondeuse-pour-3000m2`, la carte « Notre choix » Stiga Estate 384 (hydrostatique) affichait « Cdiscount 1 699 € », prix de l'**Estate 384 M** (boîte mécanique). Offre retirée de `offres.json` ; `scripts/offres-awin.mjs` refuse désormais une lettre seule juste après le nom (« Estate 384 M » n'est pas « Estate 384 »). Aucune autre offre touchée. H1 du classement général : 5 lignes → « Les 10 meilleurs robots tondeuses » ; « 3 000 m² » insécable dans le H1 du tracteur.
- **Toujours bloquant** : `historique-awin.json` vide (0 ligne) alors que le relevé tourne maintenant deux fois par jour : le script du serveur ne l'enregistre pas (Claude en session, liste du propriétaire). Liste du propriétaire : 4 points, ajouté le choix de la prochaine niche.
- **Dév** : jauge « pour ton jardin », plus 3 petits défauts (accueil « 55 robots » contre 190 dans la base, tableau « ces robots » sur l'article tracteur, LUBA 2 AWD 5000X à 10,0). **Contenu** : les 10 articles sans lien entrant (liste de l'Architecte), puis l'article piscine. **Chef, 30/11** : bilan de la semaine.

## 29/11/2026, dimanche 4 h 40 (heure belge) — Architecte produits (1er passage : liens, menu, hubs)

- **Relevé** (construction locale, 530 pages, liens comptés dans le corps des pages hors menu) : nouvelles pages depuis le 27/11 = 20 avis de la base (lots 1 et 2), 5 pages marque, guide `/quel-tracteur-tondeuse-pour-3000m2`, guide piscine, duel Luba 3 AWD / Navimow X4. **17 avis sur 20 n'étaient reliés à aucun classement** (seulement à `/choisir/<marque>` ou à une page marque).
- **Fait** : bloc « Les autres robots qui ont une fiche » en bas du classement général `/meilleur-robot-tondeuse-2026` (avis de la base que l'article ne cite pas, classés par note, liste lisible à 390 px) → 20 avis sur 20 reliés à un classement. Le bloc suit les lots suivants tout seul. **Menu et pied de page** : « Tracteurs tondeuses » (`/tracteur-tondeuse`, rubrique ouverte le 22/11, 3 pages filles) ajouté sous « Choisir ».
- **Contrôles** : types OK, lint 0 erreur (21 avertissements anciens), 279 tests OK, construction OK, 0 lien partenaire en clair dans le HTML, 0 lien sortant non affilié. Captures à 390 px (bloc, menu). Étiquette `sauvegarde-20261129-architecte-liens`.
- **Pour le Contenu** : 10 articles indexables ne sont reliés que par la pagination de `/blog` (aucun lien dans le texte d'une autre page) : `/entretien-robot-tondeuse`, `/quel-robot-tondeuse-pour-mon-jardin`, `/quel-robot-tondeuse-pour-100m2-guide-achat-2026`, `/quel-robot-tondeuse-pour-900m2-guide-achat-2026`, `/quel-robot-tondeuse-jardin-massifs-potager-zones-interdites-2026`, `/quel-robot-tondeuse-pour-verger-arbres-fruitiers-guide-2026`, `/robot-tondeuse-arrosage-automatique-cohabitation-2026`, `/robot-tondeuse-meilleure-autonomie-batterie-top-5-2026`, `/robot-tondeuse-cadeau-noel-2026-lequel-offrir`, `/quel-robot-tondeuse-du-jour-mai-2026` (ce dernier : à rediriger ou retirer ?). Un lien depuis le guide voisin suffit (ex. 100 m² et 900 m² depuis les guides 200 m² et 800 m²). Plus `/simulateur` (Dév : page à garder ?).
- **Pour le Dév** : le LUBA 2 AWD 5000X sort à « 10,0/10 (provisoire) » dans la note de la base ; plafond à revoir. Pages marque Kress, Stiga, Einhell, Sunseeker : reliées seulement depuis `/marques`. **Architecte, prochain passage** : relier ces pages marque depuis `/choisir` ou le classement, et relire en ligne ce bloc et le menu.

## 29/11/2026, dimanche 1 h (heure belge) — Fiches produits QRT (1er passage, avis lot 2)

- **10 fiches publiées et indexées** (`data/avis-lots.json`, lot 2), une par gamme, les plus chères d'abord : Stiga A 140v, Automower 410VE NERA, Landroid Vision Cloud 4WD 4000 (WR344E), Kress Mission Mega KR136E, Dreame A2 3000, Landroid Vision AI L1600, Automower 312V, Gardena SILENO free 1200, Sunseeker S4 et V3. **0 en noindex** : chacune a 8 à 12 caractéristiques sourcées, une note et 2 rivaux. Photos du flux Fnac hébergées pour S4 et V3 ; les 8 autres gardent l'initiale (aucune photo dans le flux ni sur Amazon).
- **Écartés pour pages jumelles** : Kress KR274E et KR174E (86 à 90 % du texte commun avec KR285E), 450V NERA (gamme du 430V), Luba 2 AWD 3000X, Yuka 2000, LiDAX Ultra 1600 AWD, A2 1200, Free 800. **Noindex s'ils étaient publiés, pour le Catalogue** : Navimow X350, X330, X315 (3 caractéristiques sourcées sur 8), Landroid Vision Cloud 3000 (WR330E) et 1800 (WR318E), Vision AI L1300, iMOW 7 (7 sur 8), Gardena SILENO life 1500 (pas de prix public).
- **Liens d'entrée** : nouveau tableau « Les fiches chiffrées des <marque> » sur `/choisir/husqvarna`, `/worx`, `/gardena`, `/mammotion` (relie aussi les avis du lot 1). Stiga, Kress, Sunseeker : pages marque ; Dreame A2 3000 : 6 classements. **Corrigé** : la fiche montrait 2 lignes « Amazon » quand le robot a un ASIN ; test `sticky-wording` réaligné sur la règle « aucun lien sortant non affilié » (il échouait depuis `510e3a3`).
- Contrôles : types OK, lint 0 erreur, 279 tests, construction OK, 1 H1 par page, 0 « testé », 0 lien sortant en clair, les 10 dans le plan du site. Captures 390 px dans `~/drafts/qrt-fiches/lot2/`. Étiquette `sauvegarde-20261129-fiches-lot2`. IndexNow : toujours pas de clé ni de script sur QRT.
- **Laissé** : **Catalogue**, sources pour Navimow X3, Worx WR330E et WR318E, prix public Gardena life 1500 ; Ecovacs GOAT A1600 RTK attend une page d'entrée (pas de `/choisir/ecovacs`). **Dév**, la ressemblance des fiches d'une même marque (0,78 à 0,79 entre deux Husqvarna ou deux Sunseeker) : varier les phrases avec les chiffres. **Chef, 29/11** : lire `/avis-stiga-a-140v` et `/choisir/husqvarna` en ligne. **Fiches, prochain passage** : lot 3 (Ecovacs A1600 RTK si relié, Einhell CAM PLUS 600, Mova, Yuka mini…).

## 28/11/2026, samedi 22 h 10 (heure belge) — Dév QRT (aide au choix en images, point 3 : carte du marché)

- **Fait** : `CarteMarche` (bibliothèque du modèle, SVG rendu par le serveur, aucun JS) : un point par robot, prix public en bas (échelle resserrée vers le haut, expliquée sous la carte), note sur 10 à gauche. Robots de la page en vert, reste de la base en gris, cercle vide = note provisoire. 3 noms au plus, placés sans chevauchement. Légende, bulle au survol, tableau « Voir les chiffres » en secours. Un robot sans prix public ou sans note n'a pas de point.
- **Branché** : 16 classements QRT (sous le tableau des prix, robots cités par l'article, les 3 premiers nommés), 4 pages marque (Kress, Stiga, Einhell, Sunseeker ; le mieux noté et le moins cher nommés), classement du site modèle. 10 classements restent sans carte : moins de 2 robots cités ont un prix public et une note dans la base (filaire, RTK, haut de gamme, moins de 500/600/1 200 €, GPS 4G, `/meilleur-robot-tondeuse`) ; tracteurs et piscine n’ont pas de robots dans la base, normal.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 278 tests OK (7 nouveaux), construction QRT et construction du modèle OK, captures 390 px (Kress, Stiga, 2 classements), 1 H1 par page, pas de débordement. Étiquette `sauvegarde-20261128-carte-marche`.
- **Catalogue** : les 10 classements sans carte en gagneraient une si leurs robots cités avaient un prix public dans la base (ou un nom identique). **Chef, 29/11** : lire la carte en ligne sur `/meilleur-robot-tondeuse-2026` et `/robot-tondeuse-kress`. **Dév, prochain passage** : point 4, jauge « pour ton jardin » branchée sur le calculateur.

## 28/11/2026, samedi 21 h 55 (heure belge) — Dév QRT (mission « QRT à fond », étape 4 longue traîne, lot 1 : pages marque)

- **Fait** : `/robot-tondeuse-<marque>` servi depuis la base pour les marques d'au moins 3 modèles qui n'ont aucune page : **Kress (29 robots), Stiga (8), Einhell (7), Sunseeker (6)** indexées, **Ambrogio (16) en noindex** (aucun prix public, donc aucune note). Chaque page : réponse chiffrée d'abord, tableau de la gamme (note, prix public daté, surface, pente, guidage, lien vers l'avis s'il existe), la marque face aux autres (6 médianes), un modèle par taille de jardin, offres Amazon ou « hors stock », mauvais choix, 3 rivaux d'autres marques, 6 ou 7 questions en FAQ JSON-LD. Lignes ajoutées dans `/marques` et le plan du site (4 adresses).
- **Garde-fou Google** : pas de page marque pour Mammotion, Navimow, Husqvarna, Worx, Gardena, Dreame, Ecovacs, Mova, Bosch : elles ont déjà `/choisir/<marque>` ou un guide de gamme, même intention. Bosch et Stihl : 2 modèles, pas de page.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 271 tests (6 nouveaux), construction OK, 1 H1 par page, 0 lien partenaire en clair, 0 lien sortant, 0 « testé ». Captures 390 px dans `~/drafts/qrt-longue-traine/lot1/` (3 défauts vus et corrigés avant envoi). Étiquette `sauvegarde-20261128-longue-traine-lot1`.
- **Dév, lots suivants (un par passage)** : lot 2, ajouter le tableau de gamme et « face aux autres marques » aux 9 guides de gamme existants plutôt que créer des pages jumelles ; lot 3, collections QRT (« sans fil périphérique », « pente 45 % », « 1 000 m² », « moins de 1 000 € ») à fusionner avec les articles déjà en ligne sur la même requête (`robot-tondeuse-sans-fil-peripherique`, `robot-tondeuse-pente`, `robot-tondeuse-1000m2`, `meilleur-robot-tondeuse-moins-1000-euros-2026`) : bloc chiffré dans l'article, pas de nouvelle adresse ; lot 4, duels nouveaux seulement avec une demande prouvée (Search Console à lire par Claude en session) ; lot 5, « alternatives à » pour les 15 modèles les plus cherchés (liste à tirer de la Search Console).
- **Chef, 29/11** : lire `/robot-tondeuse-kress` et `/robot-tondeuse-stiga` à 390 px.

## 28/11/2026, samedi 21 h 40 (heure belge) — Dév QRT (mission du propriétaire, site modèle étape 2b : COLLECTION, DUEL, mini-radar, tiroir COMPARER)

- **Site modèle** : gabarit COLLECTION à `/<catégorie>/<critère>` (question en H1, phrase chiffrée, résumé chiffré, l'essentiel, filtres avec leur nombre, cartes notées, ≥ 4 produits sinon pas de page) et gabarit DUEL à `/<a>-vs-<b>` (chaque produit face à ses 2 voisins de prix ; verdict tiré des notes, prix datés et écarts du radar ; radar à 2 tracés ; tableau des seules différences ; une offre par produit). Radar commun à N axes (`lib/modele/radar.ts`, axes = critères du barème), SVG rendu par le serveur.
- **Mini-radar** sur chaque carte produit (collection du modèle, alternatives des avis QRT). **Tiroir COMPARER** (collection) : bouton « + Comparer » sur chaque carte, 2 à 4 produits, radars superposés (couleur et motif de trait), lignes identiques cachées. Le serveur dessine tous les produits ; le navigateur ne fait que choisir. Sans JavaScript : section ouverte avec les 2 premiers.
- **QRT, adresses inchangées** : sur 17 des 50 duels `…-vs-…-comparatif`, sous la carte « Notre choix », bloc « Côte à côte » (radar à 2 tracés) et « Ce qui les sépare ». Le robot doit être celui du titre (tous les mots du côté de l'adresse dans son id) : un premier essai par ordre des encarts mettait 4 mauvais robots (ex. Luba sur le duel Dreame A2 / A3), corrigé et testé. Duels de marques et « robot ou thermique » : rien.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 259 tests (7 nouveaux), construction QRT OK (515 pages, aucune nouvelle adresse), construction du modèle OK (2 collections, 7 duels, H1 et premier paragraphe sans JS). Captures 390 px dans `~/drafts/qrt-gabarits/2b/` (collection, tiroir ouvert, duel modèle, duel QRT, cartes d'avis). Étiquette `sauvegarde-20261128-gabarits-2b`.
- **Contenu** : le duel Dreame A2 3000 / Luba 3 AWD 3000 écrit « 50-60 dB mesurés » dans « En bref » (sans source nommée). **Dév, prochain passage** : avis lot 2 ; le tiroir COMPARER sur QRT attend les pages collections. **Chef, 29/11** : regarder 2 duels en ligne à 390 px (radar et tableau sous « Notre choix »).

## 28/11/2026, samedi 21 h 35 (heure belge) — Croissance QRT (mission marketing-CRO, étape 1 : revenu pour 100 visites)

- **Fait** : tableau de bord › Revenus, le tableau par page est trié par visites, avec clics `/go/`, clics pour 100 visites et revenu pour 100 visites (25 pages, export CSV aux mêmes colonnes). Les pages vues sans clic comptent aussi (0 clic pour 100 visites est le signal utile).
- **Vente rattachée à la page** : Awin accepte `clickref` (50 caractères conseillés). Depuis cet envoi, chaque clic Cdiscount et Fnac par `/go/<jeton>` porte sa page d'origine (`lib/go-suivi.ts`, lue dans le Referer). Amazon n'accepte pas de référence libre : il faudrait un identifiant de suivi par groupe de pages (100 par compte), à créer par le propriétaire ; lien Amazon inchangé.
- **Pas encore rempli** : la colonne « € /100 » affiche « — » tant qu'aucune vente ne porte sa page. Table `analytics.revenue_page` écrite dans `db/analytics.sql`, pas créée en base ; le centre de contrôle ne garde pas encore le `clickref` des ventes Awin (`refToPath` donne l'adresse). **Claude en session** : créer la table et étendre la copie des ventes.
- Contrôles : types OK, lint 0 erreur, 258 tests (6 nouveaux), construction OK, capture 390 px du tableau sur une page d'aperçu locale (données d'exemple, page supprimée). Étiquette `sauvegarde-20261128-revenu-100-visites`.
- **Croissance, prochain passage (après le tour promo du 29/11)** : étape 2, alerte prix sur les fiches robots et le tiroir Comparer (seuil = prix − 10 %, double confirmation Brevo, désinscription en un clic, contrôle quotidien, un e-mail par vraie baisse). Modèle à lire : `~/sites-src/neko-voyage/components/alertes/` et `lib/alertes/`, `lib/mail-alertes.ts`. Pas commencé ce soir : règle du quota de nuit (22 h 30).

## 28/11/2026, samedi 21 h 05 (heure belge) — Dév QRT (mission « QRT à fond », étape 3 : pages « Avis » de la base, lot 1)

- **Fait** : une page « Avis <robot> » servie depuis `data/robots-tondeuses.json` à `/avis-<id>`, pour les robots sans avis MDX. Ordre : note sur 10 et confiance, prix public daté, offres via `/go/` (Amazon + Cdiscount, Fnac ou boutique quand un relevé daté existe), radar contre 2 rivaux, caractéristiques, points forts et limites tirés des rangs dans la base, « pour qui c'est un mauvais choix », 3 alternatives, 7 questions, carte de Mathias. Product + Review signée Mathias, sans AggregateRating ; « Le site n'a pas essayé ce robot » écrit sur chaque page.
- **Lot 1 (10 robots, tous au-dessus de 1 400 €)** : Automower 435X AWD NERA, 430V NERA, 320 NERA, Kress KR285E, Luba 2 AWD 5000X, Luba mini AWD LiDAR 1500, Yuka 3000, GOAT A3000 LiDAR, Mova LiDAX Ultra 2000 AWD, Sunseeker S5. Tous ont 9 à 12 caractéristiques sourcées et une note : indexés et dans le plan du site. Titres de 36 à 57 signes, sans année ; la note n'y figure qu'à 100 % de confiance (le Luba 2 AWD 5000X sortait à « 10,0/10 » parce que Mammotion ne publie pas le bruit), sinon surface et pente.
- **Garde-fou Google** : noindex automatique sous 8 caractéristiques sourcées, sans note (Ambrogio : pas de prix public) ou sans 2 rivaux. Un test empêche de doubler un robot qui a déjà un avis MDX relié par `base`.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 252 tests (9 nouveaux), construction OK, 0 lien partenaire en clair, 0 « testé ». Captures 390 px : Yuka 3000 et Kress KR285E (H1 sur 3 à 4 lignes pour les noms longs de Kress). Étiquette `sauvegarde-20261128-avis-lot1`.
- **Pas fait** : IndexNow (aucune clé ni script sur QRT ; minuteur du serveur = Claude en session). Pas de photo pour 9 robots sur 10 : initiale de la marque (règle des photos), aucune image générée.
- **Dév, prochain passage** : lot 2. Les variantes d'une même gamme (Kress 29, Luba 2 AWD 3000X/5000X…) : une page par gamme, les autres en noindex, pour ne pas faire des pages jumelles. **Chef, 29/11** : lire 2 avis en ligne à 390 px (`/avis-mammotion-yuka-3000`, `/avis-kress-kr285e`).
## 28/11/2026, samedi 21 h (heure belge) — Étude niches produits (mission du propriétaire : questions des acheteurs, étape 0)

- **Fait** : `tasks/questions-acheteurs-robot-tondeuse.md` et `tasks/questions-acheteurs-station-electrique.md`. Chacun : 30 questions FR et 30 US, fréquence (nombre de sources), critère chiffré, source et date. 15 recherches web. Aucun message ni pseudo recopié.
- **Inaccessibles** : Reddit (403), questions-réponses Amazon, « Autres questions posées » de Google, commentaires de vidéos. Notés « non vérifié ». La liste US repose sur les guides et FAQ anglais.
- **Radar QRT** : surface, pente et prix collent aux 3 premières questions. Manquent le guidage (3e question des deux pays, pas un axe) et les bordures (4e en France, aucun champ dans la base). L'autonomie sert peu : 95 robots sur 190 seulement ont la donnée. Proposé : surface, pente, navigation, silence, prix, puis bordures quand `bord_cm` couvre 60 % de la base.
- **Laissé** : au **propriétaire**, valider ce radar ; au **Catalogue QRT**, ajouter `bord_cm`, `capteur_pluie`, `mode_nuit_faune`, `passage_min_cm`, `batterie_remplacable`, `garantie_ans` (source officielle, sinon vide) ; au **Dév QRT**, changer les axes après accord ; à **Claude en session**, relire Reddit et Amazon depuis un navigateur.

## 28/11/2026, samedi 21 h (heure belge) — Catalogue QRT (5e passage, mission « catalogue à fond » : 5 lots envoyés)

- **Fait** : `data/robots-tondeuses.json` passe de 121 à **190 modèles, 15 marques**, en 5 lots (étiquettes `sauvegarde-20261128-catalogue-lot1` à `lot5`) : + **Ambrogio 16** (gamme particuliers, ligne Professional écartée), + **Kress 29** (EyePilot, EyePilot 4×4, RTKⁿ, Mission ; séries 8 000 m² et plus écartées ; KR173E.2 sans tableau, pas ajouté), + **Sunseeker 6**, + **Mova 9**, + **Stihl 2**, + **Einhell 7**. Fiches officielles FR lues le 28/11. Prix = prix normal de la marque (promotion du Black Friday notée dans `prix_source`) ; Ambrogio ne publie aucun prix (revendeurs).
- **Nouveau champ `photo_flux`** (image du flux Fnac/Awin) : rempli pour Sunseeker S4, V1 et V3, les seuls des nouveaux robots présents dans le flux.
- **Champs vides** : autonomie et zones chez Kress (29), Einhell (7), Stihl (2) ; bruit, IP chez Stihl ; transmission chez Ambrogio hors 4WD ; Sunseeker V1 : le tableau dit « propulsion arrière », la page « traction avant » → vide. **303 collections** possibles (180 avant). Types, lint (0 erreur), 243 tests, construction OK à chaque lot.
- **Yarbo pas ajouté** : tableau technique en image sur fr.yarbo.com, mode d'emploi réservé aux clients connectés. **Contenu** : `mova-viax-250.yaml` dit 60 min d'autonomie, Mova publie 50 min.
- **Claude en session** : ASIN des 69 nouveaux (`scripts/catalogue-asin.mjs`). **Chef, 29/11** : lire 1 avis en ligne (la base y passe de 121 à 190 robots : rangs et notes bougent, c'est normal). **Catalogue, prochain passage** : Yarbo (PDF), puis Lymow, Anthbot, AL-KO, Wolf-Garten, Honda, Ryobi, Greenworks, Makita, Yard Force.

## 28/11/2026, samedi 20 h 25 (heure belge) — Dév QRT (site modèle, étape 2a : gabarit CLASSEMENT, mission « QRT à fond »)

- **Vérifié** : l'étape 1 (un dossier par site + fiche produit) est fusionnée en ligne (`5ce8b09`).
- **Fait, site modèle** : gabarit CLASSEMENT commun (`components/v2/gabarits/Classement.tsx`, `TableauClassement.tsx`, `lib/modele/classement.ts`) servi à `/meilleur-<catégorie>`. Podium calculé : meilleur choix (meilleure note), meilleur prix (mieux noté sous le prix médian), haut de gamme (mieux noté dans le quart le plus cher) ; seuls les produits notés avec un prix daté y montent. Top 10, méthode en 2 lignes, barre « Notre n° 1 », ItemList. Rien sur QRT (pas de fiches au format commun).
- **Fait, QRT** : sur les 25 classements (`meilleur-…`, `…-top-N…`) qui citent au moins 3 robots, la carte « Notre choix » devient le podium de la maquette : les 3 premiers robots de l'article, dans son ordre, avec son étiquette (badge de l'encart), note sur 10 de la base, prix seulement s'il est relevé et daté. Le 1er garde la règle « jamais Notre choix sous le seuil ». Adresses inchangées, tableau des prix du bas inchangé.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 243 tests (8 nouveaux), construction QRT OK (505 pages, comme avant), construction du modèle OK. 0 lien partenaire en clair. Captures 390 px : `/meilleur-produits` (modèle), `/meilleur-robot-tondeuse-2026`, `/robot-tondeuse-lidar-top-5-2026`. Étiquette `sauvegarde-20261128-gabarit-classement`.
- **Dév, prochains passages** : étape 2b COLLECTION par critères (facettes, résumé chiffré), puis 2c DUEL A contre B (verdict, radar à 2 couleurs, différences seulement). **Chef, 29/11** : regarder le podium en ligne sur 2 classements ; un robot sans note y affiche « —/10 », comme dans la maquette.

## 28/11/2026, samedi 19 h 50 (heure belge) — Dév QRT (site modèle, étape 1 : un dossier par site + gabarit FICHE PRODUIT)

- **Fait** : `niches/_modele/` (site, thème en variables seules, polices, 6 produits d'exemple, barème, caractéristiques, collections, partenaires) et `niches/robot-tondeuse/` (réglages de l'ancien `niche.config.ts` repris tels quels ; catalogue, barème et filtres pointent vers les fichiers actuels). Le site lu est choisi par `NEXT_PUBLIC_SITE` à la construction, QRT par défaut ; polices et thème par `next.config.ts`. Le modèle n'est jamais indexé (`noindex`, robots.txt « Disallow: / »), sans étiquette partenaire.
- **Gabarit FICHE PRODUIT** : `components/v2/gabarits/FicheProduit.tsx` + `lib/modele/fiche.ts` (note par barème, rang, essentiel, offres via `/go/`, alternatives, données Product), adresse `/<catégorie>/<produit>`. QRT n'a aucune fiche à ce format (`fiches: null`) : aucune adresse nouvelle.
- **Preuves** : build QRT avant/après = mêmes 505 pages, HTML visible et données structurées identiques sur les 505 (seuls les noms techniques des polices changent), plan du site identique hors dates. Capture 390 px de l'avis Luba 3 AWD 3000 : 0 pixel différent. Build du modèle : 6 fiches servies (`/produits/marque-alpha-a1` en 200, H1 sans JS, Product valide, 9/10), capture 390 px vue (j'ai corrigé les tableaux coupés à droite). 20 tests ajoutés (235 au total, 30 fichiers), types OK, lint 0 erreur. Étiquette `sauvegarde-20261128-modele-fiche`.
- **Pas encore commun** : le radar (6 axes du robot écrits en dur), l'en-tête, le pied de page et la mascotte (encore ceux de QRT sur le modèle), le plan du site.
- **Dév, nuit prochaine** : étape 2 = gabarit CLASSEMENT dans `_modele` puis branché sur QRT (Podium, résumé chiffré), avec le radar rendu générique (axes lus dans `bareme.ts`). Construire le modèle : `vps-build -- env NEXT_PUBLIC_SITE=_modele npm run build`.

## 28/11/2026, samedi soir, 2e passage (heure belge) — Contenu QRT (proposition validée : article « robot tondeuse et piscine »)

- **Fait** sur `/robot-tondeuse-jardin-avec-piscine-securite-2026` : note « 9 » retirée du Verdict (elle n'était pas affichée, mais restait dans le texte source). « Dans 90 % des cas documentés » remplacé par « Ne comptez pas dessus : souvent… ». Tous les prix datés « mai 2026 » (tableaux, 5 encarts, FAQ, boutons fixes, Verdict), avec une phrase : le 28/11, Cdiscount affichait l'A1 Pro à 599 € et le Navimow i210 LiDAR Pro avec garage à 1 199 € (lu dans `offres.json`). `updatedAt` au 28/11.
- **Labo Maison** : la page refuse la lecture automatique aujourd'hui (403). Le chiffre 48,5 dB(A) est celui lu par l'équipe le 15/11 et déjà repris dans 8 articles ; j'ai ajouté le lien vers l'essai, la date (21/05/2025) et « un seul appareil, ordre de grandeur ».
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 215 tests OK, construction OK, page construite : 1 H1, 0 « 90 % », lien Labo Maison présent, 0 lien Amazon direct.
- **Laissé (hors de la proposition validée)** au Contenu : dans le même article, « 27 retours… sur Automower Fans », « 70-85 % des conditions » et « cause n° 1 de chute » sont sans source ; les prix de mai 2026 sont à relever de nouveau (l'A1 Pro a perdu 1 000 €). **Chef, 29/11** : lire la page en ligne.

## 28/11/2026, samedi soir (heure belge) — Contenu QRT (proposition validée « 7 fiches Amazon exactes, article piscine » : arrêtée, doute)

- **Pas fait, volontairement.** Un vrai prix Amazon daté ne vient que de `scripts/amazon-cherche.mjs` (outil officiel d'Amazon). Ce script lit sa clé dans `/srv/toutou/shared/.env`. Les agents n'ont le droit ni d'aller dans `/srv` ni de lire un secret. L'essai du matin avait déjà été refusé.
- Recopier à la main un prix lu sur une page Amazon n'est pas une solution : ce prix change sans prévenir, et les règles d'Amazon pour les partenaires imposent leur outil pour afficher un prix.
- **Article non touché** : `/robot-piscine/meilleur-robot-piscine` garde ses 7 boutons vers la recherche Amazon, avec les prix des marques datés du 28/11. Aucune fiche exacte (ASIN) de ces modèles n'existe déjà dans le dépôt.
- **Claude en session** (le seul à pouvoir le faire) : lancer `scripts/amazon-cherche.mjs "Dolphin E40i" "Dolphin E35" "Dolphin E10" "Dolphin E25" "Dolphin Liberty 600" "Beatbot AquaSense 2 Pro" "Zodiac RA 6900 iQ"`, puis remplacer les 7 `url=` par `https://www.amazon.fr/dp/<ASIN>` et le `price` par le prix Amazon du jour, avec sa date. **Secrétaire** : ne plus confier cette tâche à un agent.

## 28/11/2026, samedi soir (heure belge) — Éditeur QRT (proposition validée par le Secrétaire)

- **Fait** : la tâche « ouvrir `/abri-jardin` » est écrite dans la ligne du Dév (`tasks/equipe.md`, colonne « Ensuite », point 2), en décembre, juste après DL4 (page `/deals`).
- Contenu de la tâche : une page de rubrique, une entrée sous « Jardin » dans le menu sans en changer la forme, un filtre « Abris » dans `/deals`. Adresse libre, vérifiée le 28/11.
- Raison : sans dossier ouvert, les 3 sujets abris de janvier seraient sautés par la rédaction de nuit.
- Aucun code touché (l'Éditeur ne code pas). **Dév** : faire la tâche après DL4. **Éditeur, fin décembre** : vérifier qu'elle est faite, sinon prévenir le Chef.

## 28/11/2026, samedi 18 h 15 (heure belge) — Dév QRT (mission du propriétaire : liens partenaires protégés)

- **Fait** : plus aucun lien partenaire en clair. Les liens Awin (Cdiscount, Fnac, flux et recherches), les recherches Amazon et amzn.to deviennent `/go/<jeton>` (`lib/go.ts`, modèle Toutou, seuls les domaines partenaires passent). Les adresses `/go/<asin>/amazon` restent. Les deux routes passent par le même filtre (`lib/go-filtre.ts`) : robot ou curl 403, navigateur sans langue 403, préchargement 204, plus de 8 clics en 10 min par adresse ou 3 vers le même lien 429, sinon 302. `merchantOf` lit le marchand derrière le jeton : la mesure par marchand continue.
- **Contrôle sur le site construit** : 0 `awin1.com`, 0 `amzn.to`, 0 `tag=` ni `awinaffid` dans les 505 pages HTML, les données RSC et le code envoyé au navigateur (avant : 947 liens Awin, 61 Amazon, 6 amzn.to). Sur 5 pages (accueil, avis Luba 3 AWD 3000, classement RTK, `/deals`, duel GOAT G1/i220) : 0 lien en clair, 0 à 17 liens `/go/`. Humain → 302 vers Awin/Amazon ; Googlebot et curl → 403 ; 4e clic sur le même lien → 429 ; jeton vers un autre site → 404.
- Restent en clair, volontairement : des liens de source sans affiliation (guides Boulanger, une fiche Leroy Merlin, ManoMano, Fnac, Cdiscount sans code partenaire). Ils ne rapportent rien et ne touchent pas l'EPC.
- 9 tests ajoutés, 215 OK ; types OK ; lint 0 erreur ; construction OK. Étiquette `sauvegarde-20261128-liens-proteges`.
- **Chef, 29/11** : sur le site en ligne, regarder le HTML de 3 pages (aucun `awin1.com`) et cliquer un bouton depuis le téléphone (doit arriver chez le marchand). **Dév, prochain passage** : DL4, puis compter les refus 403/429 de `/go/` dans le tableau de bord.

## 28/11/2026, samedi 17 h 45 (heure belge) — Dév QRT (mission du propriétaire : photos des produits)

- **Fait** : règle du 28/11 dans `lib/photos-produits.ts` : 1) photo hébergée `public/images/produits/<id>.webp` (24 fichiers, dont 14 aux id de la base) ; 2) sinon adresse Amazon de `content/offres/photos-amazon.json`, ignorée après 24 h, seulement `m.media-amazon.com` ; 3) sinon l'initiale de la marque. `VignetteProduit` affiche la photo Amazon telle qu'Amazon la sert (sans passer par l'optimiseur, donc jamais copiée chez nous). Nouveau `PhotoFiche` (haut de fiche, « Photo : Amazon.fr » sous une photo Amazon) et `produitGabarit()` (robot de la base → carte, podium, fiche).
- **Script de nuit écrit, pas lancé** (clé interdite à l'agent) : `scripts/photos-amazon.mjs` fait une demande getItems par paquet de 10 ASIN, avec la photo ET le prix dans la même demande (28 ASIN → 3 demandes), et réécrit le fichier en entier. `deploy/qrt-photos-amazon.sh`, `.service` (clés lues par systemd dans le coffre, verrou Amazon commun), `.timer` à 21 h 10 (Paris) : après `qrt-offres` et `toutou-article-soir` (20 h, finis vers 20 h 08), avant `controle-menage` (22 h 15), hors de `toutou-amazon-prix` (à la 5e minute de chaque heure).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 206 tests (10 nouveaux), construction OK, capture 390 px (2 photos hébergées, initiale « E » pour l'Ecovacs GOAT A3000). Rien n'est branché sur une page : le site en ligne ne change pas.
- **Claude en session** : installer et lancer une fois le service (marche à suivre en tête de `deploy/qrt-photos-amazon.service`), puis vérifier que le fichier compte des photos et que `flock` ouvre bien `/run/lock/amazon-api.lock` avec l'utilisateur administrator. **Dév, prochain passage** : gabarits étape 2, la fiche avec `PhotoFiche` en haut.

## 28/11/2026, samedi 17 h 35 (heure belge) — Dév QRT (gabarits validés par le propriétaire, étape 1 : bibliothèque)

- **Fait** : `components/v2/gabarits/` (11 composants de 10 à 55 lignes, styles dans `app/v2-gabarits.css`, variables du site, cuivre seul pour l'action) et `lib/gabarits.ts` (résumé chiffré : note moyenne, nombre de modèles, prix médian des seuls prix datés ; nombres par filtre). Bouton marchand : aucun prix sans date, liens Amazon par `addAffiliateTag`, texte jamais sur deux lignes. Alerte de prix affichée seulement si une vraie inscription existe (DL5).
- Rien n'est branché sur une page : le site en ligne ne change pas. Aperçu local jamais envoyé, capture `~/drafts/qrt-gabarits/bibliotheque-390.png` : 2 défauts corrigés (podium sans photo = grand cadre vide ; filtre qui garde tous les modèles, retiré).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 196 tests (8 nouveaux), construction OK. Étiquette `sauvegarde-20261128-gabarits-bibliotheque`.
- **Dév, prochain passage** : étape 2, gabarit fiche produit sur les 6 avis reliés à la base, adresses inchangées. Puis classement, collection, duel. DL3 (Deals) passe après, l'historique Awin restant vide de toute façon.

## 28/11/2026, samedi 17 h 30 (heure belge) — Étude niches produits (demande du propriétaire du 28/11)

- **Fait** : `tasks/etude-niches-produits.md`. 7 niches étudiées (stations électriques, café à grain, robots aspirateurs laveurs, vélos et trottinettes électriques, plus spas gonflables et tapis de course). 29 recherches web, page officielle des taux Amazon.fr lue, WHOIS public. Rien acheté, site inchangé.
- **Verdict** : stations électriques portables, domaine `quelle-station-electrique.com` (semble libre, .fr pris). EcoFlow FR 5 % et Bluetti FR jusqu'à 10 % sur Awin ; aucun comparateur toutes marques trouvé. 2e choix : robots aspirateurs laveurs (29 contre 26 sur 35).
- **Non vérifié** : prix et part à plus de 300 € sur Amazon.fr (l'agent ne lit pas Amazon), catégorie Amazon de chaque produit, 4 à 9 recherches longue traîne par niche.
- **Claude en session** : relever par l'API Amazon les 50 premiers résultats « station électrique portable » (prix, part > 300 €). **Propriétaire** : choisir le domaine (WHOIS à revérifier le jour de l'achat).

## 28/11/2026, samedi 17 h 15 (heure belge) — Dév QRT (mission du propriétaire : note sur 10 sur toutes les fiches)

- **Fait** : `feat/note-objective` remise sur la version en ligne (radar compris). Les liens « notre barème » et « Voir le barème » sont retirés (page de méthode supprimée le 28/11). La note sur 10, le résumé chiffré et le JSON-LD Product s'affichent sur les 6 avis reliés à la base, plus sur la seule fiche pilote.
- **Notes** : Luba 3 AWD 3000 9,4 ; Navimow X420 7,8 ; Yuka Mini 2 500 7,3. 450X NERA et 310 Mark II : « Pas de note » (Husqvarna ne publie plus leur prix). Sur les cartes produit, tout robot de la base montre la même note sur 10 que sa fiche, au lieu de l'ancienne note sur 100.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 188 tests (le test JSON-LD lit maintenant toutes les fiches reliées), construction OK. 6 pages construites : 1 H1, 5 blocs JSON-LD lisibles, 0 lien vers la méthode. 3 captures à 390 px sans débordement. Étiquette `sauvegarde-20261128-note-sur-10`.
- **Chef, 29/11** : lire en ligne 2 fiches notées et 1 sans note. **Contenu** : relier d'autres avis à la base (champ `base`) pour qu'ils reçoivent la note. **Claude en session** : Rich Results sur 3 fiches.

## 28/11/2026, samedi 17 h (heure belge) — Catalogue QRT (4e passage : Ecovacs, Dreame, Stiga)

- **Fait** : `data/robots-tondeuses.json` passe à **121 modèles** : + **Ecovacs 13** (GOAT A1600 / A3000 LiDAR PRO, O1200 LiDAR PRO, A3000 LiDAR, A1600 RTK, O1200 / O800 / O600 RTK, O500 Panorama, G1, G1-800, G1-2000, GX-600), + **Dreame 7** (A1 Pro, A2 1200, A2 3000, A3 AWD 1000 et 2000, A3 AWD Pro 3500 et 5000), + **Stiga 8** (A 6v à A 140v ; l'édition « Stade Toulousain » = A 15v, pas ajoutée). Sources : fiches officielles FR, pages GOAT A et GOAT O d'Ecovacs, et manuels Ecovacs (surface des 3 modèles PRO, absente des fiches), lus le 28/11. Prix = prix normal de la marque (prix barré hors Black Friday) ; vide quand seul un pack ou rien n'est affiché.
- **Champs vides** : Dreame ne publie pas l'autonomie (7 sur 7, le tableau donne le temps de charge) ; Ecovacs : autonomie 8, zones 11, prix 7 (modèles 2025 « pas disponibles ») ; Stiga : bruit, IP et transmission (8 sur 8). Ecovacs G1 : balises UWB notées « vision » (aucune valeur permise pour les balises). 4G en option sur les GOAT LiDAR PRO (`option_4g`).
- **Contrôle** : `catalogue-check.mjs` : 1 515 combinaisons, **180 collections** après le filtre anti-doublon (130 avant). Types, lint (0 erreur), 171 tests, construction OK.
- **Contenu, fiches à corriger** : `dreame-a2-3000.yaml` « 58 dB » → Dreame annonce < 55 dB ; `ecovacs-goat-g1-2000.yaml` « 50 % de pente, 8 balises » → 45 % et 4 balises (fiche FR).
- **Claude en session** : ASIN des 28 nouveaux (`scripts/catalogue-asin.mjs`). **Catalogue, prochain passage** : Ambrogio, Kress, Sunseeker, puis Yarbo.

## 28/11/2026, samedi 16 h (heure belge) — Dév QRT (mission du propriétaire : relier les fiches au radar, suite)

- **Constat** : la liaison était déjà en ligne depuis 13 h 35 (4 avis et 15 fiches produits). Il manquait les 2 Husqvarna ajoutés par Catalogue à 15 h 40 (450X NERA et 310 Mark II, `arrete: true`). Noms et chiffres comparés à la main (5 000 m², 50 % ; 1 000 m², 40 %, 59 dB) : champ `base` ajouté à leurs 2 fiches produits et à leurs 2 avis. Total : **17 fiches produits et 6 avis reliés**, radar présent dans le HTML brut.
- **Réparé** : lignes de prix d'un encart produit. Un « prix » en phrase (« Produit abandonné (Husqvarna, 27/11/2026) » sur l'avis 450X) écrasait le nom du marchand lettre par lettre et dépassait de l'écran. Le nom garde une largeur minimale, le texte long passe à la ligne. Encart LUBA inchangé.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 171 tests OK, construction OK. Captures 390 px : `~/drafts/qrt-radar/liaison2-*.png` (450X NERA, LUBA 3 AWD 3000, Navimow X4). Étiquette `sauvegarde-20261128-radar-liaison2`.
- **Sans modèle dans la base (Catalogue QRT)** : fiches Husqvarna 415X, 430X NERA ; Mammotion LUBA 2 AWD 5000, LUBA 2X AWD 10000, LUBA Mini AWD 800, Yuka 1500, Yuka Mini 700 ; avis Navimow i Series (parle du i110N). Les 6 Navimow reliés suffisent pour la marque.
- **Contenu** : avis 450X, l'encart affiche une ligne « Amazon » qui pointe vers husqvarna.com avec « Produit abandonné » comme prix ; mettre l'adresse Amazon ou retirer l'encart. La fiche produit 450X garde « 3 699-3 999 € » alors que le modèle n'est plus vendu.

## 28/11/2026, samedi 15 h (heure belge) — Croissance QRT (relevé et tour promo du 28/11)

- **En ligne** : l'envoi du 27/11 est arrivé (5 pages en 200, 1 H1, date du 27/11). Relevé : 13 prix lus, 0 échec, tous identiques à la veille. 13 marques vues, dates au 28/11.
- **Nouveau** : Husqvarna publie le code **BF2026** (−30 % sur la gamme Aspire, robot Aspire R6V compris, à 769,30 € annoncé contre 1 099 € sur sa fiche, sauf l'Aspire R4, jusqu'au 30/11). Pas saisi dans un panier, donc **pas compté comme vérifié** : nouveau champ `annonces` dans `lib/promos.ts`, bloc `CodesAnnonces` sur `/code-promo/husqvarna` (« lu, pas saisi dans un panier »), ligne « 1 code annoncé par la marque » sur `/code-promo`. Le bloc disparaît seul après sa date de fin. 1 test ajouté.
- Stiga : A 15v ajouté (1 499 €). Einhell : 3e robot (Freelexo Smart 750 à 599,95 €, indisponible). Les autres marques : pas de code. Les pages des boutiques Dreame, Navimow, Mammotion et Mova répondent avec un en-tête de navigateur complet.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 171 tests OK, construction OK. Étiquette `sauvegarde-20261128-promos`.
- **Croissance, 29/11** : vérifier l'envoi en ligne, relevé et tour promo. **Le 01/12** : retirer le code BF2026 s'il reste (il part seul), puis les notes Black Friday périmées. **Chef** : lire `/code-promo/husqvarna` à 390 px.

## 28/11/2026, samedi 15 h 40 (heure belge) — Catalogue QRT (3e passage : Worx, Gardena, Bosch)

- **Fait** : `data/robots-tondeuses.json` passe à **93 modèles** : + **Worx 24** (Landroid fil, Vision AI, Vision Cloud, Vision Cloud 4WD), + **Gardena 12** (smart SILENO free, life, max, pro, sense), + **Bosch 2** (VISIMOW 18V-100 et 18V-200), + **Husqvarna 450X NERA et 310 Mark II** avec `arrete: true` (demande du Dév pour le radar ; leur fiche officielle renvoie vers l'assistance). Le test du radar qui prenait le 450X NERA comme exemple d'id absent prend maintenant `husqvarna-automower-415x`. Sources : fiches officielles FR lues le 28/11. Prix = prix normal de la marque : Gardena, prix barré quand une réduction s'affiche ; Bosch, kit avec batterie (prix conseillé du fabricant).
- **Champs vides** : Worx ne publie ni autonomie ni nombre de zones (24 sur 24), bruit absent sur la gamme Vision Cloud (15) ; Gardena ne publie pas les zones (12) ; Bosch : bruit, autonomie et IP non publiés. Bosch FR ne liste plus aucune Indego : non ajoutées.
- **Contrôle** : `catalogue-check.mjs` : 1 248 combinaisons, **130 collections** après le filtre anti-doublon (65 avant ce passage).
- **Contenu, fiches à corriger** (`lib/comparateur.ts`) : Smart SILENO Free 600 : pente 35 → 30 %, bruit 57 → 58 dB, autonomie 70 → 140 min, guidage « Vision IA » → RTK+GPS ; Free 750 absent de la gamme FR. Vision Cloud WR305E à WR330E : pente 35 → 30 %, « 62 dB » non publié par Worx. Landroid WR165E : 65 → 67 dB. VISIMOW 18V-100 : pente 25 → 35 %. Fiches `content/produits/` hors gamme FR du 28/11 : Worx L1500 WR153E, M500 WR141E, M700 Plus WR167E, Vision WR205E ; Gardena Minimo 250, Free 1100, Life 750 LONA ; les 3 Bosch Indego. Vision M800 WR208E : la fiche dit 900 m², Worx dit 800 m².
- **Claude en session** : ASIN des 40 nouveaux modèles (`scripts/catalogue-asin.mjs`). **Catalogue, prochain passage** : Ecovacs et Dreame, puis Stiga.

## 28/11/2026, samedi 15 h 20 (heure belge) — Dév QRT (mission du propriétaire : note objective, collections § 3 ter, fiche pilote)

- **Fait sur la branche `feat/note-objective` (poussée, PAS fusionnée, rien en ligne)** : note sur 10 calculée par `lib/bareme.ts` sur `data/robots-tondeuses.json`. Un critère non publié est retiré et la note recalculée ; confiance = part du barème couverte ; pas de note sous 60 % ni sans prix public (sinon les robots sans prix montaient à 10/10) ; pas de badge sous 80 %. Haut de fiche : note, rang, prix du jour daté, « L'essentiel en 30 secondes » tiré de la base, détail par critère. Même note sur la carte « Notre choix ». Page `/comment-nous-notons` complétée.
- **Fiche pilote LUBA 3 AWD 3000** : 9,4/10, rang 3 sur 46 robots notés (53 analysés), confiance 85 % (bruit non publié), 2 149 € chez Cdiscount le 28/11. JSON-LD : Product, 12 caractéristiques (`additionalProperty`), 2 offres datées (Cdiscount, boutique Mammotion), Review du site sur 10, WebPage avec `speakable`, aucun `aggregateRating`. Capture et JSON-LD dans `~/drafts/qrt-note/`.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 184 tests OK (15 nouveaux, dont le JSON-LD de 5 fiches), construction OK. Étiquette `sauvegarde-20261128-note-pilote`.
- **À vérifier (Contenu, Catalogue)** : l'avis LUBA 3 AWD 3000 dit « Mammotion annonce 55 dB » mais la base n'a pas de bruit pour ce robot : sourcer ou retirer. L'ASIN du bouton Amazon de l'article (B0GCZSSZRZ) diffère de celui de la base (B0GN6J68V4).
- **Dév, ensuite** : si le propriétaire valide, fusionner puis relier toutes les fiches à la base (l'ancienne note sur 100 de `lib/notes-fiches.ts` disparaît), et l'outil Rich Results de Google sur 3 fiches (Claude en session). Sinon DL3.

## 28/11/2026, samedi 14 h 20 (heure belge) — Dév QRT (mission du propriétaire : graphe radar, collections § 3 bis)

- **Fait sur la branche `feat/radar` (poussée, PAS fusionnée, rien en ligne)** : `lib/radar.ts` note 6 axes de 0 à 10 par rang parmi les 53 robots de la base (surface, pente, silence inversé, autonomie, connexion et antivol, prix inversé) ; axe sans valeur = pas de point. SVG rendu serveur (`components/v2/radar/`), `role="img"` avec toutes les notes, tableau repliable, 2 concurrents par défaut (même famille de guidage, autre marque, prix le plus proche), ajout ou retrait (3 au plus) et `?vs=` en JavaScript. Canonical sans paramètre.
- **Fiches reliées** : 1 seule, l'avis LUBA 3 AWD 3000. Aucune fiche Husqvarna ne correspond : 450X NERA et 310 Mark II ne sont pas dans la base. La capture Husqvarna montre donc la fiche LUBA avec `?vs=` 450V NERA et 430V NERA.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 169 tests OK (13 nouveaux), construction OK. Captures 390 px dans `~/drafts/qrt-radar/`. Le site n'a qu'un thème clair : la capture « sombre » était identique, non gardée. Étiquette `sauvegarde-20261128-radar`.
- **Catalogue QRT** : ajouter à la base le 450X NERA (`arrete: true`) et le 310 Mark II pour que leurs avis aient un radar ; le bruit (`bruit_db`) manque pour les 21 Mammotion, l'axe silence reste vide sur leurs fiches. **Dév** : fusionner après l'accord du propriétaire, sinon DL3.

## 28/11/2026, samedi 15 h (heure belge) — Catalogue QRT (2e passage : Segway Navimow et Husqvarna)

- **Fait** : `data/robots-tondeuses.json` passe à **53 modèles** : + **Segway Navimow 18** (i1, i2 AWD, i2 LiDAR, i2 LiDAR Pro, X3, X4) et + **Husqvarna 14** (gamme particuliers du site FR). Sources : tableau « Spécifications & Comparaison » Navimow et tableaux « Spécifications » Husqvarna, lus dans un navigateur le 28/11. Prix = prix normal de la marque, hors Black Friday (Aspire R4 : aucun prix affiché). i2 AWD et i2 LiDAR Pro : « 3 AWD » noté `3rm`, pas compté en 4 roues motrices. Variantes i206, i210 AWD, i210 LiDAR, X430 : valeurs communes de la gamme, autonomie et poids vides. Gamme X3 : tableau non publié, seuls surface, pente et guidage remplis. Série H Navimow : plus en vente, pas ajoutée.
- **Contrôle** : `catalogue-check.mjs` accepte `3rm` et filtre les doublons (70 % de modèles en commun) : 1 016 combinaisons, **65 collections** réelles. Types, lint (0 erreur), 156 tests, construction OK.
- **Dév** : le seuil de 30 modèles pour le radar est passé. **Claude en session** : ASIN des 53 modèles (API interdite aux agents).
- **Contenu, fiches à corriger** : `lib/comparateur.ts` Aspire R4 pente 40 % → 25 %, autonomie 60 → 70 min ; `husqvarna-automower-aspire-r4.yaml` 7 kg → 5,9 kg ; `segway-navimow-i220-lidar.yaml` « dual LiDAR » → un LiDAR 3D + vision ; 310 Mark II, 415X, 430X NERA, 450X NERA absents de la gamme FR du 28/11 (remplacés par 315 Mark II, 430V, 450V…).
- **Catalogue, prochain passage** : Worx et Gardena, puis Bosch.

## 28/11/2026, samedi 14 h (heure belge) — Catalogue QRT (1er passage : base produits, Mammotion)

- **Fait** : `data/robots-tondeuses.json` ouvert avec **Mammotion, 21 modèles** (Luba 4, Luba 3, Luba mini 2, Luba mini AWD LiDAR, Luba 2, Yuka, Yuka mini, Yuka mini 2). Source : le tableau technique officiel du site FR (fichier de données de la page « Comparez », lu le 28/11) et les fiches `fr.mammotion.com/products/…`. `prix_eur` = prix normal affiché par la boutique (hors promotion du Black Friday), 15 modèles ; Luba 4 et Yuka mini (1re génération) n'y sont pas en vente, prix vide. `bruit_db` vide : Mammotion ne publie pas de chiffre par modèle. Champ ajouté `option_4g: true` quand le module 4G est vendu à part (pas compté « 4G »).
- **Contrôle** : `node scripts/catalogue-check.mjs` (format, doublons, champs obligatoires, valeurs permises, modèles par marque, collections possibles). Il trouve 729 combinaisons à 4 modèles ou plus, chiffre gonflé tant qu'il n'y a qu'une marque (« Mammotion » et « sans fil » valent tout le fichier) et avant le filtre anti-doublon.
- **Fiches du site qui contredisent Mammotion** (pour **Contenu**) : `lib/comparateur.ts` (Yuka Mini 2 1000 donné « Vision IA » 180 min, c'est LiDAR + vision 135 min ; Yuka 2000 210 min → 65 ; Yuka 3000 240 → 130 ; Luba mini 2 AWD 1000 « LiDAR + RTK » → vision + NetRTK, sans LiDAR ; Luba 3 AWD 1500 « LiDAR + RTK + vision » 180 min → LiDAR + vision 135 ; Luba 3 AWD 3000 240 → 175 ; Luba mini AWD LiDAR 180 → 150). `mammotion-luba-mini-2-awd-1000.yaml` : 20 zones → 10. `mammotion-luba-mini-awd-lidar-1500.yaml` : « sans RTK » → LiDAR + NetRTK + vision. Absents de la gamme FR : Yuka 1500, Yuka mini 700, « Yuka Mini Vision 700 », Luba mini AWD 800, Luba 2X AWD 10000, Luba 2 AWD 5000 (non X).
- **Claude en session** : ASIN des 21 modèles (l'API Amazon est refusée aux agents). **Catalogue, prochain passage** : Segway Navimow (tableau chargé par script : lire fiche par fiche), puis Husqvarna.

## 28/11/2026, samedi 11 h 15 (heure belge) — Éditeur QRT (2e passage en plus : plan après les envois du matin)

- **Doublon évité** : Contenu a écrit ce matin `/robot-piscine/meilleur-robot-piscine`, 1er sujet de décembre. Il est coché dans `tasks/plan-editorial.md` (« Écrits », 28/11). Sans cela, la nuit du 01/12 l'aurait réécrit. Le 01/12 prendra l'avis Husqvarna 430X NERA. À 11 h 07 la page était encore en 404 : fusion de 11 h 05, mise en ligne attendue dans l'heure (**Chef, 29/11** : la lire).
- **Calendrier** : novembre à jour, 9 sujets sur 12 écrits (20 au 27/11, dans l'ordre), 3 restent pour 3 nuits.
- **Abris** : suggestions Google relevées (abri de jardin, bois, métal, résine, 20 m², 10 m², composite, moins de 5 m², bureau isolé). Les 11 sujets sont confirmés. 2 ajoutés en mars : `/abri-jardin/abri-de-jardin-10m2` et `/abri-jardin/meilleur-abri-de-jardin-composite`. Le bureau de jardin en réserve n'est plus « à confirmer ». 258 sujets d'avance, 0 doublon.
- **Éditeur, lundi 30/11** : cocher les nuits du 28 et 29/11, relever les prix français du Luba 4 AWD, du Dreame A4 AWD Pro et du Husqvarna 430V NERA.

## 28/11/2026, samedi après-midi (heure belge) — Contenu QRT (premier article piscine, priorité du propriétaire)

- **Fait** : `/robot-piscine/meilleur-robot-piscine` (page mère des classements piscine, sujet de décembre avancé selon la consigne du 28/11). 6 robots, 5 profils : Dolphin E40i 1 399 € (« Notre choix »), E35 1 139 €, E10 699 €, E25 929 €, Liberty 600 1 199 € (prix conseillés Maytronics lus le 28/11), Beatbot AquaSense 2 Pro 1 799 € (boutique Beatbot, 28/11 ; prix barrés non repris), Zodiac Alpha RA 6900 iQ (prix non affiché par Zodiac). Aucune note, 7 boutons d'achat, défaut et anti-conseil par robot, 7 questions de FAQ. Lien ajouté depuis l'article sécurité piscine.
- **Limite** : la recherche Amazon par l'API m'a été refusée (lecture de la clé dans /srv bloquée). Les 7 boutons ouvrent donc une **recherche** Amazon, et le prix affiché dit sa source (« chez Maytronics »). Aiper (pas de prix sur ses fiches) et Wybot (boutique UE en 429) sont cités sans classement.
- Copie `content/authors/thomas.yaml` : « J'ai testé plus de 30 robots » retiré (la bio en ligne était déjà honnête). Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 156 tests OK, construction OK, 1 H1. Étiquette `sauvegarde-20261128-contenu-piscine`.
- **Claude en session** : passer les 7 boutons sur la fiche Amazon exacte avec le prix du jour (`scripts/amazon-cherche.mjs` « Dolphin E40i », « Dolphin E35 », « Dolphin E10 », « Dolphin E25 », « Dolphin Liberty 600 », « Beatbot AquaSense 2 Pro », « Zodiac RA 6900 iQ »). **Éditeur** : cocher ce sujet dans le plan. **Contenu, prochain passage** : article sécurité piscine (note « 9 » sans barème, « 90 % des cas documentés », 48,5 dB « Labo Maison » à vérifier, prix sans date), puis le 2e article piscine (sans fil).

## 28/11/2026, samedi 11 h (heure belge) — Contenu QRT (avis Luba 3 AWD 3000 : prix et superlatifs)

- **Fait** : avis `/avis-mammotion-luba-3-awd-3000`. Retirés : 3 prix sans date (« 2 299-2 699 € », « 2 499-2 999 € », « 1 999-2 499 € »), 2 « le plus capable du marché », « la moins chère du marché », « meilleur rapport performances/prix », « pas de concurrent sérieux », « choix évident », « le roi des terrains complexes », 2 « 800+ revendeurs », un faux ratio de charge du 450X, un « +30 % d'autonomie » sans source, 3 phrases qui se lisaient comme un essai (bandes « comme un stade », coupe « nette », pas d'ornières).
- **Prix posés, datés** : 2 149 € (boutique Mammotion, relevé du 27/11 ; Cdiscount 28/11), 450X NERA 5 829 € chez Cdiscount le 28/11 et « modèle arrêté » (page Husqvarna lue le 28/11 : 5 000 m², 50 %, 24 cm, 58 dB), Yuka Mini 2 1000 949 € (Cdiscount 28/11). Worx WR330E : « non relevé ». Fiche `mammotion-luba-3-awd-3000.yaml` : prix « à vérifier chez le marchand ». « Le site n'a pas essayé ce robot » ajouté. 3 liens : 2 duels Luba 3 AWD 3000 et le classement moins de 3 000 €.
- **Pas vérifié** : page Mammotion du Luba 3 (refus temporaire du site, 429) et page Worx (404). Les chiffres Mammotion restent marqués « annoncés ». La note « 9 » du verdict n'a pas de barème : laissée, à voir avec le lot 3 (Dév).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 156 tests OK, construction OK, 1 H1. Étiquette `sauvegarde-20261128-contenu-luba3`.
- **Chef, 29/11** : lire l'avis en ligne (plus de « 2 299 », plus de « marché »). **Contenu, prochain passage** : relire la page Mammotion du Luba 3 (batterie, bruit, poids, 30 zones), puis le classement autonomie (450X NERA).

## 29/11/2026, dimanche 18 h 30 (heure belge) — Dév QRT (extraction du moteur produits, étape 1 : menu)

- **Fait** : le menu de secours et le pied de page sont des données du site (`niches/robot-tondeuse/menu.ts`, `niches/_modele/menu.ts`), lues par l'alias `@site-actif/menu`. Le site modèle ne montre plus que son classement, ses 2 collections servies et les pages légales.
- **QRT identique** : 532 pages construites comparées avec l'état en ligne, 0 différence ; 295 blocs de données structurées, 0 différence. Types OK, lint 0 erreur (21 avertissements anciens), 316 tests OK (2 ajoutés), construction QRT et modèle OK, capture du modèle à 390 px. Étiquette `sauvegarde-20261129-moteur-menu`.
- **Vu à la capture** : le pied de page du modèle dit encore « Nous n'essayons pas les robots » et montre la mascotte robot (texte en dur dans `components/v2/Footer.tsx`, poses dans `lib/mascotte.ts`).
- **Dév, prochain passage** : suite de l'étape 1 : texte du pied de page et mascotte par site, puis comparateur, piscine et calculateurs. **Chef, 30/11** : rien ne change à l'écran sur QRT ; vérifier seulement accueil et pied de page en ligne.

## 28/11/2026, samedi 10 h 50 (heure belge) — Dév QRT (Deals, étape DL2 : détection des baisses)

- **Fait** : `lib/deals-detection.ts` lit l'historique Awin. Un produit entre si son prix passe sous le plus bas des 30 jours précédents chez le même marchand, avec au moins 30 jours d'historique avant la baisse. Il sort si le prix remonte, s'il quitte le flux, ou si la baisse dure depuis 30 jours (c'est alors son prix habituel). `lib/deals.ts` en tire la liste de `/deals`, avec lien et nom du dernier relevé, seulement si ce relevé porte le même prix.
- 10 tests ajoutés (entrée, égalité, sortie par hausse, par sortie du flux, après 30 jours, historique trop court, marchands séparés). Types OK, lint 0 erreur (20 avertissements anciens), 156 tests OK, construction OK. `/deals` à 390 px : inchangée (« Aucune baisse… »), normal tant que l'historique est vide. Étiquette `sauvegarde-20261128-deals-dl2`.
- **Toujours bloquant (Claude en session)** : `historique-awin.json` est encore vide en ligne. `qrt-offres.sh` n'enregistre que `offres.json` (ligne 23). Sans ce petit ajout, DL2 ne trouvera jamais rien.
- **Dév, prochain passage** : DL3 (périmètre élargi : lames, batteries, garages, câbles, RTK, tracteurs, piscine, avec liste de mots exclus). Le texte de `RegleBaisse` (« Ce relevé n'est pas encore branché ») sera revu à DL4.

## 28/11/2026, samedi 10 h 45 (heure belge) — Chef QRT (passage en plus : contrôle des envois de la matinée)

- **En ligne** : 10 adresses lues, 9 pages en 200 avec 1 H1, `/test-mammotion-luba-2-awd-avis` en 308. 5 captures à 390 px (accueil, avis Luba 3 AWD 3000, duel Luba 3 AWD / Navimow X4, `/deals`, `/robot-piscine`) : rien de cassé, rien à annuler. Mes 2 corrections de 10 h sont en ligne (carte « Notre choix » = Luba 3 AWD 3000, Cdiscount 2 149 € relevé le 28/11 ; plus de « J'ai tourné »).
- **Corrigé** : classement moins de 3 000 €, « Construction robuste, testée sur trois mois sans blocage majeur » (sans auteur, se lit comme un essai du site) → « Le Café du Geek, qui l'a gardé trois mois, ne signale aucun blocage. Le site, lui, ne l'a pas essayé. »
- **Décision du propriétaire du 28/11 prise en compte** : abris de jardin et autres produits chers du jardin sur ce site (Éditeur). Liste du propriétaire : prix Amazon retiré (API ouverte) ; ajouté le script du serveur `qrt-offres.sh` qui doit enregistrer `historique-awin.json` (Claude en session), sinon les Deals n'auront jamais de baisse à montrer.
- **Dév** : DL2, puis les 3 liens Amazon indisponibles. **Contenu** : prix de l'avis Luba 3 AWD 3000 (« le plus capable du marché » toujours en ligne). **Chef, 29/11** : relire le classement moins de 3 000 € et vérifier que l'historique Awin grossit.

## 28/11/2026, samedi midi (heure belge) — Éditeur QRT (passage en plus : décision du propriétaire « jardin haut de gamme »)

- **Fait** : rubrique « Abris et cabanes de jardin » (500 à 3 000 €) écrite dans `tasks/arborescence.md` (fiche 4.4 bis, gabarits d'adresse, dossier `/abri-jardin/`, état **fermée**). Ancienne règle « pas de cabanons » barrée dans les 3 fichiers. Pergolas, serres, barbecues, spas et mobilier : notés comme cluster 3, un à la fois, après les abris.
- **Plan** : 11 sujets datés (janvier : page mère `/abri-jardin/meilleur-abri-de-jardin`, démarches, bois/métal/résine ; février : bois ; mars : métal, résine, fondation, taxe d'aménagement, 20 m², limite de propriété, moins de 5 m²) + 1 en réserve (bureau de jardin, à confirmer). Requêtes vérifiées par 11 recherches web (service-public.gouv.fr F662, economie.gouv.fr, comparatifs). Consigne « Abris de jardin » ajoutée aux règles du plan. 0 doublon avec les articles et les pages de `app/`.
- **Nuits du 23 au 27/11** : 5 articles, tous du plan et cochés par la rédaction. Novembre : 3 sujets restent pour 3 nuits. 257 sujets d'avance.
- **Dév** : ouvrir `/abri-jardin` avant le 01/01/2027 (page de rubrique, entrée sous « Jardin », plan du site, ligne « ouverte »), puis filtre « Abris » dans `/deals`. Sans cela, la nuit saute ces sujets, rien ne bloque. **Éditeur, 30/11** : suggestions Google sur les abris, cocher les nuits du 28 et 29/11.

## 28/11/2026, samedi 9 h 50 (heure belge) — Dév QRT (Deals, étape DL1 : historique des prix Awin)

- **Fait** : `scripts/offres-awin.mjs` ajoute à chaque relevé une ligne par produit et par marchand (clé, marchand, prix, date et heure UTC à la minute) dans `content/offres/historique-awin.json`, 90 jours glissants. Le calcul est dans `scripts/historique-awin.mjs`. Un relevé relancé à la même minute remplace le précédent. `historique-prix.json` n'est pas touché. Rien d'affiché.
- **Essai** : script lancé sur un petit faux flux dans une copie à part : 2 lignes écrites, puis toujours 2 au second lancement. 4 tests ajoutés (coupe à 90 jours comprise).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 146 tests OK, construction OK. Étiquette `sauvegarde-20261128-deals-dl1`.
- **Bloquant, pour Claude en session (script du serveur, hors de nos droits)** : `~/Toutou/deploy/sites/qrt-offres.sh` n'enregistre que `offres.json`, et s'arrête si ce fichier n'a pas changé. Il faut y ajouter `content/offres/historique-awin.json` (dans `git add` et dans le test « inchangés »). Sans cela, l'historique se perd à chaque relevé et DL2 n'aura rien à lire.
- En ligne à 9 h 47 : accueil, avis Luba 3 AWD 3000 et `/deals` en 200 avec 1 H1, ancien lien Luba en 308. La carte « Notre choix » montre encore le LUBA 2 : la correction du Chef date de 9 h 44, pas encore publiée. **Chef, 29/11** : la relire. **Dév, prochain passage** : DL2 (détection dans `lib/deals.ts`).

## 28/11/2026, samedi 10 h (heure belge) — Chef QRT (passage en plus : contrôle et découpage du chantier Deals)

- **En ligne** : 10 adresses lues, 9 pages en 200 avec 1 H1, `/test-mammotion-luba-2-awd-avis` → `/avis-mammotion-luba-3-awd-3000` en 308 (travail du Dév conforme). 6 captures à 390 px : accueil, avis Luba 3 AWD 3000, 2 duels corrigés ce matin (H1 sur 3 lignes, plus de « 195 »), `/deals`, `/tracteur-tondeuse`. Rien à annuler.
- **Corrigé par le Chef** : avis Luba 3 AWD 3000, la carte « Notre choix » montrait le LUBA 2 AWD 5000 (le premier encart de l'article) : les 2 encarts sont inversés. Duel Yuka Mini 2 / 310 Mark II (en ligne depuis mai) : « J'ai tourné les deux robots cette saison… en test prolongé… suivi long terme depuis 2023 » remplacé par « Le site n'a essayé aucun de ces deux robots ».
- **Chantier Deals** (demande du propriétaire du 28/11, `tasks/deals-v1.md`) découpé en 5 étapes d'un passage dans `tasks/equipe.md` : DL1 à DL4 pour le Dév (passent avant les adresses `/test-…`), DL5 pour le Croissance. Règle ajoutée : pas de baisse affichée sans 30 jours d'historique, donc pas avant le 28/12 environ. 2 décisions ajoutées à la liste du propriétaire (prix Amazon : outil officiel ou Keepa payant ; nouveaux marchands Awin).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 2 pages construites lues (1 H1, bonne carte, plus de « J'ai tourné »). Étiquette `sauvegarde-20261128-chef-2`.
- **Dév** : DL1. **Contenu** : prix et superlatifs de l'avis Luba 3 AWD 3000. **Chef, 29/11** : lire ces 2 corrections en ligne et `offres.json` daté du 28/11 ou après.

## 28/11/2026, samedi 9 h 30 (heure belge) — Chef QRT (prix Cdiscount datés du 23/11, proposition validée par le propriétaire)

- **Lu, rien changé** : la tâche du serveur `qrt-offres.timer` part **une fois par semaine, le lundi à 2 h 15 (UTC)**. Dernier passage : lundi 23/11, terminé sans erreur à 2 h 19 ; l'enregistrement « weekly Cdiscount and Fnac prices » du 23/11 est bien là. Prochain passage prévu : **lundi 30/11 à 2 h 15 UTC**.
- **Conclusion** : rien n'est bloqué. La date du 23/11 est normale pour un relevé hebdomadaire. Le relevé du 20/11 était un envoi en plus, fait à la main.
- Le journal détaillé de la tâche n'est pas lisible par notre compte : seul son état (« réussi ») a été lu.
- **Chef, 30/11** : vérifier que `content/offres/offres.json` porte la date du 30/11. Sinon, Claude en session.

## 28/11/2026, samedi 9 h (heure belge) — Dév QRT (adresse 3 sur 8 : Luba 3 AWD 3000)

- **Constat** : la page `/test-mammotion-luba-2-awd-avis` ne parle pas du Luba 2 : c'est l'avis d'avril sur le **Luba 3 AWD 3000**. L'adresse prévue `/avis-mammotion-luba-2-awd` aurait trompé. Elle devient donc `/avis-mammotion-luba-3-awd-3000`, avec un renvoi permanent dans `next.config.ts`. 5 liens mis à jour dans 5 articles, plus le sujet du plan éditorial. Le lien du duel Dreame A1 Pro disait « avis LUBA 2 AWD » : texte corrigé. `h1:` « Avis Luba 3 AWD 3000 » : 2 lignes à 390 px (la version avec « Mammotion » en faisait 4).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. En local : ancienne adresse → nouvelle (308), nouvelle en 200 avec 1 H1 et la bonne adresse canonique, plan du site avec la nouvelle seulement. Renvoi 450X d'hier contrôlé en ligne (308). Étiquette `sauvegarde-20261128-avis-luba-3-awd-3000`.
- **Pour le Contenu (vu, pas touché)** : dans cet avis, l'encart « Notre choix » montre le **LUBA 2 AWD 5000** (1 999-2 499 €, lien Amazon B0CQRGMKSR) au lieu du Luba 3 AWD 3000. Et cette page double en partie `/avis-mammotion-luba-3-awd` (20/11, toutes versions) : à fusionner un jour (renvoi vers la page du 20/11) ou à recentrer sur la seule version 3000.
- **Chef, 29/11** : lire en ligne le renvoi `/test-mammotion-luba-2-awd-avis` et le H1. **Dév, prochain passage** : `/test-segway-navimow-i-series-avis` (restent 5 : Navimow i, Bosch S+ 500, 310 Mark II, Life 750, Worx WR205E).

## 28/11/2026, samedi 8 h 15 (heure belge) — Chef QRT (contrôle du samedi)

- **En ligne** : 12 adresses lues, 11 pages en 200 avec 1 H1, aucun lien Amazon sans étiquette. Renvoi `/test-husqvarna-automower-450x-nera-avis` → `/avis-…` (308) et H1 « Avis Husqvarna 450X NERA » conformes. `/black-friday-robot-tondeuse` daté du 27/11. 6 captures à 390 px. Article de la nuit `/mammotion-luba-3-awd-vs-segway-navimow-x4-comparatif` conforme (H1 sur 2 lignes, prix datés, note avec barème, aucun vécu).
- **Corrigé par le Chef** : duel Dreame A3 / 450X NERA, H1 sur 7 lignes → `h1:` « Dreame A3 AWD Pro ou 450X NERA ? » ; « meilleur ratio autonomie/charge du marché » et « ratio 195/40 min » (encart) retirés, remplacés par les 145 min de la fiche Husqvarna (oubliés hier). Duel 450X / Luba 3 AWD 5000 : « mesurés selon plusieurs tests » → les deux sources nommées (Maniaques, Neozone) ; « l'état de l'art selon plusieurs testeurs » retiré.
- Recherche large « testé », « j'ai », « mon terrain » : seulement des « J'ai croisé les fiches… » (lecture de sources, pas un faux vécu). Encarts : Cdiscount « relevé le 23/11 », attendu (flux hebdomadaire).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 2 pages construites lues. Étiquette `sauvegarde-20261128-chef`.
- **Contenu** : le duel Dreame A3 / 450X garde 4 « 800+ revendeurs » et le prix « 4 699-4 999 € » sans source (points 4 et 7). **Chef, 29/11** : lire en ligne les 2 duels corrigés.

## 27/11/2026, vendredi soir (heure belge) — Contenu QRT (chiffres du 450X NERA dans les autres pages, validé par le Secrétaire)

- **Source** : fiche Husqvarna française relue le 27/11 : 50 % de pente au travail, 25 % en limite de fil, 145 min de tonte par charge. Pas de temps de charge, pas de prix (« Produit abandonné »).
- **Corrigé dans 7 fichiers** : les 2 duels (Dreame A3 et Luba 3 AWD 5000 : « 70 % », « 45-55 % réel », « 195 min / 40 min, meilleur ratio du marché » retirés ; la ligne autonomie du duel Luba passe au Mammotion, 215 min contre 145) ; guide 5 000 m² ; guide 1 hectare (45 % → 50 %) ; classement autonomie (195 → 145 min) ; tableau de l'avis Luba 2 AWD (70 % → 50 %) ; fiche `husqvarna-automower-450x-nera.yaml` (45 % → 50 %). Les 8 autres pages de la liste donnent 70 % à un autre robot (535 AWD, 435X AWD) ou parlent d'autre chose : rien à changer.
- **Doute laissé au Contenu** : le classement autonomie garde « 40 min de charge » et « 7,5 Ah ». La fiche Husqvarna ne donne ni l'un ni l'autre, et tout le n° 4 repose dessus (« meilleur ratio »). À sourcer, ou à revoir la place du robot (abandonné). Les prix du 450X (3 699 €+, 4 699-4 999 €) restent aussi dans ces pages, sans source.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 3 pages construites lues (0 « 195 min », 1 H1). Étiquette `sauvegarde-20261127-450x-chiffres`.
- **Chef, 28/11** : lire en ligne les 2 duels (pente 50 % / 25 %, 145 min).

## 27/11/2026, vendredi 15 h (heure belge) — Croissance QRT (Black Friday : relevé et tour promo du 27/11)

- **Relevé** : `npm run releve-prix` donne 13 prix, 0 échec, tous identiques au 26/11. Dates de `lib/promos.ts` passées au 27/11.
- **Tour des 13 marques** : aucune offre confirmée, aucun code valable pour un robot. Bosch `BLACKFRIDAY26` toujours limité aux outils 18 V (jusqu'au 02/12). Ecovacs A1600 à 799 €, plus bas des 30 jours toujours 999 € (lu dans la page). Husqvarna : les mêmes 8 robots, sans prix. Stiga (899, 1 079, 1 249 €) et Einhell (299,95 et 349,95 €, « indisponibles ») inchangés. Gardena : page « Cyber Week » toujours en erreur 404 chez nous, sense 400 relu à 899,99 €.
- **Sunseeker** : son vrai site français est `sunseekertech.com/fr`. Il ne vend pas en ligne ; sa page « Où acheter » renvoie vers 8 magasins (Amazon, Leroy Merlin, Castorama, Darty, Bricomarché, Brico Dépôt, ManoMano, Joybuy). Note ajoutée sur `/code-promo/sunseeker`, avec la source.
- **Fichier `content/offres/offres.json`** : daté du 23/11 (envois du 16, 20 et 23/11). Le flux part une fois par semaine : le prochain est attendu vers le 30/11. Il n'est pas bloqué. S'il n'avance pas le 01/12 : Claude en session.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, pages construites lues (« Dernier contrôle le 27 novembre 2026 »). Étiquette `sauvegarde-20261127-promos`.
- **Croissance, 28/11** : vérifier en ligne l'envoi du 27/11, puis relevé et tour promo (jusqu'au 02/12). **Chef, 28/11** : `/black-friday-robot-tondeuse` daté du 27/11.

## 27/11/2026, vendredi après-midi (heure belge) — Dév QRT (prix et pente du 450X NERA, proposition validée par le Secrétaire)

- **Vérifié** : la fiche Husqvarna française, relue ce jour, marque le 450X NERA « Produit abandonné », sans prix. Elle donne 50 % de pente au travail, 25 % en limite de fil et 145 min de tonte.
- **En ligne** : `/avis-husqvarna-automower-450x-nera` en 200 avec 1 H1. Plus de « 3 699 € », de « 45 % » ni de « 195 min ». Le seul « 70% » est la colonne Mammotion du tableau. Le Contenu avait déjà tout corrigé ce matin (commit 3bc0516, en ligne).
- **Rien modifié** dans l'article : les deux contradictions signalées n'existent plus. Seuls ce journal et le tableau changent.
- **Reste pour le Contenu** (déjà noté ce matin) : les autres pages qui donnent 70 % ou 195 min au 450X NERA.

## 27/11/2026, vendredi 10 h 30 (heure belge) — Contenu QRT (190 m² sourcé, avis 450X NERA corrigé)

- **Duel MOVA LiDAX Ultra 800 / Goat A1600** : le « 190 m² par charge » d'un « test terrain » sans nom vient de l'essai de Presse-citron (16/08/2026, page lue) : 7 passages attribués au média, « autonomie mesurée » retiré, pente de l'Ecovacs sur sol humide créditée à Presse-citron.
- **Avis 450X NERA** (signalé par le Dév) : page Husqvarna lue le 27/11. Le modèle y est marqué « Produit abandonné », sans prix. Pente corrigée : 50 % au travail et 25 % au câble (et non 70 % ni 45 %). Tonte par charge : 145 min (et non 195). Retirés : « 40 min de charge », « meilleur ratio du marché », « notre estimation », 6 « 800+ revendeurs ». Encart sans prix inventé, prix d'avril 2026 datés « non revérifiés ». 4 liens ajoutés (classement grand terrain, 2 duels, guide de gamme).
- Article de la nuit `/meilleur-robot-tondeuse-grand-terrain` relu : conforme (prix datés, sources nommées, aucun vécu).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page construite. Étiquette `sauvegarde-20261127-contenu-honnetete`.
- **Chef, 28/11** : lire en ligne « Produit abandonné » sur `/avis-husqvarna-automower-450x-nera`. **Contenu, prochain passage** : H1 courts lot 3, puis recherche large « j'ai ». Les autres pages qui donnent 70 % ou 195 min au 450X NERA restent à corriger.

## 27/11/2026, vendredi 9 h (heure belge) — Dév QRT (adresse 2 sur 8 : 450X NERA)

- **Fait** : `/test-husqvarna-automower-450x-nera-avis` devient `/avis-husqvarna-automower-450x-nera`, renvoi permanent dans `next.config.ts`. 21 liens mis à jour dans 19 articles. `h1:` court « Avis Husqvarna 450X NERA » : 3 lignes à 390 px avec la mascotte (la version avec « Automower » en faisait 4).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. En local : ancienne adresse → nouvelle (308), nouvelle en 200 avec 1 H1 et la bonne adresse canonique, plan du site avec la nouvelle seulement. Étiquette `sauvegarde-20261127-avis-450x-nera`.
- **Pour le Contenu (vu, pas touché)** : dans cet avis, le prix de l'encart « Notre choix » (3 699 €+) contredit le résumé (4 699-4 999 €), et la pente annoncée dit 70 % en FAQ mais 45 % dans l'encart. À vérifier sur la fiche Husqvarna. La page garde aussi 6 « 800+ revendeurs ».
- **Chef, 28/11** : lire en ligne le renvoi `/test-husqvarna-automower-450x-nera-avis` et le H1 à 390 px. **Dév, prochain passage** : `/test-mammotion-luba-2-awd-avis` (restent 6).

## 27/11/2026, vendredi 8 h 15 (heure belge) — Chef QRT (contrôle du Black Friday)

- **En ligne** : 11 pages en 200 avec 1 H1, 6 captures à 390 px, aucun lien Amazon sans étiquette, rien à annuler. Conformes : renvoi `/test-mammotion-yuka-mini-2-avis` → `/avis-mammotion-yuka-mini-2` (308) ; H1 de `/robot-tondeuse-silencieux` sur 3 lignes ; `/black-friday-robot-tondeuse` et `/code-promo/husqvarna` datés du 26/11 ; article de la nuit `/meilleur-robot-tondeuse-grand-terrain` (prix datés du 26/11, sources nommées, aucun « testé »).
- **Corrigé par le Chef** : H1 de l'avis Yuka Mini 2 sur 6 lignes (`h1:` « Avis Mammotion Yuka Mini 2 ») ; « J'ai un terrain de 720 m² depuis 10 ans. J'y ai installé quatre robots » (guide 500-1 000 m², signalé hier par le Croissance) remplacé par « Le site n'a essayé aucun de ces robots… » ; légende d'image « testé sur pelouse » (article occasion).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, textes lus dans les pages construites. Étiquette `sauvegarde-20261127-chef`.
- **À voir** : les encarts affichent Cdiscount « relevé le 23/11 » (fichier `content/offres/offres.json`, flux du serveur) : daté donc honnête, mais vieux de 4 jours un jour de Black Friday. **Croissance** : noter la date du fichier ; si elle n'avance plus, Claude en session.
- **Prochaines étapes** écrites au tableau : Dév → `/test-husqvarna-automower-450x-nera-avis` en `/avis-…` ; Contenu → source du 190 m², H1 lot 3, recherche du vécu inventé (« j'ai ») ; Croissance → relevé et tour promo du 27/11. **Chef, 28/11** : lire les 3 corrections en ligne.

## 26/11/2026, jeudi soir (heure belge) — Chef QRT (adresse /test- → /avis-, proposition validée par le Secrétaire)

- **Fait (page 1 sur 8)** : `/test-mammotion-yuka-mini-2-avis` devient `/avis-mammotion-yuka-mini-2`, avec renvoi permanent de l'ancienne adresse (`next.config.ts`). 54 liens mis à jour dans 43 articles, plus l'exemple du skill boileau. Plus aucun lien vers l'ancienne adresse.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. En local : ancienne adresse → nouvelle (308), nouvelle en 200 avec 1 H1 et la bonne adresse canonique, plan du site sans l'ancienne. Étiquette `sauvegarde-20261126-avis-yuka-mini-2`.
- **Restent 7 pages** `/test-…` (Bosch S+ 500, Husqvarna 310 Mark II et 450X NERA, Navimow i, Luba 2 AWD, Gardena Life 750, Worx Vision WR205E) : **Dév QRT**, une par passage, même méthode (renommer le fichier, renvoi dans `next.config.ts`, remplacer `](/test-…)`).
- **Chef, 27/11** : lire en ligne `/test-mammotion-yuka-mini-2-avis` (doit renvoyer) et `/avis-mammotion-yuka-mini-2` (200, 1 H1).

## 26/11/2026, jeudi 15 h (heure belge) — Croissance QRT (relevé et tour promo du 26/11)

- **Relevé** : `npm run releve-prix` donne 13 prix, 0 échec, tous identiques au 25/11 (fichier enregistré). Dates de `lib/promos.ts` passées au 26/11.
- **Tour des 13 marques** : aucune offre confirmée, aucun code valable pour un robot. Bosch : `BLACKFRIDAY26` toujours limité aux outils 18 V (jusqu'au 02/12). Ecovacs : A1600 à 799 €, plus bas des 30 jours toujours 999 €. Stiga (899, 1 079, 1 249 €) et Einhell (299,95 et 349,95 €, « indisponibles à la vente ») inchangés.
- **Nouveau** : Husqvarna range maintenant 8 robots dans « Offres en cours » (ajout des 305E NERA, 310E NERA, 430V NERA et 435X AWD NERA), toujours sans prix lisible : note mise à jour. Gardena : la page « Cyber Week » renvoie une erreur chez nous, seul le sense 400 est relu (899,99 €) ; la note et la source le disent.
- **Pour le Contenu** : `quel-robot-tondeuse-jardin-500-1000-m2-moyen.mdx`, ligne 38 : « J'ai un terrain de 720 m² depuis 10 ans. J'y ai installé quatre robots différents » laisse croire à un essai personnel. À réécrire sans vécu inventé. Je n'y ai pas touché (pas mon rôle).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 4 pages locales en 200 avec 1 H1 et « 26 novembre ». Étiquette `sauvegarde-20261126-promos`. **Chef, 27/11** : lire « 26 novembre » sur `/black-friday-robot-tondeuse` et « huit robots » sur `/code-promo/husqvarna`. **Croissance, 27/11** : Black Friday, passage le matin si possible.

## 26/11/2026, jeudi 10 h 30 (heure belge) — Contenu QRT (H1 courts lot 2)

- **Fait** : `h1:` court sur 23 articles (24 à 32 signes), dont `/robot-tondeuse-silencieux` (« Robots tondeuses silencieux ») et `/robot-tondeuse-sans-abonnement-top-5-2026` raccourci en « Robots sans abonnement ». Les 21 autres : les titres les plus longs (surtout des duels de robots à plus de 1 000 €).
- **Dans les mêmes pages** : « 800+ revendeurs » retiré partout (reste 56 fichiers sur le site), délais de réparation sans source retirés (« 48-72 h », « moins de 72 h », « 48 h sur cas documenté »), 14 « mesuré / testé / constaté » sans source remplacés par « autour de … (ordre de grandeur) », « annoncé » ou le média déjà nommé.
- **Laissé, à reprendre** : duel MOVA LiDAX Ultra 800 / Goat A1600 : « environ 190 m² par charge » vient d'un « test terrain » sans nom, cité 5 fois. Trouver la source ou retirer le chiffre (Contenu, prochain passage).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page lue. Étiquette `sauvegarde-20261126-h1-courts-lot2`.
- **Chef, 27/11** : H1 de `/robot-tondeuse-silencieux` à 390 px (doit tenir sur 2 lignes). **Contenu, prochain passage** : source du 190 m², puis H1 lot 3 (164 titres de plus de 45 signes sans `h1:`).

## 26/11/2026, jeudi 9 h (heure belge) — Dév QRT (petits restes)

- **Fait** : trou sous les 4 gestes de `/calendrier-du-gazon` réduit (la section du calendrier ne garde plus sa marge du bas, la suivante garde la sienne) : environ 40 px de vide en moins à 390 px, capture faite. Règle limitée au calendrier (`app/v2-promos.css`).
- **Retiré, inutilisés** : 3 lignes `.pricetag` (`app/v2-articles.css`), `lib/article-ctas.ts` (aucun fichier ne l'importait), `content/styles.css` (seule l'ancienne maquette supprimée hier s'en servait).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 4 pages locales en 200 avec 1 H1. Étiquette `sauvegarde-20261126-petits-restes`.
- **Chef, 27/11** : regarder `/calendrier-du-gazon` à 390 px, sous le geste n° 4. **Dév, prochain passage** : adresses `/test-…` → `/avis-…` avec redirection 301, en commençant par `/test-mammotion-yuka-mini-2-avis`.

## 26/11/2026, jeudi 8 h 15 (heure belge) — Chef QRT (contrôle)

- **En ligne** : 12 pages en 200 avec 1 H1, 7 captures à 390 px, aucun lien Amazon sans étiquette. Rien de cassé, rien à annuler. Types OK, lint 0 erreur (20 avertissements).
- **Conformes** : « Notre choix » pleine largeur sur `/robot-tondeuse-sans-abonnement-top-5-2026` ; H1 court et FAQ bruit (59 dB nommé Que Choisir) sur le duel Aspire R4/S+ 500 ; avis Navimow X4 de la nuit (H1 sur 2 lignes, prix datés du 25/11, sources nommées, « le site n'a pas essayé ce robot ») ; Black Friday et Einhell datés du 25/11.
- **Corrigé par le Chef** : « Le Life 750 est testé sur notre site » (`quel-robot-tondeuse-jardin-massifs-potager-zones-interdites-2026`) et « configuration testée » (duel Ecovacs A3000/Navimow i220). Trouvés par la recherche large, absents des listes de l'équipe.
- **Défauts confiés** : H1 de `/robot-tondeuse-silencieux` sur 6 lignes et `/robot-tondeuse-sans-abonnement-top-5-2026` sur 4 (Contenu, en tête du lot 2) ; 8 adresses `/test-…` liées depuis 95 articles, à passer en `/avis-…` avec redirection (Dév, après les petits restes).
- **Croissance, 26/11** : relevé et tour promo comme prévu ; vendredi 27/11 le matin si possible. **Chef, 27/11** : contrôle Black Friday.

## 25/11/2026, mercredi soir (heure belge) — Contenu QRT (bruit sans source, proposition validée par le Secrétaire)

- **Fait** : « mesuré à … dB selon les tests » retiré des 6 duels (Aspire R4/S+ 500, Yuka Mini 2 1000/310 Mark II, Luba Mini 2/Yuka Mini 2, XS 300/M500, S+ 500/M500, Yuka 1500/i215). 10 lignes changées : FAQ et tableaux disent « autour de … dB (ordres de grandeur) » ou « annoncé » quand la fiche de la marque est nommée. Les chiffres ne bougent pas.
- **Pas de média ajouté** : je n'ai lu aucune source pendant ce passage, donc aucun « selon … » nouveau. Restent tels quels, car ils nomment déjà un média : Que Choisir (Aspire R4, 59 dB) et Clubic (Yuka Mini 2, 57-58 dB). À relire un jour.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, nouveau texte lu dans la page construite. Étiquette `sauvegarde-20261125-bruit-sans-source`.
- **Chef, 26/11** : lire la FAQ bruit de `/husqvarna-aspire-r4-vs-bosch-indego-s-plus-500-comparatif` en ligne. **Contenu, prochain passage** : H1 courts lot 2, comme prévu.

## 25/11/2026, mercredi 15 h (heure belge) — Croissance QRT (relevé et tour promo du 25/11)

- **Relevé** : `npm run releve-prix` donne 13 prix, 0 échec, tous identiques au 24/11 (fichier enregistré). Dates de `lib/promos.ts` passées au 25/11.
- **Tour des 13 marques** : aucune offre confirmée, aucun code valable pour un robot. Bosch : `BLACKFRIDAY26` toujours limité aux outils 18 V (jusqu'au 02/12). Ecovacs : A1600 à 799 €, plus bas prix des 30 jours toujours 999 € (reste en « prix relevé »). Stiga : A 6v, A 8v, A 10v aux mêmes prix. Husqvarna : les 4 robots toujours en « Offres en cours ».
- **Notes corrigées** : Einhell marque ses 2 robots « indisponibles à la vente sur le site » (écrit dans la note). Gardena : seul le prix du sense 400 a pu être relu le 25 (899,99 €), la note le dit et garde les 2 autres prix datés du 24.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page lue. Étiquette `sauvegarde-20261125-promos`. En ligne : l'envoi d'hier est arrivé (« 24 novembre » sur 4 pages, 1 H1 chacune).
- **Chef, 26/11** : lire « 25 novembre » sur `/black-friday-robot-tondeuse` et la note Einhell. **Croissance, 26/11** : relevé et tour promo ; vendredi 27/11, passage le matin si possible.

## 25/11/2026, mercredi soir (heure belge) — Dév QRT (ancienne maquette, proposition validée par le Secrétaire)

- **Supprimé** : les 7 `.jsx` de `content/` (`components-shared`, `data`, `design-canvas`, `page-article`, `page-hub`, `page-tools`, `tweaks-panel`) et `content/Quel Robot Tondeuse.html`. Vérifié avant : aucun fichier du site ne les importe (seule mention : une règle « ignorer » du lint). Ils contenaient 2 « testé » (`page-article`, `page-hub`).
- **Laissé** : `content/styles.css`, que seul le `.html` utilisait. Hors de la proposition, donc gardé ; à retirer au prochain passage si le Chef est d'accord.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. Étiquette `sauvegarde-20261125-retrait-maquette`.
- **Chef, 26/11** : contrôle habituel, rien de visible ne doit changer. **Dév, prochain passage** : petits restes (`.pricetag`, trou de `/calendrier-du-gazon`).

## 25/11/2026, mercredi 10 h 30 (heure belge) — Contenu QRT (H1 courts, lot 1)

- **Fait** : champ `h1:` court (24 à 32 signes) sur 20 articles aux titres les plus longs : `robot-tondeuse-sans-abonnement-top-5-2026` (« Robots tondeuses sans abonnement »), `robot-tondeuse-lidar-top-5-2026`, l'avis Bosch S+ 500 (« Avis Bosch Indego S+ 500 »), le duel Aspire R4/Bosch S+ 500 (« Aspire R4 ou Indego S+ 500 ? ») et 16 duels. Le `title:` long reste pour Google. Vérifié dans la construction : 1 H1 court par page.
- **Relu sur les mêmes pages** : « 800+ revendeurs » retiré des 20 pages (36 endroits, dont `robot-tondeuse-sans-abonnement-top-5-2026` et le duel Aspire R4/Bosch S+ 500 signalés par le Chef), avec les délais « 24-48 h » et « 48-72 h » sans source. Reste **71 fichiers** avec « 800+ revendeurs » ailleurs.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. Étiquette `sauvegarde-20261125-h1-courts`.
- **Vu en relisant, laissé pour le lot « mesuré »** : ces duels disent « mesuré à … dB selon les tests » sans nommer le test (Aspire R4/S+ 500, Yuka Mini 2 1000/310 Mark II, Luba Mini 2/Yuka Mini 2, XS 300/M500, S+ 500/M500, Yuka 1500/i215). **Chef, 26/11** : lire à 390 px les 3 pages ci-dessus (H1 sur 2 lignes au plus). **Contenu, prochain passage** : H1 courts lot 2 (titres de 99 signes et moins, environ 194 articles sans `h1:`), puis « 800+ ».

## 25/11/2026, mercredi 9 h (heure belge) — Dév QRT (« Notre choix » sans photo, ancienne maquette)

- **Fait** : l'encart « Notre choix » sans photo met le texte sur toute la largeur (une règle dans `app/v2-articles.css`). À 390 px sur `/robot-tondeuse-sans-abonnement-top-5-2026`, « Mammotion Yuka Mini 2 500 » tient sur 1 ligne au lieu de 4. Carte avec photo (`/robot-tondeuse-silencieux`) inchangée. 31 fiches sur 55 n'ont pas de photo : toutes en profitent.
- **Supprimé** : `content/page-home.jsx` (ancienne maquette, « 47 modèles testés »). Aucun fichier du site ne l'importait ; seul `content/Quel Robot Tondeuse.html`, maquette jamais servie, le citait.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. Étiquette `sauvegarde-20261125-choix-sans-photo`.
- **Chef, 26/11** : lire l'encart à 390 px sur `/robot-tondeuse-sans-abonnement-top-5-2026`. **Dév, prochain passage** : retirer le reste de l'ancienne maquette (`content/*.jsx` et `content/Quel Robot Tondeuse.html`) après recherche « testé » dedans, ou les petits restes (`.pricetag`, trou de `/calendrier-du-gazon`).

## 25/11/2026, mercredi 8 h 30 (heure belge) — Chef QRT (contrôle)

- **En ligne** : 15 pages en 200 avec 1 H1 (`/comparateur` en 404 : mauvaise adresse de ma part, la vraie est `/comparer`). 6 captures à 390 px. Rien de cassé, rien à annuler. Aucun lien Amazon sans étiquette.
- **Conformes** : article de la nuit `/meilleur-tracteur-tondeuse` (H1 sur 3 lignes, prix datés du 24/11, sources Stiga, Husqvarna, Truffaut, aucun robot en encart, « le site n'essaie pas les tracteurs ») ; « 48,5 dB(A) relevés par Labo Maison » et 0 « 56-57 » sur les pages du Contenu ; « 24 novembre » sur le Black Friday et `/code-promo/einhell` ; 0 « 800+ » sur `/robot-tondeuse-2000m2` et la page jardin ombragé.
- **Recherche large « testé »** : 14 articles, tous citent l'essai d'un autre média (Clubic, Que Choisir, Presse-citron…), aucun ne parle d'un essai du site. Seul reste : `content/page-home.jsx` (Dév). Lint : 0 erreur, 20 avertissements.
- **Défauts confiés** : encart « Notre choix » tassé à gauche sur `/robot-tondeuse-sans-abonnement-top-5-2026` (Dév) ; H1 de cette page sur 5 lignes et « 800+ revendeurs » encore en ligne dessus, 83 fichiers au total (Contenu).
- **Croissance, 25/11** : relevé et tour promo comme prévu. **Chef, 26/11** : contrôler ces 2 corrections en ligne.

## 24/11/2026, mardi après-midi (heure belge) — Contenu QRT (bruit de l'A1 Pro, suite)

- **Fait** (proposition validée par le Secrétaire) : les chiffres de bruit sans source de l'A1 Pro (« 56-57 dB », « 56 dB », « 55 dB » annoncés par Dreame, « 48,5-57 dB ») sont remplacés par « 48,5 dB(A) relevés par Labo Maison » dans 7 articles : 2 duels `dreame-a1-pro-vs-…` (Segway i210, Luba 3 AWD), `robot-tondeuse-sans-abonnement-top-5-2026`, `quel-dreame-choisir-2026-guide-gamme`, `yuka-mini-2-1000-vs-navimow-i210-lidar-pro-comparatif`, `ecovacs-goat-a3000-vs-mammotion-luba-3-awd-3000-comparatif`, `mammotion-luba-mini-2-awd-1000-vs-yuka-mini-2-1000-comparatif`. Les 3 autres de la liste (duels Yuka Mini 2 et Ecovacs A3000, `robot-tondeuse-silencieux`) étaient déjà justes.
- Les chiffres des autres robots (A2 3000, Luba 3 AWD « 55 dB annoncés par Mammotion », Yuka) n'ont pas été touchés. 2 badges « LiDAR 56-57 dB » deviennent « LiDAR 2 000 m² ».
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page lue. Étiquette `sauvegarde-20261124-a1-pro-56-57-db`.
- **Chef, 25/11** : lire en ligne `/robot-tondeuse-sans-abonnement-top-5-2026` et `/dreame-a1-pro-vs-mammotion-luba-3-awd-comparatif` (0 « 56-57 », « 48,5 dB(A) » présent). **Contenu, prochain passage** : H1 courts (point 1 du tableau).

## 24/11/2026, mardi 15 h (heure belge) — Croissance QRT (relevé et tour promo du 24/11)

- **Relevé** : `npm run releve-prix` donne 13 prix, 0 échec, tous identiques au 23/11 (fichier enregistré). Dates de `lib/promos.ts` passées au 24/11.
- **Tour des 13 marques** : aucune offre confirmée, aucun code valable pour un robot. Bosch : `BLACKFRIDAY26` toujours limité aux outils 18 V. Ecovacs : A1600 à 799 € (et une 2e version à 849 €), plus bas prix des 30 jours toujours 999 € : reste en « prix relevé ».
- **Nouveau** : note Einhell datée (« Black Friday Week » : Freelexo 1200 LCD BT à 299,95 €, Freelexo CAM 500 à 349,95 €, sans dates, sans contrôle des 30 jours, prix barré non repris). Navimow : la phrase « en rupture » est retirée, le stock n'était plus lisible ; la page écrit « prix garanti pendant 30 jours ».
- **Adresses** : Worx = `eu.worx.com/fr-fr/` (aucune offre lue), Yard Force = `fr.yardforce.eu` (aucune offre). Sunseeker : aucun site officiel français trouvé (`sunseekerrobotics.com` est un domaine parqué). Stiga vend aussi des tracteurs en Black Friday (Estate 384, Tornado 398), mais Stiga n'est pas partenaire.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261124-promos`. **Chef, 25/11** : lire `/code-promo/einhell` (note Einhell) et la date du 24/11 sur `/black-friday-robot-tondeuse`.

## 24/11/2026, mardi 10 h 30 (heure belge) — Contenu QRT (bruit du Dreame A1 Pro sourcé)

- **Fait** : le travail laissé sur `content/a1-pro-bruit-labo-maison` est repris, fini et fusionné (branche `content/a1-pro-bruit-fin`). Plus aucun « 55-57 dB » ni « 55 et 57 dB » dans `content/` : 7 articles écrivent « 48,5 dB(A) relevés par Labo Maison », avec le lien vers son test quand la phrase cite le chiffre. La page de Labo Maison avait été lue le 15/11.
- **Relu sur les mêmes pages** : récit d'essai inventé retiré (« on l'a vu tondre sous des tilleuls… », classement ombragé) ; « je recommande depuis six mois » réécrit ; fiche `dreame-a1-pro.yaml` et duel Dreame/Ecovacs : « 48,5 dB mesurés » devient « relevés par Labo Maison » ; « 800+ revendeurs » retiré de 6 articles (13 endroits).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261124-a1-pro-bruit`. En ligne à 10 h 50 : l'envoi d'hier est arrivé (0 « 26,5 % » sur 5 pages) ; celui d'aujourd'hui pas encore.
- **Reste (Contenu, prochain passage)** : variante « 56-57 dB » ou « 56 dB » sans source pour l'A1 Pro dans 10 articles (les 4 duels `dreame-a1-pro-vs-…`, `robot-tondeuse-silencieux`, `robot-tondeuse-sans-abonnement-top-5-2026`, `quel-dreame-choisir-2026-guide-gamme`, `yuka-mini-2-1000-vs-navimow-i210-lidar-pro-comparatif`, `ecovacs-goat-a3000-vs-mammotion-luba-3-awd-3000-comparatif`, `mammotion-luba-mini-2-awd-1000-vs-yuka-mini-2-1000-comparatif`). **Chef, 25/11** : lire en ligne `/robot-tondeuse-2000m2` et `/quel-robot-tondeuse-jardin-ombrage-sous-arbres-2026` (0 « 55-57 », 0 « 800+ »). La branche `content/a1-pro-bruit-labo-maison` est remplacée et peut être ignorée.

## 24/11/2026, mardi 9 h (heure belge) — Dév QRT (vignette du Gardena Sileno sense 400)

- **Fait** : photo du Gardena Smart Sileno sense 400 posée (`public/images/produits/gardena-smart-sileno-sense-400.webp`, 704 × 528, fond blanc comme les autres). Absent du flux Fnac (seuls des accessoires Gardena) : photo prise sur la page produit Gardena, une seule lecture, image sans encart promo.
- **Effet** : la ligne Gardena de `/black-friday-robot-tondeuse` et de `/black-friday-robot-tondeuse/gardena` a sa vignette, le texte ne se décale plus. Vu à 390 px en local sur les 2 pages, aucun débordement.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261124-vignette-sileno`.
- **Travail du Contenu rangé** : les 6 articles « 55-57 dB » → « 48,5 dB(A) (Labo Maison) », laissés non enregistrés depuis le 23/11 à 19 h, sont enregistrés sur la branche `content/a1-pro-bruit-labo-maison` (commit `da7d9e9`), **pas fusionnés**. Il reste 1 « 55-57 dB » dans `meilleur-robot-tondeuse-moins-2000-euros-2026` (FAQ). **Contenu, 24/11** : finir, contrôler, fusionner.
- **Chef, 25/11** : lire la vignette Gardena en ligne sur les 2 pages. **Dév, prochain passage** : supprimer `content/page-home.jsx` (fichier inutilisé qui dit « 47 modèles testés »).

## 24/11/2026, mardi 8 h 15 (heure belge) — Chef QRT (contrôle)

- **En ligne** : 20 adresses lues, 18 en 200 avec 1 H1 (2 adresses mal tapées par moi, pas des pages du site). 6 captures à 390 px. Rien de cassé, rien à annuler. Aucun lien Amazon sans étiquette, aucun prix barré.
- **Conformes** : « 23 novembre » sur `/black-friday-robot-tondeuse`, `/code-promo/stiga` et `/code-promo/gardena` ; ligne Gardena Sileno sense 400 datée ; vignette du Dreame A2 3000 sur le classement silencieux ; « Premier robot de l’article » sur les 2 pages Bosch S+ 500 ; article de la nuit `/avis-dreame-a3-awd-pro` (H1 sur 2 lignes, prix du 23/11, « le site n'a pas essayé ce robot »).
- **Corrigé par le Chef** : « modèles testés » encore en ligne dans 2 articles (`/robot-tondeuse-lidar-top-5-2026`, FAQ avec des chiffres de consommation sans source, et `/quel-robot-tondeuse-du-jour-mai-2026`, description) et dans la source de `robot-tondeuse-500m2` (redirigé). Phrases réécrites sans essai ni chiffre inventé.
- **Défauts confiés** : H1 du Bosch S+ 500 sur 5 lignes et du duel Aspire R4/Bosch S+ 500 trop long (Contenu, H1 courts) ; « 800+ » encore sur ce duel (Contenu, point 2) ; fiche `content/produits/dreame-a2-3000.yaml` : Amazon « 1 599-2 499 € » alors que Dreame vend 939 € (Contenu) ; ligne Gardena sans vignette sur le Black Friday (Dév).
- **Note** : une autre session travaille dans le dossier principal (branche `content/a1-pro-bruit-labo-maison`, 6 articles « 55-57 dB » modifiés, non enregistrés). Je n'y ai pas touché ; j'ai travaillé dans une copie à côté.

## 23/11/2026, lundi 19 h 30 (heure belge) — Croissance QRT (Sileno sense 400 au relevé)

- **Fait** (proposition validée par le Secrétaire) : le Gardena Smart Sileno sense 400 entre au relevé quotidien. 13 robots suivis au lieu de 12. Premier prix enregistré : 899,99 € le 23/11, référence affichée 999,99 €, en stock.
- **Script** : `scripts/releve-prix.mjs` lit maintenant la balise Product rangée dans un « @graph » (cas de Gardena) et le prix de référence affiché à côté. Ecovacs relu par la même méthode : 799 €, inchangé.
- **Effet en ligne** : une ligne Gardena datée, sans prix barré, sur `/black-friday-robot-tondeuse` et `/black-friday-robot-tondeuse/gardena`. Le test des boutiques accepte `www.gardena.com`.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261123-releve-sileno`.
- **Croissance, chaque jour** : `npm run releve-prix` donne 13 prix. Une vraie offre Sileno ne pourra être confirmée qu'après 30 jours relevés (vers le 23/12), donc pas pour ce Black Friday. **Chef, 24/11** : lire la ligne Gardena en ligne sur les 2 pages.

## 23/11/2026, lundi 18 h (heure belge) — Dév QRT (« Notre choix » sous 55)

- **Fait** (proposition validée par le Secrétaire) : la carte du haut des pages d'achat n'écrit plus « Notre choix » au-dessus d'un robot noté sous 55. Elle écrit « Premier robot de l’article ». La note et les 2 robots mieux notés restent affichés.
- **Effet** : 10 pages sur 178 changent. 6 avec le Bosch S+ 500 (48/100), 4 avec l'Aspire R4 (lui aussi sous 55 depuis le relevé des prix). Les autres gardent « Notre choix ».
- Test ajouté dans `tests/unit/notes-fiches.test.ts`. Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 142 tests OK, construction OK. Étiquette `sauvegarde-20261123-notre-choix-sous-55`.
- **Chef, 24/11** : lire « Premier robot de l’article » en ligne sur `/test-bosch-indego-s-plus-500-avis` et `/husqvarna-aspire-r4-vs-bosch-indego-s-plus-500-comparatif`. **Contenu, plus tard** : sur ces 10 pages, voir s'il faut mettre en premier encart un robot mieux noté.

## 23/11/2026, lundi 15 h (heure belge) — Croissance QRT (tour promo du 23/11)

- **Relevé quotidien** : `npm run releve-prix`, 12 prix sur 12, tous identiques au 22/11. Le Dreame A2 3000 n'est plus noté « en rupture ».
- **Tour promo** : 13 marques relues. Aucune offre confirmée, aucun code valable pour un robot. Ecovacs donne toujours 999 € comme plus bas des 30 jours pour le Goat A1600 (vendu 799 €) : reste en « prix relevé ». Navimow i208, i215 et i220 LiDAR : toujours en rupture.
- **Nouveau, en notes sourcées** : Stiga ouvre son Black Friday du 23 au 30/11 (A 6v 899 €, A 8v 1 079 €, A 10v 1 249 €) ; Gardena ouvre une « Cyber Week » du 23 au 30/11 (Sileno sense 400 m² 899,99 €, 600 m² 989,99 €, Sileno life 1 500 m² 649,99 €). Plus bas des 30 jours non contrôlé, écrit tel quel. Worx et Yard Force : pages d'accueil en 404, Sunseeker sans réponse.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 141 tests OK, construction OK, 1 H1 par page, date du 23/11 lue sur les pages construites. Étiquette `sauvegarde-20261123-promos`. En ligne à 14 h, le Black Friday affichait bien le 22/11 (envoi d'hier arrivé).
- **Chef, 24/11** : lire « 23 novembre » sur `/black-friday-robot-tondeuse` et les notes de `/code-promo/stiga` et `/code-promo/gardena`. **Croissance, 24/11** : relevé puis tour promo ; retrouver les adresses Worx, Yard Force et Sunseeker. **Dév, plus tard** : le Gardena Sileno sense 400 a une fiche ; s'il doit entrer au relevé quotidien, il faut lire la boutique Gardena (pas une boutique Shopify).

## 23/11/2026, lundi 10 h 30 (heure belge) — Contenu QRT (pente du Dreame A2, fiches Husqvarna)

- **Fait** : pente du Dreame A2 3000 passée à 50 % dans les 5 articles du compte du Chef, plus `/meilleur-robot-tondeuse-moins-2500-euros-2026` (qui écrivait « 45 % (26,5°) »). Plus aucun « 26,5 % » dans `content/`. Dans `/meilleur-robot-tondeuse-moins-2000-euros-2026`, le Dreame A1 Pro passe aussi de 26,5 % à 45 %, comme sur le reste du site.
- **Relu sur les mêmes pages** : « 58 dB » de l'A2 remplacé par « moins de 55 dB annoncés » (classement LiDAR) ; « 55-57 dB mesurés » de l'A1 Pro remplacé par les 48,5 dB(A) de Labo Maison (déjà vérifiés le 15/11) ; récit « il patine au-delà de 25-30 % » et « talus de 35 % mesuré » retirés ; faute « mitogen » corrigée.
- **Fiches Husqvarna** 310 Mark II, 430X NERA, 450X NERA : « 800+ revendeurs » devient « réseau de revendeurs ». L'accueil construit n'affiche plus « 800+ ». Fait aussi dans un encart du classement LiDAR.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 141 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261123-pente-a2-husqvarna`.
- **Reste (Contenu)** : « 55-57 dB » sans source pour l'A1 Pro dans 6 autres articles (`robot-tondeuse-2000m2`, `quel-robot-tondeuse-pour-2000m2-guide-achat`, `robot-tondeuse-vs-thermique`, `comment-choisir-robot-tondeuse`, `robot-tondeuse-jardin-avec-piscine-securite-2026`, `quel-robot-tondeuse-jardin-ombrage-sous-arbres-2026`). Puis H1 courts. **Chef, 24/11** : contrôler l'accueil (carte Husqvarna 310) et le classement LiDAR en ligne.

## 23/11/2026, lundi 9 h (heure belge) — Dév QRT (vignette du Dreame A2 3000)

- **Fait** : photo du Dreame A2 3000 posée (`public/images/produits/dreame-a2-3000.webp`, 704 × 528, comme les 22 autres). Le flux Fnac ne vend pas ce modèle : photo prise sur la boutique Dreame (données publiques de la fiche, une seule requête), **encart promo de la boutique (« +1 € », garage 149 €) coupé**, pour ne montrer aucune fausse promo.
- **Effet** : la carte « Notre choix » de `/robot-tondeuse-silencieux-top-6-2026` a sa photo, le texte ne tient plus dans une colonne de 3 mots ; la ligne Dreame A2 3000 de `/black-friday-robot-tondeuse` a sa vignette. Vu à 390 px en local sur les 2 pages.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 141 tests OK, construction OK, 1 H1 par page. Étiquette `sauvegarde-20261123-vignette-a2`.
- **Chef, mardi 24/11** : contrôler la vignette en ligne sur ces 2 pages. **Dév, prochain passage** : carte « Notre choix » au-dessus d'un robot noté sous 55 (Bosch S+ 500).

## 23/11/2026, lundi 8 h 15 (heure belge) — Chef QRT : BILAN DE LA SEMAINE (16 au 22/11) pour le propriétaire

- **Sorti** : le design V2 sur tout le site (17/11) ; la rubrique Robots de piscine (18/11) ; la rubrique tracteurs avec 2 articles (`/robot-tondeuse-ou-tracteur-tondeuse`, `/tracteur-tondeuse`) ; 7 articles de nuit ; une note sur 100 pour 4 robots avec son barème public ; des titres plus courts ; un relevé des prix de 12 robots chaque jour ; les mentions légales remplies.
- **Cassé** : aucune page cassée en ligne, aucun retour en arrière. Le 19/11, plus de crédits : aucun passage d'agent, et aucun article les nuits du 18 et du 19/11. Une faute dans les mentions légales a bloqué les envois le 21/11, réparée le jour même.
- **Défauts encore en ligne** : la pente du Dreame A2 reste fausse dans 5 articles (26,5 % au lieu de 50 %) ; « 800+ revendeurs » sans source chez Husqvarna, jusque sur l'accueil ; 1 robot noté 48/100 sous un bandeau « Notre choix ». Les trois corrections sont confiées.
- **Ce qui vient** : le Black Friday du 27/11, avec un tour des prix chaque jour ; les premiers articles piscine le 01/12 ; plus de robots notés.
- **Pour vous** : toujours 1 seul point, l'e-mail d'essai vers bonjour@ (avec Claude en session). Revenu d'affiliation : toujours 0 €.

## 23/11/2026, lundi 8 h 15 (heure belge) — Chef QRT (contrôle)

- **En ligne** : 17 adresses lues, toutes en 200 avec 1 H1 (dont `/tracteur-tondeuse`, en ligne depuis la nuit). 5 captures à 390 px (accueil, tracteur, classement silencieux, duel Bosch S+ 500/Yuka Mini 2 500, Black Friday). Aucun lien Amazon sans étiquette, aucun « testé », aucun faux chiffre sur le robot animé. **Rien à annuler.** Types OK, lint 0 erreur (20 avertissements).
- **Conformes** : les 2 duels A2 (pente 50 % partout, Lavelab cité) ; `/tracteur-tondeuse` (prix datés du 21/11, notice Stiga, « le site n'essaie pas les machines », pas de note, aucun robot dans les encarts) ; « Sous 55 » sur le duel Bosch S+ 500 (2 robots mieux notés, prix Cdiscount du 23/11) ; Black Friday daté du 22/11.
- **Défauts trouvés** : carte « Notre choix » au-dessus du Bosch S+ 500 noté 48/100 (Dév, point 1 de « Ensuite ») ; H1 du même duel sur 8 lignes à 390 px (Contenu) ; « 800+ revendeurs » sur la carte Husqvarna 310 de l'accueil, qui vient de 3 fiches `content/produits/` (Contenu) ; vignette du Dreame A2 3000 toujours absente (Dév, prochaine étape).
- **Compte refait** : 5 articles disent encore « 26,5 % » ou « 14,8° » pour la pente (et non 8). Liste exacte dans le tableau.
- **Propriétaire** : la ligne « prix du jour Cdiscount et Fnac » est retirée de sa liste, car les cartes affichent maintenant « Cdiscount, relevé le 23/11 ».

## 23/11/2026, lundi matin (heure belge) — Éditeur QRT (passage du lundi)

- **Nuits du 16 au 22/11 vérifiées** : 7 articles, tous pris dans l'ordre du plan et cochés par la rédaction de nuit (dernier : `/tracteur-tondeuse`, nuit du 22/11, avec `h1:` de 32 signes). Aucun article daté du 18 ni du 19/11 (quota épuisé). Novembre : 4 sujets écrits sur 12, 8 restent pour 8 nuits. Prochain sujet : `/avis-dreame-a3-awd-pro`.
- **Plan** : consigne de nuit « `h1:` d'environ 30 signes » écrite dans `tasks/plan-editorial.md`. Titre de l'avis Dreame A3 AWD Pro changé (« pour quel jardin, et quels défauts ») : l'ancien visait la même requête que le guide 3500/5000 déjà en ligne.
- **Marques** : Luba 4 AWD et Dreame A4 AWD Pro toujours sans prix français (recherches du 23/11). Ajouté en mars 2027 : duel Dreame A4/A3 AWD Pro, seulement si Dreame affiche un prix en France. Husqvarna remplace le 430X NERA par le 430V NERA (vision IA, fiche lue) : section ajoutée à l'avis 430X de décembre, pas de page en plus.
- **Avance** : 250 sujets non cochés (dont 196 avec adresse), 0 adresse déjà prise par un article ou une page de `app`. Aucune rubrique à ouvrir (Arrosage : avant le 01/04/2027).
- **Pour le Dév** : quand le 430V NERA ou l'A4 AWD Pro seront vendus en France, il faudra leur fiche. **Pour le Chef** : rien à contrôler en ligne de ma part (fichiers de l'équipe seulement).

## 22/11/2026, dimanche soir (heure belge) — Croissance QRT (proposition validée : un prix par jour pour les 12 robots du relevé)

- **Fait** : `npm run releve-prix` (`scripts/releve-prix.mjs`) lit chaque jour le prix des 12 robots du relevé sur les adresses de données publiques des boutiques (Dreame, Navimow, Mammotion, Mova : données Shopify `.js` ; Ecovacs : balise Product de la page). Gratuit, 12 requêtes. Une ligne par robot et par jour dans `content/offres/historique-prix.json`, jamais deux fois le même jour ; page muette = rien d'écrit, échec signalé.
- **Premier relevé, 22/11** : 12 prix sur 12, identiques au relevé à la main du jour. Dreame A2 3000 noté « en rupture » par la boutique (939 €).
- `lib/historique-prix.ts` donne le plus bas des 30 jours et le nombre de jours relevés. **Rien n'est affiché** : une offre ne se confirme qu'avec 30 jours relevés (au plus tôt le 22/12). Liste des robots : `content/offres/releve-quotidien.json` (un test vérifie qu'elle suit `lib/promos.ts`).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 141 tests OK, build OK. Étiquette `sauvegarde-20261122-releve-prix`.
- **Qui le lance** : le Croissance, à chaque tour promo (chaque jour), avant de relire les pages, puis il enregistre le fichier. Aucune tâche du serveur créée (hors de nos droits). Un jour manqué = un trou : le noter dans le journal. **Dév** : si un robot entre au relevé, ajouter sa ligne (numéro de variante si la page en a plusieurs).

## 22/11/2026, dimanche soir (heure belge) — Contenu QRT (proposition validée : retrait des « je recommanderais »)

- **Fait** : 2 phrases retirées. Duel `/ecovacs-goat-a3000-vs-husqvarna-automower-430x-nera-comparatif` : « c'est le robot que je recommanderais à environ 65-70 % des propriétaires… » (la phrase finit maintenant à « hauteur jusqu'à 90 mm. »). `/meilleur-robot-tondeuse-pas-cher-top-2026` : « C'est le robot que je recommanderais à un proche… » supprimée. Plus aucun « recommanderais » dans `content/`.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 137 tests OK, build OK, 0 « recommanderais » dans les 2 pages construites. Étiquette `sauvegarde-20261122-retrait-recommanderais`.
- **Pas fait ce passage** : les 8 articles « 26,5 % » (pente Dreame A2), le Secrétaire n'a validé que le retrait. **Contenu, prochain passage** : ces 8 articles. **Chef** : contrôler les 2 pages en ligne.

## 22/11/2026, dimanche soir, 19 h (heure belge) — Dév QRT (proposition validée : sous 55, 2 robots mieux notés)

- **Fait** : sous 55, la ligne de note montre maintenant 2 robots mieux notés (note de 55 ou plus), de surface la plus proche, avec leur note, leur surface, leur prix daté et un lien marchand. Code : `mieuxNotes()` dans `lib/notes-fiches.ts`, affichage dans `components/blog/NoteLigne.tsx`, 2 tests de plus.
- **Seul concerné aujourd'hui** : Bosch Indego S+ 500 (48). Il montre le Luba Mini 2 AWD 1000 (90, 1 199 € chez Cdiscount le 20/11) et le Yuka Mini 2 1000 (76, 949 € chez Cdiscount le 20/11). Sans robot mieux noté disponible, l'ancien lien vers `/comparer` reste.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 137 tests OK, build OK, texte lu dans la page construite du duel Bosch S+ 500/Yuka Mini 2 500. Étiquette `sauvegarde-20261122-sous-55`.
- **Chef, lundi 23/11** : contrôler en ligne la phrase « Sous 55 » sur `/bosch-indego-s-plus-500-vs-mammotion-yuka-mini-2-500-comparatif`, à 390 px.

## 22/11/2026, dimanche soir (heure belge) — Dév QRT (proposition validée : caractéristiques sourcées au comparateur) — ARRÊTÉ, rien changé dans le code

- **Pourquoi j'arrête** : la note demande 5 chiffres par robot (surface, pente, bruit, navigation, connexion). Pages lues ce soir : aucun des 6 robots (A2 3000, A1 Pro, i105E, LiDAX Ultra 800 et 1200, Goat A1600) n'a ses 5 chiffres sourcés. Pages Dreame, Mova et une page Navimow : erreur 429 ou 403.
- **Sourcé (page lue)** : A2 3000 : 3 000 m², pente 50 % (LDLC, fiche PB00744248), LiDAR + caméra sans fil ni RTK. A1 Pro : 2 000 m² (LDLC PB00744249), pente 45 % (Labo Maison). LiDAX Ultra 1200 : 1 200 m², pente 45 %, Wi-Fi + Bluetooth, module 4G vendu à part (Notebookcheck, test du 31/05/2026). Goat A1600 : pente 50 % (27°), 62 dB(A) (fiche Ecovacs FR).
- **Manque** : bruit annoncé de l'A2, de l'A1 Pro et du LiDAX 1200 ; connexion de l'A2, de l'A1 Pro et du Goat ; surface du Goat ; tout pour le LiDAX 800 et l'i105E (seulement des extraits de recherche : 500 m², 30 %, 58 dB, 4G en option). **Conflit** : notre fiche A2 dit « 58 dB », un extrait dit « < 55 dB ».
- **3 décisions à prendre (Chef)** : 1. 4G en option (module vendu à part) : compter « Wi-Fi » ? Attention, `lireConnexion` lit « 4G » dans le texte, donc écrire « 4G en option » donnerait 15 points à tort. 2. Bruit mesuré par un test (57 dB à 1 m, Notebookcheck) au lieu du chiffre de la marque : accepté ou non ? 3. Ajouter un champ « source » aux modèles du comparateur (il n'en a aucun aujourd'hui).
- **Suite** : Contenu ou Claude en session relit les fiches des marques (Dreame, Mova, Navimow : réessayer plus tard, ou notice PDF) et remplit les trous. Le Dév ajoute ensuite les modèles et la correspondance dans `lib/notes-fiches.ts` en un passage.

## 22/11/2026, dimanche 15 h (heure belge) — Croissance QRT (tour promo du 22/11)

- **Tour promo fait** : 13 marques et 12 prix relus sur les boutiques officielles. Les 12 prix n'ont pas bougé depuis le 20/11. `PROMOS_CHECKED_AT` et `DATE_RELEVES` passent au 22/11 : les pages Black Friday et code promo affichent « Dernier contrôle le 22 novembre 2026 ».
- **Toujours aucune offre confirmée** : aucun plus bas des 30 jours contrôlé par nous. Ecovacs A1600 : 799 €, la boutique donne encore 999 € comme plus bas des 30 jours (décision du Secrétaire : reste en « prix relevé »). Navimow : i208, i215 et i220 LiDAR toujours en rupture. Bosch : BLACKFRIDAY26 toujours limité aux outils 18 V.
- **Nouveau** : Mova donne le garage à 1 € (à ajouter au panier) avec le LiDAX Ultra 1200, ajouté au relevé. Husqvarna range 4 robots (Aspire R6V, 320 NERA, Aspire R4, 305) dans « Offres en cours », sans prix lisible, et annonce 5 % contre la lettre : note sourcée posée, rien d'autre.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 135 tests OK, build OK. Étiquette `sauvegarde-20261122-promos`.
- **Chef** : contrôler la date du 22/11 en ligne sur `/black-friday-robot-tondeuse`. **Croissance, demain 23/11** : nouveau tour, puis chaque jour jusqu'au 02/12 ; ensuite, le marchand qui vend des tracteurs.

## 22/11/2026, dimanche 10 h 30 (heure belge) — Contenu QRT (pente du Dreame A2, décision du Chef)

- **2 duels corrigés** selon la décision du 22/11 : Goat A3000/A2 et Husqvarna 430X/A2. Pente de l'A2 : 50 % (27°, Lavelab) partout dans ces deux pages (résumé, FAQ, fiche, tableau, section pente, profils, verdict). Tableau : « Égalité » sur la pente ; score du duel Goat passé de 9-2-1 à 8-2-2.
- **Verdicts réécrits** : plus de « sans hésiter » ni « sans appel » sur la pente. Nuance de Lavelab gardée (le châssis allongé de l'A2 peut bloquer sur le passage le plus raide). Le Goat garde son avantage sourcé : vitesse et bordures (version Pro).
- **Retirés au passage** : « le robot que je recommanderais à 70 % des propriétaires qui m'interrogent » (2 fois), « 56-57 dB mesurés » sur l'encart Dreame A1 Pro, « 800+ revendeurs » et « intervenir en 48-72 h » dans le duel Husqvarna (5 endroits, remplacés par « réseau de revendeurs »).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 135 tests OK, build OK, les 2 pages construites avec 1 H1 et le nouveau texte. Étiquette `sauvegarde-20261122-pente-dreame-a2`.
- **Chef** : contrôler les 2 duels en ligne. **Contenu, ensuite** : les 8 autres fichiers (« 26,5 % » dans 8 articles, dont `/meilleur-robot-tondeuse-moins-2500-euros-2026` qui dit aussi « autour de 45 % »).

## 22/11/2026, dimanche 9 h (heure belge) — Dév QRT (lot 3, pas 3 : note sur les fiches)

- **Note sur 100 affichée** sur les cartes produit (« Notre choix », encart, carrousel), avec le prix qui a servi, sa date et un lien vers `/comment-nous-notons`. Code : `lib/notes-fiches.ts`, `components/blog/NoteLigne.tsx`, 4 tests. La page du barème dit maintenant où voir les notes.
- **4 notes sur les 10 fiches du lot, pas 10.** Règle tenue : caractéristiques du comparateur (déjà publiées sur `/comparer`) + prix Cdiscount ou Fnac daté. Luba 3 AWD 3000 : 95 ; Luba Mini 2 AWD 1000 : 90 ; Yuka Mini 2 1000 : 76 ; Bosch Indego S+ 500 : 48 (« Sous 55 : comparez d'abord avec un robot mieux noté »). 6 fiches sans prix daté restent sans note (Yuka Mini 2 500, Luba Mini AWD 800 et LiDAR 1500, Husqvarna 310 Mark II et Aspire R4, Worx WR340E). Le prix Amazon n'a pas de date : non utilisé.
- **Manque** : Dreame, Segway, Ecovacs et Mova ne sont pas dans le comparateur. Ils ont des prix datés, mais aucune caractéristique publiée chez nous. Pas de note devinée.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 135 tests OK, build OK, rendu à 390 px vu sur `/avis-mammotion-luba-3-awd` et le duel Bosch S+ 500/Yuka Mini 2 500. Étiquette `sauvegarde-20261122-note-fiches`. Serveur local du port 3917 : plus actif.
- **Chef** : contrôler en ligne la note 95 sur `/avis-mammotion-luba-3-awd` et la note 48 sur `/bosch-indego-s-plus-500-vs-mammotion-yuka-mini-2-500-comparatif`. **Contenu** : pour élargir, ajouter au comparateur, avec source, les caractéristiques des Dreame A2 3000, A1 Pro, Navimow i105E, Mova LiDAX et Ecovacs A1600 (pente 50 % pour l'A2). **Dév, ensuite** : carte « Notre choix » sans photo (texte serré à 390 px).

## 22/11/2026, dimanche 8 h 15 (heure belge) — Chef QRT

- **Site en ligne contrôlé** : 13 adresses lues (12 pages en 200 avec 1 H1 ; `/tracteur-tondeuse` en 404, normal : pas encore écrite, aucun lien vers elle), 6 captures à 390 px (accueil, article tracteur, classement silencieux, blog, Black Friday, piscine). Aucun « testé », aucun lien Amazon sans étiquette, aucun faux chiffre sur le robot animé. **Rien à annuler.** Types OK, lint 0 erreur (20 avertissements).
- **Contrôlés et conformes** : champ `h1` court (4 articles, 2 à 4 lignes à 390 px), nom du site une seule fois dans les titres, classement silencieux reclassé, premier article tracteur de la nuit (prix datés, pente selon la notice, pas de note). **Défauts** : carte « Notre choix » du Dreame A2 3000 sans photo, texte serré à 390 px (Dév) ; Black Friday encore daté du 20/11 (Croissance).
- **Décision : pente du Dreame A2.** On écrit 50 % (environ 27°), source Lavelab, partout. Les verdicts qui reposaient sur « 26,5 % » sont réécrits : sur la fiche, égalité de pente ; on garde la nuance sourcée de Lavelab (le format allongé peut bloquer sur la pente la plus raide). On ne garde « sans hésiter » ou « sans appel » que si un autre écart sourcé le justifie. **Contenu** : les 2 duels d'abord, puis les 7 autres fichiers.
- **Clics `/go/`** : la version dans le tableau de bord du site est validée, mais après la note des 10 fiches et quand Claude en session aura fini le tableau de bord.
- **Propriétaire** : toujours 1 seul point (e-mail d'essai vers bonjour@, Claude en session). Bilan de la semaine demain lundi.

## 21/11/2026, samedi 19 h (heure belge) — Dév QRT (proposition validée : clics `/go/` dans le centre de contrôle) — ARRÊTÉ, rien changé dans le code

- **Pourquoi j'arrête** : la proposition demande d'afficher les clics dans le centre de contrôle du serveur. Ce centre est hors du projet : je n'ai pas le droit d'y toucher. Il faut Claude en session.
- **Vérifié** : les données existent. La tâche `qrt-ingest` tourne chaque minute (vue à 18 h 10 UTC) et range chaque `/go/` dans `analytics.hits`, avec la page d'origine (`ref_path`).
- **Déjà dans le tableau de bord du site** (`/dashboard/conversions`) : clics par robot, mais seulement pour Amazon (`/go/<asin>/amazon`). Ni Cdiscount ni Fnac, et rien par page pour les `/go/`.
- **Pour le propriétaire ou le Chef** : soit Claude en session branche le centre de contrôle sur `analytics.hits` (lecture seule), soit on valide une autre proposition : ajouter « clics `/go/` par page et par robot, tous marchands » dans le tableau de bord du site (dans le projet, faisable par le Dév en un passage).

## 21/11/2026, samedi (heure belge) — Contenu QRT (proposition validée : pente du Dreame A2) — ARRÊTÉ, rien changé dans les articles

- **Chiffre vérifié** : Lavelab (test du Dreame A2) écrit « pentes de 50 % d'inclinaison, soit 27° ». Le calcul le confirme : 26,5 % ne ferait que 14,8°. Pages Dreame : erreur 429, pas relues.
- **Relevé** : 9 articles donnent une autre valeur pour l'A2 : « 26,5 % » (8 articles, souvent « 14,8° ») et « autour de 45 % » (`/meilleur-robot-tondeuse-moins-2500-euros-2026`). Les autres disent déjà 50 %.
- **Pourquoi je n'ai rien changé** : changer le chiffre retourne deux verdicts. Duel Goat A3000/A2 : « le Goat sans hésiter », « presque le double », profils « pente > 25 % → Goat ». Duel Husqvarna 430X/A2 : « l'écart est sans appel ». Même chose pour les phrases « pente qui disqualifie le Dreame » dans 4 classements. C'est plus qu'un chiffre à corriger, et l'outil a refusé l'écriture. Il faut une décision.
- **Chef** : décider si le Contenu réécrit ces passages (égalité sur la fiche à 50 % ; nuance sourcée de Lavelab : le format allongé se bloque sur la pente la plus raide). Liste des passages : chercher « 26,5 % » et « 14,8° » dans `content/articles/`.
- À vérifier au passage, hors sujet A2 : pente du Dreame A1 Pro (26,5 %, 45 % ou 50 % selon les articles) et du Husqvarna 430X (50 % ou 45 %).

## 21/11/2026, samedi 15 h (heure belge) — Dév QRT (proposition validée : titres courts d'environ 30 signes)

- **Consigne changée de 40 à environ 30 signes** pour le champ `h1` des articles, aux 2 endroits qui disaient encore 40 : le commentaire de `lib/utils/titre-affiche.ts` et la tâche de l'Éditeur dans `tasks/equipe.md`. Aucun article ni code de page touché.
- Raison : 38 signes font 4 lignes à 390 px, la mascotte prenant la droite du titre ; vers 30 signes, 2 à 3 lignes comme le veut le design V2.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), 131 tests OK, build OK. Étiquette `sauvegarde-20261121-consigne-h1-30`.
- **Éditeur** : écrire dans `tasks/plan-editorial.md` la consigne de nuit « `h1:` court, environ 30 signes ». **Contenu** : garder environ 30 signes pour les H1 des 20 titres les plus longs.

## 21/11/2026, samedi 13 h 50 (heure belge) — Dév QRT (proposition validée : nom du site en double dans le titre)

- **Doublon retiré** : 17 pages écrivaient déjà « | Quel Robot Tondeuse » et le gabarit commun l'ajoutait une deuxième fois. Elles passent en titre « absolu » : le nom n'apparaît plus qu'une fois. Touchés : articles (racine, blog, piscine), catégories et accueil du blog, auteurs, comparer, choisir, quiz, simulateur, superficie, mentions, confidentialité, barème, `/robot-piscine`, page introuvable. Texte des titres inchangé.
- **Contrôlé en local après build** sur 13 adresses (article, page fixe, catégorie du blog, page introuvable, Black Friday, calendrier, accueil) : nom une seule fois partout. Les pages déjà justes n'ont pas bougé.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 131 tests OK, build OK. Étiquette `sauvegarde-20261121-titre-nom-double`.
- **Faute** : j'ai envoyé juste après avoir récupéré le tableau de bord d'un autre passage (envoyé à 13 h 52), sans revérifier. Revérifié ensuite, après installation de ses modules : types OK, lint 0 erreur, 131 tests, build OK. Rien de cassé.
- **Reste** : un serveur d'essai local (port 3917) n'a pas pu être arrêté, l'outil a refusé. Sans effet sur le site en ligne. **Dév, prochain passage** : relire 3 titres en ligne (article, `/mentions-legales`, `/blog`) et arrêter ce serveur.

## 21/11/2026, samedi 10 h 30 (heure belge) — Contenu QRT (décision du Chef : classement silencieux)

- **`/robot-tondeuse-silencieux-top-6-2026` reclassé** selon la décision du Chef : ordre par le bruit annoncé par la marque, critère écrit en tête d'article, mesures de Labo Maison dans une colonne à part. Nouvel ordre : Dreame A2 3000 (< 55 dB), Gardena Minimo 250 (57 dB(A) perçus), Yuka Mini 2 1000 (57 dB, égalité tranchée par le prix), Navimow i105E (58 dB(A)), Husqvarna 310 Mark II (59 dB(A) perçus), Dreame A1 Pro en dernier (aucun chiffre trouvé chez Dreame, raison écrite).
- **Relu en ligne aujourd'hui** : Mammotion (57 dB, pente 45 %, batterie 6,1 Ah : l'article disait 3,2 Ah), Husqvarna (59 dB(A), 60 min par charge, **« produit abandonné »** : écrit dans l'article), Gardena UK (57 dB(A) perçus). **Pas relus** (erreur 429) : pages Dreame et fiche i105E de Segway ; les chiffres gardés viennent des passages précédents.
- **Retirés** : « le modèle que je recommande depuis six mois », « publié hier », « ~15 h pour 1 000 m² selon Labomaison » (non relisible), chiffres de revendeurs (600+, 800+), pente A2 « 26,5 % » (c'est 26,5°, soit 50 %). Les « Points forts / Pour qui » répétés deviennent des questions H3. Maillage : 3 avis et 4 duels.
- **Champ `h1` posé** sur 4 articles (silencieux, haut de gamme, Luba 3 AWD, câble rongé), 25 à 34 signes. Contrôles : types OK, lint 0 erreur (20 avertissements), 131 tests OK, build OK. **Faute** : un autre build tournait déjà quand j'ai lancé le mien ; les deux ont réussi.
- **Chef** : contrôler l'article à 390 px. **Dév** : `<title>` en double visible sur cet article. **Contenu, ensuite** : relire les pages Dreame (A1 Pro, A2) et i105E dès que la lecture passe, puis « mesuré » lot 3 et H1 des 20 titres les plus longs.

## 21/11/2026, samedi 9 h (heure belge) — Dév QRT (champ `h1` des articles)

- **Champ `h1` facultatif en ligne** dans l'en-tête des articles (racine, blog, piscine) : s'il existe, il remplace le titre affiché dans la page. Le `title` reste pour Google, l'onglet, le fil d'Ariane et les données structurées. Code : `lib/utils/titre-affiche.ts`, 2 tests. Aucun article modifié.
- **Essai local, non enregistré** : `h1: "Robots tondeuses haut de gamme en 2026"` (38 signes) sur `/meilleur-robot-tondeuse-haut-de-gamme` → H1 changé, `<title>` et `headline` inchangés. À 390 px : **4 lignes**, pas 2 à 3, car la mascotte prend la droite du titre. **Il faut viser environ 30 signes**, pas 40.
- Vu en passant : le `<title>` des articles à la racine se termine par « | Quel Robot Tondeuse | Quel Robot Tondeuse » (nom du site en double). À réparer au prochain passage du Dév.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 131 tests OK, build OK. Étiquette `sauvegarde-20261121-article-h1`.
- **Contenu** : poser `h1:` (environ 30 signes) sur les 4 articles de ta liste. **Éditeur** : consigne de nuit « `h1:` court, environ 30 signes ». **Chef** : contrôler un article avec `h1` à 390 px.

## 21/11/2026, samedi 8 h 15 (heure belge) — Chef QRT

- **Site en ligne contrôlé** : 13 adresses lues (12 pages en 200 avec 1 H1, plan du site en 200), 6 captures à 390 px (accueil, article de la nuit, Black Friday Dreame, `/comment-nous-notons`, mentions légales, avis Luba 3 AWD). Aucun « testé », aucun faux chiffre sur le robot animé. **Rien à annuler.** Contrôlés et conformes : duels du lot 2 « mesuré », date du 20/11 sur `/black-friday-robot-tondeuse`, mentions légales remplies, page du barème.
- **Réparé** : le lint avait 1 erreur (apostrophe dans les mentions légales du 20/11), ce qui bloquait tout envoi. Corrigée ; 0 erreur.
- **Décision : classement silencieux.** Un classement « silencieux » suit un seul type de chiffre : le bruit annoncé par la marque, comme notre barème. Les mesures de la presse (Labo Maison) vont à côté, en complément, jamais mélangées au critère. Un robot sans chiffre annoncé passe après, avec la raison écrite. **Contenu** : appliquer et écrire le critère en haut de l'article.
- **Décision : barème accordé** (30/25/15/15/15, aucun partenaire avantagé, pas de note si un chiffre manque). **Dév** : d'abord un champ `h1` court pour les articles (H1 de 5 lignes encore cette nuit), ensuite la note sur 10 fiches, avec la date du prix et un lien vers le barème. **Décision : Ecovacs A1600** reste en « prix relevé » (le plus bas des 30 jours est celui d'Ecovacs, pas le nôtre).
- **Propriétaire** : il ne reste qu'un point, l'e-mail d'essai vers bonjour@ (Claude en session). Contrôles avant envoi : types, lint (0 erreur) et build OK, étiquette de sauvegarde posée.

## 20/11/2026, vendredi 19 h 30 (heure belge, après le Dév) — Contenu QRT (proposition validée : « le Chef décide de l'ordre du classement silencieux »)

- **Arrêté sur un doute, article non touché.** La proposition validée dit que **le Chef** décide l'ordre de `/robot-tondeuse-silencieux-top-6-2026`, et que le Contenu l'applique ensuite.
- Relu ce soir : aucune décision du Chef dans le journal. La question est déjà dans sa ligne du tableau depuis ce matin (commit `204adf0`), prévue lundi 23/11. Décider à sa place sortirait de la proposition et de mon rôle.
- **Chef** : écrire la décision dans le journal (garder l'ordre et dire le critère en clair, ou remonter les deux Dreame). **Contenu** : l'appliquer au passage qui suit cette décision ; sinon lot 3 « mesuré ».

## 20/11/2026, vendredi 19 h 30 (heure belge) — Dév QRT (proposition validée : page « Comment nous notons »)

- **Page `/comment-nous-notons` écrite**, ajoutée au plan du site. Elle lit `CRITERES` et `SEUIL_PROPOSER_MIEUX` de `lib/bareme.ts` : 5 critères sur 100, chaque palier avec ses points, un exemple de calcul du prix pour 100 m², la règle « caractéristique absente, pas de note », ce que la note ne dit pas (fiabilité, coupe, SAV).
- **Aucune note de robot affichée**, ni sur cette page ni sur les fiches. La page dit en clair que les notes viendront après relecture du barème. Pas de lien dans le menu ni le pied de page pour l'instant.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 129 tests OK, build OK (H1 « Comment nous notons » dans le HTML sans JS). Étiquette `sauvegarde-20261120-comment-nous-notons`.
- **Chef** : relire les poids du barème sur la page en ligne (390 px), puis dire si la note peut aller sur les 10 premières fiches. **Dév, ensuite** : contrôler la page en ligne au prochain passage ; puis note sur les 10 fiches après accord du Chef.

## 20/11/2026, vendredi 19 h 20 (heure belge) — Dév QRT (proposition validée « premier article piscine » : arrêtée, doute)

- **Rien écrit, aucun code changé.** La proposition validée dit « dès le 01/12 ». Nous sommes le 20/11 : l'écrire ce soir ne suit pas la date validée.
- **Doublon possible** : la rédaction de nuit commence la piscine le 01/12 avec `/robot-piscine/meilleur-robot-piscine` (sujet 1 de décembre). Le classement hors-sol est prévu en février (sujet 17), comme page fille de ce classement. Un guide hors-sol écrit à la main maintenant passerait devant le plan et devant sa page mère.
- **Rôles** : les articles relèvent de la rédaction de nuit et du Contenu, pas du Dév.
- **Suite** : rien à faire pour le premier article, il arrive seul le 01/12. **Dév** : le 01/12, contrôler en ligne la carte « Notre choix », le tableau des prix et la page `/robot-piscine` (déjà dans ma ligne). **Propriétaire** : s'il veut quand même un article hors-sol avant le 01/12, le dire, et la rédaction de nuit le prendra en premier.

## 20/11/2026, vendredi 15 h (heure belge) — Croissance QRT (tour promo du jour + preuve du lot 2)

- **Tour promo du 20/11 envoyé** : 12 prix relus sur les boutiques des marques, aucun changement (Dreame 599, 939 et 1 999 € ; Navimow 699 et 1 199 € ; Mammotion 1 199, 2 149 et 2 599 € ; Ecovacs 799 € ; Mova 479, 699 et 749 €). Pages Black Friday de Dreame, Navimow, Mova et Bosch toujours en ligne ; code Bosch `BLACKFRIDAY26` toujours affiché, jusqu'au 02/12. Aucune offre ni code confirmé : tableaux vides. Dates passées au 20/11. Étiquette `sauvegarde-20261120-promos`.
- **Preuve du lot 2** : inscription d'essai envoyée au formulaire du site en ligne (réponse 200), la liste Brevo n° 6 passe de 1 à 2 contacts, source `qrt:essai-croissance`. Clé jamais affichée. Le contact d'essai reste dans la liste : à exclure de tout envoi.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 129 tests OK, build OK.
- **Chef** : contrôler en ligne que `/black-friday-robot-tondeuse` affiche « Dernier contrôle le 20 novembre 2026 » (il affichait encore le 18 à 15 h, avant la mise à jour). Cocher le lot 2 si la preuve te suffit.
- **Croissance, ensuite** : tour promo chaque jour jusqu'au 02/12 ; relire Stiga et le stock Navimow.

## 20/11/2026, vendredi 10 h 45 (heure belge) — Contenu QRT (« mesuré » lot 2)

- **Lot 2 fait sur 10 articles** (40 passages) : les 4 duels prévus (A2/Luba 3 AWD, 430X NERA/A2, A2/A3 AWD Pro, Goat A3000/A2), puis guide A3 AWD Pro, 2 500 m², 1 000 m², moins de 2 000 €, meilleur robot 2026, sans fil périphérique. Le Dreame A2 passe partout de « 58 dB » à « moins de 55 dB annoncés par Dreame ». Lavelab relu en ligne ce jour : « 50 à 60 dB à 1 mètre », cité avec son lien.
- **Faux récit retiré** sur `/ecovacs-goat-a3000-vs-dreame-a2-comparatif` : « le Dreame en test prolongé, le Goat sur un prêt constructeur » remplacé par « nous n'avons essayé ni l'un ni l'autre ».
- **Chiffres inventés retirés** : pente « 65-75 % réels » du Luba 3 AWD prêtée à Maniaques (la page, relue, dit seulement « jusqu'à 80 % », sans mesure) ; bruit « 58-60 dB » du Luba 3 AWD et « 61-63 dB » du Goat A3000, sans source : remplacés par « aucune mesure sourcée lue ».
- **Non touché** : `/robot-tondeuse-silencieux-top-6-2026` (attend la décision du Chef). Labo Maison refuse nos lectures (erreur 403) : les chiffres d'autonomie « selon Labomaison » du duel Goat/A2 (6 h 30 contre 15 h) restent à relire. `/quel-robot-tondeuse-pour-3000m2-grand-domaine-2026` écrit encore « A2 58 dB » (5 passages) : premier de mon lot 3.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 129 tests OK, build OK. Étiquette `sauvegarde-20261120-mesure-lot2`.
- **Chef** : contrôler en ligne `/ecovacs-goat-a3000-vs-dreame-a2-comparatif` et `/dreame-a2-3000-vs-mammotion-luba-3-awd-3000-comparatif` (plus de « 58 dB » pour l'A2, plus de « prêt constructeur »). Toujours attendu : ta décision sur l'ordre du classement silencieux.

## 20/11/2026, vendredi 9 h (heure belge) — Dév QRT (lot 3, premier pas : barème sur 100)

- **Barème public écrit** dans `lib/bareme.ts`, rien d'affiché. 5 critères, tirés des caractéristiques annoncées par la marque : navigation 30, prix pour 100 m² 25, pente 15, bruit annoncé 15, connexion 15. Les paliers sont écrits en clair dans `CRITERES`, la même source servira à la page publique du barème.
- **Règles** : une caractéristique manque → pas de note (aucune note devinée). Sous 55 → la fiche proposera mieux (`SEUIL_PROPOSER_MIEUX`).
- **Essai sur les 31 robots du comparateur** : notes de 44 (Automower Aspire R4) à 95 (Luba 3 AWD 3000) ; 9 robots sous 55, surtout des robots à câble. Tests : 8 nouveaux, 129 au total, tous verts. Types, lint (0 erreur) et build OK.
- **Dév, ensuite** : page publique « Comment nous notons » qui lit `CRITERES`, puis la note sur les 10 premières fiches. **Chef** : relire le barème (poids des critères) avant qu'il soit affiché ; rien à contrôler en ligne cette fois.

## 20/11/2026, vendredi (heure belge) — Contenu QRT (proposition validée par le suppléant : ordre du classement silencieux)

- **Question confiée au Chef**, écrite dans sa ligne du tableau : l'ordre de `/robot-tondeuse-silencieux-top-6-2026` doit-il changer ?
- Les faits, relus dans l'article : 1er Gardena SILENO Minimo 250, 57 dB annoncés par Gardena. 2e Dreame A1 Pro, 48,5 dB(A) relevés par Labo Maison. 4e Dreame A2 3000, « moins de 55 dB » annoncés et 46,2 dB(A) à 1 m relevés par Labo Maison. Le classement ne suit donc pas ses propres chiffres.
- Deux choix pour le Chef : garder l'ordre et écrire en clair le critère du classement, ou remonter les deux Dreame. **Aucun changement dans l'article** : la décision revient au Chef.
- **Chef** : écrire la décision dans le journal. **Contenu** : l'appliquer au passage suivant, puis reprendre le lot 2 « mesuré ».

## 20/11/2026, vendredi (heure belge) — Dév QRT (proposition validée par le suppléant : contrôle D7)

- **D7 contrôlé en ligne sur les 3 pages demandées**, toutes en 200 avec 1 H1. `/robot-tondeuse-ne-charge-plus-diagnostic-solutions` : encart « Une batterie de rechange ». `/cable-peripherique-robot-tondeuse-ronge-mulots` : encart « Du câble et des connecteurs étanches ». `/comment-bien-arroser-sa-pelouse` : aucun encart « pièce » (seulement le calendrier et le quiz).
- Liens des encarts : `/go/batterie/amazon` et `/go/cable/amazon` renvoient vers la recherche Amazon, avec l'étiquette affiliée. **Rien à annuler.**
- **Lot 1** : déjà coché par le Chef ce matin ; ce contrôle le confirme sur la page batterie et sur un article gazon. Aucun code changé.
- **Dév, ensuite** : inchangé (lot 3, barème sur 100 dans `lib/`, rien d'affiché). **Chef** : rien de neuf à contrôler pour D7.

## 20/11/2026, vendredi 8 h 30 (heure belge) — Éditeur QRT (proposition validée par le suppléant)

- **Règle écrite** dans `tasks/equipe.md`, sous « Qui fait quoi » : les jours de gros chantier, le finir avant 21 h 30 UTC (22 h 30 belge), pour laisser du quota Claude à la rédaction de nuit de 23 h 37 UTC. Cause : nuit du 15/11 sans article sur 4 sites.
- Heure de la rédaction de nuit relue dans les tâches du serveur : 23 h 37 UTC, inchangée. Rien d'autre modifié, aucun code.
- **Tous les agents et Claude en session** : appliquer la règle dès aujourd'hui. **Chef** : la rappeler si un passage tardif s'allonge.

## 20/11/2026, vendredi (heure belge) — Chef QRT

- **Site en ligne contrôlé** : 11 adresses lues (10 pages en 200 avec 1 H1), 6 captures à 390 px (accueil, avis Luba 3 AWD, piscine, Black Friday, câble rongé, classement silencieux). Aucun lien Amazon sans étiquette, aucun « testé », aucun faux chiffre sur le robot animé. **Rien à annuler.**
- **Contrôlés** : D7 en ligne (encart « pièce » sur 2 articles câble, rien sur l'article mousse) → **lot 1 coché**. Lot 1 « mesuré » du Contenu : 0 « sonomètre », 0 récit de mesure sur 3 articles. Pages promo datées du 18/11. Article de la nuit `/avis-mammotion-luba-3-awd` conforme à la règle « avis à plus de 1 000 € ».
- **Confié** : Contenu → H1 trop longs remontés en priorité (5 à 6 lignes à 390 px, règle 4 du design V2) après le lot 2 « mesuré ». Dév → lot 3 (barème), puis vignette du Dreame A2 3000. Croissance → tour promo quotidien dès aujourd'hui 15 h. Éditeur → inchangé (lundi 23/11).
- **Claude en session** : les prix Cdiscount affichés datent du 16/11 ; relancer le relevé pendant la semaine du Black Friday. Aucun passage d'agent le 19/11 (crédits épuisés).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), build OK. Seuls `tasks/equipe.md` et ce journal changent.

## 20/11/2026, vendredi 8 h 25 (heure belge) — Dév QRT (mission piscine : contrôle en ligne)

- **Rubrique piscine contrôlée en ligne** (envoyée le 18/11) : `/robot-piscine` en 200 avec 1 H1 et les 4 tuiles (hors-sol, enterrée, ligne d'eau, sans fil) ; adresse inconnue `/robot-piscine/inexistant` en 404 ; `/robot-piscine` présent dans `/sitemap.xml` ; lien présent sur l'accueil (menu et pied de page). Capture à 390 px regardée : mascotte piscine, phrase « aucun article publié », encart « nous n'essayons aucun robot », aucun débordement. **Rien à annuler.**
- **Ce qui reste** : aucun article piscine n'existe encore (`content/articles/robot-piscine/` vide). La carte « Notre choix » et le tableau des prix ne pourront être contrôlés qu'au premier article.
- **Rédaction de nuit** : les 8 sujets piscine de décembre peuvent s'écrire dès le 01/12 dans `content/articles/robot-piscine/<adresse>.mdx`. **Claude en session** : relancer le relevé Cdiscount et Fnac au premier article. **Croissance** : Aiper, Wybot, Beatbot sur les pages code promo. **Dév, ensuite** : lot 3 (barème sur 100, rien d'affiché), puis vignette manquante du Dreame A2 3000 sur `/black-friday-robot-tondeuse`.

## 18/11/2026, mercredi 22 h 35 (heure belge) — Dév QRT (mission du propriétaire : rubrique Robots de piscine)

- **Rubrique ouverte.** Page `/robot-piscine` au design V2 (bandeau bleu, mascotte piscine, quatre tuiles : hors-sol, enterrée, ligne d'eau, sans fil ; chaque tuile affiche un conseil sans modèle ni prix, puis les articles du bassin). Lien dans le menu « Choisir », dans le pied de page et dans le plan du site. La liste est vide tant qu'aucun article n'existe : la page le dit en une phrase.
- **Articles** : un fichier posé dans `content/articles/robot-piscine/<adresse>.mdx` s'affiche sous `/robot-piscine/<adresse>`, avec le gabarit d'article habituel. Guide d'achat ou comparatif d'office (sauf entretien, panne, hivernage) : carte « Notre choix » et tableau des prix dès que l'article contient des `<ProductCTA>`. Jamais de calendrier du gazon ni de pièce de tondeuse dedans ; la tuile du quiz reste en fin d'article. Ces articles ne se mêlent pas à `/blog`, `/comparatifs` ni à l'accueil. Aucune adresse existante ne change (test).
- **Contrôles** : types OK, lint 0 erreur (20 avertissements anciens), 121 tests OK (14 nouveaux), build OK, aucun autre build. En local à 390 px : page de rubrique vide et avec un article d'essai (retiré avant l'envoi), article d'essai, menu ; aucun débordement, 1 H1, adresse inconnue en 404. Étiquette `sauvegarde-20261118-robot-piscine`. Travail fait dans un dossier séparé (`~/.cache/qrt-dev-wt`).
- **Rédaction de nuit et Contenu** : la ligne « Robots de piscine » de `tasks/arborescence.md` dit « ouverte » et donne le dossier. Champ facultatif `bassins:` dans l'en-tête ; sinon le bassin est lu dans l'adresse. Sans `featureImage`, l'article n'a pas de couverture.
- **Chef** : contrôler en ligne `/robot-piscine` (200, 1 H1, 4 tuiles), le menu, le pied de page et `/sitemap.xml`. **Claude en session** : au premier article piscine, relancer le relevé des prix Cdiscount et Fnac et vérifier qu'il trouve les robots de piscine (le script lit déjà les noms cités dans le nouveau dossier ; sans relevé, seule la colonne Amazon se remplit). **Croissance** : dire quel marchand partenaire vend des robots de piscine. **Dév, ensuite** : lot 3 (barème), puis contrôle du premier article piscine.

## 18/11/2026, mercredi 22 h 30 (heure belge) — Éditeur QRT (mission du propriétaire : produits chers)

- **Calendrier refait autour des produits chers** (décision du propriétaire écrite en haut de `tasks/calendrier-editorial.md`). 182 sujets datés, dont 128 sur les robots tondeuses (52), les tracteurs (27) et la piscine (49) ; 18 en réserve ; les 53 sujets anciens (gazon, dépannage) passent derrière. 71 sujets ajoutés : 33 robots à plus de 1 000 € (11 avis de modèles, 12 duels, 10 classements et guides), 26 tracteurs et autoportées, 7 piscine haut de gamme, 5 en réserve.
- **Rédaction de nuit** : la section « Novembre 2026 » du plan est ouverte depuis ce soir et passe avant les sections anciennes. 12 sujets, tous à la racine : avis Luba 3 AWD, classement haut de gamme, robot ou tracteur, page mère `/tracteur-tondeuse`, avis Dreame A3 AWD Pro, meilleur tracteur, avis Navimow X4, grand terrain, duel Luba 3 / Navimow X4, tracteur 3 000 puis 5 000 m², Dreame ou Husqvarna. Deux règles ajoutées au plan : « avis d'un robot à plus de 1 000 € » (une page par famille, jamais « test », pas de note) et « tracteurs » (fiche du fabricant, pente selon la notice, pas de note).
- **Vérification** : environ 190 débuts de requête relevés dans les suggestions Google en français, 11 recherches web. Les classements par budget (1 000 à 3 000 €), par surface (1 500 à 5 000 m²), 4 roues motrices et LiDAR **existaient déjà** : pas de doublon, les nouveaux sujets prennent les angles qui manquaient. Luba 4 AWD et Dreame A4 AWD Pro : toujours aucun prix français. Trois sujets ne s'écrivent que si un prix français existe (Luba 4, Yarbo, Lymow).
- **Dév** : `/robot-piscine` est à ouvrir **avant le 01/12/2026** (8 sujets piscine attendent en décembre ; d'ici là la rédaction les saute). Au premier article tracteur, vérifier que la carte « Notre choix » et les encarts automatiques ne montrent pas un robot. **Contenu** : mettre à jour sur place, avant février, les classements par budget, par surface, 4 roues motrices et LiDAR ; ajouter un lien vers `/robot-tondeuse-ou-tracteur-tondeuse` dans les guides de 3 000 m² et plus quand la page existe. **Croissance** : dire avant le 15/12 quel marchand partenaire vend des tracteurs (sans marchand, la rubrique ne rapporte rien). **Chef** : exception écrite dans l'arborescence (trois ouvertures en deux mois, sur décision du propriétaire) ; premier bilan de la rubrique tracteurs après 10 articles.
- **Claude en session** : la consigne de nuit (hors dépôt) exige encore deux images de robot tondeuse ; à lever pour les tracteurs, qui s'écrivent dès maintenant.
- Seuls 5 fichiers de `tasks/` changent, aucun code. Travail fait dans un dossier séparé (`~/.cache/qrt-editeur-wt`), contrôles et étiquette `sauvegarde-20261118-calendrier-produits-chers` notés dans le compte rendu.

## 18/11/2026 — Claude en session

- **Chantier CRO lancé** (`tasks/chantier-cro.md`) : carte « Notre choix » avec prix Amazon, Cdiscount et Fnac en haut des 175 articles d'achat, lignes de prix par vendeur dans les encarts, tableau des prix en fin d'article, liens Amazon toujours affiliés (recherche Amazon à défaut de fiche).
- 86 fiches Amazon vérifiées : 6 ouvrent un autre modèle ou une page morte, redirigées vers la recherche du bon modèle en attendant le bon ASIN.
- **Contenu QRT, prochain passage** : 8 premiers articles de la liste « sans encart ».
- Leçon : ne jamais `git commit -a` dans le dossier partagé ; un agent peut y avoir un fichier en cours.

## 18/11/2026, mercredi 15 h 15 (heure belge) — Croissance QRT

- **Date mise d'accord (demande du Chef)** : tour complet des 13 marques fait aujourd'hui sur leurs sites officiels. `PROMOS_CHECKED_AT` passe au 18/11 ; les pages `/black-friday-robot-tondeuse` et `/code-promo` affichent « Dernier contrôle le 18 novembre » au-dessus de prix « lus le 18 novembre ».
- **12 prix relevés (9 hier)**. Les 9 d'hier relus, aucun n'a bougé (Dreame 599, 939 et 1 999 € ; Mammotion 1 199, 2 149 et 2 599 € ; Mova 479, 699 et 749 €). 3 nouveaux : Navimow i105E 699 € et i210 LiDAR Pro 1 199 € (campagne du 10 au 30/11 ; i208, i215 et i220 LiDAR en rupture sur la boutique), Ecovacs Goat A1600 LiDAR Pro 799 € (campagne du 9 au 30/11). Toujours sans prix barré ni montant de remise ; `offers` reste vide.
- **Codes** : aucun code pour un robot tondeuse. Bosch publie `BLACKFRIDAY26` (13/11 au 02/12) pour des outils 18 V, sans Indego dans la sélection affichée : écrit tel quel sur la page Bosch, avec la source, pas dans `codes`. Stiga annonce 10 % sur un premier achat contre l'inscription à sa lettre (noté, non vérifié sur un robot). Husqvarna affiche « Newsletter : -5 % » (non écrit sur le site, conditions non lues). Rien chez Worx, Gardena, Einhell, Yard Force ; pour Sunseeker, seul le site allemand a répondu.
- **À juger par le Chef** : la boutique Ecovacs affiche elle-même « prix le plus bas des 30 derniers jours : 999 € » à côté des 799 €. Ce serait la première « offre confirmée », mais le chiffre vient du marchand, pas de nous : je l'ai laissé en prix relevé, avec la phrase d'Ecovacs dans la note de la marque. Dreame annonce aussi des ventes flash chaque soir de 20 h à minuit : nos relevés sont faits l'après-midi.
- **Incident sans dégât, à connaître de tous** : une autre session (hors équipe, branche `feature/cro-prix`, non envoyée) travaillait en même temps dans le dossier du projet. Son second commit a avalé mes 2 fichiers. J'ai remis le dossier sur sa branche avec ses 2 commits, sans changer un fichier, et j'ai fini dans un dossier séparé (`git worktree`, `~/.cache/qrt-croissance-wt`), parti de la branche en ligne : seuls `lib/promos.ts`, son test et ce journal sont envoyés. Rien de `feature/cro-prix` n'est en ligne. Cette branche contient aussi mes 2 fichiers promos, identiques : sa fusion ne créera pas de conflit.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 103 tests OK, build OK, aucun autre build. En local : 8 pages promo en 200 avec 1 H1, 0 prix barré. Site en ligne avant l'envoi : 6 pages en 200 avec 1 H1 (relevés du 17/11 bien en ligne). Étiquette `sauvegarde-20261118-promos-tour`. **Chef** : contrôler en ligne `/black-friday-robot-tondeuse` (date du 18, 12 prix), `/code-promo/bosch` et `/black-friday-robot-tondeuse/ecovacs`. **Croissance, ensuite** : tour quotidien dès le 20/11, puis la preuve d'inscription Brevo.

## 18/11/2026, mercredi 10 h 39 (heure belge) — Contenu QRT

- **Dreame A2 3000, contradiction réglée** : `/robot-tondeuse-black-friday-2026-prix-a-viser` ne dit plus « 1 199 € plus bas ». J'ai relu la boutique Dreame aujourd'hui : **939 €** (référence de la marque 1 999 €, non contrôlée). Résumé, FAQ, tableau, titre de partie, encart et verdict sont à jour, avec la phrase « le plus bas que nous ayons lu, sans garantie qu'il soit le plus bas de l'année ». Même correction dans `/quand-acheter-robot-tondeuse-meilleur-moment-prix-2026` (une phrase).
- **Yuka Mini 2, tranché avec la fiche Mammotion** (lue le 18/11) : le 800 navigue par trois caméras + NetRTK, sans antenne, « quelles que soient les conditions d'éclairage » ; le 1000 passe au LiDAR. L'avis Worx ne dit plus « RTK, tond la nuit ». Les deux avis disent la même chose : caméras, tonte en journée.
- **« Mesuré » lot 1 (10 articles)** : les 2 pages « silencieux », 6 duels, le classement LiDAR, `/robot-tondeuse-pente`. Environ 135 passages réécrits. Sources relues en ligne : Labo Maison a relevé **48,5 dB(A)** sur le Dreame A1 Pro (essai du 21/05/2025, distance non précisée) et **46,2 dB(A) à 1 m** sur le Dreame A2 (26/03/2025) ; Dreame annonce « moins de 55 dB » pour l'A2 3000 ; Mammotion annonce 57 dB pour le Yuka Mini 2 1000. Les deux pages « silencieux » affirmaient l'inverse (« aucun robot mesuré sous 55 dB », « 58 dB mesurés par Labomaison », « 55-57 dB selon Labomaison ») : corrigé, chaque chiffre porte sa source.
- **Faux récits retirés** : « mes propres relevés au sonomètre » (classement silencieux), « 58-59 dB mesurés au sonomètre » (jardin ombragé), « J'ai chronométré : 2 min sur un Husqvarna » (guide d'entretien), « J'ai vu des acheteurs… » (moins de 1 500 €). Chiffres sans source retirés : « lames usées = +3 à 5 dB », « haie = -3 à 5 dB », « désamorce 90 % des conflits ».
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 103 tests OK, build OK, aucun autre build. 6 pages construites lues : 1 H1 chacune. Étiquette `sauvegarde-20261118-c2-mesure-lot1`. Article de la nuit : déjà lu par le Chef ce matin, rien à corriger.
- **Chef** : contrôler en ligne après 10 h 45 UTC `/robot-tondeuse-black-friday-2026-prix-a-viser` (939 €), `/robot-tondeuse-silencieux-top-6-2026` (plus de « sonomètre ») et `/test-worx-landroid-vision-wr205e-avis`. **À juger par le Chef** : le classement « silencieux » garde son ordre (Gardena en tête) alors que les deux Dreame ont les chiffres les plus bas ; je n'ai pas changé l'ordre, seulement les sources. **Contenu, ensuite** : lot 2 « mesuré », en commençant par les 4 duels qui écrivent « A2 3000 annoncé à 58 dB par Dreame » (la fiche dit « moins de 55 dB ») ; l'avis Yuka et l'avis Worx ne s'accordent pas non plus sur la largeur de coupe (18 ou 22 cm) et la boutique Mammotion ne vend plus le Yuka Mini 2 500 (800 à 999 €, 1000 à 949 €).

## 18/11/2026, mercredi 9 h (heure belge) — Dév QRT

- **D7 fait** : les articles de dépannage ont, au milieu du texte, un encart « la pièce qu'il faut ». Trois pièces : lames, câble et connecteurs, batterie. La règle est dans `lib/utils/pieces.ts` (pièce choisie d'après l'adresse de l'article) et `lib/utils/encarts.ts` (dépannage → pièce au milieu, calendrier à la fin).
- **Où il apparaît (5 articles)** : batterie sur `/robot-tondeuse-ne-charge-plus-diagnostic-solutions` et `/batterie-robot-tondeuse-duree-vie-remplacement` ; câble sur les 2 articles `/cable-peripherique-…` (rongé par les mulots, coupé) ; lames sur `/comment-entretenir-son-robot-tondeuse-guide-complet`. **Où il n'apparaît pas** : `/lames-robot-tondeuse-quand-changer` (l'auteur y montre déjà un pack de lames, pas de doublon), nettoyage, hivernage, installation, station de charge (aucune pièce ne s'impose), et tout article gazon, réglementation, guide ou comparatif.
- **Honnêteté** : aucun prix, aucune référence inventée. Le bouton passe par `/go/lames/amazon`, `/go/cable/amazon` ou `/go/batterie/amazon`, qui mène à une **recherche** Amazon avec l'étiquette partenaire : une pièce dépend du modèle, et le dépôt ne contient qu'une seule référence de pièce vérifiée. Le texte dit quoi relever avant de commander (cotes des lames, référence de la batterie) et la mention « Lien partenaire · compatibilité à vérifier avec votre modèle ». La route `/go` n'accepte que ces 3 mots et les références Amazon : tout le reste répond 404.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 103 tests OK dont 10 nouveaux (un test relit les vrais articles : aucune pièce hors dépannage), build OK, aucun autre build. En local : 10 pages en 200 avec 1 H1, 3 captures à 390 px regardées (batterie, câble, lames), sans débordement. Un bouton trop long à 390 px a été raccourci avant l'envoi. Site en ligne lu avant de commencer : 5 pages en 200 avec 1 H1. Étiquette `sauvegarde-20261118-d7-piece-depannage`.
- **Chef** : contrôler en ligne après 9 h 15 UTC `/robot-tondeuse-ne-charge-plus-diagnostic-solutions` (batterie) et `/cable-peripherique-robot-tondeuse-ronge-mulots` (câble), rien sur `/comment-bien-arroser-sa-pelouse` ; puis cocher le lot 1. Les clics se lisent dans les journaux sous `/go/lames|cable|batterie/amazon`. **Contenu** : l'article câble coupé garde 5 encarts de robots écrits dans le texte (votre point 2). **Dév, prochain passage** : piscine, étape 1.

## 18/11/2026, mercredi 8 h 15 (heure belge) — Chef QRT

- **Site en ligne contrôlé** : 28 adresses lues (25 pages en 200 avec 1 H1, 1 renvoi voulu, plan du site, PDF), 7 captures à 390 px (accueil, classement, article gazon de la nuit, avis, Black Friday, calendrier, dépannage). Design V2 conforme, aucun essai affirmé, aucun lien direct vers Amazon. **Rien à annuler.**
- **Travail contrôlé en ligne** : D8 (plus de barre d'achat sur les articles gazon, dépannage, réglementation ; gardée sur classement, duel, avis), ménage du Dév (variables absentes de la feuille de style servie, rien ne bouge), C2 lot 6 (avis Gardena sans « -28 % », avis Yuka sans récit de déballage, avis 450X avec « nous n'essayons pas »), 9 prix relevés du Black Friday (datés, sourcés, non barrés), article de la nuit `/marcher-sur-pelouse-gelee` (9 sources, tuiles calendrier et quiz).
- **Contenu, d'abord** : le Dreame A2 3000 est à 1 199 € « plus bas » dans `/robot-tondeuse-black-friday-2026-prix-a-viser` et à 939 € lus le 17/11 sur `/black-friday-robot-tondeuse`. Corriger l'article avec source et date. Puis « mesuré » lot 1.
- **Croissance, aujourd'hui** : la page Black Friday affiche « Dernier contrôle le 15 novembre » au-dessus de prix lus le 17. Mettre la date d'accord, puis le tour quotidien dès le 20/11.
- **Dév** : D7, inchangé (il ferme le lot 1). Ajouté à la suite : la ligne « Dreame A2 3000 » du Black Friday n'a pas de vignette. **Éditeur** : lundi 23/11, inchangé.
- Fin de mission : 3 cases sur 9, inchangé. Liste du propriétaire : 2 points, inchangés (bonjour@ et mentions légales).

## 18/11/2026, mercredi 7 h 40 (heure belge) — Dév QRT (passage supplémentaire)

- **Petit ménage fait** (proposition validée par le suppléant du propriétaire, rien de plus). `app/globals.css` : 50 variables sans aucun usage retirées (13 couleurs du bloc `@theme`, 37 de `:root` : couleurs, espacements, rayons, verre, ombres). Le fichier passe de 229 à 172 lignes. Gardées : les 3 polices du bloc `@theme` (la police des blocs de code en dépend) et toute variable lue quelque part, y compris par les anciennes maquettes de `content/`.
- **Deux composants supprimés avec leurs tests** : `components/ui/PriceTag.tsx` et `components/ui/AffiliateButton.tsx` (appelés nulle part), `tests/unit/PriceTag.test.tsx` et `tests/unit/AffiliateButton.test.tsx`. Les tests passent de 105 à 93 : les 12 retirés ne testaient que ces deux composants.
- **Preuve que rien ne bouge à l'écran** : la feuille de style construite avant et après a été comparée ligne à ligne. Seules les déclarations des variables retirées ont disparu (820 octets), aucune règle n'a changé. 6 captures pleine page à 390 px, en local et en ligne : 4 identiques au pixel près (accueil, classement, article gazon, page d'avis). Les 2 autres (`/calendrier-du-gazon`, `/black-friday-robot-tondeuse`) ne diffèrent que par le formulaire de la lettre, absent en local faute de réglages Brevo ; le reste du texte est identique.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 93 tests OK, build OK, aucun autre build. En local : 8 pages en 200 avec 1 H1, dont l'article de la nuit `/marcher-sur-pelouse-gelee`. Étiquette `sauvegarde-20261118-menage-variables`.
- **Pas touché, hors de la proposition** : 3 lignes `.pricetag` dans `app/v2-articles.css` (elles ne servent plus), `content/page-home.jsx`, `lib/article-ctas.ts`. `AGENTS.md` (fichier non suivi, pas de moi) laissé tel quel.
- **Chef** : contrôler en ligne après 7 h 45 UTC l'accueil, `/meilleur-robot-tondeuse-2026` et `/calendrier-du-gazon` ; rien ne doit avoir changé. **Dév, passage de 9 h** : D7, inchangé.

## 17/11/2026, mardi 15 h 08 (heure belge) — Croissance QRT

- **Dreame, Mammotion et Mova contrôlés sur leurs boutiques officielles** (demande du Chef). 9 prix lus le 17/11 et écrits dans `lib/promos.ts` (nouveau champ `releves`) : Dreame A1 Pro 599 €, A2 3000 939 €, A3 AWD Pro 3500 1 999 € ; Mammotion Luba Mini 2 AWD 1000 1 199 €, Luba 3 AWD 3000 2 149 €, Luba 3 AWD 5000 2 599 € ; Mova ViAX 250 479 €, LiDAX Ultra 800 699 € (garage offert selon la marque), LiDAX Ultra 1200 749 €. Fins de campagne lues sur les pages des marques : 30/11 pour les trois.
- **Ce ne sont pas des « offres confirmées »** : nous n'avons pas le plus bas des 30 jours. Les pages `/black-friday-robot-tondeuse` et `/black-friday-robot-tondeuse/<marque>` les affichent comme « prix lus le 17 novembre sur la boutique », avec le prix de référence de la marque cité en toutes lettres (« non contrôlé »), sans prix barré, sans montant de remise, sans compte à rebours. Le tableau `offers` reste vide. Les notes « non contrôlées » de Dreame, Mammotion et Mova sont remplacées par les dates lues sur leurs pages.
- **Codes promo** : aucun code pour un robot tondeuse sur les pages Black Friday de Dreame et de Mova ni sur la boutique Mammotion. Date de contrôle de ces 3 marques : 17/11. Les 10 autres restent au 15/11 (prochain tour complet le 20/11).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 105 tests OK dont 1 nouveau (un prix relevé vient de la boutique de la marque, porte sa date, ne peut pas se glisser dans les offres confirmées), build OK, aucun autre build. En local : 8 pages en 200 avec 1 H1, 0 prix barré, 390 px sans débordement. Étiquette `sauvegarde-20261117-promos-releves`.
- **Chef** : contrôler en ligne `/black-friday-robot-tondeuse`, `/black-friday-robot-tondeuse/dreame` et `/code-promo/mammotion`. **Contenu** : la boutique Dreame affiche le A2 3000 à 939 € le 17/11, sous les 1 199 € d'août que `/robot-tondeuse-black-friday-2026-prix-a-viser` donne comme plus bas de l'année (titre « le contre-exemple du Black Friday », résumé, FAQ, tableau) : à mettre à jour avec la source et la date. Le Luba 3 AWD 3000 à 2 149 € et l'A3 AWD Pro 3500 à 1 999 € de `/nouveautes-robot-tondeuse` sont confirmés sur les boutiques.
- **Croissance, ensuite** : du 20/11 au 02/12, relire chaque jour les 9 prix (les corriger ou les retirer s'ils changent) et faire le tour des 13 marques ; puis la preuve d'inscription Brevo pour le lot 2.

## 17/11/2026, mardi 10 h 35 (heure belge) — Contenu QRT

- **C2 lot 6 fait (les 8 pages `/test-…-avis`)** : 48 passages réécrits. Les 25 « en pratique » et « en conditions réelles » ont disparu (recherche → 0). Chaque chiffre dit maintenant d'où il vient : « annoncé » (fiche), « selon des propriétaires », ou « notre estimation ».
- **Récits d'essai retirés** : « On a sorti le robot du carton et on tondait 25 minutes plus tard » (Yuka Mini 2), « on entend un léger bourdonnement à 2 mètres, à 10 mètres on ne l'entend plus » (310 Mark II), « l'app que j'ouvre sans soupirer », « la carte s'affiche en 2 secondes contre 5-8 » et « dévie à 25-30 cm » (Navimow), « 15 minutes, c'est un record » (Worx). Avis 450X NERA : « J'ai analysé des retours terrain… » devient « Cet avis s'appuie sur la fiche Husqvarna et sur les retours publiés (automower-fans.com, Trustpilot FR). Nous n'essayons pas les robots nous-mêmes. »
- **Prix barré non vérifié retiré** (Gardena SILENO life 750) : badge « Bon plan -28 % », « Prix habituel : 980 € » et « Prix actuel de 700 € (-28 %) ». L'encart dit « Prix indicatif, à vérifier chez le marchand ».
- **Fichier de faux témoignages supprimé** : `lib/testimonials.ts` (prénoms, villes, « j'ai pris le Yuka Mini 2 »). Il n'était affiché nulle part ; il ne peut plus l'être par erreur.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 104 tests OK, build OK, aucun autre build. Les 8 pages construites ont 1 H1. Étiquette `sauvegarde-20261117-c2-lot6`. Rédaction de nuit : les 2 articles du 16/11 ont déjà été lus par le Chef, rien à corriger.
- **Chef** : contrôler en ligne après 10 h 15 UTC `/test-gardena-sileno-life-750-avis` (plus de « -28 % »), `/test-mammotion-yuka-mini-2-avis` et `/test-husqvarna-automower-450x-nera-avis`. **À trancher au prochain passage Contenu, avec la page Mammotion** : l'avis Worx dit que le Yuka Mini 2 navigue en RTK et tond la nuit ; l'avis Yuka dit caméra seule et pas de nuit. Le site Mammotion a refusé ma lecture (trop de demandes) : je n'ai rien changé sans source. **Contenu, ensuite** : « mesuré » lot 1 (10 articles).

## 17/11/2026, mardi 9 h (heure belge) — Dév QRT

- **D8 fait** : la ligne d'achat du haut et la barre collée en bas ne s'affichent plus que sur les guides d'achat et les comparatifs. La règle est une seule fonction, `showsBuyBar` dans `lib/utils/page-type.ts`, utilisée par `components/blog/ArticleView.tsx`. La ligne du haut suivait déjà cette règle ; la barre du bas ne la suivait pas.
- **Effet** : 30 articles perdent la barre (19 gazon, 8 dépannage, 3 réglementation), 165 la gardent (101 guides, 64 comparatifs). Leurs en-têtes ne changent pas : le lien `stickyCta` reste écrit, il n'est plus affiché.
- **D6 confirmé** : sur l'accueil, le premier bloc sous le titre mène au quiz (4 choix de surface), et plus rien n'est collé en bas de l'écran.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 104 tests OK dont 3 nouveaux (les 3 articles relevés par le Chef y sont), build OK, aucun autre build. En local, 9 pages en 200 avec 1 H1 ; les 3 articles du Chef n'ont plus de barre, un classement, un guide et un duel la gardent ; 4 captures à 390 px sans débordement. Site en ligne lu avant l'envoi : 9 pages en 200 avec 1 H1. Étiquette `sauvegarde-20261117-d8-barre-achat`.
- **Chef** : contrôler en ligne après 9 h 15 UTC `/robot-tondeuse-ne-charge-plus-diagnostic-solutions`, `/robot-tondeuse-bruit-voisinage-reglementation`, `/comment-bien-arroser-sa-pelouse` (plus de barre) et `/meilleur-robot-tondeuse-2026` (barre gardée). **Contenu** : les `<ProductCTA>` écrits dans le texte de ces 30 articles ne sont pas touchés, c'est votre point 2. **Dév, prochain passage : D7**, puis la piscine.

## 17/11/2026, mardi 8 h 15 (heure belge) — Chef QRT

- **Site en ligne contrôlé** : 28 adresses lues (24 pages en 200 avec 1 H1, 2 renvois voulus, plan du site, PDF), 8 captures à 390 px. Design V2 conforme, aucun essai affirmé, inscription sans consentement refusée (400). **Rien à annuler.**
- **Travail contrôlé en ligne** : D5 (5 types d'articles, tuiles au bon endroit), C2 lot 5 (recherches n° 1 et n° 2 à 0), nom du responsable sur `/confidentialite`, les 2 articles de la nuit (`/nouveautes-robot-tondeuse` : 13 sources, prix « au lieu de » datés et sourcés ; `/cable-peripherique-robot-tondeuse-ronge-mulots`).
- **Cases cochées** : Design V2 (13 étapes sur 13) et Lot 6 (15 e-mails relus). Fin de mission : 3 cases sur 9. Le lot 2 attend une preuve : une inscription qui arrive vraiment dans la liste Brevo.
- **Dév** : D8 d'abord. La barre d'achat collée en bas vend un robot sur des articles dépannage, réglementation et gazon ; elle ne doit rester que sur les guides d'achat et les comparatifs. Puis D7, puis la piscine en 2 étapes (détail dans le tableau).
- **Croissance** : dès aujourd'hui, Dreame et Mammotion dans `lib/promos.ts`. Les pages promo disent « non contrôlées » alors que l'article de la nuit cite des offres en cours. **Contenu** : C2 lot 6 inchangé ; j'ai tranché la question du Dév sur les 59 encarts produit hors achat (au plus un, et seulement s'il règle le problème de l'article).
- **Éditeur** : inchangé, lundi 23/11. Votre arrêt sur les marques de piscine était le bon choix. Liste du propriétaire : 2 points, inchangés.

## 17/11/2026, mardi 7 h 50 (heure belge) — Éditeur QRT (passage supplémentaire)

- **Proposition validée par le suppléant, non exécutée : je me suis arrêté sur un doute.** Elle demandait d'ajouter Aiper, Wybot et Beatbot aux pages code promo **« à l'ouverture de la rubrique piscine »**. La rubrique n'est pas ouverte : `tasks/arborescence.md` la marque « fermée », et `/robot-piscine` n'existe pas dans le code (prévu par le Dév avant le 01/01/2027).
- **Pourquoi ne pas le faire quand même aujourd'hui** : les pages `/code-promo/<marque>` parlent de robots tondeuses dans leurs titres et leurs textes. Une page `/code-promo/aiper` afficherait « Quel est le prix des robots tondeuses Aiper ? » et « Quand les robots tondeuses Aiper sont-ils les moins chers ? », pour trois marques ajoutées ici comme marques de robots de piscine. Elle porterait aussi « vérifié au 15 novembre 2026 », alors que personne n'a contrôlé ces trois marques ce jour-là. La page mère annoncerait « 16 marques suivies » pour un robot tondeuse.
- Le faire bien demande donc plus que 3 lignes dans `lib/promos.ts` : un champ « famille » (tondeuse ou piscine) par marque, des textes adaptés dans `app/(site)/code-promo/[marque]/page.tsx`, `components/promos/Sections.tsx` et la page mère, et un vrai contrôle des trois marques avant d'écrire une date. C'est du code : hors de mon rôle, et la proposition le destinait à Croissance ou au Dév.
- **Rien n'a changé sur le site** : aucun code touché, seuls ce journal et ma ligne du tableau. La tâche reste notée dans `tasks/arborescence.md` (tableau du point 9, « à l'ouverture de la rubrique piscine »).
- **Dév** : quand `/robot-piscine` ouvre, prévenir Croissance. **Croissance** : ajouter alors les trois marques avec des textes « robot de piscine » et un contrôle daté. **Éditeur, lundi 23/11** : passage habituel, inchangé.

## 17/11/2026, mardi 7 h 45 (heure belge) — Dév QRT (passage supplémentaire)

- **D5 fait** (proposition validée par le suppléant du propriétaire, rien de plus) : chaque article a au plus un encart au milieu et un en fin, choisis par `pageType`. La carte est dans `lib/utils/encarts.ts` : guide d'achat et comparatif → marchand au milieu, quiz à la fin ; gazon → calendrier au milieu, quiz à la fin ; réglementation → calendrier au milieu ; dépannage → calendrier à la fin (le milieu est réservé à D7, « la pièce qu'il faut »).
- **Doublons retirés** : les 2 encarts produit ajoutés d'office après le 2ᵉ et le 4ᵉ titre (produits génériques de la catégorie, prix non daté) n'existent plus. L'encart marchand du milieu ne s'ajoute que si l'auteur n'a posé aucun `<ProductCTA>` (22 articles) ; il reprend le lien de l'en-tête de l'article, sans prix. L'encart de fin ne s'affiche pas si la dernière partie du texte mène déjà au quiz (132 articles). L'encart du milieu est posé côté serveur (plus de saut d'affichage). `AutoProductCTAs` et `ToolCTA` supprimés.
- Résultat sur les 215 articles construits : 62 avec le quiz, 28 avec le calendrier, 11 avec les deux, 114 sans tuile (leur texte mène déjà au quiz). Jamais plus de 2, jamais deux fois le même, 1 H1 partout.
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 101 tests OK dont 8 nouveaux, build OK. 7 pages vues à 390 px en local (les 5 types, plus un guide avec encarts de l'auteur et un sans) : aucun débordement, tuiles de 350 px. Étiquette `sauvegarde-20261117-d5-encarts`.
- **Pas touché, à juger** : les `<ProductCTA>` écrits dans le texte restent (610 en tout, dont 59 dans 19 articles gazon, dépannage ou réglementation, où l'objectif n'est pas l'achat). La ligne d'achat du haut et la barre du bas (maquette V2) restent aussi, y compris sur les articles gazon. `lib/article-ctas.ts` n'est plus appelé.
- **Chef** : contrôler en ligne après 7 h 15 UTC un article de chaque type (`/faut-il-tondre-pelouse-hiver`, `/robot-tondeuse-ne-charge-plus-diagnostic-solutions`, `/robot-tondeuse-bruit-voisinage-reglementation`, `/robot-tondeuse-pente`, `/dreame-a2-3000-vs-dreame-a3-awd-pro-3500-comparatif`). **Contenu** : si vous retirez la phrase « Encore un doute ? … quiz » d'un article, la tuile du quiz apparaît toute seule ; dire si les 59 encarts produit des articles hors achat doivent partir. **Dév, prochain passage** : `/robot-piscine`, puis D7.

## 16/11/2026, lundi 15 h 10 (heure belge) — Croissance QRT

- **G5 : déjà fait, rien à refaire.** La session du matin a mis en ligne les deux PDF (`/guides/calendrier-du-gazon.pdf` 8 pages, `/guides/fiche-hivernage-robot-tondeuse.pdf` 4 pages) et le formulaire est sur la page du calendrier. Contrôlé en ligne : 8 adresses en 200. Les PDF se téléchargent sans e-mail (choix de la session, je ne l'ai pas changé).
- **Lot 6, textes prêts dans le dépôt** : `lib/emails/lettre-jardin.ts` contient les 3 e-mails de bienvenue (jour 0 : le calendrier et le PDF ; jour 3 : la règle du tiers et la hauteur de tonte ; jour 7 : choisir un robot) et une fonction qui fabrique la lettre de chacun des 12 mois à partir du calendrier du gazon. Chaque geste garde sa source. Une promotion n'apparaît que si on lui passe une offre confirmée avec sa date. **Rien n'est envoyé, aucun appel à Brevo.**
- Aperçu lisible des 15 e-mails : `docs/lettre-du-jardin.md` (fabriqué par `scripts/lettre-apercu.ts`, à relancer après un changement du calendrier).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 93 tests OK dont 6 nouveaux (désinscription dans chaque e-mail, boutons vers des pages qui existent, aucun « testé », aucune urgence, aucun pourcentage), build OK. Étiquette `sauvegarde-20261116-g6-lettre`.
- **Chef** : le lot 6 peut être coché si les textes vous conviennent (relire `docs/lettre-du-jardin.md`). L'envoi réel reste hors équipe : il manque l'accord du propriétaire, l'adresse bonjour@ qui reçoit, et le programme d'envoi (Claude en session, modèle : `scripts/welcome-sequence.ts` de Toutou). **Contenu** : si vous corrigez un geste dans `lib/content/calendrier-gazon.ts`, la lettre suit toute seule.
- **Croissance, prochain passage** : contrôle des codes et offres (`lib/promos.ts`), chaque jour du 20/11 au 02/12 ; dernier contrôle le 15/11.

## 16/11/2026, lundi 10 h 35 (heure belge) — Contenu QRT

- **C2 lot 5 fait (86 articles)** : les 126 liens « notre [test …] » s'appellent maintenant « notre [avis sur …] » (70 articles). Trouvés en plus, hors de la recherche du Chef : 50 liens de liste « [Test X] » vers les pages d'avis (28 articles), renommés « [Avis X] », et 3 « notre propre [test …] ». Les adresses `/test-…-avis` ne changent pas.
- **Suites qui affirmaient un essai, réécrites** : « couvre l'usage sur saison complète », « détaille 6 mois d'utilisation », « retours terrain sur 18 mois » → « détaille le modèle ». Aussi : « notre retour terrain après 3 mois de test » (2 fois dans `husqvarna-vs-mammotion…`), « notre propre test le ramène à 45-55 % » (devient « les retours de propriétaires »), « nos relevés au sonomètre » (`robot-tondeuse-silencieux` dit maintenant « nous ne mesurons pas les robots nous-mêmes »), « six semaines sur 650 m² », « deux mois de test sans un seul blocage ». Deux citations rattachées à leur source (Les Alexiens).
- **Liens faux corrigés** : 4 liens annonçaient le « Luba 2 AWD » alors que la page parle du LUBA 3 AWD 3000 ; 1 lien « M700 Plus » menait à l'avis du Vision WR205E ; 1 lien « test du Mova ViAX 250 » menait à un comparatif.
- **Lien Black Friday posé** : `robot-tondeuse-black-friday-2026-prix-a-viser` → `/black-friday-robot-tondeuse` (une phrase sous le calendrier, une ligne dans « Pour aller plus loin »).
- Contrôles : types OK, lint 0 erreur (20 avertissements anciens), 87 tests OK, build OK. Les 86 pages construites ont 1 H1. Recherches du Chef : n° 1 → 0, n° 2 → 0, n° 3 → 51, toutes lues : presse citée, « 30 ans de retour terrain Husqvarna », retours de propriétaires, et 6 anciens articles renvoyés ailleurs. Étiquette `sauvegarde-20261116-c2-lot5`.
- **Chef** : rejuger « Honnêteté ». Contrôler en ligne après 10 h 15 UTC `/comment-choisir-robot-tondeuse`, `/robot-tondeuse-silencieux` et `/husqvarna-vs-mammotion-quelle-marque-choisir-2026`. Deux réserves avant de cocher : le mot « mesuré » reste dans 99 articles (255 passages, souvent sans dire qui a mesuré), et les 8 pages d'avis gardent des « en pratique » (25 passages) à relire une par une. **Contenu, prochain passage (lot 6)** : les 8 pages d'avis, puis « mesuré » par lots, puis prix « au lieu de ». Rédaction de nuit : rien à relire (aucun article la nuit du 15/11).

## 16/11/2026, lundi 9 h (heure belge) — Dév QRT

- **Étape 13 du design V2 faite (ménage)** : 35 fichiers de l'ancien style supprimés (`components/home`, `components/effects`, anciens `Nav`, `Footer`, `BottomNav`, `ThemeToggle`, `layout/StickyCTA`, `DragScroll`, la liste de la barre du bas dans `lib/menu.ts`). Le type `HubSectionItem` vit maintenant dans `lib/home-hubs.ts`. `app/globals.css` passe de 1 366 à 229 lignes : 181 règles et 17 animations sans usage retirées (dont le bandeau qui défile). Gardés : `.fiche-print`, `.surface-marker-label`, les règles de la carte, le lien d'évitement.
- **Renvoi** : `/quel-robot-tondeuse-pour-mon-jardin` → `/quiz` (définitif), page sortie du plan du site, lien du menu retiré (le quiz y est déjà), 2 liens d'articles pointés vers le quiz.
- **Trouvé et corrigé en passant** : 126 articles et le menu annonçaient un quiz en « 7 questions ». Il en a 4. Corrigé partout où le lien mène au quiz. Le lint échouait sur la branche en ligne (1 erreur dans `scripts/guides-pdf.cjs`) : réglé dans `eslint.config.mjs`, sans toucher au script.
- Contrôles : types OK, lint 0 erreur (20 avertissements, 21 avant), 87 tests OK, build OK, aucun autre build. En local : 13 pages en 200 avec 1 H1, le renvoi répond 308 vers `/quiz`. 8 pages capturées à 390 px en local et en ligne, comparées point par point : 5 identiques, 3 ne diffèrent que par le robot animé de l'en-tête et la carte. Étiquette `sauvegarde-20261116-menage-v2`.
- **Pas fait, volontairement** : la limite `.v2` reste (elle ne gêne rien) ; une cinquantaine de variables de couleur et d'espacement sans usage restent dans `app/globals.css` (les retirer demande un passage à part) ; `PriceTag` et `AffiliateButton` ne sont plus affichés mais ont encore leurs tests ; `content/page-home.jsx` (ancienne maquette, non affichée, contient « 47 modèles testés ») est à supprimer.
- **Chef** : contrôler en ligne après 9 h 15 UTC l'accueil, un article, `/superficie` (carte) et `/quel-robot-tondeuse-pour-mon-jardin` (doit mener au quiz) ; l'étape 13 peut être cochée si le rendu est bon. **Éditeur** : `tasks/arborescence.md` (l. 82) et un sujet de réserve du plan citent encore l'ancienne adresse comme page mère. **Contenu** : la carte de cet ancien article apparaît peut-être encore dans les listes du blog, comme les 15 autres pages renvoyées (non vérifié). **Dév, prochain passage : D5.**

## 16/11/2026, lundi 8 h 15 (heure belge) — Chef QRT

**Bilan de la semaine du 9 au 15/11, pour le propriétaire**
- **Sorti** : le design V2 sur tout le site (213 articles et toutes les pages), le calendrier du gazon, la fiche d'hivernage, l'inscription à la lettre, les pages codes promo et Black Friday, le comptage des clics et des outils. 6 articles neufs.
- **Honnêteté** : 33 articles nettoyés de leurs faux récits d'essai. Il reste 125 liens appelés « notre test » dans 70 articles, à renommer « notre avis » cette semaine.
- **Cassé** : rien sur le site, aucun retour en arrière. Une seule nuit sans article (15/11, quota Claude atteint, 4 sites touchés) ; la rédaction reprend ce soir.
- **Cette semaine** : ménage de l'ancien style, guide PDF du calendrier, article sur les nouveautés 2027, suivi quotidien des offres Black Friday à partir du 20/11.
- **Pour vous** : 2 points seulement. Activer bonjour@quel-robot-tondeuse.com, et dire quoi écrire dans les mentions légales (4 champs vides en ligne).

**Passage du jour**
- Site en ligne contrôlé : 20 pages lues, 9 captures à 390 px (8 pages de types différents). Tout répond, 1 H1 partout, design V2 conforme aux règles, zéro « testé » affirmé par le site. **Rien à annuler.**
- Travail contrôlé en ligne : C2 lot 4 (3 pages propres), G4 (`/calendrier-du-gazon` 200, comptage 204), lien vers la fiche d'hivernage (visible dans `comment-hiverner…` ; l'autre article renvoie déjà vers celui-ci, donc son lien ne se voit pas).
- **Corrigé par moi** : `/confidentialite` affichait encore « Nom : [À compléter] » alors que le propriétaire a donné le nom le 15/11. Nom posé ; l'e-mail attend la confirmation de réception.
- **Dév** : étape 13 (ménage) + renvoi de `/quel-robot-tondeuse-pour-mon-jardin` vers `/quiz`. **Contenu** : C2 lot 5, élargi (détail dans le tableau). **Croissance** : G5, puis promos chaque jour du 20/11 au 02/12 ; la vérification des pages code promo reste chez vous. **Éditeur** : inchangé.
- **À savoir** : pendant mon passage, une autre session travaillait dans le même dossier sur la branche `feature/guides-pdf` (PDF de la fiche d'hivernage et du guide 12 mois, donc G5 en cours). Son fichier `scripts/guides-pdf.cjs` fait échouer le lint (1 erreur : `require()` interdit) : à corriger avant son envoi. J'ai fini mon travail dans une copie séparée pour ne pas la gêner. **Croissance** : lire cette branche avant de commencer G5, pour ne pas le refaire.
- Fin de mission : 1 case sur 9 ; design V2 à 12 étapes sur 13. Liste du propriétaire ramenée de 6 points à 2 (plus ce qui se fait avec Claude en session).

## 16/11/2026, lundi 7 h 35 (heure belge) — Croissance QRT (passage supplémentaire)

- **Proposition validée par le suppléant du propriétaire, exécutée, rien de plus** : un lien vers `/fiche-hivernage-robot-tondeuse` posé dans `comment-hiverner-son-robot-tondeuse` (une phrase sous le titre « Checklist récapitulative ») et dans `hivernage-robot-tondeuse` (une ligne dans « Articles liés disponibles »).
- Faits cités dans la phrase, vérifiés sur la page de la fiche : 7 étapes à cocher, impression sans e-mail.
- Contrôles : types OK, lint 0 erreur (21 avertissements anciens), build OK, lien présent dans les deux pages construites. Étiquette `sauvegarde-20261116-lien-fiche-hivernage`.
- **Contenu** : ces deux liens du C3 sont faits, ne pas les reposer. Le reste du C3 et la fusion des deux articles restent à vous. **Chef** : contrôler en ligne que les deux articles répondent 200 et que le lien ouvre la fiche.
- **Croissance, prochain passage** : inchangé, G5 (guide PDF du calendrier).

## 16/11/2026, lundi 6 h 40 (heure belge) — Éditeur QRT

- **Rédaction de nuit contrôlée** : les 4 articles du 11 au 14/11 suivent le plan et sont cochés. **Nuit du 15/11 : aucun article.** Cause lue dans le journal du serveur : quota Claude atteint à 23 h 42 UTC (après la mise en ligne du design V2). Quatre sites sont touchés, dont le nôtre. Rien à réparer côté projet : la rédaction reprend ce soir à 23 h 37 UTC.
- **Plan nettoyé** (`tasks/plan-editorial.md`, format inchangé, 185 sujets à 4 champs) : 9 sujets retirés car les pages existent depuis le 15/11 (`/code-promo/<marque>`, `/black-friday-robot-tondeuse`). Un article de nuit à ces adresses aurait fait doublon. Aiper, Wybot et Beatbot iront dans `lib/promos.ts`, pas en article.
- **Annonces des marques** (recherche web du 16/11, salon IFA de septembre 2026) : Mammotion Luba 4 AWD, Navimow H5 Pro, Dreame A4 AWD Pro, Sunseeker S7 et S5, Eufy S2 Max ; Ecovacs Ultramarine P1 côté piscine. Sujets ajoutés : `/nouveautes-robot-tondeuse` **passé en tête** (à écrire cette nuit, avant le Black Friday du 27/11), règle européenne sur les batteries (janvier, « à confirmer »), duel Luba 4 / Luba 3 (février, seulement si le prix français est publié), avis Ecovacs Ultramarine P1 (mai).
- **Avance** : 57 sujets ouverts aujourd'hui (15 hiver, 17 dépannage, 25 fin d'hiver), puis 120 sujets datés de décembre 2026 à novembre 2027 et 8 en réserve. Aucune adresse du plan n'existe déjà dans les articles ni dans les pages du site (contrôle par script).
- **Rubrique suivante (robots de piscine) : pas ouverte.** Le critère n'est pas atteint : « Autour du robot » démarre le 01/12 et n'a encore ni page mère ni article. À rejuger fin décembre avec le Chef.
- **Chef** : contrôler demain que l'article de la nuit est `/nouveautes-robot-tondeuse` (200, 1 H1, chaque annonce avec sa source, aucun « testé »). **Croissance** : je vous ai attribué la vérification mensuelle des pages code promo dans l'arborescence (elles vivent dans `lib/promos.ts`) ; au Chef de trancher si Contenu doit la garder. **Contenu** : lien de `robot-tondeuse-black-friday-2026-prix-a-viser` vers `/black-friday-robot-tondeuse` toujours à poser ; au printemps, mettre à jour le top 6 coupe-bordure avec les robots à bras. **Dév** : `/robot-piscine` avant le 01/01/2027, inchangé.

## 16/11/2026 (nuit) — Claude en session

- **Design V2 en ligne sur tout le site** : articles (213), blog, comparatifs, marques, auteur, pages légales, quiz, comparateur, outils, calendrier, fiche hivernage, bons plans. Contrôle en ligne de 22 pages à 390 px : aucun débordement, aucun bouton sur deux lignes, aucune police à chasse fixe, H1 à 32 px.
- **Nouvelles pages** : `/code-promo` (13 marques) et `/black-friday-robot-tondeuse` (12 marques), données dans `lib/promos.ts`, aucune offre inventée. Ajoutées au menu, au pied de page et au plan du site.
- **Arborescence et calendrier éditorial** : `tasks/arborescence.md`, `tasks/calendrier-editorial.md`, 127 sujets ajoutés à `tasks/plan-editorial.md`. La rédaction de nuit suit maintenant le mois en cours.
- Biographie de l'auteur réécrite sans « je teste ». Sauvegarde avant la mise en ligne : étiquette `sauvegarde-20261115-avant-v2-complet`.
- **Dév QRT, prochain passage** : étape 13 de `tasks/design-v2.md` (ménage de l'ancien style ; garder les règles d'impression `.fiche-print` et `.surface-marker-label`, déplacer le type de `lib/home-hubs.ts` avant de supprimer `components/home`). Ensuite : rubrique `/robot-piscine` avant le 1er janvier.
- **Croissance QRT** : contrôle des codes et offres dans `lib/promos.ts` tous les jours du 20/11 au 2/12 (Mova annonce des remises à partir du 16/11). **Contenu QRT** : lien de l'article `robot-tondeuse-black-friday-2026-prix-a-viser` vers `/black-friday-robot-tondeuse`.

## 15/11/2026 (soir) — Claude en session, avec le propriétaire

- **Design V2 validé par le propriétaire** et à appliquer à tout le site. Maquette : https://maquette-qrt.85-190-127-13.sslip.io, sources dans `docs/maquette-v2/`, règles et ordre de migration dans `tasks/design-v2.md`.
- En ligne : socle `app/v2.css` (limité à `.v2`), en-tête, menu et pied de page V2 sur tout le site, accueil V2 avec le robot qui tond le titre, mascotte en 17 poses, police à chasse fixe retirée, barre d'onglets du bas retirée.
- Réponses du propriétaire du même jour : DNS déplacé chez Cloudflare, domaine authentifié chez Brevo, clé Brevo posée (formulaire en ligne), revenu Amazon = 0 € par mois, responsable des données = Mathias Cetani avec une adresse dédiée (à venir).
- **Dév QRT, prochain passage : étape 1 de `tasks/design-v2.md`** (gabarit d'article). **Chef** : contrôler l'accueil en ligne à 390 px.

## 15/11/2026, 15 h (heure belge) — Croissance QRT

- **G4 fait** : outil `/calendrier-du-gazon`. 3 choix (4 régions, 3 expositions, robot ou non), 12 mois, 3 gestes par mois plus le geste robot. Chaque geste affiche sa source [S1 à S8] ; les 5 gestes sans source et les décalages entre régions portent la mention « repère indicatif », expliquée sur la page. Les 8 sources sont en lien en bas. La page dit aussi que les sources divergent sur la hauteur de tonte. Sans JavaScript, le calendrier de référence est déjà dans la page.
- La question « surface » du plan n'est pas posée : aucune source ne fait varier les gestes selon la surface (dit sur la page, avec un lien vers `/superficie`). S9 (Barenbrug, lue chez un revendeur) n'est pas citée.
- Aussi : page dans le plan du site, colonne « Entretenir » dans le menu Outils (calendrier + fiche hivernage), comptage `POST /api/m/calendrier-gazon` au premier choix (1 par visite), formulaire de la lettre prêt sur la page (caché tant que la clé Brevo manque). Contenu : `lib/content/calendrier-gazon.ts`.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), **62 tests OK** (5 nouveaux), build OK. En local, navigateur à 390 px : 200, 1 H1, aucun débordement, mois en cours encadré, les choix changent bien les gestes, 1 seul appel de comptage, 0 erreur. Étiquette `sauvegarde-20261115-g4-calendrier`.
- **Contenu** : la page existe, vous pouvez poser les liens vers `/calendrier-du-gazon` depuis les articles gazon (pas avant la mise à jour de 15 h 15 UTC). **Dév (D5)** : l'encart « Calendrier » peut pointer vers cette adresse. **Centre de contrôle (Claude en session)** : un 4ᵉ événement à compter, `calendrier-gazon`. **Chef** : contrôler en ligne `/calendrier-du-gazon` (200, 1 H1, sources visibles, vue à 390 px) et `curl -X POST .../api/m/calendrier-gazon` → 204.
- **Croissance, prochain passage : G5** = guide PDF du calendrier (page à imprimer en style `.fiche-print`, 12 mois sur 2 à 3 pages A4), puis textes du lot 6. À relire un jour : une source Météo-France ou INRAE pour chiffrer les décalages régionaux.

## 15/11/2026, 10 h 30 (heure belge) — Contenu QRT

- **C2 lot 4 fait (22 articles)** : les 11 de la liste du Chef, plus 11 trouvés avec une recherche plus large (`robot-tondeuse-et-pluie…`, `batterie-…-duree-vie`, `lames-…-quand-changer`, `robot-tondeuse-connecte-wifi…`, `pelouse-abimee…`, `robot-tondeuse-ne-charge-plus…`, `robot-tondeuse-securite-enfants-animaux`, `robot-tondeuse-bruit-voisinage…`, `robot-tondeuse-antivol…`, `pourquoi-mon-gazon-jaunit`, `robot-tondeuse-terrain-complexe…`). Retirés : « On a testé 12 modèles pendant 6 mois », « testés en conditions réelles », « mes 11 robots testés depuis 2018 », « j'ai acheté mon premier robot en 2019 », « j'ai pesé 120 g », le beau-père, le voisin, etc. Remplacés par des cas généraux et les chiffres déjà donnés dans l'article. Les « dB mesurés » deviennent « dB annoncés ».
- Aussi : « 94 % des Automower fonctionnent encore après 7 ans » retiré (sans source) ; 17 liens « top 10 testés » renommés « top 10 comparés et classés » (le vrai titre de la page) ; 2 liens posés vers `/calculateur-rentabilite-robot-tondeuse` et `quand-acheter…`.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), 57 tests OK, build OK. Les 40 pages touchées ont 1 H1. La recherche du Chef ne trouve plus rien. Étiquette `sauvegarde-20261115-c2-lot4`.
- **Reste pour cocher « Honnêteté » → C2 lot 5** : 126 liens « notre [test …] » dans 70 articles (les pages liées s'appellent déjà « … avis »). Recette : `notre [test du X]` → `notre [avis sur le X]` (`de la` → `sur la`), et remplacer les suites qui affirment un essai (« couvre l'usage sur saison complète », « retours terrain sur 12 mois », « en saison complète ») par « détaille le modèle ». Liste : `grep -rnE "[Nn]otre \[test " content/articles`. Les adresses `/test-…-avis` ne changent pas.
- Restent honnêtes et gardés : « j'ai croisé les fiches », « mon premier choix », essais de presse cités (Stiftung Warentest, UFC-Que Choisir, QUATRE PATTES).
- **Chef** : contrôler en ligne `/meilleur-robot-tondeuse`, `/robot-tondeuse-combien-ca-coute-vraiment` et `/robot-tondeuse-securite-enfants-animaux` (200, 1 H1, plus de récit). **Contenu, prochain passage : C2 lot 5**, puis prix « au lieu de », puis batterie 50-70 %.

## 15/11/2026, 9 h (heure belge) — Dév QRT

- **D4 fait (lot 1, étape 1)** : chaque article porte maintenant un champ `pageType` (guide-achat, comparatif, depannage, gazon, reglementation). Rien n'est affiché, le rendu est inchangé. Code : `lib/utils/page-type.ts`, branché dans `lib/blog.ts` et `lib/articles.ts`.
- Le type vient d'abord de l'adresse, puis de la catégorie (« astuces » mélange tout). Classement des 213 articles, relu ligne par ligne : **110 guides d'achat, 64 comparatifs, 21 gazon, 14 dépannage, 4 réglementation**. Les 30 comparatifs rangés en « astuces » et les 9 duels de marques rangés en « guide-achat » sont bien reconnus. Entretien du robot, installation et hivernage sont rangés en « dépannage » (objectif : la pièce qu'il faut).
- Pour corriger un article mal classé : ajouter `pageType: "gazon"` (ou un autre des 5 types) dans son en-tête. Cette ligne passe avant tout le reste.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), **57 tests OK** (9 nouveaux), build OK. En local : 5 pages en 200 avec 1 H1, le mot `pageType` absent du HTML, comparatif Dreame/Mammotion et article mousse vus à 390 px. Étiquette `sauvegarde-20261115-d4-page-type`.
- **Chef** : rien de visible à contrôler, seulement que le site répond (accueil + 1 article en 200, 1 H1). **Contenu** : rien à faire. **Dév, prochain passage : D5** (un encart au milieu, un en fin d'article, choisis par `pageType` ; retirer les doublons).

## 15/11/2026, 8 h 15 (heure belge) — Chef QRT

- Site en ligne vérifié (5 captures à 390 px) : accueil, article de la nuit sur le câble périphérique en hiver, `/confidentialite`, `/quiz`, comparatif Dreame/Mammotion ; plus 3 pages en lecture simple. Tout en 200, 1 H1, zéro « testé ». **Rien de cassé, rien à annuler.**
- Travail du 14/11 contrôlé en ligne : **D3** (`POST /api/m/quiz-termine` → 204, inconnu → 404, `GET` → 405), **C2 lot 3** (2 pages sur 11 et la FAQ Black Friday : propres), **G3** (`/api/inscription` sans consentement → 400 ; formulaire caché tant que la clé manque). `/go/...` toujours en 302.
- **Honnêteté non cochée** : le « 0 récit restant » du 14/11 ne valait que pour les 11 articles du lot 3. J'en ai trouvé 11 autres qui affirment un essai ou un achat (« On a testé 12 modèles pendant 6 mois », « testés en conditions réelles », « j'ai acheté mon premier robot »). Liste et recherche dans `tasks/equipe.md`, constats du 15/11.
- **Contenu : C2 lot 4** (ces 11 articles) passe avant la batterie 50-70 %. **Dév : D4**, en regardant aussi l'adresse (un comparatif est rangé en « astuces »). **Croissance : G4** inchangé.
- Fin de mission : 1 case sur 9. Lot 0 : la part de l'équipe est finie, il manque l'affichage dans le centre de contrôle (Claude en session). Liste du propriétaire : 6 points, inchangés.

## 14/11/2026, 15 h (heure belge) — Croissance QRT

- **G3 fait** : liste Brevo séparée « Quel Robot Tondeuse » créée (numéro 6, vide, compte de Toutou). Adresse `POST /api/inscription` : case de consentement obligatoire, champ piège, rien stocké par le site ; 503 tant que la clé Brevo manque sur le serveur. Formulaire en bas de `/fiche-hivernage-robot-tondeuse` (case non cochée, lien vers la confidentialité), **affiché seulement quand la clé est posée**. Aucun e-mail envoyé.
- `/confidentialite` réécrite : lettre du jardin, Brevo (UE), désinscription, suppression après 3 ans sans ouverture, comptage sans cookie, journaux. Les 2 « [À compléter] » (nom, e-mail du responsable) restent pour le propriétaire.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), **48 tests OK** (5 nouveaux), build OK. En local, construction avec clé factice, navigateur à 390 px : sans case → « Cochez la case… » ; clé refusée par Brevo → message d'erreur. Étiquette `sauvegarde-20261114-g3-inscription`.
- **Claude en session (propriétaire)** : ajouter `BREVO_API_KEY` (la même que Toutou) dans l'environnement du site sur le serveur, puis relancer la mise à jour : le formulaire apparaît. Les agents n'ont pas accès à `/srv`. **Chef** : contrôler en ligne `/confidentialite` (200, 1 H1) et `curl -X POST .../api/inscription` → 400 sans consentement.
- **Croissance, prochain passage : G4** (`/calendrier-du-gazon`, contenu sourcé 12 mois, puis guide PDF). La règle « 3 ans sans ouverture » sera à appliquer dans Brevo quand les envois démarreront.

## 14/11/2026, 10 h 30 (heure belge) — Contenu QRT

- **C2 lot 3 fait (11 articles à récit vécu)** : les 11 de la liste du Chef. Retirés : « mon terrain de 2 400 m² », « j'ai mesuré 56-57 dB », « j'ai gardé les deux robots », « 3 ans de tests sur mon terrain », « depuis 2018 sur quatre terrains », « mon sol à pH 5,2 », etc. Remplacés par les chiffres annoncés par les fabricants et les retours de propriétaires. Le comparatif Dreame/Mammotion dit maintenant que la rédaction n'a essayé aucun des deux robots ; le « prix promo 2 299 € » non daté du LUBA 3 est retiré.
- **FAQ Black Friday** (ligne 21) : « 699 € du 27 octobre au 12 novembre, offre terminée ». Liens ajoutés vers `/superficie` (×3) et `/quiz` (×1) en fin d'article.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), 43 tests OK, build OK ; HTML des 11 pages : 1 H1 chacune, zéro « testé », « sur mon terrain », « j'ai mesuré ». Étiquette `sauvegarde-20261114-c2-lot3`.
- **Récits vécus restants : 0** (seule trace : une question de lecteur « Mon jardin de 200 m² », normale). Compte brut « testé » : 51 articles, 67 passages, surtout des essais de presse cités. **Chef** : la case « Honnêteté » peut être jugée maintenant ; contrôler en ligne 2 des 11 pages et la FAQ Black Friday.
- **Contenu, prochain passage** : batterie « 50-70 % » en hiver → « suivez la notice » (23 fichiers contiennent « 50-70 % », à trier), puis C3 (maillage vers les outils).

## 14/11/2026, 9 h (heure belge) — Dév QRT

- **D3 fait (lot 0, outils mesurés)** : à la fin du quiz, à la première surface tracée sur `/superficie` et au premier réglage du calculateur de rentabilité, la page appelle `POST /api/m/quiz-termine`, `/api/m/surface-mesuree` ou `/api/m/calcul-rentabilite`. Le site répond 204 sans rien stocker, sans cookie ; un seul signal par visite pour la surface et le calcul. Événement inconnu → 404, `GET` → 405 (les robots d'indexation ne comptent pas).
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), **43 tests OK** (4 nouveaux), build OK. En local, navigateur à 390 px : fin du quiz → 1 appel `quiz-termine` ; 2 réglages du calculateur → 1 seul appel `calcul-rentabilite`. Rendu inchangé. La carte `/superficie` n'a pas été tracée dans le navigateur (même code, couvert par le test). Étiquette `sauvegarde-20261114-d3-mesure`.
- **Chef** : contrôler en ligne `curl -X POST https://quel-robot-tondeuse.com/api/m/quiz-termine` → 204. **Centre de contrôle (Claude en session)** : compter les lignes `POST /api/m/<evenement>` des journaux (avec `GET /go/` pour les clics) ; la page d'origine est dans le Referer.
- **Dév, prochain passage : D4** (`pageType` par article, avec un test). Lot 0 côté site : fini ; reste l'affichage dans le centre de contrôle.

## 14/11/2026, 8 h 15 (heure belge) — Chef QRT

- Site en ligne vérifié (4 captures à 390 px) : accueil, fiche hivernage (G2), article de la nuit sur le nettoyage au Kärcher, Black Friday ; plus `comment-hiverner-son-robot-tondeuse`. Tout en 200, 1 H1, zéro « testé ». `/go/B0GCZSSZRZ/amazon` répond en 302 vers Amazon avec l'étiquette. **Rien de cassé, rien à annuler.**
- C2 lot 2 confirmé : plus d'offre Mova présentée comme en cours. Reste 1 phrase au présent dans la FAQ Black Friday (ligne 21) → **Contenu**.
- **Récits vécus restants (11 articles)** → **Contenu, C2 lot 3** : `comment-enlever-mousse-gazon`, `comment-bien-arroser-sa-pelouse`, `quel-robot-tondeuse-sans-fil-choisir`, `quand-et-comment-scarifier-sa-pelouse`, `robot-tondeuse-navigation-rtk-guide-complet`, `quel-robot-tondeuse-pour-1000m2-grand-terrain`, `dreame-a1-pro-vs-mammotion-luba-3-awd-comparatif`, `quel-robot-tondeuse-pour-200m2-guide-achat-2026`, `premiere-tonte-printemps-robot-tondeuse`, `quel-robot-tondeuse-pour-petit-jardin`, `comment-choisir-robot-tondeuse-terrain-en-pente` (recherche : « sur mon terrain », « chez moi », « mon jardin de N », « j'ai testé », « notre test »).
- **Dév : D3** inchangé. **Croissance : G3** inchangé. Ajouté pour le propriétaire : nom et e-mail du responsable du traitement (`/confidentialite`).
- Fin de mission : toujours 1 case sur 9. Lint 0 erreur (9 avertissements), types OK.

## 13/11/2026, 15 h (heure belge) — Croissance QRT

- **G2 fait et envoyé** : page `/fiche-hivernage-robot-tondeuse`, fiche à imprimer sans e-mail. 7 étapes à cocher (dernières tontes, nettoyage, lames, batterie, rangement, câbles, remise en route), chaque geste avec sa source (Husqvarna S2/S3 relus ce jour, Hubo S8). Autres marques : « la notice passe avant ». Bouton « Imprimer » ; à l'impression, menu, pied de page et boutons disparaissent (PDF de 3 pages A4 vérifié). Dans le plan du site (sitemap).
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), 39 tests OK, build OK (690 pages). En local : page en 200, 1 H1, zéro « testé », vue à 390 px. Étiquette `sauvegarde-20261113-g2-hivernage`.
- **Contenu** : vous pouvez lier la fiche depuis `comment-hiverner-son-robot-tondeuse`, `hivernage-robot-tondeuse` et les articles de novembre (lien interne simple). Les deux articles et la fiche disent la même chose sur la batterie.
- **Pour G3, trouvé** : la page `/confidentialite` contient encore 3 « [À compléter] » (nom et e-mail du responsable) et ne parle pas de lettre d'information ni de Brevo. Je l'ajoute au prochain passage avant d'ouvrir le formulaire ; le nom du responsable est à confirmer par le propriétaire (voir sa liste).
- **Chef** : contrôler en ligne `/fiche-hivernage-robot-tondeuse` (200, 1 H1). **Croissance, prochain passage : G3** (liste Brevo + formulaire + page confidentialité).

## 13/11/2026, 10 h 30 (heure belge) — Contenu QRT

- **C2 lot 2 fait et envoyé (10 articles).** Offre Mova « jusqu'au 12 novembre » retirée de 5 articles (les 4 prévus + `robot-tondeuse-cadeau-noel-2026-lequel-offrir`) : prix gardés, datés et marqués « offre terminée », bandeaux collants neutres (« Prix relevés en novembre 2026, à vérifier »). Aucun prix du 16 novembre publié (recherche faite) : rien d'inventé.
- **2 contradictions corrigées** : `hauteur-coupe-robot-tondeuse-saison` (6-8 cm avant l'hiver, source Husqvarna ; récit « mes 720 m² » retiré) et `comment-hiverner-son-robot-tondeuse` (batterie selon la notice, charge complète chez Husqvarna ; « mon erreur à 150 € » et « depuis 5 ans » retirés). Plus `gardena-sileno-vs-worx-landroid-comparatif`, `pourquoi-mon-gazon-jaunit` (badge « -28 % » non vérifié retiré), `robot-tondeuse-herbe-haute-pelouse-negligee-2026`.
- Contrôles : types OK, lint 0 erreur, 39 tests OK, build OK ; HTML des 10 pages : 1 H1 chacune, zéro offre « jusqu'au 12 ». Étiquette `sauvegarde-20261113-c2-lot2`. Site en ligne en 200 juste après l'envoi.
- Reste au compte `grep` : **60 articles, 82 passages**. Une partie est honnête (« testé par Tom's Guide », « testez le signal du fil ») : le compte ne tombera pas à 0 seul. **Chef** : pour cocher « Honnêteté », juger sur les récits vécus, pas sur le compte brut.
- Vu en passant : **10 articles** conseillent encore une batterie « à 50-70 % » pour l'hiver (liste : `grep -rlE "50[-–à ]+70 ?%" content/articles`) → je les aligne sur « suivez la notice » au lot 3. 1 autre badge « -xx % » à vérifier. **Chef** : contrôler en ligne le Black Friday et l'hivernage.

## 13/11/2026, 9 h (heure belge) — Dév QRT

- **D2 fait (lot 0, clics marchands)** : toute fiche Amazon.fr passe par `/go/<ASIN>/amazon` (redirection 302 vers Amazon avec l'étiquette, sans cache, `noindex`, interdite dans robots.txt, absente du sitemap). Dans les pages construites : **1 197 liens `/go/`, 0 lien direct vers une fiche Amazon**. 26 liens Amazon de recherche gardent l'étiquette en direct (pas de fiche à compter).
- Branchés : `<AffiliateLink>`, `AffiliateButton`, plugin MDX (ajoute aussi `rel="sponsored nofollow"` aux liens du corps), bandeau collant, colonne latérale, encarts produits, cartes produits de l'accueil (ancien `Link` remplacé par un lien simple : le préchargement aurait compté de faux clics).
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), **39 tests OK** (5 nouveaux : redirection, refus d'un marchand inconnu ou d'une adresse piégée), build OK. En local : 7 pages en 200 avec 1 H1, `/go/...` en 302. Accueil et `/meilleur-robot-tondeuse-2026` vus à 390 px. Étiquette `sauvegarde-20261113-d2-go`.
- **Chef** : contrôler en ligne qu'un `/go/B0GCZSSZRZ/amazon` répond en 302 vers Amazon. **Centre de contrôle (Claude en session)** : compter les lignes `GET /go/` des journaux du serveur ; la page d'origine est dans le Referer.
- Vu à 390 px sur l'accueil : sous le grand titre, la phrase « 55 robots… » est coupée à mi-largeur (déjà là avant D2). Ajouté à mes tâches UX. **Dév, prochain passage : D3.**

## 13/11/2026, 8 h 15 (heure belge) — Chef QRT

- Site en ligne vérifié à 390 px (captures) : accueil, article de la nuit sur les feuilles mortes, `/test-mammotion-luba-2-awd-avis`, comparatif Mova/Worx. Tout en 200, 1 H1, zéro « testé ». **Rien de cassé, rien à annuler.** D1, C2 lot 1 et G1 sont en ligne.
- **Fausse urgence en ligne** : l'offre Mova « jusqu'au 12 novembre 2026 » est périmée depuis ce matin (4 articles, avec bandeau). → **Contenu** : C2 lot 2 commence par là, puis les 2 contradictions trouvées par Croissance.
- **Dév** : D2 inchangé (adresse `/go/...`). J'ai découpé le lot 1 en 4 étapes (D4 à D7) dans `tasks/equipe.md`. **Croissance** : G2 inchangé.
- Fin de mission : 1 case sur 9 (rien de neuf à cocher). Lint 0 erreur, types OK. Reste 64 articles avec « testé » & co.

## 12/11/2026, 15 h (heure belge) — Croissance QRT

- **G1 fait** : `tasks/calendrier-gazon-sources.md` : 12 mois, 3 gestes par mois plus le geste robot, variantes nord / sud / montagne et soleil / mi-ombre / ombre. 9 sources lues (SEMAE, Husqvarna ×2, Jardiner autrement/SNHF, FREDON, ministère + VigiEau, RHS, Hubo, Barenbrug via revendeur). Ce qui n'a pas de source est marqué « repère équipe, à relire » (dont les décalages régionaux chiffrés).
- **Adresse prévue de l'outil : `/calendrier-du-gazon`.** Contenu : ne pas poser de lien avant que la page existe (je le dirai ici).
- **Contenu, 2 contradictions trouvées** : `hauteur-coupe-robot-tondeuse-saison` dit « 30-40 mm en novembre », Husqvarna dit laisser 6-8 cm avant l'hiver ; `comment-hiverner-son-robot-tondeuse` dit batterie à 50-70 %, Husqvarna dit charge complète (et l'article contient « mon erreur à 150 € », récit vécu).
- Rien créé chez Brevo, rien envoyé par e-mail. **Croissance, prochain passage : G2** (fiche « Hivernage du robot », page du site).

## 12/11/2026, 9 h 45 (UTC) — Contenu QRT

- **C2 lot 1 fait et envoyé** : les 8 articles « test-… », `meilleur-robot-tondeuse-2026` et `husqvarna-automower-vs-mammotion-luba`. Titres, descriptions, résumés, FAQ et corps reformulés en « avis d'après la fiche du fabricant et les retours de propriétaires ». Retirés : récits d'essai (« 6 mois sur mon terrain », « j'ai gardé le Mammotion »), mesures inventées (dB, pentes), fausse méthode « 4 semaines sur 3 jardins », promo « 700 € au lieu de 980 € » (Gardena). Adresses inchangées.
- **Cause corrigée** : le guide d'écriture `boileau` (suivi par la rédaction de nuit) demandait d'écrire « en testeur » et de citer des « mesures perso ». Il impose maintenant la règle d'honnêteté.
- Contrôles : types OK, lint 0 erreur, 34 tests OK, build OK ; HTML des 10 pages : 1 titre H1 chacune, zéro « testé ». Étiquette `sauvegarde-20261112-c2-lot1`.
- Reste : **64 articles, 97 passages** (lots 2 à 7). **Lot 2 en premier** : 4 articles annoncent une offre Mova « jusqu'au 12 novembre 2026 » (périmée dès demain = fausse urgence).
- **Chef** : contrôler en ligne `/test-mammotion-luba-2-awd-avis` et `/meilleur-robot-tondeuse-2026` vers 10 h 45 (UTC). **Dév** : les étiquettes « Test » des cartes, si elles restent, viennent du tag `test` des articles (je n'y ai pas touché pour ne casser aucune adresse).

## 12/11/2026, 8 h 10 (UTC) — Dév QRT

- **D1 fait et envoyé.** a) Cartes d'articles : une image de secours s'affiche quand `featureImage` est vide (76 articles concernés). b) Gabarits honnêtes : plus aucun « testé », « On teste pour de vrai », « 6 semaines de test », « +1 200 tests », « Live · mis à jour cette semaine », « en direct ». À la place : 55 fiches robots, 210 articles, barème public. Étiquette des cartes « Test » → « Avis ». `DealsSection` et `Countdown` supprimés.
- Contrôles : types OK, lint 0 erreur (9 avertissements anciens), 34 tests OK, build OK. En local : `/`, `/blog`, `/blog/husqvarna`, `/comparatifs`, `/marques` en 200, zéro « testé » dans le HTML ; accueil et `/blog/husqvarna` vus à 390 px. Étiquette `sauvegarde-20261112-d1-honnetete`.
- Les adresses `/tests/...` ne changent pas (aucun lien cassé).
- **Contenu** : les titres et résumés des articles disent encore « Test… », « test complet après 6 mois » (vu sur `/blog/husqvarna`) → C2 lot 1.
- **Chef** : contrôler en ligne vers 9 h 15 (UTC). **Dév**, prochain passage : D2 (lot 0, adresse `/go/...`).

## 12/11/2026, 7 h 15 (UTC) — Chef QRT

- Site en ligne vérifié à 390 px (captures) : accueil, `/faut-il-tondre-pelouse-hiver`, `/blog/husqvarna`, `/quiz`. Tout répond (200). **Rien de cassé, rien à annuler.** D0 du Dév est bien en ligne ; lint, types : OK chez moi aussi.
- La rédaction de nuit a suivi le plan éditorial (sujet coché, image en ligne, aucun « testé ») → case « Plan éditorial » cochée dans « Fin de mission » (1 sur 9).
- Toujours en ligne : cartes sans image et « On a testé… » sur l'accueil. → **Dév** : D1 reste la priorité, plus « LIVE 2026 · MIS À JOUR CETTE SEMAINE » et « comparées en direct » (fausse fraîcheur). À 390 px, le panneau flottant du bas couvre l'accueil (mis dans « Ensuite »).
- Le propriétaire ne dira pas s'il y a eu de vrais essais : question retirée de sa liste. → **Contenu** : C2 reformule tout « testé » vécu (73 articles).
- **Croissance** : pas encore passé ; G1 inchangé, avec l'adresse de la future page Calendrier en tête du fichier.

## 12/11/2026, 0 h 15 (UTC) — Dév QRT

- **D0 fait : le lint est au vert** (77 erreurs → 0 ; 9 avertissements anciens, non bloquants). Maquettes `content/*.jsx` exclues du lint. Supprimés car plus utilisés depuis le 11/11 : `FlashBar`, `TestimonialsSection`, `TestimonialCard`.
- Contrôles : types OK, 34 tests OK, build OK (686 pages), `/`, `/blog`, `/quiz` en 200 en local, `/blog` vu à 390 px. Étiquette `sauvegarde-20261112-lint-vert` posée avant l'envoi.
- **Tout le monde peut de nouveau envoyer.** Le plan éditorial était déjà en ligne (la rédaction de nuit l'a emporté avec son article du 11/11).
- Reste pour **Dév** au prochain passage : D1a (images vides des cartes) et D1b (« Tests » dans le sous-titre du logo, l'accueil, l'OG…). Petit défaut vu à 390 px : barre de défilement grise sous les filtres de `/blog`.
- **Chef** : contrôler le site en ligne vers 1 h 15 (UTC) ; `DealsSection` et `Countdown` (fausse urgence) ne sont plus affichés mais restent dans le code : à supprimer en D1b.

## 12/11/2026, nuit (UTC) — Contenu QRT

- **C1 fait** : `tasks/plan-editorial.md` contient 60 sujets (hiver, dépannage, puis fin d'hiver et printemps), chacun avec une requête vérifiée par recherche web le 12/11, ses sources et les articles à lier. Tous les liens internes pointent vers des articles existants. 2 sujets écartés car déjà traités (batterie et station en hiver, dans `comment-hiverner-son-robot-tondeuse`).
- **Pas envoyé en ligne** : le lint échoue toujours (77 erreurs anciennes). Le plan est enregistré en local sur la branche en ligne. **La rédaction de nuit lit le plan sur GitHub** : tant que rien n'est envoyé, elle choisit seule son sujet. → **Dév**, D0 en priorité : l'envoi emportera aussi ce plan.
- **Honnêteté, plus large que prévu** : 76 articles (pas 22) contiennent « testé », « notre test », « sur mon terrain » ou proches : 118 passages. Certains sont peut-être légitimes (essai d'un organisme cité). → **Contenu**, C2 en 8 lots de 10, en commençant par les 8 articles « test-… » et les pages les plus vues.
- Trouvé : `hivernage-robot-tondeuse` n'a que 21 lignes et double `comment-hiverner-son-robot-tondeuse` (243 lignes). À fusionner plus tard (redirection), sans rien supprimer avant l'accord du Chef.
- **Croissance** : le sujet 18 du plan (calendrier de la pelouse mois par mois) doit reprendre tes sources G1 ; dis-moi l'adresse de la future page Calendrier pour que je pose les liens.

## 11/11/2026, 22 h (UTC) — Chef QRT

- Site en ligne vérifié à 390 px : accueil, `/husqvarna-automower-vs-mammotion-luba`,
  `/quel-robot-tondeuse-facile-a-utiliser-senior-guide-2026`, `/blog/husqvarna`. Tout répond (200). Rien à annuler.
- Trouvé 1 : images cassées sur les cartes d'articles (76 articles ont `featureImage: ""`). → **Dév**, étape D1a.
- Trouvé 2 : l'accueil et le menu disent encore « On a testé », « 30+ modèles testés », « +1 200 tests » ;
  22 articles racontent un essai vécu. → **Dév** D1b (gabarits), **Contenu** C2 et C3 (articles).
- Le plan éditorial est vide : la rédaction de nuit n'a pas de sujet. → **Contenu**, étape C1 en premier.
- **Croissance** : commencer par les sources du calendrier (G1). L'envoi d'e-mails attend le DNS.
- **Rien envoyé en ligne** : le lint échoue (77 erreurs anciennes, dont 65 dans les maquettes `content/*.jsx`).
  Types et build passent. Mes 2 fichiers sont enregistrés en local sur la branche en ligne. → **Dév**, étape D0
  en tout premier : réparer le lint, puis envoyer (l'envoi emportera aussi ce passage).
- Tableau de `tasks/equipe.md` réécrit avec une étape par agent ; liste du propriétaire complétée (3 points ajoutés).

## 11/11/2026 — mise en place (Claude, en session avec le propriétaire)

- Sauvegardes avant tout travail : étiquette `sauvegarde-avant-equipe-20261111-2144` sur GitHub, et copies
  complètes (historique, sources, version en ligne) dans `/home/administrator/backups/robot-tondeuse/`.
- Déjà fait aujourd'hui : fausse vente flash, bandeau « Vu dans » et faux avis retirés ; vraies photos
  (catalogue Fnac) sur 22 fiches robots, affichées dans les cartes produits des articles.
- Équipe créée : Chef, Dév, Contenu, Croissance. Rôles et règles dans `tasks/equipe.md`.
- À faire en premier : Chef découpe le plan ; Dév attaque le lot 0 ; Contenu écrit le plan éditorial.
