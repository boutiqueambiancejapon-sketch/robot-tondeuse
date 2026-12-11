import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { baisseFlash, doitAlerter, estFlash, evenementDuJour, retenirOffre, seuilDe, type PrixJour } from '@/lib/alertes/regles'
import { emailAlertePrix, emailConfirmation, emailOffresFlash } from '@/lib/alertes/textes'
import { SCHEMA_ALERTES } from '@/lib/server/alertes/schema'
import { SITES } from '@/niches'

describe('seuil des alertes prix', () => {
  it('prix actuel, −10 %, prix choisi', () => {
    expect(seuilDe('actuel', 1299, null)).toBe(1299)
    expect(seuilDe('moins10', 1299, null)).toBe(1169)
    expect(seuilDe('choisi', 1299, 1000.6)).toBe(1000)
  })
  it('refuse un seuil impossible', () => {
    expect(seuilDe('choisi', 1299, 1500)).toBeNull()
    expect(seuilDe('choisi', 1299, NaN)).toBeNull()
    expect(seuilDe('choisi', 1299, -5)).toBeNull()
    expect(seuilDe('actuel', null)).toBeNull()
  })
  it('prévient seulement d’une baisse', () => {
    expect(doitAlerter({ choix: 'actuel', seuil: 1299 }, 1299)).toBe(false)
    expect(doitAlerter({ choix: 'actuel', seuil: 1299 }, 1298)).toBe(true)
    expect(doitAlerter({ choix: 'choisi', seuil: 1000 }, 1000)).toBe(true)
    expect(doitAlerter({ choix: 'moins10', seuil: 1169 }, null)).toBe(false)
  })
})

const jours = (n: number, prix: number, fin = '2026-12-06'): PrixJour[] =>
  Array.from({ length: n }, (_, i) => ({ jour: new Date(Date.parse(`${fin}T00:00:00Z`) - (i + 1) * 86_400_000).toISOString().slice(0, 10), prix }))

describe('offres flash', () => {
  it('15 % sous le plus haut des 30 jours', () => {
    const b = baisseFlash(jours(10, 1000), '2026-12-06', 850)
    expect(b?.reference).toBe(1000)
    expect(estFlash(b)).toBe(true)
    expect(estFlash(baisseFlash(jours(10, 1000), '2026-12-06', 851))).toBe(false)
  })
  it('rien sans 7 jours d’historique', () => {
    expect(baisseFlash(jours(6, 1000), '2026-12-06', 500)).toBeNull()
  })
  it('le jour même et les relevés de plus de 30 jours ne comptent pas', () => {
    const h = [...jours(8, 900), { jour: '2026-12-06', prix: 5000 }, { jour: '2026-10-01', prix: 5000 }]
    expect(baisseFlash(h, '2026-12-06', 800)?.reference).toBe(900)
  })
  it('10 % suffisent pendant un événement daté', () => {
    const ev = [{ id: 'bf', nom: 'le Black Friday', debut: '2026-11-27', fin: '2026-11-30', source: 'test' }]
    expect(evenementDuJour(ev, '2026-11-30')?.id).toBe('bf')
    expect(evenementDuJour(ev, '2026-12-01')).toBeNull()
    expect(retenirOffre({ baisse: 0.11 }, ev[0])).toBe(true)
    expect(retenirOffre({ baisse: 0.11 }, null)).toBe(false)
  })
})

describe('e-mails et réglages par site', () => {
  const e = SITES.videoprojecteur.email
  it('aucun texte d’une autre niche', () => {
    const tout = [
      emailConfirmation(e, 'test', 'https://x/c'),
      emailAlertePrix(e, { nom: 'BenQ W2720i', prix: 1290, marchand: 'Fnac', date: '2026-12-06', seuil: 1300, urlOffre: 'https://x/go/a', urlFiche: 'https://x/f', urlStop: 'https://x/s' }),
      emailOffresFlash(e, {
        rubrique: 'tout',
        evenement: null,
        offres: [{ nom: 'A', prix: 850, reference: 1000, marchand: 'Amazon', date: '2026-12-06', url: 'https://x/go/b' }],
        urlStop: 'https://x/s',
      }),
    ]
    for (const m of tout) {
      expect(m.html + m.texte + m.sujet).not.toMatch(/jardin|tondeuse|testé|notre test/i)
      // Couleurs : seulement celles du thème du site (habillage) et le blanc.
      const permises = new Set([...Object.values(e.habillage ?? {}), '#FFFFFF'].map((x) => String(x).toUpperCase()))
      for (const c of m.html.match(/#[0-9a-f]{6}\b/gi) ?? []) expect(permises.has(c.toUpperCase())).toBe(true)
    }
    expect(tout[1].texte).toContain('https://x/s')
  })
  it('prix à deux décimales, ancien prix barré daté, aucune adresse brute', () => {
    const m = emailAlertePrix(
      { ...e, url: 'https://x' },
      {
        nom: 'Lit A',
        prix: 742.9,
        marchand: 'Tediber',
        date: '2026-12-11',
        seuil: 750.5,
        urlOffre: 'https://x/go/a',
        urlFiche: 'https://x/f',
        urlStop: 'https://x/s',
        avant: { prix: 829, date: '2026-12-01' },
      },
    )
    expect(m.html).toContain('742,90')
    expect(m.html).toContain('750,50')
    expect(m.html).not.toMatch(/742,9[^0]/)
    expect(m.html).toContain('<s>829')
    expect(m.html).toContain('01/12/2026')
    expect(m.html).toContain('Voir l’offre chez Tediber')
    // Les liens sont des boutons ou des mots : aucune adresse affichée en clair dans le HTML.
    expect(m.html.replace(/<[^>]+>/g, '')).not.toMatch(/https?:\/\//)
    expect(m.texte).toContain('https://x/s')
  })
  it('mention « lien partenaire » seulement pour un marchand partenaire actif', async () => {
    const { marchandPartenaire } = await import('@/lib/server/alertes/produits')
    const lit = SITES.literie.partenaires
    expect(marchandPartenaire('Tediber', lit)).toBe(false)
    expect(marchandPartenaire('lematelas.fr', lit)).toBe(false)
    expect(marchandPartenaire('Mon Lit Cabane', lit)).toBe(true)
    for (const m of ['Amazon', 'Fnac', 'Cdiscount']) expect(marchandPartenaire(m, SITES.videoprojecteur.partenaires)).toBe(true)
    expect(marchandPartenaire('Fnac', SITES['robot-tondeuse'].partenaires)).toBe(true)
    expect(marchandPartenaire('Darty', SITES.videoprojecteur.partenaires)).toBe(false)
    const base = { nom: 'Lit A', prix: 742.9, marchand: 'Tediber', date: '2026-12-11', seuil: 750, urlOffre: 'https://x/go/a', urlFiche: 'https://x/f', urlStop: 'https://x/s' }
    expect(emailAlertePrix(e, base).html + emailAlertePrix(e, base).texte).not.toMatch(/partenaire|commission/i)
    expect(emailAlertePrix(e, { ...base, marchand: 'Amazon', partenaire: true }).html).toMatch(/Lien partenaire chez Amazon/)
  })
  it('chaque site a ses réglages ; pas d’envoi sans adresse et liste', () => {
    for (const s of Object.values(SITES)) {
      expect(s.email.expediteur).toBe(s.site.siteName)
      if (s.email.adresse) expect(s.email.adresse.endsWith(`@${s.site.domain}`)).toBe(true)
    }
    expect(SITES['robot-tondeuse'].email.listeBrevo).toBe(6)
  })
  it('le schéma embarqué est db/alertes.sql', () => {
    expect(SCHEMA_ALERTES).toBe(readFileSync('db/alertes.sql', 'utf8'))
  })
})

describe('comparatif par e-mail', () => {
  it('garde les modèles notés avec un prix, de la rubrique, par note puis prix', async () => {
    const { choisirComparatif } = await import('@/lib/alertes/regles')
    const p = (id: string, note: number | null, prix: number | null, categorie = 'a') => ({ id, note, categorie, meilleur: prix === null ? null : { prix } })
    const liste = [p('x', 8, 900), p('y', 9, 1200), p('z', 8, 700), p('sans-note', null, 100), p('sans-prix', 9.5, null), p('autre', 9.9, 500, 'b')]
    expect(choisirComparatif(liste, 'a').map((x) => x.id)).toEqual(['y', 'z', 'x'])
    expect(choisirComparatif(liste, 'tout', 2).map((x) => x.id)).toEqual(['autre', 'y'])
  })
  it('e-mail sans abonnement ni « testé »', async () => {
    const { emailComparatif } = await import('@/lib/alertes/textes')
    const m = emailComparatif(SITES.videoprojecteur.email, {
      rubrique: 'les robots notés',
      modeles: [{ nom: 'Robot A', note: 8.4, prix: 1299, marchand: 'Amazon', date: '2026-12-06', urlOffre: 'https://x/go/a', urlFiche: 'https://x/a' }],
      urlClassement: 'https://x/',
    })
    expect(m.texte).toContain('8,4/10')
    expect(m.texte).toContain('06/12/2026')
    expect(m.texte).toMatch(/ne part qu’une fois/)
    expect(m.html + m.texte).not.toMatch(/testé|notre test/i)
  })
})
