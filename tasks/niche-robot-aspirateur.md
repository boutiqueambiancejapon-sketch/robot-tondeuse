# 2e site produits : robots aspirateurs laveurs, Amazon seulement (propriétaire, 29/11/2026)

Dossier : `niches/robot-aspirateur/`. Construire en local : `NEXT_PUBLIC_SITE=robot-aspirateur vps-build -- npm run build`.
Rien en ligne avant la validation de la maquette de l'agent 7 (CRO, marketing et design produits). `indexable: false`.

## 0. État au 30/11/2026 (site construit, fusionné, pas encore servi)

- Construire : `NEXT_PUBLIC_SITE=robot-aspirateur vps-build -- npm run build`, puis `next start` avec la même variable.
- Catalogue : 20 gammes (`catalogue.json`, versions = ASIN), prix et photos dans `amazon.json` (relevé `node scripts/amazon-niche.mjs robot-aspirateur`, clés du serveur ; au-delà de 24 h, ni photo ni prix).
- Textes, questions « mon logement », marques, duels : `gabarit-a.ts`. Pages : voir `components/ga/routes.tsx`.
- Manques du § 4 réglés : 1 (pages QRT fermées), 2 (accueil), 3 (sitemap), 4 (/go/ par `toGo`), 7 (en-tête). Restent : 6 (image de partage), 8 (hors code).
- Fiches officielles à lire : Dreame Aqua20 Pro Ultra Roller et L10s Ultra Gen 2, Mova Z60 Ultra Roller, Eufy Omni C20 (et le reste de l'E25).

## 1. Catégorie Amazon : 5 % probable, pas prouvé (relevé du 29/11/2026)

- Page des taux (https://partenaires.amazon.fr/help/node/topic/GRXPHT8U84RAYDXZ, lue le 29/11) : « Maison » et
  « Cuisine & Arts de la table » à **5 %** ; « Gros électroménager » à 2,5 % ; « Toutes les autres catégories » à 3 %.
  « Aspirateurs », « Petit électroménager » et « Cuisine et Maison » n'y sont pas écrits.
- Amazon.fr range les robots dans le rayon **« Cuisine et Maison › Robots aspirateurs »** (rangs des meilleures ventes
  recopiés par Dealabs, ex. https://www.dealabs.com/bons-plans/prime-robot-aspirateur-dreame-l40s-pro-ultra-vidage-automatique-navigation-laser-19000-pa-assistant-vocal-3357306).
  Les pages Amazon.fr ont répondu 503 à la lecture automatique : fil d'Ariane non lu directement.
- Lecture : un robot aspirateur n'est **pas** du gros électroménager ; son rayon est « Maison », donc 5 % est le cas le
  plus probable. Le risque est « Toutes les autres catégories » (3 %). **Preuve** : la colonne « Catégorie » du rapport
  de gains Amazon à la première vente. Si c'est 3 %, l'écart pour 100 ventes à 500 € est de 1 000 €.

## 2. Catalogue (10 robots au 29/11/2026, fiches officielles françaises)

| Marque | Lus | Bloqué |
|---|---|---|
| Ecovacs | X9 Pro Omni, T80 Omni, T80S Omni, T50 Pro Omni Gen3, T50 Omni Gen3, X12S OmniCyclone | prix X9 et T80 non affichés |
| iRobot | Roomba Max 875 Combo, Max 775 Combo, Plus 675 Combo | autonomie, bruit, réservoirs non publiés |
| Mova | V70 Ultra Pure (catalogue de la boutique, texte exact) | fiches en 429 |
| Roborock, Dreame, Narwal | 0 (fiches en 429, catalogue lu en résumé seulement, non retenu) | voir ci-dessous |
| Eufy | 0 : eufy.com/fr et /eu-fr servent la boutique néerlandaise | — |

**Prix lus mais non retenus** (résumé, pas texte exact) : Roborock Saros 20 Flow Complete 799 €, Qrevo 2 Pro 689,99 €,
Saros 20 Neo 749 €, Qrevo Edge 2 Flow 599,99 € ; Dreame X60 Pro Ultra Matrix 1 199 € ; Narwal Flow 2 838 €, Freo 20 699 €,
Freo 20 Edge 499 €. Ce sont des prix de Black Friday : à relire après le 1er décembre.

**Suite du catalogue (une marque par passage)** : Roborock et Dreame d'abord (plus gros vendeurs et gammes chères), par
Playwright comme pour les tondeuses Dreame (`~/tools/pw`), puis Narwal, Mova, Eufy (boutique FR à trouver). Objectif du
squelette : 40 robots, dont 15 à plus de 800 €. ASIN : recherche Amazon par Claude en session (les agents n'ont pas la clé).

## 3. Barème et radar (niches/robot-aspirateur/bareme.ts)

7 critères, 10 points, qui sont aussi les 7 axes du radar : aspiration (Pa, 2), autonomie (min, 1), station (eau chaude
de lavage en °C, 2), serpillière (relevage sur tapis en mm, 1), seuils (franchissement en mm, 2), silence (dB, 1), prix (1).
Pas de note sous 60 % de points connus. Au 29/11 : 6 robots notés de 6,1 à 7,5 ; 4 sans note (trop peu publié).
Évitement d'obstacles : aucune marque ne le chiffre de la même façon (« 300 objets », « câbles et déjections ») : texte
de la fiche, pas critère noté.

Collections ouvertes (≥ 4 robots) : eau chaude 75 °C (9), moins de 500 € (4), 10 cm de haut ou moins (8), seuils 2 cm (7),
25 000 Pa ou plus (6).

## 4. Ce qui manque au moteur pour sortir ce site sans toucher à QRT

Déjà commun : fiche, classement, collection, duel, radar, carte du marché, menu et pied de page par site, thème et polices
par site, `robots.txt` et `noindex` hors QRT.

1. **Pages de QRT servies à tous les sites** : 22 dossiers de `app/(site)` (blog, gazon, piscine, code promo, simulateur…) ;
   seul `/robots-tondeuses` est fermé hors QRT. Il faut une liste des pages par site (sinon le site aspirateur sert des
   pages tondeuse).
2. **Accueil** : `app/(site)/page.tsx` est l'accueil de QRT (robot qui tond, choix de robots tondeuses). Il faut un accueil
   commun branché sur le dossier du site (maquette de l'agent 7).
3. **Sitemap** : `app/sitemap.ts` lit les articles, la piscine, les avis et les marques de QRT. À faire suivre le site actif.
4. **/go/** : lit les robots de QRT et les pièces ; il doit lire l'ASIN du catalogue du site et son étiquette Amazon.
5. **Articles** : un seul dossier `content/articles` ; il faut un dossier par site.
6. **Image de partage** (`app/opengraph-image.tsx`), mascotte, page auteur : propres à QRT.
7. **Header** : le menu V3 n'est branché que sur QRT ; les autres sites ont le menu simple de leur `menu.ts`.
8. **Hors code** (propriétaire ou Claude en session) : domaine, étiquette Amazon du site, service de déploiement du site sur
   le serveur, Search Console et Bing.

Ordre proposé : 1, 3, 4 (sans eux le site sert des pages fausses), puis 2 avec la maquette, puis 5 et 6.
