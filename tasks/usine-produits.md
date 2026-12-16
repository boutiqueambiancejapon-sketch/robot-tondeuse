# Usine produits : un moteur de sites comparateurs, QRT en pilote (décision du propriétaire, 28/11/2026)

> « Croise quel-canape.fr et QRT et vois ce qu'on peut faire pour créer un moteur comme le voyage, mais de produits avec Amazon ;
> quand ça décolle, on cherche d'autres programmes. » Accord : étude de niches d'abord, un nom de domaine par niche.

## Principe
- **Un seul code** (celui de QRT, déjà réglé par `niche.config.ts`), un réglage par site qui choisit la niche, comme `SITE_DEST` dans
  l'usine voyage (`~/sites-src/neko-voyage`). Ce qui est propre à la tonte sort du code commun vers les données de la niche ;
  preuve à chaque étape : QRT identique au caractère près (comme Miami et AJ lors du passage au moteur commun).
- **Par niche, seulement des données** : schéma des caractéristiques (`data/<niche>.json`, sources datées), barème de la note
  (critères et paliers), familles de critères des collections, menu, 1 ou 2 calculateurs, textes d'interface.
- **Fabriqué par le moteur** : fiche produit (note sur 10 + confiance, radar comparatif, données structurées), collections par critères
  (≥ 4 modèles, anti-doublon 70 %, nombre de modèles affiché dans le menu comme quel-canape.fr), classements, duels, bons plans avec
  historique de prix honnête (prix barré = plus bas des 30 derniers jours), « Mes projets » (mesures et budget gardés dans le navigateur).
- **Argent par paliers** : 1) Amazon (API Creators : recherche, prix, disponibilité, accessoires écartés, en cas de doute la fiche la plus
  chère) ; 2) quand une niche dépasse ~300 clics marchands par mois : programmes des enseignes et des marques (Awin, Effinity, programmes
  directs), chaque bouton vers le marchand qui rapporte le plus à prix égal pour le visiteur.
- **Contenu** : guides par les agents (une intention = une page, au plus quelques pages par nuit), GEO (réponse chiffrée en tête),
  IndexNow + Bing, mesure dans le tableau de bord commun du centre de contrôle. Jamais de page de méthode, jamais « testé ».

## Photos des produits (décision du propriétaire, 28/11/2026)
1. D'abord des photos qu'on a le droit d'héberger : flux marchands Awin (Fnac, déjà sur 22 fiches) et photos officielles des marques
   (kits presse / revendeurs), conditions de chaque programme ou marque vérifiées avant usage.
2. Sinon la photo Amazon, **jamais stockée chez nous** (règle du Partenariat Amazon : seule l'adresse peut être gardée, 24 h au plus,
   image servie depuis les serveurs d'Amazon). Son adresse est relevée dans la MÊME demande que le prix (getItems, ressource
   images.primary.large, 10 produits par demande) : aucun appel en plus ; relevé de nuit, adresse remplacée chaque jour.
3. Sans photo : l'initiale de la marque (comme la maquette), jamais une image inventée.

## Ce que quel-canape.fr fait et que QRT n'a pas encore (relevé du 28/11/2026)
1. Catalogue large (1 664 canapés, 112 fauteuils) tiré des flux marchands.
2. Méga-menu par critère avec le nombre de modèles (« Canapés d'angle 549 »).
3. Pages critère × critère avec note moyenne, nombre de modèles, prix médian en tête.
4. Calculateur (« tient-il entre vos murs ? »), quiz, « Mes projets ».
5. Promotions du moment.

## Étape 0 de chaque niche : les questions des acheteurs (propriétaire, 28/11/2026)

> « Pour chaque niche, il faudra trouver les infos intéressantes que se pose l'acheteur : aller sur les forums en amont voir les
> questions qu'on pose le plus souvent, aussi bien US qu'en France. »

Avant de choisir les axes du radar, les filtres, les calculateurs et les FAQ, l'agent Étude niches produits relève les questions
réelles des acheteurs et les classe par fréquence.
- **Sources** :
  - US : Reddit (r/lawncare, r/homeautomation, r/SolarDIY…), questions-réponses d'Amazon.com, forums spécialisés ;
  - France : forums spécialisés (jardin, bricolage, énergie), questions-réponses d'Amazon.fr, Que Choisir, commentaires des
    vidéos de test, « Autres questions posées » de Google.
- **Livrable** : `tasks/questions-acheteurs-<niche>.md`. Les 30 questions les plus fréquentes (FR et US séparés), chacune avec :
  - sa fréquence approximative ;
  - le critère chiffré qui y répond (ex. « ça monte ma pente ? » → pente maxi en %) ;
  - la source et la date.
- **Ce qu'on en tire** :
  - **radar** : les 5 à 6 critères qui reviennent le plus ;
  - **filtres et collections** : les critères éliminatoires (« sans fil », « pour 1 000 m² »…) ;
  - **calculateurs et jauges** : les questions de compatibilité (« pour mon jardin », « ça tient combien d'heures ») ;
  - **FAQ** : les questions restantes, avec une réponse chiffrée ;
  - **pièges à signaler** : pannes et frais cachés souvent cités, uniquement quand une source officielle les confirme.
- **Règles** :
  - on ne recopie aucun message de forum et on ne cite aucun pseudo, on n'en garde que la question ;
  - aucune histoire d'utilisateur présentée comme un test ;
  - les réponses viennent des fiches officielles et du catalogue.

Faire d'abord les robots tondeuses (vérifier que le radar de QRT colle aux vraies questions), puis les stations électriques,
avant toute page.

## Positionnement : on compare et on aide à choisir, en images (propriétaire, 28/11/2026)

> « On compare, on aide à choisir avec des petits graphes radar et d'autres si besoin, un truc jamais fait nulle part ailleurs. »

C'est notre différence face aux sites d'avis, puisqu'on ne teste pas : des données sourcées, montrées en petits graphiques
lisibles sur iPhone. Chaque graphique est un composant du site modèle, servi à tous les sites, et suit les règles dataviz :
une seule échelle, la couleur suit le produit, une légende, un tableau en secours.
1. **Mini-radar sur chaque carte** (classements, collections, marque) : la forme du produit se voit au premier coup d'œil.
2. **Comparer 2 à 4 produits** : tiroir « Comparer » sur toutes les listes. Radars superposés, un par couleur, et tableau
   des seules différences.
3. **Carte du marché** : un point par produit, prix en abscisse, note en ordonnée. Les bonnes affaires sautent aux yeux.
   Dans chaque classement et chaque page marque.
4. **Jauge « pour ton jardin »** : surface, pente et passages comparés aux limites du produit (vert, orange, rouge), pilotée
   par le calculateur.
5. **Historique du prix** : petite courbe des 90 derniers jours, avec le prix le plus bas vu et la date.
6. **Coût sur 5 ans** : achat, lames et batterie, en barres empilées. La donnée doit être sourcée, sinon le graphique
   n'est pas affiché.
7. **Choisir en 3 questions** : surface, pente, budget. Le site répond par 3 robots, avec leurs radars superposés.

Ordre : 1 et 2 avec les gabarits classement et collection, puis 3 et 4, puis 5 à 7. Graphiques dessinés en SVG côté
serveur (lisibles par Google et les IA, aucun JS pour les voir), interaction légère seulement pour le tiroir Comparer.

## Site de référence : meilleur-videoprojecteur.fr (propriétaire, 07/12/2026)

> « Si le moteur produit recrée exactement ce genre de site : même arborescence, mêmes gabarits et types de pages, mêmes CTA,
> avec plus de CRO, lead magnet et conversion, c'est top. »

Tout nouveau site produits reproduit **par défaut** meilleur-videoprojecteur.fr (gabarit C, `niches/videoprojecteur/`). La niche ne
change que les données (catalogue, barème, caractéristiques, menu, textes, DA). Remplace `niches/_modele/` comme point de départ.

**Arborescence (adresses à la racine, mot-clé de la niche en tête)**
- `/` accueil ; `/meilleur-<produit>` classement général (pilier) ; `/choisir-<produit>` bien choisir.
- Hubs par **technologie / type** : `/<produit>-4k`, `-laser`, `-courte-focale`, `-ultra-courte-focale`, `-portable`.
- Hubs par **usage** : `/<produit>-gaming`, `-match`, `-plafond`, et par **mesure de la pièce** : `-2-3-metres`, `-3-5-metres`.
- Hubs par **budget** : `/<produit>-moins-de-<N>-euros` (paliers sans doublon : `departagerJumeaux`, lib/budgets.ts).
- **Marques** : `/marques-<produit>` puis `/<produit>-<marque>` (dès 3 fiches).
- **Fiches** : `/<produits>/<id>` (note sur 10 au barème public, calcul de la pièce, alternatives, même gamme, duels liés).
- **Duels** : `/comparatif/<a>-vs-<b>`.
- **Guides par thème** : `/guides`, `/guides/<theme>`, `/guides/<slug>` (installer, choisir, comparer…).
- **Accessoires** : `/support-<produit>` puis sous-hubs (`-mural`, `-sur-pied`) ; 2e catalogue (écrans) au même modèle.
- **Prix** : `/prix-<produit>` (prix du jour datés) ; `/<produits>-amazon` (tous les modèles vendus sur Amazon).

**CTA et blocs communs (rien à recoder par niche)**
- Bouton marchand `Voir sur Amazon` / `Voir à la Fnac` / `Voir chez Cdiscount` (lien `/go/`, rel sponsored) avec prix et date du relevé ;
  « Lien partenaire : commission pour le site, même prix pour vous ».
- Fiche : bloc d'achat multi-enseignes, « vous convient-il ? », calcul de la pièce, alternatives, alerte prix (#alerte-prix).
- Guide : en bref, sommaire collant, bandes numérotées, formules, cartes produit (`CarteGuide`), carrousel, graphe des fiches,
  carte d'achat collante (ordinateur) + barre d'achat en bas (iPhone), FAQ en H3, guides liés.
- Hubs et classement : cartes avec note, prix, recul pour 100 pouces (ou mesure clé de la niche), filtres par ancre, FAQ,
  « Recevoir ce comparatif par e-mail » (OffresFlash).

**Conversion et lead magnets (mission du 07/12/2026)** — communs, branchés sur `lib/alertes` (double confirmation, Brevo) :
1. Outil intégré au guide, résultat immédiat puis 3 modèles qui conviennent avec prix et bouton : `<CalculImage liens="…" />`
   (components/gc/CalculImage.tsx). Chaque niche déclare son calcul (vidéoprojecteur : recul ↔ taille d'image ; tondeuse : surface).
2. Alerte prix visible sur chaque fiche ; à étendre aux cartes des carrousels et des guides (bouton par produit).
3. Fiche récap PDF par guide (checklist, mesures à prendre) contre e-mail, générée depuis le contenu du guide, jamais un faux bonus.
4. Encart produit dès le premier tiers du guide, « 3 modèles pour ta pièce » en fin de guide, lien vers le hub pertinent.
5. Mesure par page : clics `/go/` et inscriptions (`/api/e`, événement d'inscription par outil) dans le tableau de bord.
Aucun formulaire sans consentement clair ; rien n'apparaît tant que les alertes du site sont fermées (ALERTES_ENVOI, liste Brevo).

## Fiche de lancement : une commande pour un nouveau site (propriétaire, 07/12/2026)

> « Tu peux faire des sites sans mon intervention ? » Avant, la collecte Search Console, le relevé des visites, etc. étaient
> branchés à la main et ont été oubliés (vidéoprojecteur, trip-with-friends).

```
bash scripts/usine/lancer-site.sh <site> <domaine> [--dry-run] [--ouvrir] [--port N] [--base NOM] [--ref videoprojecteur]
```
Idempotent : on le relance à chaque étape. Chaque ligne dit `[fait]`, `[déjà fait]`, `[à faire · session principale]`,
`[à faire · moteur]` ou `[à faire · propriétaire]`. `--dry-run` lit l'état du serveur et n'écrit rien (1 seconde).

| Étape | Ce que vérifie le script | Qui agit |
|---|---|---|
| 0. Étude | `tasks/etude-niche-<site>.md` (copiée de `docs/usine/etude-niche-modele.md`, remplie par le passage `docs/usine/passage-etude.md`). **Arrêt** tant que la dernière ligne n'est pas `ACCORD DU PROPRIÉTAIRE : ok (date, ses mots)` | moteur, puis propriétaire |
| 1. Base du site | niche déclarée dans `niches/index.ts` ; ligne de `~/Toutou/deploy/sites/sites.conf` (port libre suivant) ; `site@<site>` et `site-deploy@<site>.timer` ; base PostgreSQL avec `analytics`, `alertes`, `dashboard` ; `.env` partagé (réglages du site, réglages communs copiés de `--ref`, `STAGING=1`, `ALERTES_ENVOI=0`) | moteur (niche) ; session principale (`installer.sh`) |
| 2. Caddy et DNS | bloc du domaine (journal json, en-têtes, noindex tant que fermé) ; A et www vers le serveur | session principale (`installer.sh`, `~/Toutou/deploy/dns.sh --zone=<domaine>`) ; propriétaire si le domaine n'est pas acheté |
| 3. Mesure | `<préfixe>-seo-collect.timer` à un créneau de nuit libre (15 min d'écart avec les autres, calculé), `<préfixe>-ingest.timer` chaque minute, `/dashboard` qui répond ; jours de Search Console en base | session principale ; propriétaire (propriété Search Console, accès au tableau de bord) |
| 4. E-mails | `listeBrevo` et `adresse` dans `niches/<site>/email.ts` (null = aucun formulaire, aucun envoi) | session principale (`brevo.sh`, domaine chez Brevo) ; propriétaire pour `ALERTES_ENVOI=1` |
| 5. Rédacteur | agent du centre de contrôle avec le bloc « RÔLE DEPUIS LE 07/12/2026 » ; créneau libre (45 min d'écart, hors 10 h-11 h 45) | session principale (`redacteur.sql`) |
| 6. Ouverture | seulement avec `--ouvrir`, l'accord écrit `deploy/lancement/<site>/accord-ouverture.txt` et `scripts/usine/pre-deploy.sh` vert : `indexable: true` (moteur), puis `ouverture.sh` (STAGING=0, noindex Caddy retiré, plan du site soumis par `scripts/usine/soumettre-sitemap.mjs`) | propriétaire (« ouvre »), moteur, session principale |
| 7. Récapitulatif | gestes restants, par acteur ; les seuls gestes du propriétaire | — |

Les fichiers serveur sont générés dans `deploy/lancement/<site>/` à partir de `deploy/lancement/_gabarits/` (unités systemd, bloc
Caddy, `installer.sh`, `brevo.sh`, `redacteur.sql`, `ouverture.sh`) : le moteur n'a pas le droit de toucher /srv, /etc,
PostgreSQL ni le centre de contrôle. La session principale lance `sudo bash deploy/lancement/<site>/installer.sh` (idempotent,
aucun secret affiché : les clés passent d'un `.env` à l'autre par `grep`). Unités déjà en place gardées sous leur nom (ex. `vp-*`).

**Dry-run du 07/12/2026 sur meilleur-videoprojecteur.fr** (aucun changement) : tout est en place sauf 3 points : schéma `alertes`
absent de la base `vp` (le site le crée au premier usage ; `installer.sh` le joue), liste Brevo et adresse d'envoi à null (aucune
alerte possible). Trouvé en écrivant le script : `deploy/seo-collect.sh` se plaçait dans le dossier de QRT, donc
`vp-seo-collect` aurait collecté avec le code de QRT (corrigé : le script part du dossier de sa propre version).
Dry-run sur quel-robot-aspirateur.fr : 8 gestes de la session principale (base, Caddy, collecte, relevé, Brevo, rédacteur) et le
domaine à acheter.

## Site modèle de base (propriétaire, 28/11/2026)

> Remplacé comme point de départ par le site de référence ci-dessus (07/12/2026).

> « Il faut qu'on crée un site template de base avec toutes les typologies de base pour copier-coller rapidement, avec une DA
> spécifique à chaque site. »

**Principe, comme l'usine voyage** : un seul code, et un dossier par site. Créer un site = copier `niches/_modele/` en
`niches/<site>/`, puis changer la DA et les données. On ne copie pas le code d'un dépôt à l'autre : une correction faite
une fois sert à tous les sites.

- `niches/_modele/` : le site modèle, complet, avec des produits d'exemple neutres. Il contient les 22 types de pages de
  `tasks/gabarits-affiliation.md` (accueil, hub, collection, classement, budget, fiche, duel, comparateur, marque, alternatives,
  guide, question, bons plans, outil, mon espace, confiance…), tous branchés sur la bibliothèque de composants
  (`feat/gabarits-composants`).
- **DA par site, dans le dossier du site** :
  - `theme.css` : couleurs, rayons, ombres ; uniquement des variables, aucune valeur en dur dans les composants ;
  - `fonts.ts` : 2 familles au plus ;
  - `mascotte` et images ;
  - `site.ts` : nom, domaine, auteur, ton.
- **Données par site** :
  - `catalogue.json` : caractéristiques et ASIN ;
  - `bareme.ts` : note sur 10 et axes du radar ;
  - `collections.ts` ;
  - `calculateurs.ts` ;
  - `partenaires.ts` : Amazon d'abord.
- **Contrôles communs**, repris de l'usine voyage et lancés sur chaque site avant sa mise en ligne :
  - lancement : chaque type de page servi, H1 et premier paragraphe sans JS, données structurées Product valides ;
  - qa : 390 px, contraste, débordements, boutons sur une ligne ;
  - parité avec le modèle.
- **QRT devient le premier site** (`niches/robot-tondeuse/`) sans changer ses adresses ni son rendu. La 2e niche (stations
  électriques) se crée ensuite par copie du modèle, en quelques heures.

**Rythme (au fil de l'eau, pas tout d'un coup)** : un type de page par nuit, dans l'ordre des revenus :
1. fiche produit, classement, collection, duel (maquettes validées) ;
2. hub, budget, marque, alternatives, comparateur ;
3. guide, question, bons plans, outil ;
4. accueil, mon espace, pages de confiance.

Chaque nuit, le Dév QRT :
- construit le type de page dans `_modele` puis le branche sur QRT ;
- vérifie le build et les contrôles ;
- consigne le résultat dans `tasks/journal-equipe.md`.

**Lancement en squelette (propriétaire, 28/11/2026)** : on n'attend pas un site fini de centaines de pages. Un nouveau site
s'ouvre dès qu'il a un squelette propre : accueil, pilier catégorie, classement global, quelques fiches et collections solides,
menu sans lien vers une page vide, aucun lien sortant non affilié. Ensuite il grandit chaque jour (plusieurs pages, une par
intention), ce qui montre à Google un site actif. L'agent **Architecte produits** vérifie chaque nuit les nouvelles pages et
fait évoluer le menu et les hubs (collection ajoutée au menu quand elle a 4 produits et une demande, hub de marque à 3 fiches).

## Bloc « source citable » (propriétaire, 16/12/2026)
Composant commun `components/citable/SourceCitable.tsx` (île client `BoutonsCitable`, textes et Dataset dans `lib/citable.ts`, styles `app/citable.css`). Hubs du gabarit C : `citables` dans la niche ; articles QRT : `<TableauCitable>`. Règle de rédaction : au moins un bloc par nouvel article, avec nos données (docs/SEO-GEO-REDACTION.md §7). Tout nouveau site l'a dès le lancement.

## Ordre
1. **QRT pilote** (Dév QRT, après le radar et la note) : collections de `tasks/collections-v1.md` + menu avec nombres + calculateur de
   surface + bons plans avec historique ; catalogue complété par Catalogue QRT (toutes marques).
2. **Site modèle de base** (`niches/_modele/`, section ci-dessus) : un type de page par nuit ; QRT devient le premier site, identique.
3. **2e niche** choisie par l'étude (agent Étude niches produits → `tasks/etude-niches-produits.md`), nouveau domaine, même code.


## Stratégie commerciale appliquée à chaque nouveau site produit (propriétaire, 28-29/11/2026)

- **Avant de construire** : étape 0 questions d'acheteurs (forums FR et US) ; carte de 40 à 60 pages d'achat ; **catégorie Amazon** des
  produits (taux : 5 % Maison/Bricolage/Cuisine, 4 % Sports, 3 % autres, 2,5 % gros électroménager) ; nom de domaine exact (EMD) acheté
  par le propriétaire.
- **Squelette propre, puis le site grandit chaque jour** : accueil, page catégorie, collection filtrable, classement, quelques pages de
  gamme solides ; menu par critères avec comptes, sans page vide ; aucun lien sortant non affilié (Amazon ou flux Awin, sinon « hors
  stock ») ; liens par /go/ (filtre anti-robots).
- **Pages d'achat d'abord** (2 sur 3) : meilleur X pour <usage>, moins de <prix>, A vs B, alternatives, page de gamme ; chaque produit
  d'une liste a un rôle et un arbre de décision ; l'informatif renvoie vers un classement.
- **Modèle quel-canape (structure, pas le look)** : une page par gamme avec variantes, collections par critère, « mon <projet> »
  (jardin, voiture…) qui filtre tout, maillage voisins/duels/« figure dans ».
- **Notre différence** : radar, carte du marché, prix et historique datés, outils (calculateurs, compatibilité), alerte prix produit.
- **Mesure** : Search Console + Bing dès l'ouverture ; boucle du lundi (Analyste SEO) et audit `~/tools/seo-audit/audit.mjs`.
- **Longue traîne : une page OU une section, jamais une page inutile (propriétaire, 29/11/2026, valable pour QRT puis chaque site)**.
  Une page qui n'apporte rien nuit à la qualité de tout le site. Avant de créer une adresse, trois conditions, toutes requises :
  1) Google montre des résultats **propres à la requête** (pas les mêmes pages que pour la requête voisine) ;
  2) l'intention est **à part** : achat, comparaison ou gamme, pas une simple question ;
  3) on a **de quoi faire une page unique** : données chiffrées, tableau, outil (calculateur, radar, sélecteur de variante).
  Sinon pas de page : un **H2 qui reprend la question** ou une **question de FAQ** (JSON-LD fidèle au texte visible) dans la page
  la plus proche. Pages **minces ou en doublon** (même gamme, même intention, page en noindex faute de données) : **fusion dans la
  page mère**, texte utile repris, **redirection 301**, liens internes et redirections en chaîne repointés vers la page mère.
  Contrôle à chaque passage, avant de publier : écrire dans le journal, pour chaque nouvelle adresse, les 3 conditions remplies ;
  sinon dire dans quelle page la question est allée. Fiches produits : une fiche qui serait en noindex n'est pas publiée, le robot
  reste une ligne du tableau de sa gamme ou de sa marque jusqu'à ce que le Catalogue complète ses chiffres.
  Premier doublon relevé (29/11) : `/avis-mammotion-luba-3-awd-3000` (avis d'une variante) et `/avis-mammotion-luba-3-awd` (page
  de gamme), à fusionner dans la page de gamme avec 301 ; 7 liens internes et la redirection `/test-mammotion-luba-2-awd-avis` à
  repointer.
  **Comment fusionner sur QRT** : 301 dans `next.config.ts`, slug ajouté à `lib/stub-slugs.ts` (sort du plan du site et du blog),
  liens du menu (menu affiché : `niches/robot-tondeuse/menu.ts` et `components/v2/menu-v3/` ; ancien : `lib/menu.ts` ; accueils :
  `lib/home-hubs.ts`, `components/tools/guide-surface.ts`) repointés, puis contrôle « 0 lien vers l'ancienne adresse » dans le site
  construit. La page la plus visitée (Search Console) reste. File d'attente des doublons d'articles : `tasks/fusions-longue-traine.md`
  (fait le 29/11 : `/robot-tondeuse-terrain-complexe`, 309 mots, vers `/robot-tondeuse-terrain-complexe-pentes-obstacles`).
  **Menu et hubs (Architecte produits, 29/11/2026)** : la règle vaut aussi pour eux. Une nouvelle collection, un hub de marque ou une
  entrée de menu ne crée pas d'adresse si les 3 conditions ne sont pas remplies : le critère devient un filtre de `/robots-tondeuses`
  (`?marque=…`, en noindex) ou une section de la page mère. Le menu et les hubs ne pointent jamais vers une page en noindex, ni vers
  la page « qui part » d'une paire de `tasks/fusions-longue-traine.md` : dès qu'une fusion est décidée, l'Architecte repointe ces
  liens vers la page qui reste.
- **Amazon d'abord**, programmes des marques seulement si le site prend. Pas de page méthodologie, pas de photo/bio réelle, pas de
  Reddit/Pinterest pour l'instant. Stratégie complète (privée) : `/home/administrator/docs/strategie-seo-geo.md`, `marketing-cro.md`.
