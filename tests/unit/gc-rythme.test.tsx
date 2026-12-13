import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { blocs, controleRythme, etape, formuleDeListe, pourControle, produitsCites, rythmer } from '@/lib/gc/rythme'
import { produitsA } from '@/lib/ga/donnees'
import { dossierGuides, dossierPages, guideDe, guidesDe, produitPousse, sectionsEnMdx } from '@/lib/gc/guides'
import { SITES } from '@/niches'
import { renderToStaticMarkup } from 'react-dom/server'
import { CLASSES_LISTES, classeListe } from '@/components/gc/Listes'
import { corpsGuide } from '@/components/gc/guide-mdx'

// Guides sans pavés (propriétaire, 07/12/2026) : aucun guide ne publie 3 paragraphes de suite sans bloc visuel.
const sitesC = Object.entries(SITES).filter(([, s]) => s.gabaritC && s.fiches)
const RACINE = process.cwd()

describe('rythme des guides : briques', () => {
  it('découpe les blocs : paragraphes, listes, tableaux, titres', () => {
    const b = blocs('Intro\nsuite\n\n## Titre\n\n- a\n- b\n\n| x |\n|---|\n\nFin.')
    expect(b.map((x) => x.type)).toEqual(['p', 'h2', 'liste', 'tableau', 'p'])
  })
  it('compte la plus longue suite de paragraphes', () => {
    expect(controleRythme('A.\n\nB.\n\nC.').max).toBe(3)
    expect(controleRythme('A.\n\nB.\n\n- x\n\nC.').max).toBe(2)
    expect(controleRythme(pourControle('A.\n\nB.\n\n<ARetenir>\n\nC.\n\n</ARetenir>')).max).toBe(2)
  })
  it('formule : étapes, résultat en gros, rien si ce n’est pas un calcul', () => {
    expect(etape('- Largeur = distance ÷ rapport. À 3 m : 3 ÷ 1,2 = 2,50 m.')).toEqual({ formule: 'Largeur = distance ÷ rapport', detail: 'À 3 m : 3 ÷ 1,2 = 2,50 m.', resultat: '2,50 m' })
    expect(etape('- Diagonale = largeur × 1,147. Ici, 2,87 m, soit 113 pouces (1 pouce = 2,54 cm).')?.resultat).toBe('113 pouces')
    expect(etape('- Une phrase sans calcul.')).toBeNull()
    expect(formuleDeListe('- A = b ÷ c. Ici, 2 m.\n- D = e × 2. Ici, 4 m.')).toMatch(/^<Formule>[\s\S]*<Etape formule="A = b ÷ c" resultat="2 m">/)
    expect(formuleDeListe('- A = b ÷ c. Ici, 2 m.\n- Pas un calcul.')).toBeNull()
  })
})

describe.each(sitesC)('rythme des guides : %s', (site, s) => {
  const f = s.fiches!
  const dossier = dossierGuides(site)
  const tous = produitsA(f)
  it('un nom court contenu dans un nom plus long ne donne pas deux produits', () => {
    const long = tous.find((x) => tous.some((y) => y !== x && x.nom.startsWith(`${y.nom} `)))
    if (long) expect(produitsCites(`Le ${long.nom} brille.`, tous).map((x) => x.p.id)).toEqual([long.p.id])
  })
  it.each(guidesDe(dossier).map((g) => [g.slug]))('%s : jamais 3 paragraphes de suite, un bloc toutes les 2 sections, aucune balise inconnue', (slug) => {
    const { meta, content } = guideDe(dossier, slug)!
    const out = rythmer(content, f, { produits: meta.produits, graphe: meta.graphe })
    const c = controleRythme(pourControle(out))
    expect(c.max, `suite de ${c.max} paragraphes : « ${c.extrait} »`).toBeLessThan(3)
    const bandes = out.split('<Bande ').slice(1)
    for (let i = 0; i + 1 < bandes.length; i += 2) expect(/<(?!Bande\b|Etape\b)[A-Z][A-Za-z]*\b/.test(bandes[i] + bandes[i + 1]), `sections ${i + 1}-${i + 2}`).toBe(true)
    for (const id of [...out.matchAll(/<CarteGuide id="([^"]+)"/g)].map((m) => m[1])) expect(tous.some((x) => x.p.id === id), id).toBe(true)
    expect(new Set([...out.matchAll(/<CarteGuide id="([^"]+)"/g)].map((m) => m[1])).size).toBe((out.match(/<CarteGuide /g) ?? []).length)
    // 10/12/2026 : un guide qui pose son propre graphe n'en reçoit pas un second, automatique.
    expect((out.match(/<GrapheGuide /g) ?? []).length, 'deux graphes').toBeLessThan(2)
  })
})

// Pages « Bien choisir » et autres piliers (propriétaire, 09/12/2026) : /choisir-matelas est sortie en monobloc parce que le
// contrôle ne lisait que /guides. Le pilier passe par le gabarit des guides (bandes, conseillé, 3 modèles, barre d'achat).
describe.each(sitesC)('pages piliers : %s', (site, s) => {
  const f = s.fiches!
  const c = s.gabaritC!
  const lu = guideDe(dossierPages(site), c.guide.slug)
  const content = lu?.content ?? sectionsEnMdx(c.guide.sections)
  it('« Bien choisir » est servie par le gabarit des guides, jamais par des sections de texte nues', () => {
    const routes = fs.readFileSync(path.join(RACINE, 'components/gc/routes.tsx'), 'utf8')
    expect(routes).toMatch(/slug === c\.guide\.slug\) return pilierC\(/)
  })
  it('« Bien choisir » : jamais 3 paragraphes de suite, un bloc toutes les 2 sections, modèle conseillé posé', () => {
    const out = rythmer(content, f, { produits: lu?.meta.produits, graphe: lu?.meta.graphe, reco: produitPousse(f, lu?.meta.produits)?.x.p.id })
    const ctl = controleRythme(pourControle(out))
    expect(ctl.max, `suite de ${ctl.max} paragraphes : « ${ctl.extrait} »`).toBeLessThan(3)
    const bandes = out.split('<Bande ').slice(1)
    expect(bandes.length).toBeGreaterThanOrEqual(2)
    for (let i = 0; i + 1 < bandes.length; i += 2) expect(/<(?!Bande\b|Etape\b)[A-Z][A-Za-z]*\b/.test(bandes[i] + bandes[i + 1]), `sections ${i + 1}-${i + 2}`).toBe(true)
    expect(out).toMatch(/<CarteGuide id="[^"]+" reco=/)
  })
  it.each(guidesDe(dossierPages(site)).map((g) => [g.slug]))('page pilier %s : FAQ et « En bref » présents', (slug) => {
    const g = guideDe(dossierPages(site), slug)!.meta
    expect((g.faq ?? []).length).toBeGreaterThanOrEqual(3)
    expect((g.aiSummary ?? []).length).toBeGreaterThanOrEqual(3)
  })
})

describe('code commun', () => {
  it('les sections de texte des pages sont toujours en bandes numérotées', () => {
    const liste = fs.readFileSync(path.join(RACINE, 'components/gc/pages/Liste.tsx'), 'utf8')
    const sect = liste.slice(liste.indexOf('export function Sections('), liste.indexOf('export function PageListe'))
    expect(sect).toMatch(/h-bande/)
    expect(sect).toMatch(/g-num/)
  })
  it('aucune couleur en dur dans les blocs des guides', () => {
    const css = fs.readFileSync(path.join(RACINE, 'styles/gabarit-c.css'), 'utf8')
    const bloc = css.slice(css.indexOf('Guides sans pavés'))
    expect(bloc).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i)
    expect(fs.readFileSync(path.join(RACINE, 'components/gc/GuideBlocs.tsx'), 'utf8')).not.toMatch(/#[0-9a-f]{6}\b|rgba?\(/i)
  })
})

// Listes stylées (propriétaire, 07/12/2026) : aucune liste du contenu sans la classe stylée (puces, nums, etapes).
describe('listes stylées', () => {
  it('liste à puces, numérotée, et grille au-delà de 4 éléments courts', () => {
    expect(classeListe(false, ['Une phrase assez longue pour rester en puces simples, sans grille.'])).toBe('puces')
    expect(classeListe(true, ['a'])).toBe('nums')
    expect(classeListe(false, ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth', 'Jack'])).toBe('puces grille')
    expect(classeListe(false, ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth'])).toBe('puces')
  })
  it('aucune balise <ul> ou <ol> sans classe dans les composants du gabarit C', () => {
    const dir = path.join(RACINE, 'components/gc')
    const fichiers = fs.readdirSync(dir, { recursive: true }).map(String).filter((x) => x.endsWith('.tsx'))
    for (const x of fichiers) expect(fs.readFileSync(path.join(dir, x), 'utf8'), x).not.toMatch(/<(ul|ol)>/)
  })
  it.each(sitesC.flatMap(([site, s]) => guidesDe(dossierGuides(site)).map((g) => [site, g.slug, s.fiches!] as const)))('%s %s : chaque liste du corps rendu porte une classe stylée', async (site, slug, f) => {
    const { meta, content } = guideDe(dossierGuides(site), slug)!
    const html = renderToStaticMarkup(<>{await corpsGuide(content, f, { produits: meta.produits, graphe: meta.graphe })}</>)
    const listes = [...html.matchAll(/<(ul|ol)(\s[^>]*)?>/g)]
    for (const m of listes) expect(m[0]).toMatch(new RegExp(`class="[^"]*\\b(${CLASSES_LISTES.join('|')})\\b`))
  })
})

describe('CRO des guides (08/12/2026) : modèle conseillé dans le premier tiers', () => {
  for (const [id, s] of sitesC) {
    it(`${id} : chaque guide pose l'encart conseillé une fois, avant la moitié du texte`, () => {
      const f = s.fiches!
      const pousse = produitsA(f).find((x) => x.note.note !== null)!
      for (const g of guidesDe(dossierGuides(id))) {
        const data = guideDe(dossierGuides(id), g.slug)!
        const out = rythmer(data.content, f, { produits: g.produits, graphe: g.graphe, reco: pousse.p.id })
        const tag = `<CarteGuide id="${pousse.p.id}" reco=`
        expect(out.split(tag).length - 1, g.slug).toBe(1)
        expect(out.indexOf(tag) / out.length, g.slug).toBeLessThan(0.5)
        // Le même modèle n'a pas aussi une carte simple.
        expect(out.includes(`<CarteGuide id="${pousse.p.id}" />`), g.slug).toBe(false)
      }
    })
  }
})

describe('placement et typographie des blocs ajoutés (12/12/2026)', () => {
  it('ne coupe jamais une phrase qui annonce sa liste', async () => {
    const { suite } = await import('@/lib/gc/rythme')
    const l = suite([{ type: 'p', texte: 'Ensuite :' }, { type: 'jsx', texte: '<GrapheGuide />' }, { type: 'liste', texte: '1. a\n2. b' }])
    expect(l.map((b) => b.type)).toEqual(['p', 'liste', 'jsx'])
  })
  it('met une espace insécable avant ; : ? !', async () => {
    const { typo } = await import('@/lib/gc/rythme')
    expect(typo([{ type: 'liste', texte: '1. tamponnez ;' }])[0].texte).toBe('1. tamponnez ;')
    expect(typo([{ type: 'jsx', texte: '<A b="x ;" />' }])[0].texte).toBe('<A b="x ;" />')
  })
  it('reconnaît le sujet d\'une caractéristique dans le texte', async () => {
    const { sujet } = await import('@/lib/gc/rythme')
    expect('La garantie court 10 ans'.match(sujet('Garantie (ans)'))?.length).toBe(1)
    expect('Lavez la housse tous les 3 ans'.match(sujet('Garantie (ans)'))).toBeNull()
  })
})
