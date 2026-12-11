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
import type { ProduitCatalogue, SiteNiche, TestPresse } from '../types'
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

const maintenant = maintenantCatalogue()
const catalogue: ProduitCatalogue[] = avecOffres(avecAmazon(brut as ProduitCatalogue[], releve as ReleveAmazon, maintenant), offres as ReleveOffres, maintenant, releveFrais(releve as ReleveAmazon, maintenant))

export const videoprojecteur: SiteNiche = {
  id: 'videoprojecteur',
  site,
  indexable: true, // ouverture à Google le 05/12/2026 (propriétaire), domaine meilleur-videoprojecteur.fr
  partenaires,
  email,
  fiches: { catalogue, caracteristiques, bareme, collections, autresAmazon: autresModeles(releve as ReleveAvecAutres, catalogue, maintenant),
    presse: presse as Record<string, TestPresse[]>,
    historique: historique as LigneHistorique[],
    heures: { Amazon: (releve as ReleveAmazon).releve, Fnac: (offres as ReleveOffres).releve, Cdiscount: (offres as ReleveOffres).releve },
  },
  gabaritC,
  accessoires,
}
