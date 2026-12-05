import { describe, it, expect, vi } from 'vitest'

vi.mock('@/niche.config', () => ({
  niche: { affiliateTag: 'test-tag-21', defaultStore: 'Amazon' },
}))

const { affiliateHref } = await import('@/lib/utils/affiliate')
const { GET } = await import('@/app/go/[robot]/[marchand]/route')
const { goTarget } = await import('@/lib/go')
const { _resetFiltre } = await import('@/lib/go-filtre')

function call(robot: string, marchand: string) {
  _resetFiltre()
  return GET(new Request(`http://localhost/go/${robot}/${marchand}`, { headers: { 'user-agent': 'Mozilla/5.0 (iPhone)', 'accept-language': 'fr-FR', 'sec-fetch-mode': 'navigate', 'sec-fetch-site': 'same-origin' } }), {
    params: Promise.resolve({ robot, marchand }),
  })
}

describe('affiliateHref', () => {
  it('envoie une fiche Amazon.fr vers /go/<asin>/amazon', () => {
    expect(affiliateHref('https://www.amazon.fr/dp/B0GCCLW2PL')).toBe('/go/B0GCCLW2PL/amazon')
    expect(affiliateHref('https://www.amazon.fr/Mammotion-LUBA/dp/B0GR8MRCYC?ref=x')).toBe('/go/B0GR8MRCYC/amazon')
  })
  it('cache une recherche Amazon derrière /go/<jeton>, étiquette comprise', () => {
    const href = affiliateHref('https://www.amazon.fr/s?k=robot')
    expect(href).toMatch(/^\/go\/[A-Za-z0-9_-]+$/)
    expect(goTarget(href)).toContain('tag=test-tag-21')
  })
  it('ne touche ni aux liens internes ni aux autres sites', () => {
    expect(affiliateHref('/quiz')).toBe('/quiz')
    expect(affiliateHref('https://www.fnac.com/x')).toBe('https://www.fnac.com/x')
    expect(affiliateHref('/go/B0GCCLW2PL/amazon')).toBe('/go/B0GCCLW2PL/amazon')
  })
})

describe('GET /go/<robot>/<marchand>', () => {
  it('redirige en 302 vers Amazon avec l’étiquette, sans cache ni indexation', async () => {
    const res = await call('B0GCCLW2PL', 'amazon')
    expect(res.status).toBe(302)
    expect(res.headers.get('location')).toBe('https://www.amazon.fr/dp/B0GCCLW2PL?tag=test-tag-21')
    expect(res.headers.get('cache-control')).toBe('no-store')
    expect(res.headers.get('x-robots-tag')).toContain('noindex')
  })
  it('redirige une pièce de dépannage vers une recherche Amazon avec l’étiquette', async () => {
    for (const piece of ['lames', 'cable', 'batterie']) {
      const res = await call(piece, 'amazon')
      expect(res.status).toBe(302)
      const cible = new URL(res.headers.get('location') ?? '')
      expect(cible.origin + cible.pathname).toBe('https://www.amazon.fr/s')
      expect(cible.searchParams.get('k')).toContain('robot tondeuse')
      expect(cible.searchParams.get('tag')).toBe('test-tag-21')
      expect(res.headers.get('x-robots-tag')).toContain('noindex')
    }
    expect((await call('lames', 'evil')).status).toBe(404)
    expect((await call('tournevis', 'amazon')).status).toBe(404)
  })
  it('refuse un marchand inconnu ou un identifiant invalide (pas de redirection ouverte)', async () => {
    expect((await call('B0GCCLW2PL', 'evil')).status).toBe(404)
    expect((await call('https:--evil.com', 'amazon')).status).toBe(404)
    expect((await call('B0GC', 'amazon')).status).toBe(404)
  })
})
