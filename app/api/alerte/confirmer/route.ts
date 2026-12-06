/**
 * GET /api/alerte/confirmer?j=<jeton> — lien de l'e-mail de confirmation. Active l'alerte, ajoute le contact à la liste
 * du site seulement si la case facultative « lettre » était cochée, puis renvoie vers /alerte?etat=…
 */
import { NextResponse } from 'next/server'
import { SIGNUP_EVENT } from '@/lib/dashboard/events'
import { confirmer, parJeton } from '@/lib/server/alertes/base'
import { ajouterALaListe, urlSite } from '@/lib/server/alertes/envoi'
import { recordEvent } from '@/lib/server/events'
import { siteActif } from '@/niches'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const vers = (etat: string) => NextResponse.redirect(`${urlSite()}/alerte?etat=${etat}`, { status: 303, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } })

export async function GET(request: Request) {
  const jeton = new URL(request.url).searchParams.get('j') ?? ''
  const a = await confirmer(jeton)
  if (!a) {
    const deja = await parJeton(jeton)
    return vers(deja?.confirme_le && !deja.desinscrit_le ? 'deja' : 'invalide')
  }
  if (a.site !== siteActif.id) return vers('invalide')
  if (a.lettre && a.email) await ajouterALaListe(a.email, a.outil)
  await recordEvent(request.headers, SIGNUP_EVENT, '/alerte', { source: a.outil, etape: 'confirmation' })
  return vers('confirmee')
}
