# Familles de mots-clés du moteur produits

Toute niche se découpe dans les mêmes familles, et chaque famille correspond à un type de page que le moteur génère :
tête (accueil, classement), marque (page marque), budget (hub par palier), prix (page « prix d'un … »), persona/usage (hub
usage), caractéristique (hub par critère), accessoire (catégorie accessoires), alternative (duel X vs Y), avis (fiche modèle),
meilleur (classement + critère), promo (offres du moment + alerte e-mail), problème et définition (blog), enseigne et
hors-sujet (pas de page).

Nouvelle niche : déposer les exports Semrush dans ~/docs/semrush/, écrire niches/<site>/mots-cles.json (tête, marques,
accessoires), puis `node scripts/mots-cles/classer.mjs <site> <export.csv> … > ~/docs/semrush/plan-<site>.md`.
Le plan donne le volume de chaque famille et de chaque sous-groupe (marque, palier, persona, caractéristique) : c'est la
liste des pages à générer, par ordre de volume. Règles communes : scripts/mots-cles/familles.mjs.
