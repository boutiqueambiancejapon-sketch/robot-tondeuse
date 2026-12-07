# Passage « étude » d'une nouvelle niche (étape 0 de scripts/usine/lancer-site.sh)

Déclenché quand `lancer-site.sh <site> <domaine>` s'arrête à l'étape 0 : il a copié `docs/usine/etude-niche-modele.md` en
`tasks/etude-niche-<site>.md`. Un agent du moteur produits (ou une mission du centre de contrôle) remplit ce fichier en un passage.

Consigne à donner à l'agent (mission du centre de contrôle) :

> Étude de la niche <site> (<domaine>). Lis ~/docs/regles-usine.md (section « Étape 0 avant tout nouveau site »),
> tasks/usine-produits.md (section « Site de référence ») et tasks/etude-niche-videoprojecteur.md (exemple réussi).
> Remplis toutes les cases « <à remplir> » de tasks/etude-niche-<site>.md :
> 1. Niche : prix courants (5 fiches marchandes au moins, datées), taux Amazon lu sur le barème officiel, saisonnalité,
>    programmes possibles ; matrice d'intentions par `node scripts/mots-cles/intentions.mjs <site>` si la niche existe déjà
>    dans niches/, sinon les 12 familles de scripts/mots-cles/familles.mjs croisées à la main avec 5 marques et 3 paliers.
> 2. Concurrents : 5 requêtes clés dans Google (recherche web gratuite), les 10 sites qui reviennent le plus ; pour chacun,
>    lis l'accueil, un classement et une fiche : arborescence, hubs, types de pages, CTA, lead magnets, forces, défauts.
>    Agents en parallèle permis (un lot de sites par agent, citations exactes). DataForSEO interdit sans budget du propriétaire.
> 3. Plan du site : celui de meilleur-videoprojecteur.fr adapté à la niche, nombre de pages par rubrique, 20 premières pages,
>    lead magnets, 3 différences vérifiables, 2-3 directions de DA.
> 4. Gestes du propriétaire.
> Interdits : rien acheter, rien construire, aucun fichier dans niches/. Enregistre l'étude sur une branche, fusionne-la
> (documentation seulement) et propose au propriétaire, en une phrase : « Étude <site> prête : ok pour construire ? ».

Après la réponse du propriétaire : le moteur remplace la dernière ligne par
`ACCORD DU PROPRIÉTAIRE : ok (<date>, « <ses mots> »)`, enregistre, puis relance `lancer-site.sh` : les étapes 1 à 7 suivent.
