import type { FormesMeta } from './metas-auto'
/**
 * lib/gc/types.ts — gabarit C « Soirée canapé » (DA C choisie par le propriétaire le 02/12/2026 pour Meilleur
 * Vidéoprojecteur ; maquette /var/www/toutou-maquettes/apercu/videoprojecteur/c/). Même moteur que le gabarit A
 * (catalogue, barème, relevé Amazon) ; le site fournit ses textes et ses règles (niches/<site>/gabarit-c.ts).
 */
import type { BudgetsNiche } from '@/lib/budgets'
import type { MesurePrix, PrixNiche } from '@/lib/prix'
import type { LienMenu } from '@/niches/types'

/**
 * Règle publique sur une caractéristique publiée : seuil minimum, maximum ou valeur exacte. Champs calculés en plus
 * des caractéristiques : `@prix` (prix du jour, le plus bas des enseignes), `@type` (clé de pose : ust, cf, portable…,
 * avec `egal`) et `@lumiere` (laser, led ou lampe, avec `egal`).
 */
export type RegleC = { champ: string; min?: number; max?: number; egal?: string; /** Une valeur parmi celles-ci (« berceau » ou « cododo »). */ dans?: string[]; texte: string }

/** Modèles Amazon hors classement montrés sous la grille d'un hub (sans note), filtrés comme la page « autres ». */
export type AmazonHubC = { format?: 'Portable' | 'Home cinéma'; definition?: '4K' | 'Full HD'; courteFocale?: boolean; prixSous?: number; titre: string; texte: string; ancre: string; /** Texte du bouton vers la page « autres » quand son filtre ne recoupe pas exactement le bloc (paliers de prix). */ lien?: string }

/** `liste` : éléments courts affichés en liste stylée après les paragraphes (jamais une suite de paragraphes d'une ligne). */
export type SectionC = { h2: string; p: string[]; liste?: string[] }
export type FaqC = { q: string; r: string }

/** Page par usage (films, match, jeux, petit salon) : une liste triée par note, filtrée par une ou deux règles. */
export type PageUsageC = {
  slug: string
  /** Formes du title et de la description (lib/gc/metas-auto.ts, sites à `metasAuto`), avec emplacements {n}, {top}, {des}… */
  meta?: FormesMeta
  /** Libellé court (menu, tuile de l'accueil). */
  court: string
  tuile: string
  titre: string
  /**
   * Requête de la facette (« matelas 180x200 », « lit cabane ») : title « Meilleur <requête> : 8 modèles de 719 à 4 297 € »
   * H1 « Meilleur <requête> » et premier H2 « Quel <requête> choisir ? » (lib/gc/facettes.ts, propriétaire 10/12/2026).
   * L'intro doit la contenir telle quelle (test de la niche). Sans elle, `titre` sert au title et au H1.
   */
  requete?: string
  /**
   * Premier H2 des pages « Meilleur … », en question, quand « Quel <requête> choisir ? » sonne mal (« Quel matelas choisir
   * pour dormir sur le côté ? »). Sans requête, il ne s'affiche que si `titre` commence par « Meilleur ».
   */
  quel?: string
  description: string
  intro: string
  regles: RegleC[]
  /**
   * Phrase affichée sous le chapô à la place de « Règle : <textes des règles> » (« Lits cabanes et tipis pour enfant,
   * au sol ou surélevés. »), quand les textes des règles sont des étiquettes et non des critères lisibles (10/12/2026).
   */
  perimetre?: string
  /**
   * Sous-hub (propriétaire, 10/12/2026 : « Meilleur lit enfant cabane » sous « Meilleur lit enfant ») : adresse de la page
   * parente, sans /. Fil d'Ariane et JSON-LD à 3 niveaux ; pastilles des sous-hubs en tête de la parente et des sœurs ;
   * noindex et hors plan du site sous 3 modèles notés (comme les paliers de budget).
   */
  parent?: string
  /** Sous-hub déjà indexé avant de devenir sous-hub (/lit-cabane, /lit-superpose) : reste indexé même sous 3 modèles notés. */
  dejaIndexe?: boolean
  /** Libellé de la pastille dans la rangée des sous-hubs (« Cabane », « Tous les lits bébé » pour la parente) ; sinon `court`. */
  pastille?: string
  /**
   * Hub par taille (« 160x200 ») : seuls les modèles dont le prix a été relevé dans cette taille y entrent, et ce prix
   * remplace celui de la fiche (cartes, tri, données structurées). Sans prix dans la taille, le modèle n'y est pas.
   */
  taille?: string
  sections: SectionC[]
  /** Complément du pluriel pour la réponse calculée en tête du chapô (« 4K » : « le mieux noté des 17 vidéoprojecteurs 4K »). */
  reponse?: string
  /** Complément de « vidéoprojecteur » dans la FAQ (« pour les films ») et questions rédigées en plus des calculées. */
  sujet?: string
  faq?: FaqC[]
  /** Filtre de la liste générale remplacé par cette page (« type=ust ») : menu et critères pointent ici. */
  ancre?: string
  amazon?: AmazonHubC
  /**
   * Hub par budget (« moins de 500 € », propriétaire 06/12/2026) : palier en euros. Jamais écrit à la main : la page est
   * générée depuis `SiteC.budgets` (lib/budgets.ts). Servie dès qu'elle a un modèle à montrer ; noindex et hors plan du
   * site sous 3 modèles notés ; rangée dans la colonne « Budget » du menu et du pied.
   */
  budget?: number
  /** Palier jumeau gardé à l'index : même liste de modèles notés, cette page passe en noindex (lib/budgets.ts). */
  jumeau?: { max: number; slug: string }
}

/** Page par recul : taille d'image calculée à ces distances avec le rapport de projection publié. */
export type PageReculC = {
  slug: string
  /** Formes du title et de la description (lib/gc/metas-auto.ts, sites à `metasAuto`). */
  meta?: FormesMeta
  court: string
  titre: string
  description: string
  intro: string
  /** Distances du tableau (m). */
  distances: number[]
  /** Distances qui décident qui entre : image de 80 pouces ou plus, dans les tailles publiées, à l'une d'elles. */
  decide: number[]
  /** mur : ultra courte focale seulement ; salon : les autres ; plafond : fixation au plafond publiée. */
  pose: 'mur' | 'salon' | 'plafond'
  sections: SectionC[]
  /** Complément du pluriel pour la réponse calculée en tête du chapô (« au plafond »), comme sur les pages d'usage. */
  reponse?: string
  sujet?: string
  faq?: FaqC[]
  ancre?: string
}

export type PageTexteC = { slug: string; titre: string; description: string; intro: string; sections: SectionC[]; meta?: FormesMeta }

export type SiteC = {
  /**
   * Pages retirées de l'index (adresse avec /) : servies au visiteur, mais noindex et hors plan du site, pour concentrer un
   * site jeune sur ses pages fortes (accord du propriétaire, 19/12/2026). On les rouvre une fois enrichies.
   */
  horsIndex?: string[]
  /** Pages (adresse avec /) dont le comparatif passe dans le bloc « source citable » : pilote du 16/12/2026. */
  citables?: string[]
  /** Titres 60-70 et descriptions 150-160 calculés par lib/gc/metas-auto.ts (P655, 14/12/2026). */
  metasAuto?: boolean
  /** Logo en deux morceaux, le second en tomate (« Meilleur Vidéo » + « projecteur »). */
  /** Logo texte : début, mot en gras, fin facultative (« Quel <b>matelas</b> choisir »). */
  logo: [string, string] | [string, string, string]
  nav: LienMenu[]
  pied: { liens: LienMenu[]; texte: string }
  accueil: { title: string; description: string; titre: string; texte: string; classementTitre: string; /** Title écrit à la main, sans chiffre calculé (quand le catalogue mêle plusieurs publics). */ titreFixe?: string; meta?: FormesMeta; /** Liens de l'accueil vers les pages fortes (19/12/2026) : titre de la bande et liens. */ liens?: { titre: string; items: { href: string; label: string }[] } }
  /** title : balise de titre si elle doit différer du H1 (mot-clé devant, H1 en question). */
  classement: { slug: string; titre: string; title?: string; description: string; intro: string; sections?: SectionC[]; faq?: FaqC[]; /** Produits du classement (ex. matelas seulement) ; sans règle, tout le catalogue. */ regles?: RegleC[]; meta?: FormesMeta }
  /** Nom du produit vendu, au singulier et au pluriel (FAQ des hubs). */
  produit: [string, string]
  /** Modèles de la même gamme (ids du catalogue), montrés ensemble sur la fiche. */
  gammes: string[][]
  usages: PageUsageC[]
  /** Hubs par budget : produit, caractéristiques comparées, paliers déclarés (adresse gardée, texte en complément). */
  budgets?: BudgetsNiche & { /** Modèles concernés par les paliers (ex. matelas adulte seulement) ; sans règle, tout le catalogue. */ regles?: RegleC[]; /** Paliers en facettes « Meilleur <produit> à moins de X » (title et H1 de lib/gc/facettes.ts). */ meilleur?: boolean; /** Phrase de périmètre des paliers, « {X} » = le palier (« Matelas adulte à moins de {X} au prix du jour. »). */ perimetre?: string; /** Formes des métas des paliers ({X} = le palier). */ meta?: FormesMeta }
  reculs: PageReculC[]
  guide: PageTexteC
  /** texte : sections rédigées en bas de la page marque, avant les sections calculées (règle des 500 mots, 05/12/2026).
   *  titre, description : title et méta écrits à la main quand le titre calculé ment ou rate la requête (Search Console). */
  marques: { id: string; nom: string; intro: string; texte?: SectionC[]; titre?: string; description?: string; meta?: FormesMeta }[]
  prefixeMarque: string
  /** Fin d'adresse d'une page marque (« /samsung-tv » sur welke-tv-kiezen.be : prefixeMarque '/' + suffixe '-tv'). */
  suffixeMarque?: string
  indexMarques: { slug: string; titre: string; description: string; intro: string; sections?: SectionC[]; meta?: FormesMeta }
  /** Liste filtrable des modèles vendus sur Amazon hors classement (lib/gc/autres.ts), sans note. */
  autres: { slug: string; titre: string; description: string; intro: string }
  noteMethode: string
  /** Page /guides (index par thème des articles de niches/<site>/articles) ; textes par défaut sinon (components/gc/routes.tsx). */
  guides?: { titre: string; description: string; intro: string; themes?: ThemeGuidesC[] }
  /**
   * Page « Prix d'un <produit> » (lib/prix.ts, propriétaire 06/12/2026) : types comparés (hubs d'usage existants, repris
   * avec leur règle) et mesures d'une tranche de prix à l'autre (médiane d'un champ, ou part des modèles qui tiennent
   * une règle). Texte calculé ; `sections` et `faq` rédigées s'ajoutent.
   */
  prix?: PrixNiche & {
    types: { usage: string; nom: string }[]
    mesures: (Omit<MesurePrix, 'champ'> & { champ?: string; regle?: RegleC })[]
    /** Modèles retenus (literie : matelas adulte seulement, sans lits ni sommiers). Sans règle : tout le catalogue noté. */
    regles?: RegleC[]
    /** Taille commune des prix (clé de prix_tailles, « 140x190 ») : un modèle sans prix relevé dans cette taille sort. */
    taille?: string
  }
  /** Duels X vs Y servis à /comparatif/<a>-vs-<b> (lib/gc/duels.ts) : paires réellement cherchées, modèles notés seulement. */
  duels?: DuelC[]
  /**
   * Pages transactionnelles (lib/gc/promos.ts, propriétaire 11/12/2026) : « Promo + marque » et « Black Friday + marque »
   * pour les marques listées (ids de `marques`, lancement progressif), hub Black Friday, et « Idée cadeau » par budget
   * (paliers en euros) et par profil (une page d'usage existante + la phrase et la question de la FAQ).
   */
  promos?: {
    marques: string[]
    /** Ce qui décide du bon modèle, au pluriel (« la pièce, le recul et l’usage ») : page Black Friday. */
    criteres?: string
    /** Textes propres à la niche (aucun texte de niche dans lib/gc/promos.ts) : profils résumés pour la méta, section « Comment choisir ». */
    cadeau?: { budgets: number[]; motsProfils: string; choisir: SectionC; profils: { nom: string; usage: string; phrase: string; question: string; lien: string }[] }
  }
  /** Ce qui change d'une niche à l'autre dans les composants (lib/gc/profil.ts) ; sans lui, profil du vidéoprojecteur. */
  profil?: import('./profil').ProfilC
}

/**
 * Thème du blog (moteur produits, 06/12/2026) : /guides/<slug> liste les articles dont le frontmatter porte `theme: <slug>`.
 * L'adresse d'un article reste /guides/<article> : un slug de thème ne doit jamais être celui d'un article (test).
 */
export type ThemeGuidesC = { slug: string; nom: string; titre: string; description: string; intro: string[] }

/** Paire d'un duel (ids du catalogue) et requêtes visées (niches/<site>/intentions.json). */
export type DuelC = { a: string; b: string }
