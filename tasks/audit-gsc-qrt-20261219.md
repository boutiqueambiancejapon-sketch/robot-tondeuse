# Audit Google de QRT, 19/12/2026 : rapport et point de départ de la revue

Mission du propriétaire du 19/12/2026 (audit Search Console). Travail fusionné le 19/12 à 10 h 31 (f3294924, commit 702446ba,
étiquette `sauvegarde-20261219-pertes-gsc`). Ce fichier ne concerne que Quel Robot Tondeuse ; le vidéoprojecteur a sa liste
dans `tasks/vp-pages-retirees.md`.

**Revue : 02/01/2027** (Inès). Gel des titres et H1 des pages qui ont des affichages : jusqu'au 01/03/2027.

## Ce qui a changé

| Page | Avant | Après (en ligne le 19/12, contrôlé par curl) |
|---|---|---|
| `/` | « Le guide indépendant pour bien choisir votre robot tondeuse » | « Quel Robot Tondeuse Choisir ? Comparatif, Avis & Prix de 108 Modèles » (nombre calculé) |
| `/meilleur-robot-tondeuse-2026` | titre et H1 raccourcis (12/11, 29/11, 18/12) | titre d'origine « Le meilleur robot tondeuse 2026 : top 10 comparés et classés » |
| `/robot-tondeuse-lidar-top-5-2026` | H1 « Robots tondeuses LiDAR 2026 » (25/11), titre du 29/11 | titre « … top 5 en 2026 pour une tonte sans fil », H1 « … top 5 en 2026 » |
| `/dreame-a1-pro-vs-ecovacs-goat-a1600-lidar-pro-comparatif` | titre d'avis du A1600 (doublon de `/avis-ecovacs-goat-a1600`) | titre de duel « Dreame A1 Pro ou Goat A1600 LiDAR Pro : lequel choisir ? » |
| `/robot-tondeuse-4-roues-motrices-awd-top-5-2026` | — | pas touchée : position de la page 10,3 avant la réécriture du 14/12, 9,6 après |
| `/choisir/mammotion` | — | pas touchée : position stable, la baisse suit l'hiver |

Le titre du classement est inscrit comme cas connu dans `scripts/usine/dette.json` (le contrôle « titre-formule » le refusait).

## Chiffres de départ (base `qrt`, `analytics.gsc_qp_daily`, données jusqu'au 18/12)

Requête sur sa page, position moyenne pondérée par les affichages.

| Requête | Page | 21/11-04/12 | 05/12-18/12 |
|---|---|---|---|
| meilleur robot tondeuse | /meilleur-robot-tondeuse-2026 | 13 aff., pos. 34,9 | 14 aff., pos. 45,4 |
| robot tondeuse lidar | /robot-tondeuse-lidar-top-5-2026 | 29 aff., pos. 31,3 | 27 aff., pos. 48,3 |
| robot tondeuse 4 roue motrice | /robot-tondeuse-4-roues-motrices-awd-top-5-2026 | 13 aff., pos. 8,3 | 4 aff., pos. 41,5 |
| ecovacs goat a1600 lidar pro avis | duel A1600 | 49 aff., pos. 9,6 | 7 aff., pos. 36,7 |
| mammotion | toutes pages | 60 aff., pos. 16,1 | 21 aff., pos. 21,3 |

Pages, 28 jours au 18/12 (`analytics.gsc_page_daily`) :

| Page | Affichages | Clics | Position |
|---|---|---|---|
| /robot-tondeuse-4-roues-motrices-awd-top-5-2026 | 547 | 0 | 9,0 |
| /robot-tondeuse-lidar-top-5-2026 | 144 | 1 | 32,0 |
| /meilleur-robot-tondeuse-2026 | 106 | 1 | 36,4 |
| /choisir/mammotion | 83 | 2 | 16,0 |
| / | 59 | 0 | 41,9 |
| /dreame-a1-pro-vs-ecovacs-goat-a1600-lidar-pro-comparatif | 11 | 0 | 14,4 |

Requête de revue (remplacer les dates) :

```sql
select query, sum(impressions), round((sum(position*impressions)/sum(impressions))::numeric,1)
from analytics.gsc_qp_daily
where day between '2026-12-20' and '2027-01-01' and page like '%/robot-tondeuse-lidar-top-5-2026'
group by 1 order by 2 desc limit 10;
```

Les adresses de `gsc_page_daily` sont sans domaine (`/`, `/choisir/mammotion`). `round` demande un `::numeric`.

## Point à trancher avant le 01/01/2027

Au 1er janvier, le H1 des articles passe seul à « 2027 » (`lib/gc/h1.ts`, `anneeDuJour`), mais le titre Google (`seoTitle`,
écrit en dur) garde « 2026 ». 135 articles ont « 2026 » dans leur title ou seoTitle ; 89 d'entre eux ont des affichages et sont
gelés. Sans décision, ces 89 pages afficheront « 2026 » dans Google et « 2027 » dans leur H1 tout le mois de janvier.
Décision demandée au propriétaire (rapport d'Inès du 19/12).

## Lecture de la revue du 02/01/2027

- Comparer les positions 20/12-01/01 aux colonnes ci-dessus. Gain attendu sur « robot tondeuse lidar » et « meilleur robot
  tondeuse » ; l'hiver fait baisser les affichages, donc juger la position, pas le volume.
- Si une position recule encore malgré le titre d'origine, la cause n'est pas le titre : regarder le maillage et le contenu.
- 4 roues motrices : la page tient sa position (9,0) ; c'est la requête exacte qui recule, à surveiller seulement.
