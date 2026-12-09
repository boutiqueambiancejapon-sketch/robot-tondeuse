/**
 * /go/<jeton> — lien partenaire protégé (lib/go.ts) : filtre (lib/go-filtre.ts), puis 302 vers le marchand.
 * Le segment s'appelle [robot] parce que Next.js impose le même nom que /go/[robot]/[marchand].
 */
import { NextResponse } from 'next/server'
import { fromGo } from '@/lib/go'
import { filtreClic, GO_HEADERS } from '@/lib/go-filtre'
import { pageRef, withPageRef } from '@/lib/go-suivi'
import { niche } from '@/niche.config'
import { EMAIL_CLICK_EVENT } from '@/lib/dashboard/events'
import { recordEvent } from '@/lib/server/events'

// Pages d'origine reconnues : le domaine du site servi (avant le 09/12/2026, celui de QRT seulement, donc aucune référence
// de page sur les autres sites).
const HOTES = [niche.domain, `www.${niche.domain}`, 'localhost']

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type Params = Promise<{ robot: string }>

export async function GET(request: Request, { params }: { params: Params }) {
  const { robot: jeton } = await params
  const to = fromGo(jeton)
  if (!to) return new NextResponse('Lien introuvable', { status: 404, headers: GO_HEADERS })
  const refus = filtreClic(request, jeton)
  if (refus) return refus
  // Clic venu d'un e-mail d'alerte (lien suivi utm_medium=email) : compté pour le tableau de bord, sans l'adresse.
  const q = new URL(request.url).searchParams
  if (q.get('utm_medium') === 'email') await recordEvent(request.headers, EMAIL_CLICK_EVENT, '/go/', { source: (q.get('utm_source') ?? 'email').slice(0, 40) })
  // Awin : la page d'origine part dans clickref, pour rattacher la vente à la page (lib/go-suivi.ts).
  return NextResponse.redirect(withPageRef(to, pageRef(request.headers.get('referer'), HOTES)), { status: 302, headers: GO_HEADERS })
}
