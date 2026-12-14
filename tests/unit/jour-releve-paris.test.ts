// Jour du relevé affiché à l'heure de Paris (14/12/2026) : un relevé de 23 h 09 UTC tombe le lendemain à Paris.
import { describe, expect, it } from 'vitest'
import { heureFr, jourFr, jourParis } from '@/lib/gc/v2'

describe('jour et heure du relevé', () => {
  it('un relevé après 23 h UTC (hiver) est daté du lendemain, avec la même heure de Paris', () => {
    expect(jourFr(jourParis('2026-12-14T23:09Z'))).toBe('15/12')
    expect(heureFr('2026-12-14T23:09Z')).toBe('0 h 09')
  })
  it('en journée, même jour', () => {
    expect(jourParis('2026-12-14T19:12Z')).toBe('2026-12-14')
  })
})
