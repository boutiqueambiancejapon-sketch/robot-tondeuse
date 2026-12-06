/**
 * lib/ga/types.ts — gabarit « plan de la maison » (gabarit A), choisi par le propriétaire le 29/11/2026 pour
 * Quel Robot Aspirateur (maquette : /var/www/toutou-maquettes/robot-aspirateur/a/). Commun à tout site produit à
 * mascotte : le site ne fournit que ses textes, ses images et ses règles (niches/<site>/gabarit-a.ts).
 */
import type { BudgetsNiche } from '@/lib/budgets'
import type { LienMenu } from '@/niches/types'

/** Image d'illustration servie par le site (public/images/<site>/), jamais une photo de produit. */
export type ImageScene = { src: string; alt: string; largeur: number; hauteur: number }

/**
 * Une réponse de « mon logement » : règle publique sur une caractéristique publiée. `min` ou `max` : seuil à tenir ;
 * `marge` : au-delà du seuil de cette valeur, le modèle « convient » ; en dessous, « limite » ; hors seuil, « ne convient pas ».
 * Une valeur non publiée donne « limite », jamais « convient ».
 */
export type ReponseLogement = { id: string; label: string; champ?: string; min?: number; max?: number; regle?: string }
export type QuestionLogement = { id: string; label: string; reponses: ReponseLogement[] }

/** Page « situation » (accueil) : une collection du site, illustrée par une scène de la mascotte. */
export type Situation = { titre: string; detail: string; href: string; image: ImageScene }

export type PageMarqueA = { id: string; nom: string; intro: string }
export type DuelA = { a: string; b: string }
export type PageTexte = { slug: string; titre: string; description: string; intro: string; sections: { h2: string; p: string[] }[] }

export type SiteA = {
  mascotte: { nom: string; image: ImageScene }
  /** Deuxième mot du logo, en couleur (« Quel Robot » + « Aspirateur »). */
  logo: [string, string]
  nav: LienMenu[]
  pied: { liens: LienMenu[]; texte: string }
  accueil: {
    title: string
    description: string
    surtitre: string
    titre: string
    accent: string
    titreFin: string
    texte: string
    plan: ImageScene
    situations: Situation[]
  }
  /** Adresse de la collection filtrable (toutes les fiches, « mon logement »). */
  collection: { slug: string; titre: string; description: string; intro: string }
  hub: PageTexte
  guide: PageTexte
  classements: { slug: string; titre: string; description: string; intro: string; prixMax?: number }[]
  /** Hubs par budget générés par le moteur (lib/budgets.ts) : produit, caractéristiques comparées, paliers déclarés. */
  budgets?: BudgetsNiche
  logement: QuestionLogement[]
  marques: PageMarqueA[]
  /** Adresse d'une page marque : préfixe + id (« /robot-aspirateur-roborock »). */
  prefixeMarque: string
  duels: DuelA[]
  /** Phrase sous chaque note (« Note sur 10 tirée des fiches officielles. Aucun robot n'a été essayé par le site. »). */
  noteMethode: string
}
