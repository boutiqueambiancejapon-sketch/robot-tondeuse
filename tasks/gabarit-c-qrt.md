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
4. Fiches : `/avis-<id>` (générées) et les avis MDX à base (`base:` dans le frontmatter) par la fiche du gabarit C
   (FicheC), même adresse, mêmes métas (lib/metas-qrt.ts), texte MDX gardé sous la fiche. Rang : ex æquo comme en ligne.
5. Guides et comparatifs MDX (217 articles à la racine) par l'article du gabarit C (GuideArticleC, balises MDX de QRT
   déclarées dans `profil.mdx`) ; `/blog/<thème>` par les thèmes du gabarit C à la même adresse.
6. Classement `/meilleur-robot-tondeuse-2026` (liste du gabarit C + texte MDX), duels `*-vs-*-comparatif`, marques
   (`/choisir/<marque>`, `/robot-tondeuse-<marque>`), promos et Black Friday.
7. Préversion complète, captures avant/après côte à côte, vitesse, puis accord du propriétaire → mise en ligne.
