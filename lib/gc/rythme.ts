/**
 * lib/gc/rythme.ts — guides sans pavés (demande du propriétaire, 07/12/2026). Transforme le corps MDX d'un guide du
 * gabarit C avant compilation :
 * - chaque H2 ouvre une bande numérotée (<Bande n="1">, fonds alternés : components/gc/GuideBlocs.tsx) ;
 * - une liste d'étapes de calcul (« Largeur = distance ÷ rapport. … ») devient un encadré <Formule> ;
 * - un produit du catalogue cité (lien vers sa fiche ou nom exact) reçoit sa carte (<CarteGuide>) sous le paragraphe ;
 * - un carrousel des modèles liés (<CarrouselGuide>) et un graphe des fiches (<GrapheGuide>) quand le guide compare
 *   une caractéristique chiffrée ; au moins un bloc toutes les 2 sections ;
 * - en dernier recours, le 3e paragraphe d'une suite devient un encadré <ARetenir>.
 * Règle contrôlée (controleRythme, test gc-rythme et scripts/rythme-check.mjs) : jamais 3 paragraphes de suite.
 * Code commun : aucun mot propre à une niche ici.
 */
import type { FichesSite } from '@/niches/types'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { fx } from '@/lib/i18n/langue'

export type TypeBloc = 'h2' | 'h3' | 'p' | 'liste' | 'tableau' | 'citation' | 'code' | 'jsx'
export type Bloc = { type: TypeBloc; texte: string }

/** Découpe un corps Markdown/MDX en blocs de premier niveau (lignes vides comme séparateurs, listes et tableaux d'un tenant). */
export function blocs(source: string): Bloc[] {
  const out: Bloc[] = []
  const lignes = source.replace(/\r\n/g, '\n').split('\n')
  let cur: string[] = []
  let type: TypeBloc | null = null
  const fermer = () => {
    if (type && cur.length) out.push({ type, texte: cur.join('\n') })
    cur = []
    type = null
  }
  const typeDe = (l: string): TypeBloc => {
    if (/^##\s/.test(l)) return 'h2'
    if (/^###+\s/.test(l)) return 'h3'
    if (/^\s*([-*+]|\d+[.)])\s/.test(l)) return 'liste'
    if (/^\s*\|/.test(l)) return 'tableau'
    if (/^>/.test(l)) return 'citation'
    if (/^<[A-Za-z/]/.test(l)) return 'jsx'
    return 'p'
  }
  let code = false
  for (const l of lignes) {
    if (code) {
      cur.push(l)
      if (/^```/.test(l)) {
        code = false
        fermer()
      }
      continue
    }
    if (/^```/.test(l)) {
      fermer()
      type = 'code'
      cur.push(l)
      code = true
      continue
    }
    if (!l.trim()) {
      fermer()
      continue
    }
    const t = typeDe(l)
    if (t === 'h2' || t === 'h3') {
      fermer()
      out.push({ type: t, texte: l })
      continue
    }
    // Une ligne de suite (liste indentée, paragraphe sur plusieurs lignes) reste dans le bloc ouvert.
    if (type && !(type === 'p' && t !== 'p')) {
      cur.push(l)
      continue
    }
    fermer()
    type = t
    cur.push(l)
  }
  fermer()
  return out
}

/** Les balises de blocs visuels du moteur, ouvrantes ou autofermantes : blocs communs, outils de la niche (<Simulateur />, <Echelle />…), images. */
const VISUELS = /^<([A-Z][A-Za-z]*|img|figure)\b/

/** Plus longue suite de paragraphes sans bloc visuel (titre, liste, tableau, encadré, carte, graphe…). */
export function controleRythme(source: string): { max: number; extrait: string } {
  let run = 0
  let max = 0
  let extrait = ''
  let debut = ''
  for (const b of blocs(source)) {
    // Balise fermante (</Bande>, </ARetenir>) : neutre, pour qu'un paragraphe à l'intérieur d'un encadré ne compte pas.
    if (b.type === 'jsx' && /^<\//.test(b.texte)) continue
    if (b.type === 'p') {
      if (!run) debut = b.texte.slice(0, 80)
      run++
      if (run > max) {
        max = run
        extrait = debut
      }
    } else run = 0
  }
  return { max, extrait }
}

/** Paragraphes enfermés dans un encadré : remplacés par un bloc neutre pour le contrôle. */
export function pourControle(mdx: string): string {
  return mdx.replace(/<ARetenir>[\s\S]*?<\/ARetenir>/g, '<ARetenir />').replace(/<Etape\b[\s\S]*?<\/Etape>/g, '<Etape />')
}

// ---------- Formules ----------

const attr = (s: string) => s.replace(/["{}<>]/g, '').trim()
const UNITE_FIN = /(\d[\d   ]*(?:,\d+)?(?:\s?[\p{L}%€²³]+)?)\s*$/u

/** Étape de calcul d'un élément de liste « Nom = expression. Exemple … » ; null si ce n'est pas une formule. */
export function etape(item: string): { formule: string; detail: string; resultat: string } | null {
  const t = item.replace(/^\s*([-*+]|\d+[.)])\s+/, '').trim()
  const m = t.match(/^([^=.:]{2,60}?=\s*[^.]{1,80}?)\.(?:\s+(.*))?$/)
  if (!m) return null
  const formule = m[1].trim()
  if (!/[×÷*/+−-]|\d/.test(formule.split('=')[1] ?? '')) return null
  const detail = (m[2] ?? '').trim()
  const fin = detail.replace(/\([^)]*\)\s*\.?\s*$/, '').replace(/[.\s]+$/, '')
  const r = fin.match(UNITE_FIN)
  return { formule, detail, resultat: r ? r[1].trim() : '' }
}

/** Liste dont au moins 2 éléments sont des étapes de calcul → encadré <Formule>. */
export function formuleDeListe(liste: string): string | null {
  const items = liste.split('\n').filter((l) => /^\s*([-*+]|\d+[.)])\s/.test(l))
  if (items.length < 2) return null
  const etapes = items.map(etape)
  if (etapes.filter(Boolean).length < 2 || etapes.some((e) => !e)) return null
  return [
    '<Formule>',
    '',
    ...etapes.map((e) => `<Etape formule="${attr(e!.formule)}" resultat="${attr(e!.resultat)}">${e!.detail}</Etape>`),
    '',
    '</Formule>',
  ].join('\n')
}

// ---------- Produits cités ----------

const echappe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Premier mot porteur du libellé d'une caractéristique (« Garantie » pour « Garantie (ans) »), cherché sans casse. */
export const sujet = (label: string): RegExp => new RegExp(`(^|[^\\p{L}])${echappe((label.match(/\p{L}{4,}/u)?.[0] ?? label).toLowerCase())}`, 'giu')

/** Produits du catalogue cités dans un bloc : lien vers la fiche ou nom complet (marque + modèle). */
export function produitsCites(texte: string, tous: ProduitA[]): ProduitA[] {
  const lien = tous.filter((x) => texte.includes(`](${x.href})`))
  const nom = tous.filter((x) => !lien.includes(x) && new RegExp(`(^|[^\\p{L}\\d])${echappe(x.nom)}(?![\\p{L}\\d])`, 'u').test(texte))
  // « Marque X » cité dans « Marque X Max » : seul le nom le plus long compte.
  const tout = [...lien, ...nom]
  return tout.filter((x) => !tout.some((y) => y !== x && y.nom.startsWith(`${x.nom} `)))
}

// ---------- Graphe ----------

/** Valeur chiffrée d'une caractéristique, ou null. */
export const valeurNum = (x: ProduitA, champ: string) => {
  const v = x.p.caracteristiques[champ]
  return typeof v === 'number' && Number.isFinite(v) ? v : null
}

/**
 * Caractéristique du graphe : celle du frontmatter (`graphe`), sinon la caractéristique chiffrée dont l'unité revient
 * le plus souvent dans le texte (3 fois au moins), avec 3 produits du guide au moins qui la publient. Jamais le prix.
 */
export function champGraphe(f: FichesSite, source: string, xs: ProduitA[], impose?: string): string | null {
  if (impose === 'non') return null
  const ok = (id: string) => xs.filter((x) => valeurNum(x, id) !== null).length >= 3
  if (impose) return f.caracteristiques.some((c) => c.id === impose) && ok(impose) ? impose : null
  let best: { id: string; n: number } | null = null
  for (const c of f.caracteristiques) {
    if (!c.unite || c.id.startsWith('prix') || !ok(c.id)) continue
    // L'unité seule ne suffit pas (« ans », « cm » reviennent partout) : le guide doit parler de la caractéristique
    // (12/12/2026 : un graphe « garantie (ans) » posé dans « Comment enlever une tache ? »).
    if (!(source.match(sujet(c.label)) ?? []).length) continue
    const n = (source.match(new RegExp(`(^|[^\\p{L}])${echappe(c.unite)}(?![\\p{L}])`, 'giu')) ?? []).length
    if (n >= 3 && (!best || n > best.n)) best = { id: c.id, n }
  }
  return best?.id ?? null
}

// ---------- Transformation ----------

/** `reco` : id du modèle conseillé, posé en encart à la fin du premier tiers des sections (CRO, 08/12/2026). */
export type OptionsRythme = { produits?: string[]; graphe?: string; reco?: string }

/** Libellé de l'encart du modèle conseillé (jamais « testé » : la note vient du barème des fiches officielles). */
export const LIBELLE_RECO = fx('Le modèle conseillé pour ce guide', 'Het aanbevolen model voor deze gids')

/** Produits liés au guide : ceux du frontmatter, complétés par les mieux notés de la même catégorie (6 au plus). */
export function produitsLies(f: FichesSite, ids: string[] = [], n = 6): ProduitA[] {
  const tous = produitsA(f)
  const cites = ids.map((id) => tous.find((x) => x.p.id === id)).filter((x): x is ProduitA => Boolean(x))
  const cat = cites[0]?.p.categorie ?? tous[0]?.p.categorie
  const autres = tous.filter((x) => x.note.note !== null && x.p.categorie === cat && !cites.includes(x))
  return [...cites, ...autres].slice(0, n)
}

type Section = { tete: Bloc[]; corps: Bloc[]; ajouts: Set<number> }

const estVisuel = (b: Bloc) => b.type === 'jsx' && VISUELS.test(b.texte)

/** Corps MDX à rythme : bandes, formules, cartes, carrousel, graphe et encadrés (voir l'en-tête du fichier). */
/** Un bloc ajouté ne coupe jamais une phrase qui annonce sa liste (« Ensuite : » puis les étapes) : il passe après la liste. */
export function suite(l: Bloc[]): Bloc[] {
  const out = [...l]
  for (let i = 1; i < out.length - 1; i++) {
    if (out[i].type === 'jsx' && /:\s*$/.test(out[i - 1].texte) && (out[i + 1].type === 'liste' || out[i + 1].type === 'tableau')) {
      ;[out[i], out[i + 1]] = [out[i + 1], out[i]]
    }
  }
  return out
}

/** Typographie française : espace insécable avant ; : ? ! dans les paragraphes et les listes (le « ; » ne part plus seul à la ligne). */
export function typo(l: Bloc[]): Bloc[] {
  return l.map((b) => (b.type === 'p' || b.type === 'liste' ? { ...b, texte: b.texte.replace(/ ([;:?!])(?=\s|$)/g, '\u00a0$1') } : b))
}

export function rythmer(source: string, f: FichesSite | null, opts: OptionsRythme = {}): string {
  const bs = blocs(source)
  const intro: Bloc[] = []
  const sections: Section[] = []
  for (const b of bs) {
    if (b.type === 'h2') sections.push({ tete: [b], corps: [], ajouts: new Set() })
    else if (sections.length) sections[sections.length - 1].corps.push(b)
    else intro.push(b)
  }
  const tous = f ? produitsA(f) : []
  const lies = f ? produitsLies(f, opts.produits) : []
  const montres = new Set<string>()
  const jsx = (texte: string): Bloc => ({ type: 'jsx', texte })
  const reco = opts.reco && tous.some((x) => x.p.id === opts.reco) ? opts.reco : null
  if (reco) montres.add(reco)

  // 1. Formules et cartes des produits cités (2 cartes au plus par section, chaque produit une fois).
  for (const s of sections) {
    const corps: Bloc[] = []
    let cartes = 0
    for (const b of s.corps) {
      const formule = b.type === 'liste' ? formuleDeListe(b.texte) : null
      corps.push(formule ? jsx(formule) : b)
      if (b.type !== 'p' || cartes >= 2) continue
      const x = produitsCites(b.texte, tous).find((y) => !montres.has(y.p.id))
      if (x) {
        montres.add(x.p.id)
        cartes++
        corps.push(jsx(`<CarteGuide id="${x.p.id}" />`))
      }
    }
    s.corps = corps
  }

  // 2. Graphe : dans la section qui cite le plus l'unité, après son premier bloc. Jamais si le guide pose déjà
  // son propre <GrapheGuide> (10/12/2026 : /guides/epaisseur-matelas sortait avec deux graphes, l'automatique
  // mêlant un matelas bébé aux matelas adulte choisis par le rédacteur).
  const champ = f && !/<GrapheGuide\b/.test(source) ? champGraphe(f, source, lies, opts.graphe) : null
  if (f && champ && sections.length) {
    const unite = f.caracteristiques.find((c) => c.id === champ)?.unite ?? ''
    const label = f.caracteristiques.find((c) => c.id === champ)?.label ?? ''
    const txt = (s: Section) => [...s.tete, ...s.corps].map((b) => b.texte).join(' ')
    const compte = (s: Section) => (txt(s).match(sujet(label)) ?? []).length * 10 + (txt(s).match(new RegExp(echappe(unite), 'gi')) ?? []).length
    const s = sections.reduce((a, b) => (compte(b) > compte(a) ? b : a), sections[0])
    const ids = lies.filter((x) => valeurNum(x, champ) !== null).map((x) => x.p.id)
    if ((txt(s).match(sujet(label)) ?? []).length) s.corps.splice(Math.min(1, s.corps.length), 0, jsx(`<GrapheGuide champ="${champ}" ids="${ids.join(',')}" />`))
  }

  // 3. Au moins un bloc toutes les 2 sections : carrousel d'abord (une fois, s'il reste 3 modèles), puis cartes.
  let carrousel = false
  for (let i = 0; i < sections.length; i++) {
    const a = sections[i - 1]
    const s = sections[i]
    const vide = (x?: Section) => !x || !x.corps.some(estVisuel)
    if (!(vide(s) && (i === 0 ? sections.length === 1 : vide(a)))) continue
    const reste = lies.filter((x) => !montres.has(x.p.id))
    const pos = Math.min(2, s.corps.length)
    if (!carrousel && lies.length >= 3) {
      carrousel = true
      s.corps.splice(pos, 0, jsx(`<CarrouselGuide ids="${lies.map((x) => x.p.id).join(',')}" />`))
    } else if (reste[0]) {
      montres.add(reste[0].p.id)
      s.corps.splice(pos, 0, jsx(`<CarteGuide id="${reste[0].p.id}" />`))
    }
  }
  // Pas de carrousel encore : après la section du milieu (modèles liés au sujet du guide).
  if (!carrousel && lies.length >= 3 && sections.length >= 2) {
    sections[Math.floor((sections.length - 1) / 2)].corps.push(jsx(`<CarrouselGuide ids="${lies.map((x) => x.p.id).join(',')}" />`))
  }

  // Encart du modèle conseillé : après le premier bloc qui fait passer le tiers du texte (jamais avant le 1er intertitre).
  if (reco) {
    const bloc = jsx(`<CarteGuide id="${reco}" reco="${LIBELLE_RECO}" />`)
    const long = (l: Bloc[]) => l.reduce((n, b) => n + b.texte.length, 0)
    const total = long(intro) + sections.reduce((n, x) => n + long(x.tete) + long(x.corps), 0)
    let cumul = long(intro)
    let pose = false
    for (const x of sections) {
      cumul += long(x.tete)
      for (let j = 0; j < x.corps.length && !pose; j++) {
        cumul += x.corps[j].texte.length
        if (cumul >= total / 3) {
          x.corps.splice(j + 1, 0, bloc)
          pose = true
        }
      }
      if (pose) break
    }
    if (!pose) (sections[0]?.corps ?? intro).push(bloc)
  }

  // 4. Suites de 3 paragraphes restantes : le 3e devient « À retenir ».
  const casser = (liste: Bloc[]) => {
    const out = [...liste]
    for (let i = 0; i < out.length; i++) {
      if (!(out[i].type === 'p' && out[i - 1]?.type === 'p' && out[i - 2]?.type === 'p')) continue
      // Le plus court des 2e et 3e paragraphes de la suite devient l'encadré.
      const j = out[i - 1].texte.length < out[i].texte.length ? i - 1 : i
      out[j] = jsx(`<ARetenir>\n\n${out[j].texte}\n\n</ARetenir>`)
    }
    return out
  }

  const texte = (l: Bloc[]) => typo(suite(l)).map((b) => b.texte).join('\n\n')
  const parties = [texte(casser(intro))]
  sections.forEach((s, i) => {
    parties.push(`<Bande n="${i + 1}">\n\n${texte([...s.tete, ...casser(s.corps)])}\n\n</Bande>`)
  })
  return parties.filter(Boolean).join('\n\n') + '\n'
}
