# QRT au gabarit C (V2) — préversion d'abord

Mission du propriétaire du 18/12/2026 (Nina, moteur produits). QRT est le seul site produits encore sur son ancien gabarit.
Règles : **aucune adresse indexée ne change** (liste avant/après identique, sinon 301 documentée), métas calculées d'Inès
gardées, articles et avis existants rendus par le gabarit C, **rien en ligne sur quel-robot-tondeuse.com avant l'accord du
propriétaire** (changement de design global).

## Comment c'est branché

- Interrupteur : `NEXT_PUBLIC_QRT_GC=1` au moment de la construction. Sans lui (site en ligne), rien ne change.
- `niches/robot-tondeuse/fiches-c.ts` : la base `data/robots-tondeuses.json` au format commun (ProduitCatalogue).
  Note sur 10 identique à `lib/note-objective.ts`, robot par robot (test `qrt-gc-fiches`). Prix du jour = flux Awin
  (Cdiscount, Fnac, Navimow) ; Amazon sans prix ; photo hébergée, sinon Amazon de moins de 24 h.
- `niches/robot-tondeuse/gabarit-c.ts` + `profil-c.tsx` : textes, filtres (surface, guidage, pente, 4G), mascotte de QRT,
  accueil avec le robot qui tond le titre (gardé, consigne du 15/11).
- `theme-c.css` + `gabarit-c.css` : variables --c-* aux couleurs de QRT (forêt, papier, cuivre, vert tendre), contrastes
  notés en tête du fichier.
- `components/gc/qrt.ts` : `ADRESSES_C_QRT` = adresses déjà en ligne confiées au gabarit C, lot après lot. Toutes les
  autres gardent leur rendu actuel dans l'en-tête et le pied du gabarit C. `fiches` reste null : aucune adresse
  /<catégorie>/<id>, /guides, /comparatif ou hub nouveau n'est servie ni mise au plan du site.

## Contrôles

- `node scripts/qrt-gc/crawl-adresses.mjs <base>` : les 355 adresses (plan du site + fiche PDF) en 200 et les 18 redirections
  308 déjà en place (pages vues par Google hors plan du site). Référence en ligne le 18/12 : 373/373.
- Plan du site de la préversion comparé à `tasks/gabarit-c-qrt/adresses-avant.txt` (identique au lot 3).
- Captures avant/après : `~/tools/pw/qrt-gc-shots.mjs <base> <dossier>` (accueil, classement, fiche, guide, duel ; 390 et
  1 440 px). Vitesse de labo : `~/tools/pw/qrt-gc-cwv.mjs <base>` (390 px, processeur ralenti ×4, médiane de 3).
- Préversion : `NEXT_PUBLIC_QRT_GC=1 APERCU_BASE=/qrt-gc NEXT_DIST_DIR=.next-gc vps-build -- npm run build`, puis
  `next start` et `scripts/usine/apercu-statique.mjs` vers `/var/www/toutou-maquettes/apercu/qrt-gc/` (noindex par Caddy).

## Lots

1. ✅ Inventaire : 354 adresses du plan du site + PDF + 18 redirections lues dans la Search Console ; crawl en ligne 373/373 ;
   captures et vitesse « avant » (`~/drafts/qrt-gc/avant`, `cwv-avant.txt`).
2. ✅ Catalogue et note au format commun, test de parité des notes (190 robots).
3. ✅ En-tête, pied, thème et accueil du gabarit C ; anciennes pages dans le nouveau cadre ; plan du site identique.
4. ✅ (avis générés) `/avis-<id>` et pages de gamme par la fiche du gabarit C (`components/gc/qrt-pages.tsx`), mêmes
   adresses et mêmes titres (vérifié sur 2 pages). Textes repris de lib/avis-base-texte.ts (forces/limites, anti-conseil,
   FAQ). Adresse de la fiche de chaque robot : `niches/robot-tondeuse/adresses-fiches.json` (150 robots, test
   `qrt-gc-adresses`, `MAJ=1` pour la réécrire après un lot d'avis). Reste : avis MDX à `base:` (texte MDX sous la fiche),
   rang ex æquo comme en ligne (le gabarit C numérote 78e là où QRT met les ex æquo au même rang), photos des alternatives,
   « Convient-il à mon jardin ? » à la place de la section outil.
5. ✅ (18/12 soir, page article) Articles MDX de la racine (guides, duels MDX, classement, avis à `base:`) par `components/gc/pages/ArticleQrt.tsx` :
   mise en page de l'article du gabarit C, même corps compilé, mêmes encarts marchands et alertes, même JSON-LD. H1 court
   (`lib/gc/h1.ts`, 55 signes au plus, champ `h1` sinon dérivé, année du jour ; test `gc-h1` sur toutes les niches).
   JavaScript : `@/niches` → `niches/actif.ts` à la construction (seul le site construit), 1,9 Mo → 0,5 Mo par page.
   Reste du lot 5 d'origine :  (217 articles à la racine) par l'article du gabarit C (GuideArticleC, balises MDX de QRT
   déclarées dans `profil.mdx`) ; `/blog/<thème>` par les thèmes du gabarit C à la même adresse.
6. Classement `/meilleur-robot-tondeuse-2026` (liste du gabarit C + texte MDX), duels `*-vs-*-comparatif`, marques
   (`/choisir/<marque>`, `/robot-tondeuse-<marque>`), promos et Black Friday.
Préversion publiée (étape 1, 18/12) : https://apercu.85-190-127-13.sslip.io/qrt-gc/ et la page avant/après
https://apercu.85-190-127-13.sslip.io/qrt-gc-comparaison/ ; vitesse de labo dans `~/drafts/qrt-gc/cwv-*.txt` (LCP égal ou
meilleur, CLS 0, JavaScript +15 % : 1,6 → 1,9 Mo, à réduire).

7. Préversion complète, captures avant/après côte à côte, vitesse, puis accord du propriétaire → mise en ligne.

8. ✅ (18/12, 20 h 40) Accord du propriétaire : gabarit C allumé par défaut (`NEXT_PUBLIC_QRT_GC=0` reconstruit l'ancien),
   H1 de l'accueil en un seul texte (copie tondue en `.ln::after`). Construction de production en local : 373/373 adresses,
   titres, descriptions et canoniques identiques sur les 354 pages du plan du site, H1 de plus de 55 signes 151 → 9
   (codes promo, Black Friday, abri : pages du lot 6 encore à l'ancien rendu). Les tests gardent l'interrupteur à 0
   (vitest.config.mts) : ils dessinent les fiches de tous les sites avec QRT comme site actif.
