/**
 * lib/accessoires/types.ts — catégorie « accessoires » du moteur produits (mission du propriétaire du 06/12/2026) :
 * abris de robot, supports, lampes, télécommandes… Une rubrique par type d'accessoire, déclarée par chaque site dans
 * niches/<site>/accessoires/ (textes en .ts, règles de recherche Amazon en .json). Aucun mot d'une niche ici.
 */

/** Article Amazon trouvé par la recherche hebdomadaire d'une rubrique (scripts/lib/accessoires-amazon.mjs). */
export type ArticleTrouve = {
  asin: string
  titre: string
  marque: string
  rang?: number | null
  requete?: string
  /** Puces de la fiche Amazon (dimensions, charge…), si l'API les donne. */
  details?: string[]
}

/** Relevé des accessoires d'un site : listes par rubrique (recherche chaque semaine), photo et prix (chaque nuit). */
export type ReleveAccessoires = {
  version: number
  /** Date de la dernière recherche (ISO, minute). */
  trouve: string
  /** Date du dernier relevé des prix et photos (ISO, minute). */
  releve: string
  rubriques: Record<string, ArticleTrouve[]>
  produits: Record<string, { image: string | null; prix: number | null }>
}

/** Filtre d'une sous-page : mots du titre Amazon, et/ou compatibilité avec les produits principaux d'une marque. */
export type FiltreAccessoire = {
  /** Expression lue dans le titre et les puces (insensible à la casse). */
  motif?: string
  /** Marque des produits principaux : l'accessoire la cite, ou convient à l'un de ses modèles mesurés. */
  marque?: string
}

export type SectionTexte = { h2: string; paragraphes: string[]; liste?: string[] }

/** Une page d'accessoires : le hub de la rubrique ou une sous-page (filtre). Texte rédigé, liste calculée. */
export type PageAccessoire = {
  slug: string
  /** H1 : la requête telle qu'on la tape. */
  titre: string
  /** Titre de l'onglet (≤ 60 caractères), sinon le H1. */
  seoTitle?: string
  description: string
  /** Requêtes visées par la page (carte des intentions du site, une requête = une page). */
  requetes: string[]
  /** Libellé court (fil d'Ariane, liens entre pages). */
  court: string
  /** Réponse directe, puis contexte : un paragraphe par entrée. */
  intro: string[]
  /** Bloc « À retenir » sous le H1 (4 ou 5 puces). */
  retenir: string[]
  filtre?: FiltreAccessoire
  /** Produits principaux concernés par la page (« fixation_plafond » = « oui ») ; tous si absent. */
  pour?: { champ: string; valeurs: (string | number)[] }
  sections: SectionTexte[]
  /** Pages du site sur le même sujet, d'une autre intention (« faut-il un abri ? ») : liées sous « Pages voisines ». */
  liens?: { href: string; label: string }[]
  faq: { q: string; r: string }[]
  sources?: { label: string; url: string; lu_le: string }[]
}

/** Règle de compatibilité d'une rubrique avec les produits principaux du site. */
export type CompatAccessoire =
  | { mode: 'dimensions'; /** marge en largeur et longueur */ marge_cm: number; /** marge en hauteur */ margeHaut_cm: number }
  | { mode: 'charge'; /** charge annoncée ≥ poids × (1 + marge) */ marge_pct: number }

export type RubriqueAccessoires = {
  id: string
  /** Mot au singulier et au pluriel (« abri », « supports »). */
  un: string
  des: string
  hub: PageAccessoire
  sousPages: PageAccessoire[]
  compat?: CompatAccessoire
  /** Début de la ligne des cartes qui nomme les modèles du site qui conviennent (« Assez grand pour »). */
  libelleCompat?: string
  /** Bloc des fiches des produits principaux (« Abris compatibles ») : titre et lien. */
  surFiche: { titre: string; lien: string }
  /** Nombre d'articles à montrer pour ouvrir la page à Google (défaut 4). */
  minIndex?: number
}

/** Produit principal du site (robot, projecteur) avec ses mesures publiées, pour la compatibilité. */
export type Principal = {
  id: string
  nom: string
  marque: string
  href: string
  longueur_cm?: number | null
  largeur_cm?: number | null
  hauteur_cm?: number | null
  poids_kg?: number | null
  /** Source des mesures, datée. */
  source?: { label: string; url: string; lu_le: string } | null
  /** Caractéristiques publiées du produit, pour le champ `pour` d'une page. */
  attributs?: Record<string, unknown>
}

/** Mesures publiées d'un produit principal, quand le catalogue du site ne les a pas (niches/<site>/accessoires/mesures.json). */
export type MesuresPubliees = Record<string, { longueur_cm: number | null; largeur_cm: number | null; hauteur_cm: number | null; poids_kg?: number | null; source: { label: string; url: string; lu_le: string } }>

/** Ce qu'un site déclare (niches/<site>/index.ts). Les produits principaux sont lus par lib/accessoires/principaux.ts. */
export type AccessoiresSite = {
  rubriques: RubriqueAccessoires[]
  releve: ReleveAccessoires | null
  mesures?: MesuresPubliees
}
