import { describe, expect, it } from 'vitest'
import { calendrier, tempsFort } from '@/lib/saisons'

const le = (s: string) => new Date(`${s}T12:00:00Z`)

describe('tempsFort', () => {
  it('choisit le temps fort par la date', () => {
    expect(tempsFort(le('2026-12-13'))?.cle).toBe('noel')
    expect(tempsFort(le('2026-11-20'))?.cle).toBe('black-friday')
    expect(tempsFort(le('2027-01-10'))?.cle).toBe('soldes-hiver')
    expect(tempsFort(le('2027-07-14'))?.cle).toBe('soldes-ete')
    expect(tempsFort(le('2027-03-10'))).toBeNull()
    expect(tempsFort(le('2026-12-27'))).toBeNull()
  })
  it('Black Friday : dernier vendredi de novembre, jusqu’au Cyber Monday', () => {
    const bf = calendrier(2026).find((t) => t.cle === 'black-friday')!
    expect(bf.fin).toBe('2026-11-30') // vendredi 27, lundi 30
    const bf2025 = calendrier(2025).find((t) => t.cle === 'black-friday')!
    expect(bf2025.fin).toBe('2025-12-01') // vendredi 28, lundi 1er décembre
    expect(calendrier(2025).find((t) => t.cle === 'noel')!.debut).toBe('2025-12-02')
  })
  it('fêtes des mères et des pères le 2e dimanche', () => {
    expect(calendrier(2027).find((t) => t.cle === 'fete-meres')!.fin).toBe('2027-05-09')
    expect(calendrier(2027).find((t) => t.cle === 'fete-peres')!.fin).toBe('2027-06-13')
  })
  it('Saint-Valentin seulement sur demande, événements du site prioritaires', () => {
    expect(tempsFort(le('2027-02-10'))).toBeNull()
    expect(tempsFort(le('2027-02-10'), { saintValentin: true })?.cle).toBe('saint-valentin')
    expect(tempsFort(le('2026-12-13'), { evenements: [{ cle: 'match', debut: '2026-12-10', fin: '2026-12-15' }] })?.cle).toBe('match')
  })
  it('Belgique : la fête des mères commence 14 jours avant, jamais à une date impossible', () => {
    expect(calendrier(2027).find((t) => t.cle === 'fete-meres')!.debut).toBe('2027-04-25')
    expect(calendrier(2027).find((t) => t.cle === 'fete-peres')!.debut).toBe('2027-06-01')
  })
  it('France : soldes du Code de commerce, fêtes françaises', () => {
    const fr = (a: number, cle: string) => calendrier(a, { pays: 'fr' }).find((t) => t.cle === cle)!
    // Dates annoncées par info.gouv.fr : 10/01/2024, 08/01/2025, 07/01/2026 (2e mercredi après le 12 : le 1er).
    expect(fr(2024, 'soldes-hiver').debut).toBe('2024-01-10')
    expect(fr(2025, 'soldes-hiver').debut).toBe('2025-01-08')
    expect(fr(2026, 'soldes-hiver')).toEqual({ cle: 'soldes-hiver', debut: '2026-01-07', fin: '2026-02-03' })
    expect(fr(2025, 'soldes-ete').debut).toBe('2025-06-25')
    expect(fr(2026, 'soldes-ete').debut).toBe('2026-06-24')
    expect(fr(2026, 'fete-meres').fin).toBe('2026-05-31')
    expect(fr(2004, 'fete-meres').fin).toBe('2004-06-06') // Pentecôte le 30 mai 2004
    expect(fr(2026, 'fete-peres').fin).toBe('2026-06-21')
    expect(tempsFort(le('2027-01-04'), { pays: 'fr' })).toBeNull()
    expect(tempsFort(le('2027-01-04'))?.cle).toBe('soldes-hiver')
    expect(tempsFort(le('2027-07-15'), { pays: 'fr' })?.cle).toBe('soldes-ete')
    expect(fr(2027, 'soldes-ete').debut).toBe('2027-06-23') // dernier mercredi le 30 : l'avant-dernier
  })
})
