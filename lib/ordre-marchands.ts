/**
 * lib/ordre-marchands.ts — ordre des boutons marchands (propriétaire, 13/12/2026) : du moins cher au plus cher ; à prix égal
 * Amazon (France) d'abord, puis l'ordre de niches/<site>/partenaires.ts (Quelle TV choisir : Coolblue, 6 %, avant
 * Vanden Borre, 3 %) ; sans prix en dernier. Fichier à part : les profils de niche l'importent pendant le chargement de
 * niches/index.ts, siteActif n'est donc lu qu'à l'appel (jamais au chargement).
 */
import { siteActif } from '@/niches'

const rang = (marchand: string) => {
  const i = (siteActif?.partenaires ?? []).findIndex((x) => x.nom === marchand)
  return i < 0 ? 99 : i
}

export function trierEnseignes<T extends { marchand: string; prix: number | null }>(liste: T[]): T[] {
  return liste.sort((a, b) => (a.prix ?? Infinity) - (b.prix ?? Infinity) || (a.marchand === 'Amazon' ? -1 : b.marchand === 'Amazon' ? 1 : 0) || rang(a.marchand) - rang(b.marchand))
}
