# Moteur produits

Ce dépôt construit plusieurs sites comparatifs à partir d'un seul code : Quel Robot Tondeuse (quel-robot-tondeuse.com), Meilleur Vidéoprojecteur (meilleur-videoprojecteur.fr), Quel Matelas Choisir (quel-matelas-choisir.com), Quelle TV Choisir (quelle-tv-choisir.be) et son jumeau néerlandais Welke TV Kiezen (welke-tv-kiezen.be). Une niche par site dans `niches/`, choisie par `NEXT_PUBLIC_SITE`. Robot aspirateur est arrêté (niche écartée) : ne pas le relancer.

Avant de travailler, lis `~/docs/regles-usine.md` (règles communes des sites), `tasks/equipe.md` (rôles et décisions) et le haut de `tasks/journal-equipe.md`. Pour tout texte en français ou en néerlandais destiné au site, charge le skill `boileau` avant le premier jet. Pour un article, lis aussi `docs/SEO-GEO-REDACTION.md`.

## Ce que le code ne dit pas

- Branche de prod : `claude/setup-nextjs-apple-guide-En4gb`. Travailler dans une copie (`git worktree`), jamais dans le dossier principal où d'autres agents travaillent, et sans `git commit -a`.
- Mise en ligne : fusion `--no-ff` dans la branche de prod, `git push origin`, puis `sudo -n systemctl start site-deploy@<site>.service` (sites : robot-tondeuse, videoprojecteur, literie, tv-fr, tv-nl), une mise en ligne à la fois, puis vérification sur le vrai site.
- Tout build passe par `vps-build -- npm run build` : la file commune du serveur fait passer un build à la fois avec une mémoire bornée. Après 3 échecs dans l'heure elle refuse : corriger avant de relancer.
- Les prix sont lus au moment de servir la page (relevés Awin, Amazon, Cdiscount, Fnac) : un relevé ne doit jamais déclencher une reconstruction.
- Les tests vérifient des règles, jamais les données du jour (marchand le moins cher, nombre de produits, date) : un test qui dépend du relevé bloque toutes les mises en ligne.
- Le dépôt est public : aucun secret dans le code. Les adresses des flux et les clés sont dans `~/.config/toutou/` et `/srv/sites/<site>/shared/.env`, à ne jamais afficher.

## Règles de contenu, et pourquoi

- Jamais « testé », « notre test » ni avis inventé : on compare des fiches officielles, et le dire autrement serait mentir au lecteur.
- Une note ou un classement ne bouge jamais pour un partenaire : le barème est le même pour tous.
- Prix toujours datés et venant d'un relevé ; aucun chiffre inventé.
- Coolblue et Vanden Borre ne s'affichent qu'aux visiteurs belges sur les sites français ; à prix égal, Coolblue passe en premier (meilleure commission).
- L'année se calcule au rendu, jamais écrite en dur : sinon les titres vieillissent le 1er janvier.
- Images : photos Unsplash par l'API (clé dans `~/.config/toutou/unsplash.env`), téléchargées et servies par nos soins avec le crédit du photographe ; images IA seulement pour la mascotte, 1 € au plus par site.
- H1 court (55 signes au plus) et distinct du title Google ; jamais trois paragraphes de suite sans bloc visuel.
- Tout lien Amazon passe par `addAffiliateTag()` ou `<AffiliateLink>`, pour que le tag ne soit jamais oublié.

## Code

- TypeScript strict, `next/image` pour les images éditoriales, couleurs en variables CSS, composants courts.
- Pas de `'use client'` dans un `page.tsx` ni de gestionnaire d'événement dans un composant serveur : le texte indexable doit sortir du serveur (vérifiable avec `curl`).
- Avant fusion : `npx tsc --noEmit`, lint, `npx vitest run`, construction ; après mise en ligne : pages en 200, capture à 390 px.
- Conventional Commits en anglais. Une correction de défaut s'écrit aussi en une ligne dans `~/docs/erreurs-a-ne-plus-refaire.md`.
