import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'
import { ABSOLUTE_MS, deviceLabel, LOGIN_PATH, ROOT, SESSION_COOKIE } from '@/lib/dashboard/policy'
import { logEvent } from '@/lib/server/login/attempts'
import { ipHash, loginConfigured } from '@/lib/server/login/secrets'
import { createSession } from '@/lib/server/login/sessions'
import { bareHost, ssoConfigured, verifySsoToken } from '@/lib/server/login/sso'
import { clientIp } from '@/lib/server/owner-ip'

// Arrivée de la connexion unique depuis Toutou Gourmet (lib/server/login/sso.ts). Réponse en page HTML qui recharge
// vers le tableau de bord : le cookie de session est SameSite=Strict, et une redirection directe depuis un autre site
// ne l'enverrait pas à la première page.

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', 'Content-Type': 'text/html; charset=utf-8' }
const page = (to: string) => `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"><title>Connexion</title><body style="font:16px system-ui;margin:15vh auto;max-width:480px;padding:0 20px"><p><a href="${to}">Ouvrir le tableau de bord</a></p></body></html>`

export async function GET(request: NextRequest) {
  if (!loginConfigured() || !ssoConfigured()) return new NextResponse(null, { status: 404, headers: HEADERS })
  const h = await headers()
  const who = { ipHash: ipHash(clientIp(h)), label: deviceLabel(h.get('user-agent')) }
  const host = bareHost(h.get('x-forwarded-host') ?? h.get('host') ?? '')
  const token = request.nextUrl.searchParams.get('t') ?? ''
  try {
    if (!verifySsoToken(token, host)) {
      await logEvent('sso', 'refused', who)
      return new NextResponse(page(LOGIN_PATH), { status: 403, headers: HEADERS })
    }
    const now = new Date()
    const session = await createSession('full', `${who.label} · via Toutou`, now, now)
    await logEvent('sso', 'success', who)
    const response = new NextResponse(page(ROOT), { status: 200, headers: HEADERS })
    response.cookies.set(SESSION_COOKIE, session, { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: ABSOLUTE_MS / 1000 })
    return response
  } catch (err) {
    console.error('[dashboard-sso]', err instanceof Error ? err.message : err)
    return new NextResponse(page(LOGIN_PATH), { status: 503, headers: HEADERS })
  }
}
