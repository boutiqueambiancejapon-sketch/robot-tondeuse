import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'

// Connexion unique (propriétaire, 05/12/2026) : connecté au tableau de bord de Toutou Gourmet, le propriétaire ouvre
// celui-ci sans repasser Face ID. Toutou signe un jeton HMAC-SHA256 (clé DASHBOARD_SSO_SECRET, propre à ce site, dans
// shared/.env) : hôte de destination, expiration à 60 s, numéro à usage unique. Sans clé, la route répond comme un
// lien inconnu et la connexion habituelle reste la seule porte.

export const SSO_TTL_MS = 60_000
const used = new Map<string, number>()

export const bareHost = (h: string) => h.replace(/^www\./, '').replace(/:\d+$/, '').toLowerCase()

export function ssoConfigured(): boolean {
  return (process.env.DASHBOARD_SSO_SECRET?.trim().length ?? 0) >= 32
}

/** Vrai si le jeton vient de Toutou, vise cet hôte, n'a pas expiré et n'a jamais servi. */
export function verifySsoToken(token: string, host: string, now = Date.now()): boolean {
  const secret = process.env.DASHBOARD_SSO_SECRET?.trim()
  if (!secret || secret.length < 32 || token.length > 600) return false
  const [body, sig, extra] = token.split('.')
  if (!body || !sig || extra !== undefined) return false
  const expected = createHmac('sha256', secret).update(body).digest()
  const given = Buffer.from(sig, 'base64url')
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false
  let p: { aud?: unknown; exp?: unknown; n?: unknown }
  try {
    p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as typeof p
  } catch {
    return false
  }
  if (typeof p.aud !== 'string' || typeof p.exp !== 'number' || typeof p.n !== 'string' || p.n.length < 16) return false
  if (p.aud !== bareHost(host) || p.exp < now || p.exp > now + SSO_TTL_MS + 5_000) return false
  for (const [k, exp] of used) if (exp < now) used.delete(k)
  if (used.has(p.n)) return false
  used.set(p.n, p.exp)
  return true
}
