import { describe, it, expect, vi } from 'vitest'
import { pageRef, refToPath, withPageRef } from '@/lib/go-suivi'
import { per100 } from '@/lib/seo-dash/server/revenue'

vi.mock('pg', () => ({}))

const AWIN = 'https://www.awin1.com/pclick.php?p=46262051989&a=1112904&m=6948'

describe('référence de page pour Awin', () => {
  it('lit la page d’origine de notre site', () => {
    expect(pageRef('https://quel-robot-tondeuse.com/avis-kress-kr285e')).toBe('avis-kress-kr285e')
    expect(pageRef('https://quel-robot-tondeuse.com/robot-piscine/meilleur-robot-piscine/?x=1')).toBe('robot-piscine_meilleur-robot-piscine')
    expect(pageRef('https://quel-robot-tondeuse.com/')).toBe('accueil')
  })
  it('ignore les autres sites, l’absence de Referer et coupe à 50 caractères', () => {
    expect(pageRef('https://exemple.com/avis')).toBeNull()
    expect(pageRef(null)).toBeNull()
    expect(pageRef('pas une adresse')).toBeNull()
    expect(pageRef(`https://quel-robot-tondeuse.com/${'a'.repeat(80)}`)).toHaveLength(50)
  })
  it('ajoute clickref aux liens Awin seulement, sans écraser', () => {
    expect(new URL(withPageRef(AWIN, 'avis-x')).searchParams.get('clickref')).toBe('avis-x')
    expect(withPageRef(`${AWIN}&clickref=deja`, 'avis-x')).toBe(`${AWIN}&clickref=deja`)
    expect(withPageRef('https://www.amazon.fr/dp/B0GCCLW2PL?tag=t-21', 'avis-x')).toBe('https://www.amazon.fr/dp/B0GCCLW2PL?tag=t-21')
    expect(withPageRef(AWIN, null)).toBe(AWIN)
  })
  it('retrouve l’adresse depuis la référence', () => {
    expect(refToPath('accueil')).toBe('/')
    expect(refToPath('robot-piscine_meilleur-robot-piscine')).toBe('/robot-piscine/meilleur-robot-piscine')
  })
})

describe('pour 100 visites', () => {
  it('rapporte au nombre de visites, rien sans visite', () => {
    expect(per100(3, 150)).toBe(2)
    expect(per100(12.5, 250)).toBe(5)
    expect(per100(4, 0)).toBeNull()
  })
})

describe('/go/<jeton> vers Awin', () => {
  it('envoie la page d’origine dans clickref', async () => {
    const { toGo } = await import('@/lib/go')
    const { GET } = await import('@/app/go/[robot]/route')
    const { _resetFiltre } = await import('@/lib/go-filtre')
    _resetFiltre()
    const jeton = toGo(AWIN).slice(4)
    const res = await GET(
      new Request(`https://quel-robot-tondeuse.com/go/${jeton}`, {
        headers: { 'user-agent': 'Mozilla/5.0 (iPhone)', 'accept-language': 'fr-FR', 'sec-fetch-mode': 'navigate', 'sec-fetch-site': 'same-origin', referer: 'https://quel-robot-tondeuse.com/avis-kress-kr285e' },
      }),
      { params: Promise.resolve({ robot: jeton }) },
    )
    expect(res.status).toBe(302)
    expect(new URL(res.headers.get('location') ?? '').searchParams.get('clickref')).toBe('avis-kress-kr285e')
  })
})
