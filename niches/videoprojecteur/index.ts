/**
 * Meilleur Vidéoprojecteur, 3e site du moteur (mission du propriétaire du 02/12/2026 ; étude GO dans
 * tasks/etude-niche-videoprojecteur.md). Gabarit C « Soirée canapé » (DA choisie le 02/12/2026). Jamais indexé avant
 * l'ouverture. Prix et photos : relevé Amazon de nuit (amazon.json, scripts/amazon-niche.mjs videoprojecteur), ignoré
 * au-delà de 24 heures (lib/ga/amazon.ts).
 */
import { avecAmazon, type ReleveAmazon } from '@/lib/ga/amazon'
import type { ProduitCatalogue, SiteNiche } from '../types'
import releve from './amazon.json'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import brut from './catalogue.json'
import { collections } from './collections'
import { gabaritC } from './gabarit-c'
import { partenaires } from './partenaires'
import { site } from './site'

const catalogue: ProduitCatalogue[] = avecAmazon(brut as ProduitCatalogue[], releve as ReleveAmazon, Date.now())

export const videoprojecteur: SiteNiche = {
  id: 'videoprojecteur',
  site,
  indexable: false,
  partenaires,
  fiches: { catalogue, caracteristiques, bareme, collections },
  gabaritC,
}
