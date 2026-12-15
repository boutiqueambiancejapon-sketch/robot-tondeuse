/**
 * /robots-tondeuses/donnees — détails de tous les robots de la page collection (fenêtre « Plus d'infos » et tiroir Comparer),
 * en un fichier régénéré au plus une fois par heure. Les liens marchands y sont déjà protégés (/go/…), jamais en clair.
 */
import { siteActif } from '@/niches'
import { donneesCollectionRobots } from '@/lib/server/collection-robots-details'

export const dynamic = 'force-static'
/** Prix lus au rendu (lib/releves-qrt.ts) : le fichier suit le dernier relevé, régénéré dans l'heure. */
export const revalidate = 3600

export function GET() {
  if (siteActif.id !== 'robot-tondeuse') return new Response('Introuvable', { status: 404 })
  return Response.json(donneesCollectionRobots(), {
    headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' },
  })
}
