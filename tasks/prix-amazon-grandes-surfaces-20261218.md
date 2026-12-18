# Robots de plus de 2 500 m² sans prix Amazon — pour le Moteur produits (18/12/2026, Lou)

Source : `content/offres/photos-amazon.json` (relevé du 17/12 à 20 h 10 UTC) et son historique git depuis le 28/11 (28 versions).
Fiches Amazon lues par curl le 18/12 vers 10 h 10 (heure de Paris) : le titre correspond au bon robot pour les 8 ASIN.

| Modèle | ASIN | Dernier prix Amazon dans le relevé | Fiche Amazon le 18/12 | Autre marchand dans `offres.json` |
|---|---|---|---|---|
| Dreame A2 3000 | B0DWFW56NX | 939 € le 04/12 | « Actuellement indisponible » | Cdiscount 2 648 € (pack avec garage) |
| Dreame A3 AWD Pro 3500 | B0GJRDXKBH | aucun depuis le 28/11 | « Actuellement indisponible » | Cdiscount 2 748 € |
| Dreame A3 AWD Pro 5000 | B0GJRPFR8Y | 2 999 € le 14/12 | « Actuellement indisponible » | Cdiscount 2 999 € |
| Mammotion Yuka 3000 | B0FJFW87T4 | aucun depuis le 28/11 | « Actuellement indisponible » | aucun |
| Segway Navimow X430 | B0G8Y8CNH7 | aucun depuis le 28/11 | « Actuellement indisponible » | aucun |
| Ecovacs Goat A3000 LiDAR | B0DRFY1BDV | 8 275,42 € le 05/12 (vendeur tiers) | « Actuellement indisponible » | aucun |
| Ecovacs Goat A3000 LiDAR Pro | B0GGYYQLXL | 6 975,97 € le 05/12 (vendeur tiers) | pas de mention « indisponible », pas de prix au relevé | aucun |
| Husqvarna Automower 320 NERA | B0CF5Q64QS | aucun depuis le 28/11 | « Actuellement indisponible » | aucun |

(Les « 6 robots » de la note du 17/12 sont 8 ASIN : A3 AWD Pro et Goat A3000 ont chacun deux versions.)

## Fait le 18/12 (branche `fix/prix-amazon-perimes-20261218`)

62 encarts `<ProductCTA>` de 45 articles affichaient sur la ligne « Amazon » une fourchette sans date (« 1 999-2 999 € »…) pour ces 8 ASIN. Leur `price` est vide : la ligne affiche « Voir le prix ». Aucun texte daté n'a été changé.

## À faire par le Moteur produits

1. **Bouton vers une offre morte** : pour Yuka 3000, Navimow X430, Goat A3000 LiDAR, Goat A3000 LiDAR Pro et Automower 320 NERA, le seul bouton mène à une fiche Amazon indisponible. Règle du propriétaire (28/11) : produit introuvable sur Amazon ou dans un flux Awin = « hors stock ». Proposition : dans `ProductPick` / `PriceRows`, si l'ASIN est dans `photos-amazon.json` sans `prix` depuis 7 relevés ou plus, afficher « Hors stock sur Amazon » à la place de « Voir l'offre ». Pour les 3 Dreame, la ligne Cdiscount reste la bonne offre.
2. **Même défaut ailleurs** : d'autres robots montrent encore une fourchette sans date sur la ligne « Amazon » (exemples construits le 18/12 : Luba 3 AWD 3000 « 2 499-2 999 € », Yuka Mini 2 1000 « 1 299 € », Luba 2 AWD 5000 « 1 999-2 499 € », Automower 430X NERA « 3 699 € »). Solution de fond : que la ligne Amazon prenne le prix du relevé (`photos-amazon.json`) et ignore le `price` écrit dans le MDX, ou l'affiche « Voir le prix » quand le relevé n'en a pas.
