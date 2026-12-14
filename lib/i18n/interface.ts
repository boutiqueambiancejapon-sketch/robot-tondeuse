/**
 * lib/i18n/interface.ts — libellés d'interface du gabarit C traduits une fois (français, néerlandais de Belgique).
 * Les composants lisent t('cle') ; un site monolingue français garde ses libellés d'aujourd'hui. Néerlandais de Belgique :
 * « u » de politesse, « gsm », « solden », « ecocheques », prix « 1.499 € » (point des milliers, virgule décimale).
 */
import { langueActive, type Bilingue, type Langue } from './langue'
import { formatNombre } from '@/lib/intl-memo'

export const INTERFACE = {
  meilleurPrix: { fr: 'Meilleur prix', nl: 'Beste prijs' },
  chez: { fr: 'chez', nl: 'bij' },
  releveLe: { fr: 'relevé le', nl: 'gecontroleerd op' },
  voirLePrix: { fr: 'voir le prix', nl: 'bekijk de prijs' },
  voirLOffre: { fr: 'Voir l’offre', nl: 'Bekijk het aanbod' },
  alertePrix: { fr: 'Alerte prix', nl: 'Prijsalarm' },
  comparer: { fr: 'Comparer', nl: 'Vergelijken' },
  prevenezMoi: { fr: 'Prévenez-moi quand le prix passe sous', nl: 'Verwittig mij als de prijs zakt onder' },
  mePrevenir: { fr: 'Me prévenir', nl: 'Verwittig mij' },
  suivreSansEmail: { fr: 'Suivre sans e-mail', nl: 'Volgen zonder e-mail' },
  reassurance: {
    fr: 'Double confirmation, désinscription en un clic, adresse utilisée pour rien d’autre.',
    nl: 'Dubbele bevestiging, uitschrijven met één klik, uw adres wordt nergens anders voor gebruikt.',
  },
  liensPartenaires: {
    fr: 'Liens partenaires : le site touche une commission si vous achetez, sans changer votre prix.',
    nl: 'Partnerlinks: de site ontvangt een commissie als u koopt, uw prijs verandert niet.',
  },
  pouces: { fr: 'pouces', nl: 'inch' },
  accueil: { fr: 'Accueil', nl: 'Home' },
  questionsFrequentes: { fr: 'Questions fréquentes', nl: 'Veelgestelde vragen' },
  sommaire: { fr: 'Sommaire', nl: 'Inhoud' },
  toutVoir: { fr: 'Tout voir', nl: 'Alles bekijken' },
  filtrer: { fr: 'Filtrer', nl: 'Filteren' },
  trierPar: { fr: 'Trier par', nl: 'Sorteren op' },
  prixCroissant: { fr: 'Prix croissant', nl: 'Prijs oplopend' },
  taille: { fr: 'Taille', nl: 'Formaat' },
  budget: { fr: 'Budget', nl: 'Budget' },
  technologie: { fr: 'Technologie', nl: 'Technologie' },
  usage: { fr: 'Usage', nl: 'Gebruik' },
  marque: { fr: 'Marque', nl: 'Merk' },
  distanceCanape: { fr: 'Distance entre le canapé et la TV', nl: 'Afstand tussen zetel en tv' },
  tailleConseillee: { fr: 'Taille conseillée', nl: 'Aanbevolen formaat' },
  horsStock: { fr: 'Hors stock', nl: 'Niet op voorraad' },
  livraisonOfferte: { fr: 'livraison offerte', nl: 'gratis levering' },
  autreLangue: { fr: 'Nederlands', nl: 'Français' },
} satisfies Record<string, Bilingue>

export type CleInterface = keyof typeof INTERFACE

export const t = (cle: CleInterface, l: Langue = langueActive()): string => INTERFACE[cle][l]

/** Prix au format de la langue : « 1 499 € » (fr-BE) ou « € 1.499 » (nl-BE), décimales seulement si elles existent. */
export function prixLangue(n: number, l: Langue = langueActive()): string {
  const entier = Number.isInteger(n)
  const s = formatNombre(l === 'nl' ? 'nl-BE' : 'fr-BE', { minimumFractionDigits: entier ? 0 : 2, maximumFractionDigits: 2 }).format(n)
  return l === 'nl' ? `€ ${s}` : `${s.replace(/\s/g, ' ')} €`
}
