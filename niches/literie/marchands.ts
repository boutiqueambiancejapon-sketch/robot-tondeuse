/**
 * Table unique des marchands de Quel matelas choisir (relevé du 08/12/2026, pages publiques des marchands). Tous les boutons
 * passent par /go/ ; pour basculer un marchand en lien partenaire, on remplit `affilie` ici, sans toucher aux pages.
 * Chaque chiffre a sa source. Mon Lit Cabane : site illisible par nos outils (blocage Cloudflare) ; ses produits et prix
 * viennent des pages catalogue fournies par le propriétaire le 08/12/2026, ses conditions (essai, retour) restent à lire.
 */
import awin from '@/content/offres/awin.json'

export type Marchand = {
  id: string
  nom: string
  site: string
  /** Nuits d'essai à domicile, ce qu'elles couvrent et la source. `detail` suit le nombre affiché en gras (« 100 nuits ») : il ne le répète pas. */
  essai: { nuits: number | null; detail: string; source: string } | null
  /** Retour : gratuit (true), à la charge du client (false) ou non écrit (null). */
  retour: { gratuit: boolean | null; detail: string; source: string; /** Point fort de fiche, précis (« Retour gratuit, enlevé chez vous sur rendez-vous »). */ court?: string } | null
  garantie: { detail: string; source: string } | null
  livraison: { detail: string; source: string } | null
  reprise: { detail: string; source: string } | null
  /** Programme d'affiliation public : réseau, taux annoncé, source ; `affilie` transforme l'adresse une fois inscrit. */
  programme: { reseau: string | null; taux: string | null; source: string | null; note: string }
  affilie?: (url: string) => string
  lu: boolean
}

export const MARCHANDS: Marchand[] = [
  {
    id: 'tediber',
    nom: 'Tediber',
    site: 'https://www.tediber.com',
    essai: { nuits: 100, detail: 'sur les matelas, sommiers, lits et produits enfants, à partir du jour de livraison.', source: 'https://www.tediber.com/pages/essai-100-nuits' },
    retour: { gratuit: true, detail: 'Retour gratuit, reprise par transporteur sur rendez-vous ; emballage d’origine non exigé ; photos demandées pour vérifier l’état.', source: 'https://www.tediber.com/pages/retours-produits', court: 'Retour gratuit : Tediber vient le reprendre chez vous' },
    garantie: { detail: 'Selon la fiche : matelas adulte 10 ans, matelas bébé et enfant 5 ans, lit en bois 5 ans, lit bébé 3 ans, lit coffre 2 ans.', source: 'https://www.tediber.com/products/matelas-hybride' },
    livraison: { detail: 'Matelas seul livré gratuitement en 24 à 48 h ; avec reprise, sommier ou lit, 8 à 10 jours.', source: 'https://www.tediber.com/pages/livraison' },
    reprise: { detail: 'Reprise gratuite de l’ancienne literie, 1 pour 1, à cocher à l’achat ; les matelas bébé et enfant ne sont pas repris.', source: 'https://www.tediber.com/pages/reprise-ancienne-literie' },
    programme: { reseau: 'Affilae', taux: null, source: 'https://www.tediber.com/policies/terms-of-service', note: 'Programme sur Affilae (cité dans la politique cookies du site) ; taux non publié.' },
    lu: true,
  },
  {
    id: 'lematelas',
    nom: 'lematelas.fr',
    site: 'https://www.lematelas.fr',
    essai: { nuits: 100, detail: 'pour un échange gratuit du matelas (même taille, une fois par commande), pas pour un remboursement.', source: 'https://www.lematelas.fr/100-nuits-d-essai' },
    retour: { gratuit: false, detail: 'Remboursement possible sous 30 jours, produit neuf ; le retour est à la charge du client.', source: 'https://www.lematelas.fr/retour-commande' },
    garantie: { detail: 'Garantie fabricant de 5 ans sur les matelas et sommiers, sauf mention contraire sur la fiche (2 à 10 ans relevés).', source: 'https://www.lematelas.fr/services.html' },
    livraison: { detail: 'Livraison à domicile offerte dès 49 € en France continentale (hors Corse).', source: 'https://www.lematelas.fr/livraison-conditions' },
    reprise: { detail: 'Reprise gratuite 1 pour 1 à la livraison, produit démonté et emballé sous housse.', source: 'https://www.lematelas.fr/services.html' },
    programme: { reseau: 'programme propre (plateforme non nommée)', taux: 'jusqu’à 5 %', source: 'https://www.lematelas.fr/affiliation', note: 'Page « affiliation » publique : « jusqu’à 5 % de commission », candidature par e-mail.' },
    lu: true,
  },
  {
    id: 'doolit',
    nom: 'Doolit',
    site: 'https://doolit.fr',
    essai: { nuits: 60, detail: 'dont 14 jours légaux, une fois par catégorie d’article, hors sur-mesure.', source: 'https://doolit.fr/cgv/' },
    retour: { gratuit: null, detail: 'Retour avec un bon envoyé par le service client ; la gratuité du retour d’un matelas n’est pas écrite.', source: 'https://doolit.fr/cgv/' },
    garantie: { detail: 'Garantie de 5 ans écrite pour le matelas bébé Tiny ; non précisée pour les autres produits dans les CGV.', source: 'https://doolit.fr/cgv/' },
    livraison: { detail: 'Livraison gratuite en France métropolitaine et en Corse, 2 à 5 jours ouvrés.', source: 'https://doolit.fr/faq/' },
    reprise: { detail: 'Matelas adulte : reprise de l’ancien avec la livraison Premium (49,99 €). Tiny devenu trop petit : renvoi gratuit et bon d’achat de 50 €.', source: 'https://doolit.fr/faq/' },
    programme: { reseau: null, taux: null, source: null, note: 'Aucun programme public trouvé : à demander à la marque.' },
    lu: true,
  },
  {
    id: 'monlitcabane',
    nom: 'Mon Lit Cabane',
    site: 'https://monlitcabane.com/fr/',
    essai: null,
    retour: null,
    garantie: null,
    livraison: null,
    reprise: null,
    programme: { reseau: 'Programme partenaire direct de Mon Lit Cabane', taux: null, source: null, note: 'Inscription du propriétaire le 10/12/2026 : lien partenaire = paramètre ae=447 sur toute page du site.' },
    // Lien partenaire du propriétaire (10/12/2026) : le paramètre ae=447 s'ajoute à l'adresse exacte du produit.
    affilie: (url) => {
      const u = new URL(url)
      u.searchParams.set('ae', '447')
      return u.toString()
    },
    lu: false,
  },
  {
    id: 'epeda',
    nom: 'Epeda',
    site: 'https://epeda.fr',
    essai: { nuits: 101, detail: 'à domicile ; en cas de doute, Epeda organise le retour et récupère le matelas sans frais supplémentaires.', source: 'https://epeda.fr/garantie-serenite' },
    retour: { gratuit: true, detail: 'Retour organisé par Epeda sur demande pendant les 101 nuits ; matelas récupéré sans frais supplémentaires.', source: 'https://epeda.fr/garantie-serenite', court: 'Retour gratuit pendant 101 nuits, matelas récupéré chez vous' },
    garantie: { detail: '5 ans sur les matelas et sommiers : 2 ans de garantie légale de conformité et 3 ans de garantie commerciale.', source: 'https://epeda.fr/matelas-gemme' },
    livraison: { detail: 'Livraison au pied du camion, dans la pièce de votre choix ou « tout inclus », selon l’option choisie.', source: 'https://epeda.fr/garantie-serenite' },
    reprise: null,
    programme: { reseau: 'Awin', taux: null, source: null, note: 'Flux produits Awin 113557 ouvert au propriétaire le 16/12/2026 ; liens partenaires par awin1.com.' },
    // Lien partenaire Awin (annonceur 122802) vers l'adresse exacte de la fiche, comme Cdiscount et Fnac (lib/offres.ts).
    affilie: (url) => `https://www.awin1.com/cread.php?awinmid=122802&awinaffid=${awin.affid}&ued=${encodeURIComponent(url)}`,
    lu: true,
  },
]

export const marchandDe = (nom: string) => MARCHANDS.find((m) => m.nom === nom) ?? null

/** Adresse du bouton : lien partenaire si le marchand en a un, sinon la page du produit (toujours par /go/). */
export function lienMarchand(nom: string, url: string): string {
  const m = marchandDe(nom)
  return m?.affilie ? m.affilie(url) : url
}
