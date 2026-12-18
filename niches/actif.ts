/**
 * niches/actif.ts — remplace « @/niches » au moment de la construction (alias de next.config.ts, 18/12/2026).
 * Seul le site construit (NEXT_PUBLIC_SITE) est chargé : avant, les catalogues de tous les sites (matelas, TV,
 * vidéoprojecteurs…) partaient dans le JavaScript du navigateur de chaque site, environ 1,3 Mo de trop.
 * Les tests et les scripts gardent niches/index.ts (tous les sites). Même interface que niches/index.ts.
 */
import * as module from '@site-actif/niche'
import type { SiteNiche } from './types'

export const SITE_PAR_DEFAUT = 'robot-tondeuse'
const ID = process.env.NEXT_PUBLIC_SITE || SITE_PAR_DEFAUT

const trouve = Object.values(module as Record<string, unknown>).find((x): x is SiteNiche => typeof x === 'object' && x !== null && (x as { id?: unknown }).id === ID)
if (!trouve) throw new Error(`NEXT_PUBLIC_SITE inconnu ou sans export : « ${ID} »`)

export const siteActif: SiteNiche = trouve
export const SITES: Record<string, SiteNiche> = { [ID]: trouve }

export function siteDe(id: string | undefined): SiteNiche {
  if ((id || SITE_PAR_DEFAUT) !== ID) throw new Error(`Site « ${id} » absent de cette construction (seul « ${ID} » est chargé).`)
  return trouve!
}
