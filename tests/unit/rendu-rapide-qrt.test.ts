// Pages QRT trop lentes au build (14/12/2026) : hrefRobot (adresse de la fiche d'un robot, appelée pour chaque robot de
// chaque page avis, marque, classement) relisait et décodait tous les articles MDX à chaque appel : 5 à 6 s par page avis,
// pages > 60 s pendant la construction, mises en ligne bloquées. La liste des articles est désormais lue une fois.
import { describe, expect, it } from 'vitest'
import { getAllStandaloneArticles, lecturesDossiers } from '@/lib/articles'
import { BASE, hrefRobot } from '@/lib/server/avis-base'

describe('rendu rapide des pages QRT', () => {
  it('l’adresse de chaque robot du catalogue, 5 fois, prend moins de 1,5 s et ne relit les articles qu’une fois', () => {
    hrefRobot(BASE[0].id)
    const avant = lecturesDossiers()
    const t0 = performance.now()
    let trouvees = 0
    for (let tour = 0; tour < 5; tour++) for (const r of BASE) if (hrefRobot(r.id)) trouvees++
    const ms = performance.now() - t0
    console.log(`hrefRobot × ${5 * BASE.length} : ${Math.round(ms)} ms`)
    expect(trouvees).toBeGreaterThan(0)
    expect(lecturesDossiers() - avant).toBe(0)
    expect(ms).toBeLessThan(1500)
  })

  it('la liste rendue est une copie : la trier ne change pas celle des autres pages', () => {
    const a = getAllStandaloneArticles()
    const premier = a[0].slug
    a.reverse()
    expect(getAllStandaloneArticles()[0].slug).toBe(premier)
  })
})
