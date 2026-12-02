# Équipe d'agents — Quel Robot Tondeuse

Mise en place le 11/11/2026 à la demande du propriétaire (Mathias), qui a donné les **pleins pouvoirs
sur ce projet** : transformer Quel Robot Tondeuse sur le modèle de Toutou Gourmet, en gardant la DA.

Plan de référence : `tasks/plan-v2.md` (lots 0 à 7). Plan éditorial : `tasks/plan-editorial.md`.
Journal commun : `tasks/journal-equipe.md` (le plus récent en haut).

## Qui fait quoi

| Agent | Rôle | Passage (heure belge) |
|---|---|---|
| **Chef QRT** | Coordonne : lit le journal, choisit l'étape suivante de chaque agent et l'écrit dans le tableau ci-dessous, vérifie le site en ligne (accueil + 3 pages, téléphone 390 px), revient en arrière si quelque chose est cassé, liste ce qui attend le propriétaire. | 8 h 15 |
| **Dév QRT** | Code : mesure (lot 0), carte des conversions (lot 1), fiches robots et note (lot 3), « ce robot convient-il à mon jardin ? » (lot 4), amélioration UX/UI sans changer la DA. | 9 h |
| **Contenu QRT** | Plan éditorial informationnel (gazon, entretien, dépannage, saisons), qualité et honnêteté des articles existants, maillage interne. | 10 h 30 |
| **Croissance QRT** | Guide « Calendrier du gazon » offert contre l'e-mail (lot 2), liste Brevo et formulaires, suite de bienvenue et lettre du jardin (lot 6). | 15 h |
| **Éditeur QRT** | Thématiques et calendrier éditorial : tient `tasks/arborescence.md`, `tasks/plan-editorial.md` et `tasks/calendrier-editorial.md`. Vérifie que la rédaction de nuit suit le plan, garde 30 sujets d'avance, ajoute les sujets tirés des annonces des marques, ouvre la rubrique suivante quand le critère est atteint. N'écrit pas d'article, ne touche pas au code. | lundi matin |
| **Architecte produits** | Chaque nuit (créé le 28/11) : liste les pages publiées, vérifie qu'elles sont reliées (avis depuis un classement, guides vers un classement, collections et duels dans leur hub), fait évoluer le menu et les hubs, aucune page orpheline ni lien sortant non affilié. Voir `tasks/usine-produits.md`. | nuit |

Un seul agent tourne à la fois ; un agent attend que les rédactions et réécritures de nuit soient finies. Le propriétaire (ou Claude en session) peut lancer un passage supplémentaire depuis le centre de contrôle. Les articles de la nuit sont écrits par la tâche habituelle du serveur,
qui suit `tasks/plan-editorial.md`.

**Garder du quota pour la rédaction de nuit (validé le 20/11/2026).** La rédaction de nuit part à 23 h 37 UTC
(0 h 37, heure belge) et sert 4 sites. Le 15/11, la mise en ligne du design V2 a épuisé le quota Claude à 23 h 42 UTC :
aucun article cette nuit-là sur les 4 sites. Donc, les jours de gros chantier (mission longue, migration, plusieurs envois) :
finir le chantier avant 21 h 30 UTC (22 h 30, heure belge). Passé cette heure, aucun gros chantier ne démarre ; on
enregistre une étape propre et on décrit la suite dans le journal pour le lendemain.

## Décisions du propriétaire (11/11/2026)

- Orientation V2 adoptée : **« mon jardin, toute l'année »** (le gazon fait revenir chaque mois).
- **Brevo** : même compte que Toutou Gourmet, **liste séparée « Quel Robot Tondeuse »**. Clé et réglages dans
  `~/.config/toutou/brevo.env` (ne jamais les afficher ni les copier dans le dépôt, qui est public).
- **Honnêteté** : aucun « testé », « notre test », faux avis, fausse presse, fausse urgence ni prix barré
  non vérifié. La note d'un robot vient de ses caractéristiques et de sources lues, et le barème est public.
  Retirés le 11/11 : vente flash, bandeau « Vu dans », avis « vérifiés ».
- **Photos produits** : catalogue Fnac (Awin), déjà posées sur 22 fiches. Bouton « Voir chez Fnac » et
  vraies baisses de prix : lot à venir (le flux est téléchargé par le serveur, pas par les agents).
- **Mesure sans base de données ni cookie** (lot 0) : les clics sortants passent par une adresse de
  redirection du site (par exemple `/go/<robot>/<marchand>`), comptée dans les journaux du serveur et lue
  par le centre de contrôle.

## Pas de page de méthode (propriétaire, 28/11/2026)

> « Ta page comment nous notons, c'est typique d'un site fait à l'IA : supprime-la. »

`/comment-nous-notons` supprimée (301 vers l'accueil), plus aucun lien « notre barème » ni « voir le barème ». La note et son détail
critère par critère restent sur les fiches.

## Collections longue traîne (décision du propriétaire, 28/11/2026) — PRIORITÉ N° 1

Tout est dans `tasks/collections-v1.md`. **Catalogue QRT** (nouvel agent) construit la base des robots tondeuses ; **Dév QRT** met
IndexNow et la mesure des visites IA, puis le moteur de collections ; **Contenu QRT** écrit et relit chaque collection avant indexation.
Le reste (CRO, haut de gamme, piscine, jardin) continue derrière.

## Chantier CRO (18/11/2026) — priorité de l'équipe

Le site ne rapporte rien en affiliation. Tout est dans `tasks/chantier-cro.md` : **Contenu QRT** ajoute les encarts produits aux 32 articles d'achat qui n'en ont pas et corrige les 6 fiches Amazon fausses ; **Dév QRT** compte les clics Cdiscount et Fnac ; **Chef QRT** contrôle et suit les clics par bloc. Passe avant le ménage du design (étape 13).

## Priorité aux produits chers (décision du propriétaire, 18/11/2026)

On écrit d'abord ce qui rapporte le plus par vente. Tout est dans `tasks/calendrier-editorial.md` (décision en haut) et `tasks/arborescence.md`.

- **Robots tondeuses à plus de 1 000 €** : avis de modèles (`/avis-<marque>-<modèle>`), duels, classements haut de gamme et grand terrain, avant le printemps.
- **Nouvelle rubrique « Tracteurs et tondeuses autoportées »** (1 500 à 4 000 €), ouverte le 18/11/2026, adresses à la racine, page mère `/tracteur-tondeuse`. Seule exception à la règle « pas de thermique ».
- **Robots de piscine avancés à décembre 2026** : rubrique `/robot-piscine` **ouverte par le Dév le 18/11/2026** (articles dans `content/articles/robot-piscine/`).
- Gazon, dépannage et accessoires bon marché passent derrière ; ceux de saison restent. ~~Cabanons, pergolas, mobilier : pas sur ce site.~~ **Remplacé le 28/11/2026, voir ci-dessous.**
- **Contenu QRT** : mettre à jour sur place, avant février, les classements par budget, par surface, 4 roues motrices et LiDAR. **Croissance QRT** : trouver quel marchand partenaire vend des tracteurs. **Chef QRT** : au premier article tracteur, contrôler qu'aucun encart automatique ne montre un robot à la place d'un tracteur.



## CRO et piscine : priorité absolue (propriétaire, 28/11/2026) — « tu mets aucun CRO sur ces pages ? … piscine est vide, comment tu veux que je fasse des ventes »
1. **Chaque produit cité = un bouton d'achat.** Toute page qui nomme un produit (guides d'achat, classements, avis, duels, tracteurs) porte un `<ProductCTA>`
   par produit, juste sous son intertitre, vers Amazon (page exacte trouvée avec `scripts/amazon-cherche.mjs`, prix et date du relevé dans `hook`),
   sinon Cdiscount ou Fnac (flux Awin), sinon la boutique de la marque si elle a un programme partenaire. Exemple fait le 28/11 :
   `/meilleur-tracteur-tondeuse` (4 blocs ; TC 112 et Estate 7122 W absents d'Amazon). En cas de doute entre plusieurs fiches valables : la plus chère.
   **Contenu QRT** : passer toutes les pages de produits, les plus visitées d'abord (Search Console), et lister celles sans bouton.
2. **Robots de piscine maintenant, pas en décembre** : 5 premiers articles cette semaine (meilleur robot piscine, sans fil, pas cher, fond et parois,
   Dolphin ou Beatbot), chacun avec ses `<ProductCTA>` Amazon ; la page `/robot-piscine` liste les articles et un tableau « nos choix » avec boutons.
   **Éditeur** : avancer ces sujets en tête du plan de nuit. **Contenu QRT** : écrire le premier dès son prochain passage.
3. Prix toujours lus le jour même (API Amazon, flux Awin, site de la marque), datés ; jamais de prix barré non relevé, jamais d'urgence inventée.

## Jardin haut de gamme grâce à Amazon (décision du propriétaire, 28/11/2026) — remplace « pas de cabanons sur ce site »

> « Grâce à Amazon, on peut attaquer un max de nouveaux clusters high ticket : robot piscine, mais aussi cabane et tout ce qui concerne le jardin. »

L'API Amazon Creators est ouverte (clés dans le coffre, `/srv/toutou/shared/.env`, voir `tasks/deals-v1.md`) : prix, disponibilité et page exacte
de tout produit Amazon.fr, sans recherche d'ASIN à la main (règle : en cas de doute entre plusieurs fiches valables, la plus chère).
Ordre des rubriques (Éditeur : `tasks/arborescence.md`, `tasks/plan-editorial.md`, `tasks/calendrier-editorial.md`) :
1. **Robots de piscine** (rubrique `/robot-piscine` déjà ouverte) : classements par budget et taille de bassin, avis de modèles, duels.
2. **Abris et cabanes de jardin** (bois, métal, résine ; 500 à 3 000 €) : page mère, guides par taille et matériau, permis de construire/déclaration préalable (sources officielles service-public.fr), classements.
3. **Autres produits chers du jardin**, un cluster à la fois, après les deux premiers : pergolas et carports, serres, barbecues et planchas haut de gamme, spas gonflables et rigides, nettoyeurs haute pression, débroussailleuses et taille-haies sur batterie, mobilier de jardin.
Chaque cluster : page mère, une page par intention (règle « des articles de blog existent = on rédige »), deals Amazon/Cdiscount/Fnac
dans la page Deals avec un filtre par catégorie, prix et disponibilité lus à l'API, jamais inventés. Le menu reste celui du design V2 :
nouvelles rubriques sous « Jardin » sans refonte (maquette au propriétaire si le menu change de forme).

## Design V2 validé (15/11/2026)

Le propriétaire a validé la maquette V2 et demandé de l'appliquer à tout le site. **La consigne « garder la DA » est
remplacée** : couleurs, logo et robot restent, la mise en page, la typographie et les animations changent.
Tout est dans `tasks/design-v2.md` (règles, mascotte, ordre de migration) et `docs/maquette-v2/`.
Le socle, l'en-tête, le pied de page et l'accueil sont en ligne. **Dév QRT** : la migration des pages (étapes 1 à 13 de
`tasks/design-v2.md`) passe avant le reste, une étape par passage. **Chef QRT** : contrôler chaque page migrée contre la
maquette, à 390 px. **Contenu QRT** : préparer le plan éditorial « Robots de piscine ». **Croissance QRT** : formulaires au style V2.

## Ce qui attend le propriétaire (les agents ne peuvent pas le faire)

Mis à jour par le Chef le 29/11/2026 (matin) : 4 points. Ajouté le 29/11 : choix de la prochaine niche (Étude niches attend). `historique-awin.json` encore vide le 29/11 au matin. Réglé et retiré le 28/11 : prix Amazon des Deals (le propriétaire a ouvert l'API Amazon Creators, voir `tasks/deals-v1.md`). Réglés avant : DNS chez Cloudflare, clé Brevo, revenu Amazon (0 € par mois), nom du responsable des données (en ligne sur `/confidentialite`, contrôlé le 17/11), mentions légales (remplies le 20/11, contrôlées en ligne par le Chef le 21/11).

- **Adresse bonjour@quel-robot-tondeuse.com** : le renvoi Cloudflare semble posé (3 serveurs de courrier Cloudflare lus le 21/11) et l'adresse est déjà affichée sur `/mentions-legales`. Reste à envoyer un e-mail d'essai pour prouver qu'elle reçoit (Claude en session). Ensuite l'équipe l'ajoute sur `/confidentialite`. Les e-mails de la lettre sont écrits (`docs/lettre-du-jardin.md`) : rien ne part sans votre accord.
- **Deals, historique des prix** (nouveau, 28/11, Claude en session, 2 lignes) : le script du serveur `qrt-offres.sh` n'enregistre que `offres.json`. Il doit aussi enregistrer `content/offres/historique-awin.json` (dans `git add` et dans le test « prix inchangés »). Sans cela, l'historique se perd à chaque relevé et les baisses de prix ne pourront jamais s'afficher.
- **Deals, nouveaux marchands** (nouveau, 28/11) : vous inscrire chez Awin auprès de Darty, Boulanger, ManoMano, Leroy Merlin ou Castorama. L'équipe ajoute leur flux dès l'accord.
- **Prochaine niche** (nouveau, 29/11) : l'Étude propose les stations électriques (`tasks/etude-niches-produits.md`, domaine `quelle-station-electrique.com` qui semble libre, donc à acheter) et un radar QRT à 5 axes. Rien ne bouge sans votre choix.
- **Avec Claude en session, quand vous voulez** (rien à décider) : affichage des chiffres du site dans le centre de contrôle (4 compteurs prêts), compte « Mon jardin » (base de données), dashboard.quel-robot-tondeuse.com.
- ~~Question sur les vrais essais de robots~~ : refusée le 12/11, ne plus la poser. L'équipe écrit partout « nous n'essayons pas les robots ».

## Chantier « Deals » (28/11/2026) — priorité
Demande du propriétaire : page Deals façon Dealabs, menu compris, relevé toutes les 4 heures. Détail et étapes : `tasks/deals-v1.md`. Le Chef découpe en étapes d'un passage pour le Dév (historique, périmètre, détection, page) et la Croissance (alerte e-mail).

Découpage du Chef (28/11, 10 h), une étape par passage, **avant** les adresses `/test-…` :
- **DL1 (Dév)** : historique. `scripts/offres-awin.mjs` ajoute à chaque relevé une ligne par produit et par marchand (clé, marchand, prix, date et heure) dans `content/offres/historique-awin.json`, 90 jours glissants. Ne pas mêler avec `historique-prix.json` (prix des fabricants, relevé du Croissance). Un test vitest pour la coupe à 90 jours. Rien d'affiché.
- **DL2 (Dév)** : détection. `lib/deals.ts` lit cet historique : un produit entre si son prix passe sous le plus bas des 30 jours précédents chez le même marchand, **et seulement s'il a au moins 30 jours d'historique** (premières baisses possibles vers le 28/12). Tests : entrée, sortie, historique trop court.
- **DL3 (Dév)** : périmètre élargi (lames, batteries, garages, câbles, RTK, tracteurs, piscine) par catégorie du flux et marques suivies, avec une liste de mots exclus et un test.
- **DL4 (Dév)** : page `/deals` au design V2 avec filtres, puis « Deals » dans le menu. Maquette dans `docs/maquette-v2/` d'abord ; le Chef la contrôle à 390 px.
- **DL5 (Croissance)** : alerte « préviens-moi si ce robot baisse » (Brevo, double confirmation), après DL4.

## Tableau des tâches

Chaque agent met à jour SA ligne à la fin de son passage. Le Chef ajuste les priorités.
Une étape = un passage. Si elle est finie, prendre la suivante dans « Ensuite ».

| Agent | En cours | Prochaine étape (un passage) | Ensuite | Bloqué par |
|---|---|---|---|---|
| Chef QRT | **29/11, matin** : 13 adresses lues en ligne (12 pages en 200 avec 1 H1, ancien lien Luba en 308), 0 lien sortant non affilié, 6 captures à 390 px. Correction du classement moins de 3 000 € en ligne. **Corrigé** : article tracteur de la nuit, la carte « Notre choix » Stiga Estate 384 montrait 1 699 € chez Cdiscount, prix de l'Estate 384 M (autre modèle) : offre retirée et rapprochement des noms durci (une lettre seule après le nom = autre version). H1 du classement général (5 lignes → « Les 10 meilleurs robots tondeuses ») et « 3 000 m² » insécable. `historique-awin.json` toujours vide | **Lundi 30/11 : bilan de la semaine (NIVEAU attention)**. Relire en ligne l'article tracteur (plus de 1 699 € sur la carte Estate 384) et le H1 du classement général ; `offres.json` du 30/11 ne doit pas ramener l'Estate 384 M sous le nom Estate 384 ; `historique-awin.json` a-t-il des lignes | Premier article piscine (01/12) : carte « Notre choix » et tableau des prix. Contrôler la jauge « pour ton jardin » du Dév. Premier article abri (janvier) : aucun robot dans les encarts | — |
| Dév QRT | **29/11, 19 h 20** : étape 1 suite : phrase et mascotte du pied de page par site (`PIED_V2` dans `niches/<site>/menu.ts`) ; le modèle n’a plus ni robot ni mascotte au pied ; QRT identique (532 pages, 0 différence). Étiquette `sauvegarde-20261129-moteur-pied`. **29/11, 18 h 30** : extraction du moteur (mission du propriétaire), étape 1, sous-étape « menu » : les liens du menu de secours et du pied de page viennent de `niches/<site>/menu.ts` ; le modèle ne mène plus aux pages robots. QRT identique (532 pages et 295 blocs de données structurées comparés). Étiquette `sauvegarde-20261129-moteur-menu`. Suite de l'étape 1 : texte du pied de page et mascotte, puis comparateur, piscine, calculateurs. **29/11, 13 h 30** : menu validé par le propriétaire **en ligne sur tout le site** (MenuV3 : classement et quiz en haut, recherche, onglets, critères en accordéon ; ordinateur et iPhone) ; `/apercu-menu` supprimée, renvoi permanent vers l'accueil ; 0 ancre # (4 versions de gamme de la recherche menées à la page de la gamme). Étiquette `sauvegarde-20261129-menu-v3`. **29/11, 12 h 55** : priorité UX du propriétaire faite : filtres de `/robots-tondeuses` au modèle e-commerce (ligne de boutons repliés sur ordinateur, « Filtres (n) » + panneau plein écran sur iPhone, cases à cocher, étiquettes retirables, 6 marques + « Voir les autres ») ; grille dès le premier écran sur iPhone. Menu `/apercu-menu` retouché (classement et quiz en haut, critères repliés), **toujours en préversion**. Étiquette `sauvegarde-20261129-ux-filtres`. **29/11, midi** : suite collection, point 2 fait : les cartes mènent à l'avis du robot (toute la carte est cliquable) ; sur les pages de gamme (Navimow X4, Luba 3 AWD), l'adresse `#v=<id>` ouvre la bonne version (pastilles, note, prix, bouton) ; sans page, pas de lien. Étiquette `sauvegarde-20261129-collection-gamme`. Point 3 fait aussi (carte du marché sous les filtres, suit les filtres, `sauvegarde-20261129-collection-carte`). Point 1 fait aussi (« Mon jardin » sur la collection et les fiches, dans le navigateur ; pas de compte visiteur, `sauvegarde-20261129-mon-jardin`). **Reste de la mission du 29/11 : point 4 (photos du flux Awin)**. **29/11, soir** : préversion du menu « Choisir un robot » sur `/apercu-menu` (noindex, reliée nulle part), **en attente de l'accord écrit du propriétaire** ; menu du site inchangé. **29/11, 11 h 30** : mission du propriétaire faite : page collection `/robots-tondeuses` (188 robots, filtres dans l'adresse, fenêtre « Plus d'infos », tiroir Comparer) et la même page sur le site modèle (`/<catégorie>`). 63 robots avec marchand, 125 « hors stock », 21 photos (relevé photos Amazon vide : Claude en session). Étiquette `sauvegarde-20261129-collection-robots`. Avant : 3 défauts du Chef (9 h) | **Aide au choix, point 4** : jauge « pour ton jardin » (surface, pente, passages vs limites du robot) branchée sur le calculateur de surface | 1. Aide au choix, point 5 : historique du prix 90 jours (attend que `historique-awin.json` grossisse, script du serveur). 2. Point 6 : coût sur 5 ans, seulement avec prix des lames et batteries sourcés (Catalogue). 3. Point 7 : « Choisir en 3 questions » → 3 robots aux radars superposés. 4. Longue traîne lot 2 (tableau de gamme dans les 9 guides de gamme). Puis : 1. Lot 3 : blocs chiffrés de collection dans les articles déjà en ligne sur la même requête (sans fil, pente, 1 000 m², moins de 1 000 €). 2. Avis, lot 2. 3. Duels et « alternatives à » quand la Search Console donne la demande. Ancien : **Avis, lot 2** (10 robots chers suivants, une page par gamme). 2. Tiroir COMPARER sur QRT : il attend les pages collections `/robot-tondeuse/<critères>/` (moteur, `tasks/collections-v1.md` § 2). 3. IndexNow | Claude en session : `qrt-offres.sh` (historique Awin) ; installer `qrt-photos-amazon` ; minuteur IndexNow du serveur |
| Contenu QRT | **01/12, 10 h 40** (Rédaction) : lot « le plus silencieux du marché », 19 articles et 1 fiche (Gardena à 57 ou 57-58 dB(A) annoncés), duels Dreame A1 Pro sourcés, lien tracteurs dans le verdict du classement ; branche `content/redaction-20261201` confiée au Moteur. **Suite** : ~12 « l'un des plus discrets du marché », puis fusion silencieux. **30/11, 10 h 35** (Rédaction) : lot bruit, 13 articles corrigés (48,5 dB attribué à Labo Maison, dB sans source retirés dans 2 duels), calendrier et fiche hivernage reliés au classement ; branche `content/redaction-20261130` confiée au Moteur. **Suite** : superlatifs « le plus silencieux du marché » (~35 articles), puis fusion silencieux. **29/11, soir** : règle « page ou section » écrite (`tasks/usine-produits.md`, Stratégie commerciale) et appliquée : `/robot-tondeuse-terrain-complexe` (309 mots) fusionné en 301 dans le guide complet ; 7 paires en doublon listées dans `tasks/fusions-longue-traine.md`. **Suite** : une fusion par passage, la page la plus visitée (Search Console) reste ; avant toute nouvelle page, vérifier qu'aucune page ne couvre déjà l'intention. |
| Croissance QRT | **01/12, 15 h 15** : relevé 13 prix, 0 échec, 11 changés (fin du Black Friday : Dreame A1 Pro 1 099 €, Ecovacs A1600 1 499 €, Navimow i210 1 599 €, Mammotion +100 €, Mova LiDAX 800 baisse à 599 €) ; `lib/promos.ts` au 01/12 ; Navimow prolonge son Black Friday du 1er au 6/12 et Dreame lance « jusqu’à 600 € » du 1er au 27/12 (robots à prix normal) ; Husqvarna R4 à 499 € et Einhell retirés des offres. **30/11, 19 h 20** : notes Black Friday finies prêtes sur `fix/notes-black-friday-fin-20261201`, à fusionner le 01/12 seulement (offres valables jusqu'à minuit). **30/11** : envoi du 29/11 vu en ligne ; relevé 13 prix inchangés (Dreame A2 en rupture, Ecovacs A1600 et Mova 800 de retour) ; tour 13 marques, aucun nouveau code, Aspire R4 « avec kit » à 499 € noté chez Husqvarna ; dates au 30/11 (Worx et Yard Force au 28/11) ; lettre de décembre relue, rien à corriger. **29/11, 23 h 30** (mission du propriétaire) : maquettes HTML du 2e site produits « robots aspirateurs laveurs » publiées dans `/maquettes/robot-aspirateur/` (12 pages, captures 390 et 1 440 px, 20 modèles réels lus sur les boutiques Roborock, Dreame, Mova, Eufy ; prix Amazon « à relever » ; notes et radars d'exemple ; aucune image payante). En attente de l'avis du propriétaire. **29/11** : envoi du 28/11 vu en ligne ; relevé 13 prix inchangés (3 robots en rupture chez la marque) ; tour 13 marques, aucun nouveau code, Stiga A 140v ajouté, Gardena « Cyber Week » en 404, dates au 29/11 (Worx et Yard Force restent au 28/11, pages en 404). **28/11, 21 h 35** (mission marketing-CRO, étape 1) : écran Revenus, revenu pour 100 visites par page, trié par visites ; la page part dans `clickref` des liens Awin ; colonne « € /100 » vide tant que le centre de contrôle ne garde pas le `clickref` (Claude en session). **28/11, 15 h** : relevé (13 prix, inchangés) et tour promo des 13 marques, dates au 28/11. Husqvarna publie le code BF2026 (−30 % Aspire R6V, jusqu'au 30/11) : affiché comme « annoncé, pas saisi dans un panier » sur `/code-promo/husqvarna`, pas compté comme vérifié. Stiga A 15v et Einhell Smart 750 ajoutés aux notes | **Mercredi 02/12** : vérifier en ligne l'envoi du 01/12 (`/code-promo/segway-navimow` dit « prolongation »), dernier relevé et tour promo quotidien. **Jeudi 03/12** : retirer la note Bosch ; repasser en rythme hebdomadaire ; Navimow à revoir après le 06/12 | 0. **Mission marketing-CRO, étape 2** : alerte prix sur les fiches robots et le tiroir Comparer (prix − 10 %, double confirmation, un clic pour partir, contrôle quotidien), modèle neko-voyage ; remplace DL5. 1. **DL5 (Deals)** : préparer l'alerte « préviens-moi si ce robot baisse » (liste Brevo QRT, double confirmation), seulement après la page DL4 du Dév. 2. Dire quel marchand partenaire vend des tracteurs (`/tracteur-tondeuse` est en ligne depuis le 22/11, sans aucun lien marchand ; Stiga en vend en direct, non partenaire). 3. Après le 30/11 : retirer les relevés et notes Black Friday périmés (Stiga, Gardena et Einhell compris). 4. Piscine (01/12) : Aiper, Wybot, Beatbot sur les pages code promo | Envoi réel : accord du propriétaire et e-mail d'essai vers bonjour@ (Claude en session). Contact d'essai `essai-inscription-20261120@` (liste n° 6) à exclure de tout envoi |
| Éditeur QRT | **30/11, lundi** : nuit du 28/11 cochée (tracteur 3 000 m²), nuit du 29/11 vide (quota épuisé) ; novembre 10 sur 12. 5 avis du plan retirés (déjà en avis générés). Consignes 430X et Worx Vision Cloud ajustées. Prix 430V relevés ; Luba 4 et Dreame A4 sans prix français. 252 sujets d'avance, 0 doublon | **Lundi 07/12** : cocher les nuits du 30/11 au 06/12 ; comparer les gammes du lot 3 des avis générés au plan ; relever les prix français du Luba 4 AWD et du Dreame A4 AWD Pro | Janvier : CES. Fin février : point rubrique tracteurs. Fin décembre : vérifier que le Dév a ouvert `/abri-jardin` (tâche écrite dans sa ligne le 28/11), sinon le signaler au Chef. Avant le 01/04/2027 : `/arrosage/` | Consigne de nuit sur les images hors robots : Claude en session |
| Architecte produits | **2/12, 4 h 40** (nuit) : 1 page nouvelle (`/dreame-vs-husqvarna-quelle-marque-choisir`), reliée depuis 7 pages ; la page « quelle marque choisir » liste enfin les 11 duels de marques ; site vidéoprojecteur relevé (41 pages, 7 reliées par l'en-tête seulement). **1/12, 4 h 35** (nuit) : 1 page nouvelle (`/quel-tracteur-tondeuse-pour-5000m2`), reliée depuis le menu, le classement tracteurs et 4 guides. **30/11, 5 h** (nuit) : 1 page nouvelle (`/robots-tondeuses`, au menu) ; avis Navimow X4 relié depuis le classement haut de gamme (26/26 avis reliés) ; fil d'Ariane des avis de la base vers la page marque indexable (Kress, Stiga, Sunseeker) ; 11 guides reliés à un classement ; 0 lien sortant non affilié. **29/11, 22 h 10** (règle « page ou section ») : part menu et hubs écrite dans `usine-produits.md` ; `/marques` ne mène plus vers la page Ambrogio en noindex ; menu et accueil : 0 lien vers une page en noindex. **29/11, midi** (reprise de l'audit) : audit relancé (308 pages) : 1 lien en redirection (listes du blog, corrigé), 0 lien cassé, 0 noindex au plan, 1 orpheline (mai, au Chef), 225 titres longs, 72 pages à moins de 3 liens. 108 titres raccourcis en 3 lots (63 duels, pages marque, code promo, Black Friday, 5 anciens avis, 10 guides de marque, 30 guides surface et sélections). **29/11, 9 h 40** (audit du propriétaire) : 84 liens via redirection corrigés, 17 liens cassés réparés, 56 liens vers 19 pages orphelines ou profondes, plan du site sans pages noindex, `seoTitle` court sur 30 avis et classements. **29/11, 4 h 40** (1er passage) : 17 avis de la base sur 20 sans lien depuis un classement → bloc « Les autres robots qui ont une fiche » sur `/meilleur-robot-tondeuse-2026` (20/20 reliés). « Tracteurs tondeuses » ajouté au menu et au pied de page. 10 articles reliés seulement par la pagination du blog, liste au Contenu | **1/12** : lire en ligne le fil d'Ariane d'un avis Sunseeker et le lien X4 ; repointer menu et hubs dès qu'une fusion de `fusions-longue-traine.md` est faite (silencieux, 2 000 m², 1 000 m²) ; appliquer les 3 conditions avant toute nouvelle adresse de hub ; relancer l'audit ; environ 115 titres longs (guides pratiques, gazon, piscine) ; 72 pages à moins de 3 liens (liens depuis 3 à 5 pages du thème) ; lire en ligne le bloc et le menu ; relever les pages publiées la nuit | Chaque nuit : nouvelles pages reliées (avis → classement, guide → classement, collections et duels dans leur hub) ; collection au menu à 4 produits et une vraie demande ; hub de marque à 3 fiches ; `/abri-jardin` au menu à son ouverture, pas avant | — |
| Catalogue QRT | **28/11, 21 h** : **190 modèles, 15 marques** (+ Ambrogio 16, Kress 29, Sunseeker 6, Mova 9, Stihl 2, Einhell 7 en 5 lots). **303 collections**. `photo_flux` ajouté (3 Sunseeker). 162 `asin` vides sur 190 | **Yarbo** (fiche technique en PDF ou image), puis Lymow, Anthbot, AL-KO | Wolf-Garten, Honda, Ryobi, Greenworks, Makita, Yard Force ; `photo_flux` des anciens modèles depuis le flux Fnac | ASIN des nouveaux modèles : Claude en session (`scripts/catalogue-asin.mjs`) | Contenu : `mova-viax-250.yaml` autonomie 60 → 50 min | — |
| Fiches produits QRT | **02/12, 1 h 45** : lot 5 = 10 pages indexées (Navimow i2 LiDAR et i2 AWD, Landroid Vision AI et L, Automower Aspire, 305, 315 Mark II, SILENO sense, Mova 600 Kit, Sunseeker S3). Branche `content/fiches-lot5-gammes` (inclut les lots 3 et 4), étiquette `sauvegarde-20261202-fiches-lot5-gammes`, **fusion à faire par le Moteur produits**. **01/12, 1 h 30** : lot 4 = 10 pages de gamme indexées (Husqvarna 305E à 410VE, Kress Mission et Mission Mega, GOAT A1600, GOAT O RTK, LiDAX Ultra, Dreame A2, 308V/312V, SILENO free et max) ; générateur corrigé (élision, prix au centime). Branche `content/fiches-lot4-gammes` (inclut le lot 3), étiquette `sauvegarde-20261201-fiches-lot4-gammes`, **fusion à faire par le Moteur produits**. **30/11, 1 h** : lot 3 = 10 pages de gamme indexées (sélecteur de version #v=, anciennes pages par version en renvoi permanent), Luba 3 AWD 3000 fusionnée dans sa gamme. Branche `content/fiches-lot3-gammes`, étiquette `sauvegarde-20261130-fiches-lot3-gammes`, **fusion à faire par le Moteur produits**. **29/11** : lots 1 et 2 (20 fiches), règle longue traîne | Lot 6 : Ecovacs GOAT O500 Panorama, Kress RTKⁿ KR160E, Mova ViAX, Einhell FREELEXO, Worx Landroid M et S, puis les gammes que le Catalogue complète | 20 à 30 par jour quand la Search Console montre l'indexation | Catalogue : Navimow X3 (3 caractéristiques), Worx WR330E/WR318E/WR312E (7) ; IndexNow : Claude en session |
| Étude niches produits | **28/11, 17 h 30** : `tasks/etude-niches-produits.md` (verdict : stations électriques, `quelle-station-electrique.com` semble libre). **28/11, 21 h** : étape 0 faite, `tasks/questions-acheteurs-robot-tondeuse.md` et `tasks/questions-acheteurs-station-electrique.md` (30 FR + 30 US chacun) | Attendre le choix du propriétaire (niche, domaine, radar QRT proposé) | Refaire Reddit et questions-réponses Amazon depuis un navigateur connecté ; puis étude de la 3e niche | Reddit et Amazon illisibles pour l'agent : Claude en session |
| Moteur produits (décideur) | **02/12, 1 h 40** : case « pouces » du test du salon (site vidéoprojecteur) réparée, elle suit la largeur de l'image ; 3 chiffres tiennent à 390 et 1 440 px. Étiquette `sauvegarde-20261202-vp-salon-pouces`. **02/12, 1 h** : site Meilleur Vidéoprojecteur construit et fusionné (`NEXT_PUBLIC_SITE=videoprojecteur`, gabarit C « Soirée canapé », 20 modèles, fiches officielles du 02/12, 18 notés). QRT et aspirateur prouvés identiques. Étiquette `sauvegarde-20261202-site-videoprojecteur`. **02/12, 0 h 30** : étude du 3e site, vidéoprojecteurs (`meilleur-videoprojecteur.fr`) : **GO après le site aspirateur**, 3 % Amazon, 20 ASIN de départ, gabarit A + quiz « votre pièce » (`tasks/etude-niche-videoprojecteur.md`). **01/12, 13 h 15** : branche de la Rédaction (« le plus silencieux du marché » retiré, dB(A) de Gardena cités, 22 articles et 1 fiche) fusionnée et envoyée. Étiquette `sauvegarde-20261201-fusion-redaction-silencieux`. **01/12, 9 h 10** : décision du mois = robots de piscine (rubrique avancée à décembre). `/robot-piscine/meilleur-robot-piscine` : 4 boutons sur 7 passent d'une recherche Amazon à la fiche exacte (Dolphin E35, E10, E25, Beatbot AquaSense 2 Pro). Étiquette `sauvegarde-20261201-piscine-asin`. **01/12, 8 h 25** : notes Black Friday finies (Croissance, R478) fusionnées et vérifiées en ligne (déploiement de 8 h 00) ; Bosch affiché jusqu'au 02/12. Étiquette `sauvegarde-20261201-notes-black-friday`. **30/11, 14 h 15** : branche de la Rédaction (bruit sourcé, Labo Maison) fusionnée et vérifiée en ligne (déploiement de 14 h 13). Étiquette `sauvegarde-20261130-fusion-redaction`. **9 h 10** : 3 ASIN ajoutés (Worx L2000, Ecovacs A1600 RTK, Mova 600 Kit), 109 cartes ; relevé photos 108 sur 109 ; ASIN du Dreame A3 AWD 1000 confirmé bon. Étiquette `sauvegarde-20261130-asin-haut-de-gamme`. **8 h 25** : en ligne vérifié (déploiement de 7 h 21 UTC, `/robots-tondeuses` en 200, 85 photos Amazon + 21 hébergées, `inspect.ts` sans erreur). **8 h** : branche « photos partout » fusionnée (107 cartes avec photo, 81 autres modèles listés sous la grille). Relevé photos Amazon lancé : **105 photos sur 106 ASIN** (manque Dreame A3 AWD 1000, B0GSWVGNLV). `inspect.ts` réparé (fichiers JSON lus par le chargeur des scripts, test ajouté). Étiquette `sauvegarde-20261130-photos-partout`. Avant : site Quel Robot Aspirateur construit (46 pages, fusionné le 30/11 à 2 h 30) | Mise en ligne de test : service, port et Caddy par Claude en session (`NEXT_PUBLIC_SITE=robot-aspirateur`). Relevé Amazon de nuit du site (`scripts/amazon-niche.mjs robot-aspirateur`), sinon photos et prix disparaissent après 24 h. | Fiches officielles Dreame (2), Mova Z60, Eufy C20 ; caractéristiques Eufy E25 ; image de partage propre au site. | Domaine (propriétaire) ; étiquette Amazon du site ; service de test (Claude en session). |
| Qualité produits (8) | **30/11, 1 h 20** (mission du propriétaire « aucun produit sans photo ») : 49 ASIN trouvés par recherche web sur amazon.fr (titre exact du modèle ; l'API Amazon reste refusée à l'agent), 106 robots sur 190 ont un ASIN. `/robots-tondeuses`, menu et podiums : seuls les robots avec photo (hébergée ou Amazon) sont en carte, 107 cartes ; les 81 autres dans « Autres modèles, non vendus sur Amazon » sous la grille. Garde-fou `tests/unit/photos-partout.test.ts`. Branche `feature/photos-partout-20261130` poussée, non fusionnée. | **Moteur produits** : fusionner la branche, puis lancer le relevé photos Amazon à la main (sinon les 49 nouveaux ASIN montrent l'initiale jusqu'à 21 h 10). | Le soir suivant : lire `content/offres/photos-amazon.json` ; un ASIN sans photo = fiche Amazon fausse ou retirée, à vider. Reste à chercher : Kress EyePilot et RTKⁿ, Ambrogio, Stihl, Stiga A v, Navimow X3, Husqvarna NERA (aucun résultat le 30/11). | API Amazon : clé du coffre refusée à l'agent. |

### Constats du Chef (22/11 matin) à garder en tête

- Premier article tracteur (`/robot-tondeuse-ou-tracteur-tondeuse`, nuit du 21/11) : prix datés, pente selon la notice Stiga, « le site n'a essayé ni ces robots ni ces tracteurs », pas de note. Ses encarts montrent 2 robots : normal pour un « robot ou tracteur ». Pour un article 100 % tracteur, aucun robot ne doit apparaître.
- `/black-friday-robot-tondeuse` : « Dernier contrôle le 20 novembre », pas de tour promo le 21/11.
- 89 fichiers disent « 800+ revendeurs » pour Husqvarna, chiffre de revendeur déjà retiré du classement silencieux. Confié au Contenu (point 4).

### Constats du Chef (21/11 matin)

- Nuit du 20/11 : article `/meilleur-robot-tondeuse-haut-de-gamme` en ligne (prix datés du 20/11, sources nommées, aucun « testé », pas de note maison). Seul défaut : H1 sur 5 lignes à 390 px, comme les avis de la nuit d'avant. D'où le champ `h1` confié au Dév.
- Envoi du 20/11 au soir (session) : bloc « haut de gamme » sur les pages Black Friday par marque, prix Amazon « indicatif », Cdiscount daté. Conforme.
- Lint : 1 erreur venue des mentions légales du 20/11 (apostrophe), réparée par le Chef le 21/11.

### Constats du Chef (20/11 matin)

- Aucun passage d'agent le 19/11 (crédits épuisés, y compris celui du Chef). Le Dév a repris le 20/11 à 8 h 25.
- En ligne, 11 adresses lues : 10 pages en 200 avec 1 H1, plan du site en 200. Aucun lien Amazon sans étiquette, aucun « testé » ni faux chiffre du robot animé.
- **Article de la nuit** `/avis-mammotion-luba-3-awd` (premier sujet « produits chers ») : prix datés et sourcés, note de Tom's Guide citée comme telle, pas de note maison, carte « Notre choix » visible au premier écran. Seul défaut : H1 sur 5 lignes à 390 px (confié au Contenu).
- **Prix Cdiscount affichés « relevé le 16/11 »** en pleine semaine du Black Friday : datés donc honnêtes, mais vieux de 4 jours. Le relevé dépend de Claude en session.
- Vignette du Dreame A2 3000 toujours absente sur `/black-friday-robot-tondeuse` (Dév). Mentions légales : 4 champs « [À compléter] » toujours en ligne (propriétaire).
- Lint : 0 erreur, 20 avertissements. Types OK. `AGENTS.md` (non suivi) laissé tel quel.

### Lot 1 découpé (carte des conversions) — pour le Dév, après D2 et D3

1. **D4** : un champ `pageType` par article (guide-achat, comparatif, depannage, gazon, reglementation) déduit de la catégorie, avec un test ; rien d'affiché.
2. **D5** : un seul encart au milieu et un seul en fin d'article, choisis par `pageType` (clic marchand via `/go/...`, quiz, ou Calendrier quand il existe). Retirer les doublons d'encarts.
3. **D6** : accueil → objectif principal le quiz (le panneau flottant devient ce seul appel). Vérifier à 390 px.
4. **D7** : dépannage → encart « la pièce qu'il faut » (lames, câble, batterie) via `/go/...`.

## Fin de mission

L'équipe est **temporaire** : elle sert à amener Quel Robot Tondeuse au niveau de Toutou Gourmet, puis elle
s'arrête. Le Chef coche ce qui est fini. Quand tout ce qui dépend de l'équipe est coché, il écrit
« MISSION TERMINÉE » en haut du journal, prévient le propriétaire et propose de mettre l'équipe en pause.
Le site continue ensuite comme les autres : un article par nuit, suivant le plan éditorial.

- [ ] Lot 0 — clics vers les marchands, quiz, outils mesurés et lisibles dans le centre de contrôle (part de l'équipe **finie et contrôlée en ligne le 15/11** ; reste l'affichage dans le centre de contrôle, hors équipe)
- [x] Lot 1 — carte des conversions appliquée (un objectif par type de page) — coché le 20/11 : D4 à D8 en ligne, D7 contrôlé par le Chef (encart « pièce » sur les articles câble, rien sur un article gazon)
- [ ] Lot 2 — calendrier du gazon : outil + guide PDF offert contre l'e-mail, inscription vers la liste Brevo — outil, PDF et formulaire en ligne ; preuve faite le 20/11 par le Croissance (liste n° 6 : 1 contact avant l'essai, 2 après). Le PDF se télécharge sans e-mail : choix gardé
- [ ] Lot 3 — fiches robots avec note sur 100 et barème public, pages « Avis + marque » (premier lot de 10 à 15)
- [ ] Lot 4 — « Ce robot convient-il à mon jardin ? » sur les fiches et les comparatifs
- [x] Lot 6 — suite de bienvenue et lettre du mois rédigées et prêtes à partir (coché le 17/11 : 15 e-mails relus dans `docs/lettre-du-jardin.md`, sources citées, désinscription partout ; l'envoi réel est hors équipe)
- [x] Plan éditorial d'environ 60 sujets en place et suivi par la rédaction de nuit (coché le 12/11 : 60 sujets, premier sujet pris et coché par la rédaction du 11/11)
- [ ] Honnêteté : plus aucun « testé » sans essai réel, prix datés, aucune fausse urgence
- [x] Design V2 appliqué à toutes les pages (étapes 1 à 13 de `tasks/design-v2.md`) — coché le 17/11 : 13 étapes en ligne, contrôlées à 390 px les 16 et 17/11

Hors équipe (propriétaire ou Claude en session) : dashboard.quel-robot-tondeuse.com,
envoi réel des e-mails, compte « Mon jardin » (lot 5, base de données).
