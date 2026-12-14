/**
 * lib/gc/profil.ts — ce qui change d'une niche à l'autre dans le gabarit C (moteur produits, 08/12/2026, site literie) :
 * filtres des listes, ligne de chiffres des cartes, repère sous les chiffres, outil de la fiche, textes calculés de la
 * fiche, mascotte, outil de l'accueil. Sans `profil` dans niches/<site>/gabarit-c.ts, le site garde le profil du site
 * de référence (vidéoprojecteur) : ses pages ne changent pas d'un caractère.
 *
 * Lu à l'appel (jamais au chargement du module) : niches/index.ts charge les niches, qui chargent lib/gc.
 */
import type { ReactNode } from 'react'
import type { ProduitA } from '@/lib/ga/donnees'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { SITES, siteActif } from '@/niches'
import type { FaqC, SiteC } from './types'
import type { TexteFicheC } from './fiche'
import type { PhotoAmbiance } from '@/components/gc/Ambiance'
import { PROFIL_VP } from './profil-vp'

/** Alternatives de la fiche : même famille (meme), puis un second groupe propre à la niche. */
export type AlternativeC = { titreMoins: string; titre: string; vide: string; meme: (a: ProduitCatalogue, b: ProduitCatalogue) => boolean; liste: (f: FichesSite, x: ProduitA, autres: ProduitA[]) => ProduitA[]; motif: (y: ProduitA) => string }

export type GroupeCritereC = { titre: string; liens: { href: string; label: string; n: number }[] }

/** Un groupe de filtres des listes : clé de l'ancre (#type=ust), titre, valeurs, et le test d'un produit. */
export type FiltreC = {
  nom: string
  titre: string
  items: [string, string][]
  test: (f: FichesSite, p: ProduitCatalogue, v: string) => boolean
  /** Montré dans le panneau « Choisir par critère » (en-tête et accueil). */
  panneau?: boolean
}

export type ListesC = {
  /** Titre du bloc de fin (« 3 matelas pour votre profil »), selon la page. */
  trois: (o: { slug: string; sujet: string }) => string
  /** Colonnes du comparatif (libellé, valeur courte). */
  colonnes: (p: ProduitCatalogue) => [string, string][]
  /** Outil intégré à la liste (simulateur, règles de sécurité…), ou null. */
  outil?: (o: { slug: string; f: FichesSite; items: ProduitA[] }) => ReactNode
  /** Produits qui vont avec (sommier sous le matelas, matelas dans le lit), ou null. */
  complement?: (o: { slug: string; f: FichesSite; items: ProduitA[] }) => { titre: string; texte: string; items: ProduitA[]; href?: string } | null
  /** Nom du produit de la liste (« lit », « lits ») quand il diffère de celui du site (« matelas »). */
  produit?: (items: ProduitA[]) => [string, string]
  /** Badge du marchand repris tel quel (« Nouveauté »), ou null. */
  badgeMarchand?: (p: ProduitCatalogue) => string | null
  /** Nuits d'essai qui comptent pour ce produit (literie : un essai limité au matelas ne vaut rien pour un lit) ; sinon essai_nuits. */
  essaiDe?: (p: ProduitCatalogue) => number | null
  /** Photo d'ambiance en arche à côté du titre de la liste (avec son auteur, crédité sous le chapeau). */
  photo?: (slug: string) => PhotoAmbiance | undefined
}

/** Blocs communs prêts pour profil.accueilComplet : carrousel des modèles, « Trouvez le vôtre », alertes ouvertes ou non,
 *  adresses des hubs servis (« /tv-55-pouces ») pour ne jamais lier une page absente (hub de moins de 3 modèles). */
export type BlocsAccueil = { carrousel: ReactNode; trouvez: ReactNode; alertes: boolean; hubs: Set<string> }

/** Données des bandes de conversion de l'accueil : produits mis en avant, photos d'ambiance (avec auteur), titres. */
export type AccueilCroC = {
  items: (f: FichesSite) => ProduitA[]
  conseil: { titre: string; sous: string; photo?: PhotoAmbiance }
  pourQui: { href: string; titre: string; texte: string; photo: PhotoAmbiance }[]
  troisTitre: string
  photoAlerte?: PhotoAmbiance
  /** Photos déjà montrées plus haut (en-tête de l'accueil), pour la ligne de crédits. */
  photos: PhotoAmbiance[]
}

export type ProfilC = {
  /** Tranches de budget du filtre (clé, libellé) et la tranche d'un prix. */
  budgets: [string, string][]
  budget: (prix: number | null) => string
  /** Filtres propres à la niche (budget et marque sont communs). */
  filtres: FiltreC[]
  /** data-* des cartes lus par les filtres (une clé par filtre), puis ceux qui servent au tri. */
  attrs: (p: ProduitCatalogue) => Record<string, string>
  attrsFin?: (p: ProduitCatalogue) => Record<string, string>
  /** Groupes du panneau « Choisir par critère » propres à la niche, dans l'ordre, budget compris (fourni). */
  panneau?: (o: { a: (ancre: string) => string; n: (t: (p: ProduitCatalogue) => boolean) => number; budget: GroupeCritereC }) => GroupeCritereC[]
  /** Fin de la méta-description d'une fiche (« taille d’image selon le recul ») et critères cités pour une marque. */
  finDescFiche: string
  /** Méta-description complète d'une fiche, si la niche la calcule elle-même (literie : selon la catégorie, 160 signes au plus). */
  descFiche?: (o: { nom: string; categorie: string; nbTests: number }) => string
  criteresMarque: string
  /** Mention sous les boutons marchands (« Liens partenaires : commission… ») ; fonction quand elle dépend des marchands
   *  affichés (literie : un seul marchand partenaire, 10/12/2026). Lire par mentionLiens(). */
  mentionLiens: string | ((marchands: string[]) => string)
  /** Ligne sous le titre des listes (« Prix du jour chez Amazon et la Fnac… »). */
  majPrix: string
  /** Groupe de comparaison d'un produit (rang « 1er sur 12 matelas adulte », moins cher aussi bien noté) ; sans lui, tout le site. */
  groupe?: (p: ProduitCatalogue) => { cle: string; nom: string }
  /** Tris des listes de modèles notés (clé data-*:sens, libellé) ; sans eux, ceux du site de référence. */
  tris?: [string, string][]
  /** Phrase d'aide sous l'intro du classement (filtres, comparateur). */
  aideListe: string
  /** Titre du groupe « usages » du menu et du pied (« Par usage et par recul »). */
  titreUsages: string
  /** Ligne de chiffres des cartes (« 4K · laser · 3 000 lumens ISO »). */
  specs: (p: ProduitCatalogue) => string
  /** Chiffre clé court (alternatives, duels, barre d'achat). */
  court: (p: ProduitCatalogue) => string
  /** Repère sous les chiffres de la carte (recul pour 100 pouces, fermeté…). */
  repere: (p: ProduitCatalogue) => { txt: string; r: [number, number] | null } | null
  /** Comparateur ligne à ligne (cases à cocher des cartes) : seulement si la niche a ses lignes. */
  comparateur: boolean
  /**
   * Blocs de conversion des listes (propriétaire, 08/12/2026 « 0 CRO ») : modèle conseillé en haut, outil intégré,
   * comparatif à badges, produits qui vont avec, 3 modèles en fin de page et barre d'achat collante. Sans lui, la liste
   * reste celle du site de référence.
   */
  listes?: ListesC
  /** Titre du bloc « 3 modèles » en fin de guide (« 3 modèles pour votre pièce » par défaut). */
  titreTroisGuide?: string
  /** FAQ calculée en plus des questions communes (prix, meilleur) d'une liste. */
  faqListe?: (f: FichesSite, items: ProduitA[], un: string, des: string) => FaqC[]
  /** Textes calculés de la fiche (pour qui, questions, FAQ). */
  texteFiche?: (f: FichesSite, x: ProduitA) => TexteFicheC
  /** Section outil de la fiche, à la place du calcul de l'image (null : section retirée). */
  outilFiche?: (f: FichesSite, x: ProduitA) => { h2: string; contenu: ReactNode } | null
  /** Alternatives de la fiche : titre et liste du second groupe (« plus lumineux »). */
  alternative?: AlternativeC
  /** Points forts et défauts de la fiche avis (sinon : règles du site de référence). */
  points?: (f: FichesSite, x: ProduitA) => { forts: string[]; defauts: string[] }
  /** Chiffres clés en tête de fiche avis, après la note (sinon : prix du jour). Valeurs publiées seulement. */
  chiffresFiche?: (f: FichesSite, x: ProduitA) => { label: string; valeur: string }[]
  /** Ce que x apporte de plus que y d'après les fiches (« 7 cm de plus », « 5 zones de soutien ») : verdict « faut-il acheter ». */
  ecart?: (f: FichesSite, x: ProduitA, y: ProduitA) => string[]
  /** Pastilles de la fiche avis. */
  pastilles?: (x: ProduitA) => string[]
  /** Sections calculées en bas d'une page marque (sinon : celles du site de référence). */
  sectionsMarque?: (f: FichesSite, marque: string, notes: ProduitA[]) => import('./types').SectionC[]
  /** Photo du marchand servie par le site (webp local), quand le catalogue n'a pas de photo : crédit « Photo : marchand ». */
  photoProduit?: (p: ProduitCatalogue) => { src: string; marchand: string; largeur: number; hauteur: number } | null
  /** Visuel d'un produit sans photo (carte et fiche), dessiné depuis les données publiées. */
  visuel?: (p: ProduitCatalogue) => ReactNode
  /** Fiche : 2e maillon du fil d'Ariane selon le produit (ex. sommier → /sommier) ; sans lui, le classement. */
  arianeFiche?: (p: ProduitCatalogue) => { href: string; label: string } | null
  /** Fiche : lignes du tableau technique qui concernent ce produit (ids) ; sans lui, toutes. */
  lignesFiche?: (p: ProduitCatalogue) => string[] | null
  /** Balises propres à la niche dans les guides MDX (<Echelle />, <Simulateur />…). */
  mdx?: (f: FichesSite | null) => Record<string, (props: Record<string, string | undefined>) => ReactNode>
  /** Onglets du bloc « Trouvez le vôtre » de l'accueil (lib/gc/trouvez.ts), 3 au plus ; sans eux : budget, pièce, marque. */
  trouvez?: import('./trouvez').OngletChoixC[]
  /** Outil en tête de l'accueil, à la place du salon. */
  accueil?: (c: SiteC, f: FichesSite) => ReactNode
  /** Blocs de l'accueil après la grille des modèles (Quelle TV choisir : scènes de vie, duel des enseignes). */
  accueilSuite?: (c: SiteC, f: FichesSite) => ReactNode
  /** Accueil entier écrit par la niche (Quelle TV choisir, 13/12/2026) : le moteur lui passe ses blocs communs. */
  accueilComplet?: (c: SiteC, f: FichesSite, blocs: BlocsAccueil) => ReactNode
  /** Bandes de conversion de l'accueil (components/gc/AccueilCro.tsx) ; sans elles, l'accueil ne change pas. */
  accueilCro?: AccueilCroC
  /** Mascotte du site (logo, listes) ; sans elle, Pop. */
  Mascotte?: (props: { pose?: string; className?: string }) => ReactNode
  /** Dessin seul de la mascotte (sans <svg>), couleurs résolues : image carte réponse. */
  MascotteDessin?: (props: { pose?: string; palette?: (c: string) => string }) => ReactNode
  /**
   * Polices du site pour les images générées (carte réponse) : WOFF statiques de assets/og/fonts (next/og ne lit pas le
   * WOFF2). Sans elles, les grotesques du moteur. Propriétaire 09/12/2026 : la carte reprend les polices du site.
   */
  policesImage?: { titre: string; texte: string; fichiers: { name: string; file: string; weight: 500 | 600 | 700 | 800 | 900 }[] }
  /** Réponse à « Faut-il acheter … ? » propre à la niche (site sans note : prix et enseignes du jour). */
  achat?: (f: FichesSite, x: ProduitA) => { intro: string; comparaison: string | null }
  /** Modèles de la grille de l'accueil quand la niche n'a pas de note (8 au plus). */
  accueilListe?: (f: FichesSite) => ProduitA[]
  /** Produit au féminin (« la TV ») : « Meilleure … », « Quelle … choisir ? » dans les titres calculés des facettes. */
  feminin?: boolean
  /** Bouton vers l'autre langue (site bilingue), dans l'en-tête avant le menu. */
  Bascule?: () => React.ReactNode
  /** Pose de la mascotte sur la carte réponse des pages facettes (« Meilleur … ») ; par défaut « loupe ». */
  poseFacette?: (slug: string) => string
  /**
   * Titre et description écrits par la niche pour une page du gabarit C (Quelle TV choisir, 13/12/2026 : 60-70 et 150-160
   * signes, formes variées) ; null = ceux du moteur. `produit` : la fiche affichée. Appelé par meta() de components/gc/routes.
   */
  /** Image de partage propre à chaque fiche (Quelle TV choisir, 13/12/2026) : carte au format large, prix du jour en gros. */
  carteFiche?: (x: ProduitA) => import('./carte-reponse').CarteReponse | null
  metas?: (o: { chemin: string; f: FichesSite; produit?: ProduitCatalogue }) => { titre: string; description: string } | null
}

/** Rang d'un modèle dans son groupe (ou sur tout le site) et nombre de modèles notés comparés. */
export function rangC(f: FichesSite, x: ProduitA, tous: ProduitA[]): { rang: number | null; n: number; nom: string; pairs: ProduitA[] } {
  const g = profilC().groupe
  const notes = tous.filter((y) => y.note.note !== null)
  if (!g) return { rang: x.rang, n: notes.length, nom: 'modèles notés', pairs: notes }
  const k = g(x.p)
  const pairs = notes.filter((y) => g(y.p).cle === k.cle)
  const i = pairs.findIndex((y) => y.p.id === x.p.id)
  return { rang: x.note.note === null || i < 0 ? null : i + 1, n: pairs.length, nom: k.nom, pairs }
}

/** Profil du site dont viennent ces fiches (rendu d'un guide d'un autre site, dans les tests) ; sinon celui du site actif. */
export function profilDeFiches(f: FichesSite | null): ProfilC {
  const s = f ? Object.values(SITES).find((x) => x.fiches === f) : undefined
  return s?.gabaritC ? s.gabaritC.profil ?? PROFIL_VP : profilC()
}

export function profilC(): ProfilC {
  return siteActif.gabaritC?.profil ?? PROFIL_VP
}

/** Mention sous les boutons d'achat, pour les marchands affichés dans le bloc. */
export function mentionLiens(marchands: string[]): string {
  const m = profilC().mentionLiens
  return typeof m === 'function' ? m([...new Set(marchands)]) : m
}
