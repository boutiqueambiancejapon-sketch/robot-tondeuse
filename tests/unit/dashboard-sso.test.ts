import { createHmac, randomBytes } from 'node:crypto'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
const SECRET = 'x'.repeat(48)

function sign(p: Record<string, unknown>, secret = SECRET) {
  const body = Buffer.from(JSON.stringify(p)).toString('base64url')
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`
}
const nonce = () => randomBytes(16).toString('base64url')

describe('connexion unique depuis Toutou', () => {
  beforeEach(() => vi.stubEnv('DASHBOARD_SSO_SECRET', SECRET))

  it('accepte un jeton valide une seule fois', async () => {
    const { verifySsoToken } = await import('@/lib/server/login/sso')
    const now = Date.now()
    const t = sign({ aud: 'quel-robot-tondeuse.com', exp: now + 60_000, n: nonce() })
    expect(verifySsoToken(t, 'www.quel-robot-tondeuse.com', now)).toBe(true)
    expect(verifySsoToken(t, 'quel-robot-tondeuse.com', now)).toBe(false)
  })
  it('refuse autre site, expiré, trop long, mauvaise clé, jeton trafiqué', async () => {
    const { verifySsoToken } = await import('@/lib/server/login/sso')
    const now = Date.now()
    expect(verifySsoToken(sign({ aud: 'meilleur-videoprojecteur.fr', exp: now + 60_000, n: nonce() }), 'quel-robot-tondeuse.com', now)).toBe(false)
    expect(verifySsoToken(sign({ aud: 'quel-robot-tondeuse.com', exp: now - 1, n: nonce() }), 'quel-robot-tondeuse.com', now)).toBe(false)
    expect(verifySsoToken(sign({ aud: 'quel-robot-tondeuse.com', exp: now + 3_600_000, n: nonce() }), 'quel-robot-tondeuse.com', now)).toBe(false)
    expect(verifySsoToken(sign({ aud: 'quel-robot-tondeuse.com', exp: now + 60_000, n: nonce() }, 'y'.repeat(48)), 'quel-robot-tondeuse.com', now)).toBe(false)
    const [body, sig] = sign({ aud: 'quel-robot-tondeuse.com', exp: now + 60_000, n: nonce() }).split('.')
    expect(verifySsoToken(`${body}x.${sig}`, 'quel-robot-tondeuse.com', now)).toBe(false)
  })
  it('sans clé (ou clé trop courte), rien ne passe', async () => {
    vi.stubEnv('DASHBOARD_SSO_SECRET', 'court')
    const { verifySsoToken, ssoConfigured } = await import('@/lib/server/login/sso')
    expect(ssoConfigured()).toBe(false)
    expect(verifySsoToken(sign({ aud: 'quel-robot-tondeuse.com', exp: Date.now() + 60_000, n: nonce() }, 'court'), 'quel-robot-tondeuse.com')).toBe(false)
  })
})
