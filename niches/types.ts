/**
 * niches/types.ts — formes communes à tous les sites du moteur (tasks/usine-produits.md § « Site modèle de base »).
 * Un seul code, un dossier par site : niches/<site>/ ne contient que des réglages et des données.
 * Le site lu est choisi par NEXT_PUBLIC_SITE (niches/index.ts), Quel Robot Tondeuse par défaut.
 */

export type NicheConfig = {
  // Identité
  siteName: string
  domain: string
  tagline: string

  // Vocabulaire de la niche
  entity: string          // "produit", "destination", "carte"
  entities: string        // pluriel
  entityVerb: string      // "acheter", "explorer", "souscrire"
  dealWord: string        // "deals", "bons plans", "offres"

  // Hero
  heroPrefix: string      // "Choisir votre"
  heroSuffix: string      // "en 10 minutes"
  rotatingWords: string[] // ["iPhone", "Mac"] → ["vol", "hôtel"]
  subtitle: string
  ctaPrimary: { text: string; url: string }
  ctaSecondary: { text: string; url: string }

  // Catégories (1 couleur accent par catégorie)
  categories: {
    slug: string
    label: string
    accent: string // hex color
    description?: string
  }[]

  // Outils
  quiz: {
    enabled: boolean
    question: string        // "Quel iPhone pour vous ?"
    criteria: string[]      // ["budget", "usage", "taille"]
  }
  comparator: {
    enabled: boolean
    criteria: string[]      // ["prix", "performance", "photo"]
  }
  simulator: {
    enabled: boolean
    title: string           // "Calculer votre budget Apple"
    description: string
  }

  // DA
  palette: {
    accent1: string
    accent2: string
    accent3: string
    accent4: string
    accent5: string
    bgPrimary: string
    bgSurface: string
    bgSurface2: string
    textPrimary: string
    textSecondary: string
    textMuted: string
  }
  fonts: {
    display: string   // Google Fonts family name
    body: string      // Google Fonts family name
  }

  // Auteur
  author: {
    name: string
    slug: string
    title: string
    bio: string
    tone: string[]          // ["direct", "honnête", "expert"]
    noGo: string[]          // ["révolutionnaire", "incroyable"]
    formulations: string[]  // ["Honnêtement,", "Le vrai tip :"]
    photo?: string          // chemin relatif depuis public/ — ex: '/images/auteur-portrait.webp'
  }

  // Affiliation
  affiliateTag: string     // "monsite-21"
  defaultStore: string     // "Amazon"

  // Langue & i18n
  defaultLocale: string    // "fr"
  locales: string[]        // ["fr"] — ajouter "en" quand la traduction est prête

  // Technique
  vercelRegion: string     // "fra1"
  repo: string             // "org/repo"
  branch: string           // branche principale — PAS toujours "main" ! Le CMS l'utilise pour lire/écrire le contenu.
}

/** Une caractéristique publiée d'un produit, dans l'ordre du tableau de la fiche. */
export type Caracteristique = { id: string; label: string; unite?: string }

/** Source datée d'une donnée (fiche du fabricant, notice, flux marchand). marchand : fiche d'un marchand lue dans son flux de produits (jamais écrit sur la page, sert à la ligne « D’après les fiches… »). */
export type SourceDatee = { label: string; url: string; lu_le: string; marchand?: boolean }

/**
 * Produit du catalogue d'un site servi par le gabarit commun (fiche, puis classement, collection, duel).
 * Aucune donnée inventée : une valeur inconnue vaut null, jamais 0.
 */
export type ProduitCatalogue = {
  id: string
  marque: string
  modele: string
  /** Premier segment de l'adresse de la fiche : /<categorie>/<id>. */
  categorie: string
  /** Adresse de la fiche quand ce n'est pas /<categorie>/<id> (QRT : /avis-<id>, avis MDX, ancre de version d'une gamme). */
  href?: string
  /** Ligne « pour qui » de l'essentiel, tirée des caractéristiques publiées. */
  pourQui?: string
  caracteristiques: Record<string, number | string | null>
  prix_eur: number | null
  prix_lu_le: string | null
  /** Qui publie ce prix : « prix public Marque », « Amazon », etc. */
  prix_source: string | null
  asin: string | null
  /** Adresse marchand hors Amazon (Awin…) ; passe par /go/ comme les autres. */
  lienMarchand?: { marchand: string; url: string } | null
  sources: SourceDatee[]
  faq?: { q: string; r: string }[]
  /** Photo principale Amazon : adresse servie telle quelle (jamais copiée), relevée avec le prix, 24 h au plus. */
  image?: string | null
  /** Versions d'une gamme (une fiche par gamme) : la première porte le prix et la photo de la fiche. */
  versions?: VersionProduit[]
  /** Données d'exemple du site modèle : bandeau « exemple » sur la fiche, jamais en ligne. */
  exemple?: boolean
  /** Offres Fnac et Cdiscount du flux Awin (lib/offres-niche.ts), relevé de moins de 3 jours. */
  offres?: OffreMarchand[]
  /** Prix relevé taille par taille (« 160x200 ») sur la fiche du marchand : un hub par taille n'affiche que ces prix. */
  prix_tailles?: Partial<Record<string, { prix: number; detail: string }>>
  /** Qui fournit la photo quand ce n'est pas Amazon (« Fnac »…). */
  imageSource?: string | null
  /** Recherche du modèle sur Amazon.be (Quelle TV choisir) : bouton « voir le prix » sans prix, jamais de prix Amazon. */
  amazonBe?: string | null
  /** Recherche Amazon.fr du modèle quand il n'a pas d'ASIN (QRT, comme l'ancien rendu) : bouton sans prix. */
  amazonRecherche?: string | null
  /** Relevé Amazon frais sans prix et aucune offre marchand : « pas en vente en ce moment ». */
  horsVente?: boolean
}

/** Offre d'un marchand du flux Awin : prix, lien partenaire (passé par /go/ à l'affichage), date du relevé. */
export type OffreMarchand = { marchand: string; prix: number; url: string; date: string; nom?: string; detail?: string; image?: string | null; livraison?: number | null; stock?: boolean | null }

/** Version vendue d'une gamme : son ASIN, et prix et photo du dernier relevé Amazon. */
export type VersionProduit = { asin: string; nom: string; detail?: string; prix?: number | null; image?: string | null; dispo?: string | null }

/** Palier d'un critère : à partir de `des` (ou jusqu'à `des` si le critère est « plus bas = mieux »), `points`. */
export type Palier = { des: number; points: number }

/** Critère public de la note sur 10 : une caractéristique, ses paliers, son maximum. */
export type CritereBareme = {
  id: string
  titre: string
  /** Identifiant de la caractéristique lue. */
  champ: string
  max: number
  /** haut : plus la valeur est grande, mieux c'est ; bas : l'inverse (bruit, prix, poids). */
  sens: 'haut' | 'bas'
  paliers: Palier[]
  /**
   * Le critère vise-t-il ce produit ? Faux : critère sans objet (ni dans les points connus, ni dans le total, ni dans
   * les manques), par exemple la norme des lits en hauteur pour un lit au ras du sol. Absent : toujours applicable.
   */
  applicable?: (p: ProduitCatalogue) => boolean
  /** Texte du palier atteint (« sans fil, deux repères combinés ») à la place de « valeur + unité » (QRT, 18/12/2026). */
  texte?: (v: number) => string
  /** Texte quand la valeur n'est pas publiée (« bruit non publié ») ; sinon « valeur non publiée ». */
  manque?: string
}

export type Bareme = {
  criteres: CritereBareme[]
  /** Sous ce pourcentage de points connus, pas de note (même règle que lib/note-objective.ts). */
  confianceMin: number
  /** Barème propre à une catégorie de fiches (literie : « lits ») ; les autres catégories gardent celui-ci. */
  parCategorie?: Record<string, Bareme>
  /** Pas de note sans cette caractéristique (QRT : prix public ; sinon le critère du prix retiré gonfle la note). */
  requis?: string
  /** Note la plus haute quand un critère manque (QRT : 9,0, lib/note-objective.ts NOTE_MAX_INCOMPLETE). */
  plafondIncomplet?: number
}

/** Collection par critère : un filtre sur les caractéristiques (≥ 4 modèles pour ouvrir une page). */
export type CollectionDef = {
  id: string
  label: string
  champ: string
  min?: number
  max?: number
  /** H1 de la page : la question exacte (« Quel robot tondeuse sans fil pour 1 000 m² ? »). */
  titre?: string
}

/** Programme partenaire, dans l'ordre de préférence (Amazon d'abord). */
export type Partenaire = { id: string; nom: string; tag?: string; actif: boolean }

/**
 * Ce que le gabarit commun lit pour un site. `fiches` est null tant que les fiches du site restent
 * des articles (QRT : avis MDX) ; le gabarit ne sert alors aucune adresse nouvelle.
 */
export type FichesSite = {
  catalogue: ProduitCatalogue[]
  caracteristiques: Caracteristique[]
  bareme: Bareme
  collections: CollectionDef[]
  /** Modèles vendus sur Amazon hors catalogue noté, avec photo fraîche (gabarit C, lib/gc/autres.ts). */
  autresAmazon?: import('../lib/gc/autres').AutreModele[]
  /** Heure de chaque relevé (ISO), par enseigne (« Amazon », « Fnac »…) : affichée près du prix (gabarit C). */
  heures?: Record<string, string>
  /** Tests publiés par la presse, par modèle (niches/<site>/presse.json) : section « Que disent les tests du … ? ». */
  presse?: Record<string, TestPresse[]>
  /** Prix Fnac et Cdiscount jour par jour (niches/<site>/historique-prix.json) : pages Promo et Black Friday (lib/gc/promos.ts). */
  historique?: import('../lib/deals-detection').LigneHistorique[]
}

/** Un test publié par un média (jamais un essai du site) : lien, date de publication, date de lecture, une phrase. */
export type TestPresse = {
  media: string
  url: string
  /** Publication (AAAA-MM-JJ ou AAAA-MM), null si le média ne la donne pas. */
  date: string | null
  /** Note publiée par le média, recopiée telle quelle (« 4/5 »), sinon null. */
  note: string | null
  /** Une phrase, paraphrase fidèle de ce que le média retient. */
  resume: string
  /** Date à laquelle la page a été lue (AAAA-MM-JJ). */
  lu_le: string
  /** Courte citation exacte de la page, gardée pour la relecture (jamais affichée). */
  preuve?: string
}

export type SiteNiche = {
  id: string
  site: NicheConfig
  /** false : site modèle ou de recette, jamais indexé. */
  indexable: boolean
  partenaires: Partenaire[]
  fiches: FichesSite | null
  /** Gabarit « plan de la maison » (sites produits à mascotte, depuis le 30/11/2026) : textes et pages du site. */
  gabaritA?: import('../lib/ga/types').SiteA
  /** Gabarit « Soirée canapé » (Meilleur Vidéoprojecteur, depuis le 02/12/2026) : textes et règles du site. */
  gabaritC?: import('../lib/gc/types').SiteC
  /**
   * Fiches lues par le gabarit C seulement, quand `fiches` reste null pour les routes communes (QRT en préversion du
   * gabarit C, 18/12/2026 : ses fiches restent les avis MDX et aucune adresse /<categorie>/<id> ne naît).
   */
  fichesC?: () => FichesSite
  /** E-mails du site (alertes prix, offres, lettre) : expéditeur, liste Brevo et textes propres à la niche. */
  email: EmailSite
  /** Site bilingue (Quelle TV choisir, FR + NL) : balises hreflang d'une page vers sa jumelle ({} sans jumelle). */
  hreflang?: (chemin: string) => Record<string, string>
  /** Catégorie « accessoires » (abris, supports, lampes…) : rubriques, relevé Amazon et mesures publiées. */
  accessoires?: import('../lib/accessoires/types').AccessoiresSite
}

/**
 * E-mails d'un site du moteur (mission du 06/12/2026) : une liste Brevo par site, double confirmation, désinscription
 * en un clic. Aucun texte d'une autre niche : chaque site écrit les siens dans niches/<site>/email.ts.
 */
export type EmailSite = {
  /** Nom affiché comme expéditeur (« Quel Robot Tondeuse »). */
  expediteur: string
  /** Adresse d'envoi, sur un domaine authentifié chez Brevo ; null tant que le domaine ne l'est pas (aucun envoi). */
  adresse: string | null
  /** Liste Brevo du site (numéro, non secret) ; null tant qu'elle n'est pas créée : formulaires masqués. */
  listeBrevo: number | null
  /** Nom de la lettre du site (« la lettre du jardin ») ; null = pas de lettre, la case facultative disparaît. */
  lettre: string | null
  /** Rythme promis de la lettre (« une fois par mois au plus »). */
  rythme: string
  /** Mot pour un produit du site, au singulier et au pluriel (« robot », « vidéoprojecteur »). */
  produit: string
  produits: string
  /** Les modèles (« ce robot », « ce vidéoprojecteur ») : genre du mot. */
  genre: 'm' | 'f'
  /** Couleurs des e-mails, recopiées du thème du site (theme.css) : un lecteur d'e-mails ne lit pas les variables CSS.
   *  Sans elles, un habillage neutre (lib/alertes/textes.ts). */
  habillage?: HabillageEmail
}

/** Habillage des e-mails d'un site (11/12/2026) : bandeau du logo, fond, carte, textes, bouton d'achat, pastille de baisse. */
export type HabillageEmail = {
  bandeau: string
  bandeauTexte: string
  fond: string
  carte: string
  texte: string
  doux: string
  ligne: string
  bouton: string
  boutonTexte: string
  baisse: string
  /** Police des titres (pile de polices système : les polices du site ne se chargent pas dans Gmail). */
  titre: string
}

/** Lien du menu de secours ou du pied de page d'un site (niches/<site>/menu.ts). */
export type LienMenu = { href: string; label: string }
export type MenuGroup = { title: string; links: LienMenu[] }
/** Pied de page d'un site : phrase de méthode et pose de la mascotte (null = pas de mascotte). */
export type PiedDePage = { texte: string; mascotte: import('../lib/mascotte').Pose | null }
