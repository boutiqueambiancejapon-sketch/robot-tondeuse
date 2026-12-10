# Barème des lits — Quel matelas choisir (document interne du moteur)

Accord du propriétaire le 08/12/2026. Code : `niches/literie/lits.ts` (branché par `parCategorie.lits` dans
`niches/literie/bareme.ts`). Tests : `tests/unit/niche-literie-bareme-lits.test.ts`.
**Jamais de page ni de section « comment nous notons » sur le site.** La fiche affiche seulement la note, la ligne de
fiabilité et les points forts et défauts ; les sources des normes vont dans le bloc « Sources » des fiches concernées.

## Principe
- Déterministe, calculé uniquement à partir des fiches des marchands. Jamais ajusté pour un marchand ou un partenaire.
- Valeur d'un critère : annoncé sur la fiche (points) ; fiche lue en entier sans l'annonce (0) ; fiche pas lue ou
  valeur non publiée (critère non noté : ni pour ni contre, la fiabilité baisse).
- Une fiche est « lue » si une de ses sources n'est pas une page catalogue (les 108 Mon Lit Cabane viennent des pages
  catalogue fournies par le propriétaire : nom, tailles, prix seulement).
- Critère sans objet = sorti du calcul (ni total, ni manque) : norme pour un lit au ras du sol non bébé, âge pour un lit adulte.
- Note = points obtenus / points connus × 10. Fiabilité = points connus / points applicables. Sous 70 %, pas de note.

## Critères (10 points quand tout s'applique)
| Bloc | Critère (champ) | Règle | Points |
|---|---|---|---|
| Sécurité | Norme annoncée (`lit_norme`) | bébé : NF EN 716 (lit) ou NF EN 1130 (berceau, cododo) ; superposé, mezzanine, lit haut : NF EN 747 ou NF D 62-100 | 2,5 |
| Sécurité | Âge minimum (`lit_age`) | âge écrit sur la fiche ; lit en hauteur annoncé avant 6 ans (décret 95-949, art. 6) = 0 | 0,75 |
| Sécurité | Hauteurs chiffrées (`lit_hauteurs`) | hauteur de couchage ou de barrière en cm sur la fiche | 0,75 |
| Dimensions | Taille de matelas courante (`lit_taille`) | au moins une taille vendue par 3 marques de matelas du catalogue (calcul) | 1 |
| Matériaux | Bois massif (`lit_bois`) | massif = 1 ; massif + particules/MDF/aggloméré/mélaminé/contreplaqué/contrecollé = 0,5 ; sinon 0 | 1 |
| Matériaux | Bois certifié (`lit_label_bois`) | FSC ou PEFC nommé (« bois certifié » sans nom ne compte pas) | 0,5 |
| Usages | Lit évolutif ou rangement (`lit_usages`) | nombre d'usages : évolutif, hauteur réglable, tiroir/coffre, second couchage, séparable ; 1 = 0,5, 2 et plus = 1 | 1 |
| Service | Garantie (`garantie_ans`) | 3 ans 0,5 ; 5 ans 1 ; 10 ans 1,25 ; 2 ans (garantie légale) 0 | 1,25 |
| Service | Retour gratuit (`retour_gratuit`) | retour gratuit écrit par le marchand | 0,75 |
| Service | Essai du lit (`lit_essai`) | 30 nuits 0,25 ; 100 nuits 0,5 ; essai limité à l'échange du matelas = 0 | 0,5 |

## Critères prévus, pas encore notés
Aucune fiche lue ne publie l'écart entre barreaux, la hauteur de barrière au-dessus du matelas, la peinture à l'eau ou
les COV, ni « matelas inclus » de façon fiable. Les ajouter le jour où au moins 5 fiches lues les publient (sinon ils
baissent la fiabilité de tous les lits sans rien départager). Repères chiffrés et leurs limites : `~/tmp/literie/securite-sources.md`.

## Répartition au 08/12/2026 (116 lits)
- Notés (8) : Tediber Lit bébé 8,3 ; Lit en bois enfant 7,7 ; Lit en bois 7,4 ; Lit coffre enfant 5,7 ; Lit coffre 5,2 ;
  lematelas.fr Lit bébé Senja 4,5 ; Lit cabane LT2020 4,3 ; Karup Design Kanso 3,7. Fiabilité 100 % pour les 8.
- Sans note (108, tous Mon Lit Cabane) : fiabilité 10 à 27 %, seules la taille et parfois les usages (nom) sont connus.
  Pour les noter : lire les fiches produit (site bloqué par Cloudflare pour nos outils) ou recevoir leurs copies.
