/**
 * Désinscription en un clic d'une alerte : GET (lien de l'e-mail) et POST (bouton « se désinscrire » des messageries,
 * en-tête List-Unsubscribe-Post). L'adresse est effacée de la base des alertes tout de suite.
 */
import { NextResponse } from 'next/server'
import { desinscrire } from '@/lib/server/alertes/base'
import { urlSite } from '@/lib/server/alertes/envoi'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const jetonDe = (request: Request) => new URL(request.url).searchParams.get('j') ?? ''

export async function GET(request: Request) {
  const ok = await desinscrire(jetonDe(request))
  return NextResponse.redirect(`${urlSite()}/alerte?etat=${ok ? 'arretee' : 'invalide'}`, { status: 303, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } })
}

export async function POST(request: Request) {
  await desinscrire(jetonDe(request))
  return new NextResponse(null, { status: 200, headers: { 'Cache-Control': 'no-store' } })
}
