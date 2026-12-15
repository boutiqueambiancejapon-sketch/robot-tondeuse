# Prix lus au rendu : un relevé ne reconstruit plus les sites (14/12/2026)

Mission validée par le propriétaire le 14/12/2026 (« trop de blocages, on doit optimiser nos process »).
Constat : 149 constructions en 24 h (21 échecs), swap plein. Chaque relevé (Awin 2 fois par jour, Amazon la nuit,
photos) faisait un commit sur la branche en ligne, et chaque site du moteur se reconstruisait en entier (400 à 500 pages,
tests compris). Les deux sites TV seuls : 20 constructions en 24 h, de 100 à 538 s, pic de 3,2 à 5,0 Go chacune.

But : le texte et le code demandent une construction ; un relevé de prix, jamais.

## Principe

1. **Les fichiers de relevé restent dans le dépôt** (historique, retour arrière, tests), mais le site les lit **au moment
   de servir la page**, sur le disque de sa version en ligne, au lieu de les figer dans la construction.
   - `lib/donnees-vivantes.ts` : `lireJsonVivant(chemin, repli)`. Relu au plus une fois par minute, seulement si la date
     ou la taille du fichier a changé ; même objet sinon. Fichier absent ou illisible : dernière lecture réussie, sinon
     la copie de la construction (import JSON statique). Jamais de page vide.
   - Pas d'`import 'node:fs'` : le moteur est aussi chargé côté navigateur, où Turbopack le refuse. On passe par
     `process.getBuiltinModule` (Node ≥ 22.3), absent du navigateur.
2. **Les pages se régénèrent seules** : `revalidate = 3600` sur l'accueil, `/[article]` et `/[article]/[produit]`.
   Une page servie après plus d'une heure est recalculée avec le dernier relevé. La date du relevé affichée sur la page
   vient du même fichier : elle suit le prix.
3. **Les mémos du moteur suivent le relevé** : `siteActif.fiches` est un accesseur (getter) qui rend un nouvel objet
   `FichesSite` à chaque nouveau relevé (et une fois par heure, pour qu'une offre trop vieille disparaisse même sans
   relevé). Les mémos rangés par objet (`WeakMap<FichesSite, …>`) se recalculent donc seuls. Les mémos « une fois par
   processus » qui dépendent des prix (duels, thèmes, promos, cartes réponse, bloc « Tout sur la marque ») sont passés
   à `parReleve()` (components/gc/routes.tsx) ou à une WeakMap (lib/gc/maillage.ts). Guides et piliers MDX gardent
   leur mémo par processus : ils ne changent qu'à la construction.
4. **Les adresses restent celles de la construction** : seuls les modèles comparés au moment de la construction
   peuvent apparaître (`IDS_CONSTRUCTION` dans niches/tv-be/index.ts). Un modèle nouveau dans le flux attend la
   prochaine construction de code (au moins une par jour en pratique) ; un modèle retiré sort des listes et sa fiche
   répond 404 à sa régénération. Aucun lien vers une page qui n'existe pas.
5. **La mise en ligne sait ce qu'est un relevé** : `scripts/usine/donnees.conf` liste les fichiers de relevé, leur niche
   et leur mode. `~/Toutou/deploy/sites/deploy-site.sh` le lit dans la branche en ligne :
   - fichier `rendu` de la niche du site : recopié dans la version en ligne (fichier voisin puis renommage, jamais à
     moitié écrit), **sans reconstruction** ; rien n'est recopié s'il est identique ;
   - fichier de relevé d'une **autre** niche (`rendu` ou `build`) : ignoré, comme déjà les dossiers `niches/<autre>/` ;
   - fichier `build` de la niche du site : reconstruction de ce seul site (ancien comportement, en attendant son lot) ;
   - tout autre fichier (code, texte) : reconstruction normale.
   Le prochain vrai changement de code reconstruit depuis la branche complète : rien n'est perdu.

## Ce qui reste figé à la construction (assumé)

- Images de partage et cartes réponse (`/img/reponse/…`, `force-static`) : un prix dessiné dedans peut dater de la
  dernière construction. À traiter si une carte affiche un prix (aujourd'hui : fiches TV, prix du jour en petit).
- Plan du site : liste d'adresses de la construction (cohérent avec le point 4).

## Lots

- **Lot 1 (14/12/2026) : tv-be** (Quelle TV choisir FR + Welke tv kiezen NL). `offres.json` et `catalogue.json` en
  `rendu`. Les relevés QRT (`content/offres/*`) passent en `build` : ils ne reconstruisent plus que QRT.
- **Lot 2 (15/12/2026) : vidéoprojecteur et literie.** `fiches` en getter (`fichesVideoprojecteur`, `fichesLiterie`).
  Vidéoprojecteur : `amazon.json`, `offres.json`, `historique-prix.json` en `rendu` ; `catalogue.json` (rédigé à la main)
  reste lu à la construction, donc les modèles servis ne bougent qu'avec le code. Accessoires : `releve` en getter, mémos
  de lib/accessoires/pages.ts rangés par relevé (et par heure). Literie : `catalogue.json` (flux Mon Lit Cabane, chaque
  nuit) en `rendu`, limité aux modèles présents à la construction ; `photos-produits.json` reste en reconstruction car il
  arrive avec ses photos webp. Ni l'un ni l'autre n'utilise le gabarit A. Garde-fou : tests/unit/prix-au-rendu-lot2.test.ts.
- **Lot 3 (15/12/2026) : QRT** (ancien gabarit). `lib/releves-qrt.ts` est le seul fichier qui importe les relevés de
  `content/offres/` (offres.json, historique-awin, historique-prix, historique-fnac-cdiscount, photos-amazon) ; tous
  les autres appellent ses fonctions au moment du calcul (offres-releves, deals, historique-prix, fiche-note,
  promos-qrt, collection-robots, alertes, photos des produits, accessoires, tableau de bord). Les calculs coûteux passent
  par `parReleves(sources, calcul)` : recalcul seulement quand un fichier lu a changé. Pages de prix à `revalidate 3600`
  (Black Friday, code promo, `/robots-tondeuses/donnees`). Les 5 fichiers passent en `rendu` dans donnees.conf.
  `qrt-offres.sh` continue de pousser le relevé (historique et retour arrière dans le dépôt) : deploy-site.sh le recopie
  dans les 5 versions en ligne sans reconstruire. Exception assumée : le flux Mon Lit Cabane de minuit apporte des photos
  (`photos-produits.json` + webp) et reconstruit la literie seule.
  Garde-fou : tests/unit/prix-au-rendu-qrt.test.ts (prix changé sur le disque → servi ; aucun autre fichier n'importe
  ces relevés).
- **Commit QRT seul (lot 3)** : donnees.conf accepte un dossier (`content/articles/`) ou les fichiers posés directement
  dans un dossier (`public/images/*`, sans ses sous-dossiers de niche), mode `seul` : texte et couvertures de QRT
  reconstruisent QRT et jamais TV, vidéoprojecteur ni literie. Le robot aspirateur (même dépôt, sans minuteur de mise
  en ligne) n'est pas concerné.
- **Point 4 (validé)** : les contrôles avant mise en ligne ne testent que la niche concernée et le code commun, jamais
  l'état des données du jour (audit des tests : voir tasks/journal-equipe.md).

## Mesures

| | Avant (24 h au 14/12) | Après (lot 1) |
|---|---|---|
| Constructions TV par relevé | 2 (FR + NL), plus 2 à chaque relevé QRT/VP | 0 |
| Constructions TV en 24 h | 20 (100 à 538 s, pic 3,2 à 5,0 Go) | seulement sur changement de code |
| Construction FR complète (essai) | 100 à 255 s en ligne | 72 s, pic 2,0 Go (essai, file vide) |
| Prix à jour sans reconstruction | non | oui : prix changé sur le disque → fiche à 437 € au lieu de 459 € après régénération, sans construire |
| Pages du plan du site en 200 | 103 | 103 (essai local) |

| | Avant (24 h au 15/12, 8 h 30 UTC) | Après (lot 2, essais du 15/12) |
|---|---|---|
| Vidéoprojecteur | 11 constructions en 24 h, 95 à 172 s, pic 4,1 à 5,0 Go | relevé = 0 construction ; essai complet 112 s, pic 3,1 Go, 95/95 adresses en 200 ; prix Fnac changé sur le disque → 1 181,24 € au lieu de 1 281,24 € après régénération |
| Literie | 8 constructions en 24 h, 100 à 307 s, pic 4,0 à 4,5 Go | relevé = 0 construction ; essai complet 96 s, pic 2,6 Go, 190/190 adresses en 200 ; prix changé sur le disque → 642,90 € au lieu de 742,90 € |

Garde-fou : tests/unit/prix-au-rendu.test.ts (copie des fichiers dans un dossier temporaire, prix modifié → fiche
modifiée, modèle ajouté après la construction → absent).

| | Avant (24 h au 15/12, 9 h 45 UTC) | Après (lot 3, essais du 15/12) |
|---|---|---|
| QRT | 15 constructions en 24 h, 148 à 555 s, pic 3,6 à 4,8 Go, 3 échecs | relevé = 0 construction ; essai complet 164 s, pic 4,2 Go, 352/352 adresses du plan du site en 200 ; prix Cdiscount changé sur le disque → 471 € au lieu de 579 € après régénération, sans construire |
| Commit QRT seul (article, couverture) | reconstruisait aussi TV FR, TV NL, vidéoprojecteur et literie | QRT seul (classement vérifié chemin par chemin) |
