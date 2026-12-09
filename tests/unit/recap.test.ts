import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { cibleContient, cibleSelection, choisirComparatif, idsSelection } from '@/lib/alertes/regles'
import { lignesRecap, nettoyer, sectionsRecap } from '@/lib/recap/fiche'
import { couper, pdfRecap, versWinAnsi } from '@/lib/recap/pdf'
import { lireArticle } from '@/lib/articles'

describe('fiche récap PDF des guides (08/12/2026)', () => {
  it('encode les accents, l’euro et les guillemets en WinAnsi, échappe les parenthèses', () => {
    expect(versWinAnsi('é')).toBe('\\351')
    expect(versWinAnsi('5 €')).toBe('5 \\200')
    expect(versWinAnsi('« (a) »')).toBe('\\253 \\(a\\) \\273')
    expect(versWinAnsi('l’œil')).toBe('l\\222\\234il')
    expect(versWinAnsi('100 pouces')).toBe('100 pouces')
  })

  it('coupe les lignes trop longues sans perdre de mot', () => {
    const t = 'mot '.repeat(80).trim()
    const l = couper(t, 11, 480)
    expect(l.length).toBeGreaterThan(1)
    expect(l.join(' ')).toBe(t)
  })

  it('produit un PDF valide (en-tête, table xref, fin) et passe sur plusieurs pages si besoin', () => {
    const court = pdfRecap([{ texte: 'Titre', style: 'titre' }], 'pied').toString('latin1')
    expect(court.startsWith('%PDF-1.4')).toBe(true)
    expect(court.trimEnd().endsWith('%%EOF')).toBe(true)
    expect(court).toContain('/Count 1')
    const long = pdfRecap(Array.from({ length: 120 }, (_, i) => ({ texte: `Ligne ${i}`, style: 'case' as const })), 'pied').toString('latin1')
    expect(Number(long.match(/\/Count (\d+)/)?.[1])).toBeGreaterThan(1)
    // Chaque entrée de la table xref pointe sur le début d'un objet.
    const xref = Number(long.match(/startxref\n(\d+)/)?.[1])
    expect(long.slice(xref, xref + 4)).toBe('xref')
    const offs = [...long.slice(xref).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]))
    offs.forEach((o, i) => expect(long.slice(o, o + `${i + 1} 0 obj`.length)).toBe(`${i + 1} 0 obj`))
  })

  it('tire la fiche du guide : intertitres, points des listes, sinon 1re phrase ; rien d’inventé', () => {
    const corps = '<CalculImage liens="/a|b" />\n\n## Mesurer le mur\n\nPrenez un mètre ruban de 5 m. Puis notez.\n\n## Fixer\n\n- **Vis** de 6 mm\n- [Support](/supports) solide\n'
    expect(sectionsRecap(corps)).toEqual([
      { titre: 'Mesurer le mur', points: ['Prenez un mètre ruban de 5 m.'] },
      { titre: 'Fixer', points: ['Vis de 6 mm', 'Support solide'] },
    ])
    expect(nettoyer('**gras** et [lien](/x)')).toBe('gras et lien')
  })

  it('les 7 guides du vidéoprojecteur donnent une fiche avec essentiel, étapes et questions', () => {
    for (const slug of ['distance-taille-image-videoprojecteur', 'fixer-videoprojecteur-plafond', 'latence-videoprojecteur-jeux', 'lumens-ansi-iso-videoprojecteur', 'mur-ou-ecran-videoprojecteur', 'videoprojecteur-dlp-ou-lcd', 'videoprojecteur-plein-jour']) {
      const g = lireArticle('niches/videoprojecteur/articles', slug)
      expect(g, slug).not.toBeNull()
      const l = lignesRecap({ titre: g!.meta.title, url: `https://x/guides/${slug}`, maj: String(g!.meta.publishedAt), resume: g!.meta.aiSummary ?? [], faq: g!.meta.faq ?? [], corps: g!.content }, 'Site')
      expect(l.filter((x) => x.style === 'h2').map((x) => x.texte)).toEqual(['L’essentiel', 'À vérifier, point par point', 'Questions fréquentes'])
      expect(l.some((x) => /<|\*\*|\]\(/.test(x.texte)), slug).toBe(false)
      expect(pdfRecap(l, 'pied').length).toBeGreaterThan(1000)
    }
  })
})

describe('cible « sélection » des alertes (3 modèles d’un guide ou du calculateur)', () => {
  it('lit au plus 3 ids, refuse les autres cibles', () => {
    expect(cibleSelection(['a', 'b', 'c', 'd'])).toBe('selection:a,b,c')
    expect(idsSelection('selection:a,b,c')).toEqual(['a', 'b', 'c'])
    expect(idsSelection('selection:a,b,c,d')).toEqual([])
    expect(idsSelection('tout')).toEqual([])
  })
  it('les offres et le comparatif ne gardent que les modèles choisis', () => {
    expect(cibleContient('selection:a,b', { id: 'b', categorie: 'x' })).toBe(true)
    expect(cibleContient('selection:a,b', { id: 'c', categorie: 'x' })).toBe(false)
    const ps = ['a', 'b', 'c'].map((id, i) => ({ id, note: 8 - i, categorie: 'x', meilleur: { prix: 100 } }))
    expect(choisirComparatif(ps, 'selection:c,a').map((p) => p.id)).toEqual(['a', 'c'])
  })
})

describe('guide : pas de faux bonus ni de mot interdit dans les textes ajoutés', () => {
  it('aucun « testé », compte à rebours ou stock dans les blocs CRO', () => {
    for (const f of ['components/alertes/Alertes.tsx', 'components/gc/GuideBlocs.tsx', 'components/gc/CalculImage.tsx', 'lib/recap/fiche.ts', 'lib/alertes/textes.ts']) {
      const s = readFileSync(f, 'utf8')
      expect(s, f).not.toMatch(/testé|notre test|plus que \d|dernières? (heures|pièces)|offre limitée|bonus offert/i)
    }
  })
})

describe('carte réponse des guides du gabarit C (règle du 08/12/2026)', async () => {
  const { carteReponseDe, altCarteReponse, cheminCarteReponse, paletteSite } = await import('@/lib/gc/carte-reponse')
  it('refuse une carte incomplète ou une réponse trop longue', () => {
    expect(carteReponseDe({ question: 'Q ?', reponse: '2 m' })).toBeNull()
    expect(carteReponseDe({ question: 'Q ?', reponse: 'x'.repeat(61), detail: 'd' })).toBeNull()
    expect(carteReponseDe({ question: 'Q ?', reponse: 'Un matelas', detail: 'd', source: 'x'.repeat(41) })).toBeNull()
  })
  it('le guide distance a sa carte, et sa réponse figure dans le texte du guide', () => {
    const g = lireArticle('niches/videoprojecteur/articles', 'distance-taille-image-videoprojecteur')!
    const c = carteReponseDe(g.meta.carteReponse)!
    expect(c).not.toBeNull()
    const esp = (t: string) => t.replace(/[\u00a0\u202f]/g, ' ')
    expect(esp(g.content + JSON.stringify(g.meta.aiSummary))).toContain(esp(c.reponse))
    expect(altCarteReponse(c)).toContain(c.question)
    expect(cheminCarteReponse('distance-taille-image-videoprojecteur')).toBe('/img/reponse/distance-taille-image-videoprojecteur.png')
  })
  it('coupe la réponse entre deux groupes insécables, jamais « 10 » seul (propriétaire, 09/12)', async () => {
    const { groupesPhrase, phraseEnGros, FORMATS_CARTE } = await import('@/lib/gc/carte-reponse')
    const nb = (l: string[]) => l.map((t) => t.replace(/\u00a0/g, '~'))
    expect(nb(groupesPhrase('5 à 7 sur 10'))).toEqual(['5~à~7~sur~10'])
    expect(nb(groupesPhrase('2,66 m'))).toEqual(['2,66~m'])
    expect(nb(groupesPhrase('Pas avant 6 ans, dès 60 cm du sol'))).toEqual(['Pas', 'avant', '6~ans,', 'dès~60~cm~du~sol'])
    for (const fm of ['large', 'carre'] as const) {
      const F = FORMATS_CARTE[fm]
      const larg = fm === 'carre' ? F.width - 2 * F.pad : F.width - 2 * F.pad - F.mascotte
      for (const r of ['5 à 7 sur 10', '2,66 m', 'Un matelas ferme, à la taille exacte du lit', 'Trop mou si la main ne passe pas sous les reins']) {
        const m = phraseEnGros(r, larg, F.reponseMax, F.reponseMin, 3)
        expect(m.lignes.length).toBeLessThanOrEqual(3)
        expect(m.taille).toBeLessThanOrEqual(F.reponseMax)
        expect(m.taille).toBeGreaterThanOrEqual(F.reponseMin)
        for (const l of m.lignes) expect(l.replace(/\u00a0/g, ' ')).not.toMatch(/^\d+$/)
      }
    }
  })
  it('lit les couleurs du thème du site', () => {
    expect(paletteSite('videoprojecteur')('nuit')).toMatch(/^#[0-9A-Fa-f]{6}$/)
  })
})
