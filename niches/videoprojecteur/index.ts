/**
 * Meilleur Vidéoprojecteur, 3e site du moteur (mission du propriétaire du 02/12/2026 ; étude GO dans
 * tasks/etude-niche-videoprojecteur.md). Gabarit C « Soirée canapé » (DA choisie le 02/12/2026). Ouvert à Google le
 * 05/12/2026. Prix et photos : relevé Amazon de nuit (amazon.json, scripts/amazon-niche.mjs videoprojecteur), ignoré
 * au-delà de 24 heures (lib/ga/amazon.ts). Offres Fnac et Cdiscount : flux Awin (offres.json,
 * scripts/offres-niche.mjs videoprojecteur), deux fois par jour, ignorées au-delà de 3 jours (lib/offres-niche.ts).
 * Tests de la presse : presse.json (média, lien, date, une phrase relue sur la page), section presse des fiches.
 */
import { avecAmazon, maintenantCatalogue, releveFrais, type ReleveAmazon } from '@/lib/ga/amazon'
import { autresModeles, type ReleveAvecAutres } from '@/lib/gc/autres'
import { avecOffres, type ReleveOffres } from '@/lib/offres-niche'
import type { LigneHistorique } from '@/lib/deals-detection'
import type { FichesSite, ProduitCatalogue, SiteNiche, TestPresse } from '../types'
import releve from './amazon.json'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import brut from './catalogue.json'
import { collections } from './collections'
import { gabaritC } from './gabarit-c'
import offres from './offres.json'
import presse from './presse.json'
import historique from './historique-prix.json'
import { email } from './email'
import { partenaires } from './partenaires'
import { site } from './site'
import { accessoires } from './accessoires'
import { lireJsonVivant } from '@/lib/donnees-vivantes'

/**
 * Prix lus au rendu (lot 2, 15/12/2026, docs/usine/prix-au-rendu.md) : amazon.json, offres.json et historique-prix.json
 * sont relus sur le disque de la version en ligne ; un relevé ne reconstruit plus le site. catalogue.json (modèles,
 * caractéristiques, rédigé à la main) reste lu à la construction : les adresses des fiches ne bougent qu'avec le code.
 */
const HEURE_MS = 3_600_000
let memo: { a: unknown; o: unknown; h: unknown; heure: number; fiches: FichesSite } | null = null

export function fichesVideoprojecteur(maintenant = maintenantCatalogue()): FichesSite {
  const a = lireJsonVivant('niches/videoprojecteur/amazon.json', releve as unknown)
  const o = lireJsonVivant('niches/videoprojecteur/offres.json', offres as unknown)
  const h = lireJsonVivant('niches/videoprojecteur/historique-prix.json', historique as unknown)
  // Recalcul à chaque nouveau relevé, et une fois par heure (un prix Amazon de plus de 24 h doit disparaître même sans relevé).
  const heure = Math.floor(maintenant / HEURE_MS)
  if (memo && memo.a === a && memo.o === o && memo.h === h && memo.heure === heure) return memo.fiches
  const ra = a as ReleveAmazon
  const ro = o as ReleveOffres
  const catalogue: ProduitCatalogue[] = avecOffres(avecAmazon(brut as ProduitCatalogue[], ra, maintenant), ro, maintenant, releveFrais(ra, maintenant))
  const fiches: FichesSite = { catalogue, caracteristiques, bareme, collections, autresAmazon: autresModeles(a as ReleveAvecAutres, catalogue, maintenant),
    presse: presse as Record<string, TestPresse[]>,
    historique: h as LigneHistorique[],
    heures: { Amazon: ra.releve, Fnac: ro.releve, Cdiscount: ro.releve },
  }
  memo = { a, o, h, heure, fiches }
  return fiches
}

export const videoprojecteur: SiteNiche = {
  id: 'videoprojecteur',
  site,
  indexable: true, // ouverture à Google le 05/12/2026 (propriétaire), domaine meilleur-videoprojecteur.fr
  partenaires,
  email,
  // Getter : chaque lecture rend les fiches du dernier relevé (même objet tant qu'il ne change pas).
  get fiches() {
    return fichesVideoprojecteur()
  },
  gabaritC,
  accessoires,
}
