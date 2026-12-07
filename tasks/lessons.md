
- 21/11/2026 (Dév QRT) : après `git pull` sur la branche en ligne, refaire `npm install`, types, lint et build AVANT `git push`. Un autre passage peut avoir ajouté du code et des modules entre-temps.

- 07/12/2026 (Moteur produits) : `source-check` et `pages-check` doivent partager leurs listes (emoji, formules) : la flèche « ↔ » acceptée par l’un et refusée par l’autre a bloqué tous les déploiements produits. Règles communes des fiches et FAQ : `scripts/usine/regles-fiche.mjs`.
- 07/12/2026 (Moteur produits) : un intertitre avec le nom du modèle sans la marque (« Le Horizon 20 Max convient-il… ») se lit comme un titre coupé : toujours le nom complet et l’élision (`le()`, `du()`, `au()` de `lib/gc/avis.ts`).
