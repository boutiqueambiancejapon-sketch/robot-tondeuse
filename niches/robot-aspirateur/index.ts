/**
 * Quel Robot Aspirateur, 2e site du moteur (choix du propriétaire, 29/11/2026 : robots aspirateurs laveurs, Amazon seulement).
 * Gabarit A « plan de la maison » (identité validée le 29/11/2026). Jamais indexé tant que le domaine n'est pas acheté.
 * Prix et photos : relevé Amazon (amazon.json, scripts/amazon-niche.mjs), ignoré au-delà de 24 heures (lib/ga/amazon.ts).
 */
import { avecAmazon, maintenantCatalogue, type ReleveAmazon } from '@/lib/ga/amazon'
import type { ProduitCatalogue, SiteNiche } from '../types'
import releve from './amazon.json'
import { bareme } from './bareme'
import { caracteristiques } from './caracteristiques'
import brut from './catalogue.json'
import { collections } from './collections'
import { gabaritA } from './gabarit-a'
import { email } from './email'
import { partenaires } from './partenaires'
import { site } from './site'

const catalogue: ProduitCatalogue[] = avecAmazon(brut as ProduitCatalogue[], releve as ReleveAmazon, maintenantCatalogue())

export const robotAspirateur: SiteNiche = {
  id: 'robot-aspirateur',
  site,
  indexable: false,
  partenaires,
  email,
  fiches: { catalogue, caracteristiques, bareme, collections },
  gabaritA,
}
