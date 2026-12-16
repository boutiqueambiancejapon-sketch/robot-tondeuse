/**
 * components/gc/routes.tsx — branchement du gabarit C (Soirée canapé) sur les routes communes (accueil, /[article],
 * /[article]/[produit], plan du site). Actif seulement si le site lu a un `gabaritC` (niches/<site>/index.ts) :
 * QRT et le site aspirateur n'en ont pas et ne passent jamais ici.
 */
import { altCarteReponse, carteReponseDe, cheminCarteReponse, FORMATS_CARTE, type CarteReponse } from '@/lib/gc/carte-reponse'
import { carteFacette } from '@/lib/gc/hub'
import { majC } from '@/lib/ga/format'
import type { Metadata } from 'next'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { produitA, produitsA } from '@/lib/ga/donnees'
import { profilC } from '@/lib/gc/profil'
import { tientRegleC, adresseMarqueC, budgetIndexable, budgetsMincesC, usageIndexable, usagesMincesC, budgetsServis, listeRecul, listeUsage, marquesMincesC, marquesServiesC, produitsMarqueC, reculsServis, slugsRacineC, usagesServis } from '@/lib/gc/donnees'
import { avecSite, titreFiche, titreHub } from '@/lib/gc/titres'
import { h1Facette, lequel, meilleur, quel, questionFacette, titreFacette } from '@/lib/gc/facettes'
import { presseC } from '@/lib/gc/avis'
import { jsonLdAccueilC, jsonLdFicheC, jsonScript } from '@/lib/gc/jsonld'
import { AccueilC } from './pages/Accueil'
import { FicheC } from './pages/Fiche'
import { AutresC } from './pages/Autres'
import { ClassementC, MarqueC, MarquesIndexC, ReculC, UsageC } from './pages/Pages'
import { GUIDES, dossierGuides, dossierPages, guideDe, guidesDe, sectionsEnMdx, type Guide } from '@/lib/gc/guides'
import type { PageUsageC, SiteC } from '@/lib/gc/types'
import type { ProduitCatalogue } from '@/niches/types'
import { GuideArticleC, GuidesIndexC, ThemeC } from './pages/Guide'
import { COMPARATIF, adresseDuel, duelsServis, slugDuel, texteDuel } from '@/lib/gc/duels'
import { themeDe, themesServis, type LienTheme } from '@/lib/gc/themes'
import { DuelC } from './pages/Duel'
import { PrixC } from './pages/Prix'
import { pagePrixC } from '@/lib/gc/prix'
import { couvertureDe } from '@/lib/gc/couvertures'
import { calendrierBF, dateLongue, pagesPromoC, type PagePromoC } from '@/lib/gc/promos'
import { CadeauC, PromoC } from './pages/Promos'
import { cartesPromosQrt } from '@/lib/promos-qrt'
import { ToutSurMarqueC } from './ToutSurMarqueC'
import { estNl } from '@/lib/i18n/langue'
import { FORMES, metaAuto, type FormesMeta, type MetaC, type VarsMeta } from '@/lib/gc/metas-auto'
import { euros } from '@/lib/gc/titres'
import { prixV2 } from '@/lib/gc/v2'
import { meilleurPrix } from '@/lib/gc/enseignes'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
/** Image de partage d'une page à carte réponse (format large) : une seule construction pour toutes les pages. */
const imageCarte = (slug: string, carte: CarteReponse) => ({ url: `${SITE_URL}${cheminCarteReponse(slug)}`, width: FORMATS_CARTE.large.width, height: FORMATS_CARTE.large.height, alt: altCarteReponse(carte) })
// `f` relu à chaque accès : sur un site à prix lus au rendu (tv-be, docs/usine/prix-au-rendu.md), les fiches suivent le
// dernier relevé sans reconstruction ; ailleurs c'est toujours le même objet.
export const gabaritC = siteActif.gabaritC && siteActif.fiches ? { c: siteActif.gabaritC, get f() { return siteActif.fiches! } } : null
/** Valeur calculée une fois par relevé (mémo rangé par objet `fiches`) : remplace les mémos « une fois par processus ». */
function parReleve<T>(calc: () => T): () => T {
  const m = new WeakMap<object, T>()
  return () => {
    const f = gabaritC?.f
    if (!f) return calc()
    if (!m.has(f)) m.set(f, calc())
    return m.get(f)!
  }
}

type Page = { meta: Metadata; page: React.ReactNode }
const meta = (titre: string, description: string, chemin: string, brut = false, produit?: ProduitCatalogue, auto?: () => MetaC | null): Metadata => {
  // Niche qui écrit ses propres titres et descriptions (profil.metas) : ils remplacent ceux calculés ici. Sinon, site à
  // `metasAuto` (P655, 14/12/2026) : titres 60-70 et descriptions 150-160 de lib/gc/metas-auto.ts.
  const n = gabaritC ? (profilC().metas?.({ chemin, f: gabaritC.f, produit }) ?? (gabaritC.c.metasAuto && auto ? auto() : null)) : null
  return {
    title: { absolute: n ? n.titre : brut ? titre : avecSite(titre, niche.siteName) },
    description: n ? n.description : description,
    alternates: { canonical: `${SITE_URL}${chemin}`, ...(siteActif.hreflang ? { languages: siteActif.hreflang(chemin) } : {}) },
  }
}

/** Chiffres d'une liste affichée, calculés au rendu (jamais écrits en dur, propriétaire 14/12/2026). */
function varsListe(items: ReturnType<typeof produitsA>): VarsMeta {
  const f = gabaritC!.f
  const prix = items.map((x) => prixV2(f, x.p)).filter((p): p is number => p !== null)
  const n = items.length
  return {
    n: n || null,
    top: n >= 3 ? Math.min(n, 10) : null,
    des: prix.length ? euros(Math.min(...prix)) : null,
    a: prix.length > 1 && Math.round(Math.min(...prix)) !== Math.round(Math.max(...prix)) ? euros(Math.max(...prix)) : null,
  }
}
const varsCommunes = (): VarsMeta => ({ site: niche.siteName, lequel: lequel(), Lequel: majC(lequel()), un: gabaritC?.c.produit[0], Un: majC(gabaritC?.c.produit[0] ?? ''), article: profilC().feminin ? 'une' : 'un', annee: (jourDuel() || new Date().toISOString()).slice(0, 4) })
/** Métas calculées d'une page : formes de la niche, puis celles du moteur (lib/gc/metas-auto.ts). */
const auto = (formes: { titres: string[]; descriptions: string[] }, niche_: FormesMeta | undefined, vars: VarsMeta, cle: string) => () => metaAuto({ niche: niche_, ...formes, vars: { ...varsCommunes(), ...vars }, cle })
/** Variables d'une page « Meilleur … » (facette, palier de budget, sous-hub). */
const varsFacette = (u: PageUsageC, items: ReturnType<typeof produitsA>, budget?: number): VarsMeta => {
  // Sans requête, le H1 n'est un « Meilleur … » que s'il en a la forme (sinon « Quel Quel … choisir ? choisir ? », 15/12/2026).
  const h = h1Facette(u)
  const M = u.requete || (/^Meilleure?s?\s/.test(h) && !/[:?]/.test(h)) ? h : null
  const q = u.requete ?? (M ? M.replace(/^Meilleure?s?\s+/, '') : null)
  const Q = questionFacette(u) ?? (h.endsWith('?') ? h : q ? `${quel()} ${q} choisir ?` : null)
  return { ...varsListe(items), M, q, de_q: q ? (/^[aeiouyéèh]/i.test(q) ? `d’${q}` : `de ${q}`) : null, Q, X: budget ? euros(budget) : null }
}

export const metaAccueilC = (): Metadata | null => (gabaritC ? meta(gabaritC.c.accueil.titreFixe ?? titreHub(gabaritC.c.accueil.title, gabaritC.f, produitsA(gabaritC.f), niche.siteName), gabaritC.c.accueil.description, '/', true, undefined, auto(FORMES.generique, gabaritC.c.accueil.meta, { titre: gabaritC.c.accueil.titreFixe ?? gabaritC.c.accueil.title, description: gabaritC.c.accueil.description, ...varsListe(produitsA(gabaritC.f)) }, 'accueil')) : null)
export const accueilC = () =>
  gabaritC ? (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonScript(jsonLdAccueilC({ nom: niche.siteName, url: SITE_URL }, gabaritC.c.accueil.description)) }} />
      <AccueilC c={gabaritC.c} f={gabaritC.f} />
    </>
  ) : null

/** Index /guides indexable à partir de ce nombre de guides (une liste de 5 titres fait environ 200 mots). */
export const MIN_GUIDES_INDEX = 10

/** Guides du site (niches/<site>/articles) : /guides et le plan du site seulement s'il y en a au moins un. */
// Listes lues une seule fois par processus (construction ou serveur) : le contenu ne change qu'à la mise en ligne.
// Avant (11/12/2026), chaque page relisait tous les guides 3 fois (en-tête, pied, page) et chaque image les cartes.
let guidesMemo: ReturnType<typeof guidesDe> | null = null
export const guidesC = () => (guidesMemo ??= gabaritC ? guidesDe(dossierGuides(siteActif.id)) : [])
/** Pages piliers en MDX (niches/<site>/pages, 09/12/2026) : « Bien choisir » rédigée comme un guide. */
let piliersMemo: ReturnType<typeof guidesDe> | null = null
export const piliersC = () => (piliersMemo ??= gabaritC ? guidesDe(dossierPages(siteActif.id)) : [])
/** Autres pages MDX de niches/<site>/pages (13/12/2026, ex. « QLED ou OLED ? ») : servies à la racine comme « Bien choisir ». */
export const autresPiliersC = () => (gabaritC ? piliersC().filter((g) => g.slug !== gabaritC!.c.guide.slug) : [])
/** Fil d'Ariane d'un pilier : la question du H1 (« QLED ou OLED ? »), sinon le titre avant les deux-points. */
const arianePilier = (g: Guide) => {
  const t = g.h1 ?? g.title
  const q = t.indexOf('?')
  return q > 0 ? t.slice(0, q + 1) : t.split(' : ')[0]
}
/** Duels servis (paires du site, deux modèles notés) et leur texte calculé. */
export const duelsC = parReleve((): ReturnType<typeof texteDuel>[] => (gabaritC ? duelsServis(gabaritC.c, gabaritC.f).map((s) => texteDuel(gabaritC!.f, s)) : []))
const photoC = (id: string) => (gabaritC ? produitA(gabaritC.f, id)?.p.image ?? null : null)
const liensDuels = (): LienTheme[] => duelsC().map((t) => ({ href: adresseDuel(t.d), titre: t.h1, description: t.description, date: jourDuel(), images: [t.a.p.image, t.b.p.image].filter((i): i is string => Boolean(i)) }))
/** Thèmes du blog qui ont au moins un article (ou un duel pour « Comparer »). */
export const themesC = parReleve((): ReturnType<typeof themesServis> => (gabaritC ? themesServis(gabaritC.c, guidesC(), liensDuels(), photoC, (slug) => couvertureDe(siteActif.id, slug), piliersC()) : []))
/** Pages du blog comptées pour l'index /guides : guides + pages piliers rangées dans un thème (Quelle TV choisir, 15/12/2026). */
const piliersRangesC = () => (gabaritC ? piliersC().filter((g) => !g.draft && themeDe(gabaritC!.c, g.theme)) : [])
const nbGuidesC = () => guidesC().length + piliersRangesC().length
const jourDuel = () => (gabaritC ? Object.values(gabaritC.f.heures ?? {}).filter(Boolean).sort().pop()?.slice(0, 10) ?? new Date().toISOString().slice(0, 10) : '')

/** Page « prix d'un <produit> » (lib/prix.ts) : servie dès qu'un modèle noté a un prix ; noindex sous 5. */
const prixC = () => (gabaritC ? pagePrixC(gabaritC.c, gabaritC.f) : null)
const prixServi = () => (prixC()?.modeles.length ? prixC() : null)
/** Pages Promo / Black Friday (+ marque) et Idée cadeau (lib/gc/promos.ts, 11/12/2026) ; noindex sous 3 modèles notés. */
export const promosC = parReleve((): PagePromoC[] => (gabaritC ? pagesPromoC(gabaritC.c, gabaritC.f) : []))
export const slugsRacineGC = () => (gabaritC ? [...slugsRacineC(gabaritC.c, gabaritC.f), ...(prixServi() ? [prixServi()!.slug] : []), ...(nbGuidesC() ? [GUIDES] : []), ...promosC().map((p) => p.slug), ...autresPiliersC().map((g) => g.slug)] : [])

function promoPageC(p: PagePromoC): Page {
  const { c, f } = gabaritC!
  const chemin = `/${p.slug}`
  const img = imageCarte(p.slug, p.carte)
  // Métas calculées (16/12/2026) : nombre de modèles, prix suivis et date du Black Friday lus au rendu.
  const n = p.items.length
  const vars: VarsMeta = { titre: p.title, description: p.description, marque: p.marque?.nom, nb: n > 1 ? `${n} ${c.produit[1]}` : null, nprix: p.lignes.filter((x) => x.offre).length || null, quand: dateLongue(calendrierBF(jourDuel()).prochain.date) }
  const formes = { promo: FORMES.promo, 'bf-marque': FORMES.bfMarque, bf: FORMES.bf, cadeau: FORMES.cadeau }[p.type]
  const m: Metadata = { ...meta(p.title, p.description, chemin, true, undefined, auto(formes, undefined, vars, p.slug)), openGraph: { title: p.title, description: p.description, url: `${SITE_URL}${chemin}`, siteName: niche.siteName, type: 'website', images: [img] }, twitter: { card: 'summary_large_image', images: [img.url] } }
  return { meta: p.indexable ? m : { ...m, robots: { index: false, follow: true } }, page: p.type === 'cadeau' ? <CadeauC c={c} f={f} /> : <PromoC c={c} f={f} p={p} /> }
}

function indexGuidesC(): Page | null {
  const guides = guidesC()
  if (!gabaritC || !nbGuidesC()) return null
  const g = gabaritC.c.guides ?? { titre: 'Tous les guides', description: `Les guides de ${niche.siteName}, du plus récent au plus ancien.`, intro: `Les guides de ${niche.siteName}, du plus récent au plus ancien.` }
  // Liste courte = page mince : noindex et hors plan du site tant qu'il y a moins de MIN_GUIDES_INDEX guides (règle des 500 mots).
  const m = meta(g.titre, g.description, `/${GUIDES}`, false, undefined, auto(FORMES.liste, undefined, { titre: g.titre, description: g.description, ng: guides.length, quoi: 'guides' }, GUIDES))
  return { meta: nbGuidesC() < MIN_GUIDES_INDEX ? { ...m, robots: { index: false, follow: true } } : m, page: <GuidesIndexC guides={guides} themes={themesC()} titre={g.titre} intro={g.intro} /> }
}

/** /guides/<theme> : servie dès qu'un article (ou un duel) y entre ; noindex sous 500 mots. */
function themePageC(slug: string): Page | null {
  const s = themesC().find((x) => x.t.slug === slug)
  if (!s) return null
  const m = meta(s.t.titre, s.t.description, `/${GUIDES}/${slug}`, false, undefined, auto(FORMES.liste, undefined, { titre: s.t.titre, description: s.t.description, ng: s.items.length, quoi: slug === 'comparer' ? 'duels' : 'articles' }, slug))
  return { meta: s.indexable ? m : { ...m, robots: { index: false, follow: true } }, page: <ThemeC s={s} siteUrl={SITE_URL} tous={themesC()} /> }
}

/** /comparatif/<a>-vs-<b> : duel calculé ; noindex sous 500 mots. */
function duelPageC(slug: string): Page | null {
  if (!gabaritC) return null
  const t = duelsC().find((x) => slugDuel(x.d) === slug)
  if (!t) return null
  // Métas calculées (16/12/2026) : écart de prix au relevé du jour, jamais écrit en dur.
  const pa = t.offresA[0]?.prix ?? null
  const pb = t.offresB[0]?.prix ?? null
  const ecart = pa !== null && pb !== null && Math.round(pa) !== Math.round(pb) ? euros(Math.abs(pa - pb)) : null
  const [moins, autre] = pa !== null && pb !== null && pa > pb ? [t.b.nom, t.a.nom] : [t.a.nom, t.b.nom]
  const m = meta(t.titre, t.description, adresseDuel(t.d), false, undefined, auto(FORMES.duel, undefined, { titre: t.titre, description: t.description, A: t.a.nom, B: t.b.nom, ecart, moins: ecart ? moins : null, autre: ecart ? autre : null }, slugDuel(t.d)))
  const c = gabaritC.c
  return {
    meta: t.indexable ? m : { ...m, robots: { index: false, follow: true } },
    page: <DuelC t={t} theme={themeDe(c, 'comparer')} classement={{ href: `/${c.classement.slug}`, label: 'le classement de tous les modèles' }} siteUrl={SITE_URL} siteName={niche.siteName} jour={jourDuel()} apres={<ToutSurMarqueC c={c} f={gabaritC.f} marques={[t.a.p.marque, t.b.p.marque]} actuel={adresseDuel(t.d)} />} />,
  }
}

function guidePageC(slug: string): Page | null {
  if (!gabaritC) return null
  const data = guideDe(dossierGuides(siteActif.id), slug)
  if (!data || data.meta.draft) return null
  const g = data.meta
  const url = `${SITE_URL}/${GUIDES}/${slug}`
  const carte = carteReponseDe(g.carteReponse)
  // Image de partage (propriétaire, 09/12/2026) : la couverture du guide (photo + mascotte), sinon la carte réponse.
  const couv = couvertureDe(siteActif.id, slug)
  const partage = couv
    ? { url: `${SITE_URL}${couv.partage ?? couv.src}`, width: couv.width, height: couv.height, alt: couv.alt }
    : carte
      ? imageCarte(slug, carte)
      : null
  return {
    meta: {
      title: { absolute: g.seoTitle ?? avecSite(g.title, niche.siteName) },
      description: g.description,
      alternates: { canonical: url },
      openGraph: { title: g.title, description: g.description, url, siteName: niche.siteName, type: 'article', publishedTime: g.publishedAt, modifiedTime: g.updatedAt ?? g.publishedAt, ...(partage ? { images: [partage] } : {}) },
      ...(partage ? { twitter: { card: 'summary_large_image', images: [partage.url] } } : {}),
    },
    page: <GuideArticleC f={gabaritC.f} g={g} content={data.content} tous={guidesC()} siteUrl={SITE_URL} siteName={niche.siteName} theme={themeDe(gabaritC.c, g.theme)} />,
  }
}


/**
 * Page « Bien choisir » (/<c.guide.slug>) : même gabarit et mêmes blocs que les guides (bandes, modèle conseillé, carrousel,
 * graphe, « À retenir », 3 modèles + e-mail, FAQ H3, barre d'achat), propriétaire 09/12/2026 : plus jamais de monobloc.
 * Texte de niches/<site>/pages/<slug>.mdx s'il existe, sinon les sections de la config.
 */
function pilierC(c: SiteC, chemin: string, slug = c.guide.slug): Page {
  const lu = guideDe(dossierPages(siteActif.id), slug)
  const g: Guide = lu?.meta ?? ({ slug: c.guide.slug, title: c.guide.titre, description: c.guide.description, chapo: c.guide.intro, publishedAt: jourDuel(), readingTimeMin: 0, categorie: GUIDES } as Guide)
  const content = lu?.content ?? sectionsEnMdx(c.guide.sections)
  const carte = carteReponseDe(g.carteReponse)
  const autoP = auto(FORMES.generique, slug === c.guide.slug ? c.guide.meta : undefined, { titre: g.seoTitle ?? g.title, description: g.description }, slug)
  const base = lu ? { ...meta(g.seoTitle ?? g.title, g.description, chemin, Boolean(g.seoTitle), undefined, autoP) } : meta(c.guide.titre, c.guide.description, chemin, false, undefined, autoP)
  return {
    meta: carte ? { ...base, openGraph: { title: g.title, description: g.description, url: `${SITE_URL}${chemin}`, siteName: niche.siteName, type: 'article', images: [imageCarte(g.slug, carte)] }, twitter: { card: 'summary_large_image', images: [imageCarte(g.slug, carte).url] } } : base,
    page: <GuideArticleC f={gabaritC!.f} g={g} content={content} tous={guidesC()} siteUrl={SITE_URL} siteName={niche.siteName} theme={lu ? themeDe(c, g.theme) : null} pilier={{ chemin, nom: slug === c.guide.slug ? (estNl() ? 'Goed kiezen' : 'Bien choisir') : arianePilier(g) }} />,
  }
}

export function racineC(slug: string): Page | null {
  if (!gabaritC) return null
  const { c, f } = gabaritC
  const chemin = `/${slug}`
  if (slug === GUIDES) return indexGuidesC()
  const promo = promosC().find((p) => p.slug === slug)
  if (promo) return promoPageC(promo)
  const px = prixServi()
  if (px && slug === px.slug) {
    const m = meta(px.titre, px.description, chemin, false, undefined, auto(FORMES.prix, undefined, { titre: px.titre, description: px.description, ...varsListe(produitsA(f)) }, slug))
    return { meta: px.indexable ? m : { ...m, robots: { index: false, follow: true } }, page: <PrixC c={c} f={f} p={px} /> }
  }
  if (slug === c.classement.slug) {
    const items = produitsA(f).filter((x) => (c.classement.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
    const tete = c.classement.title ?? c.classement.titre
    const a = auto(FORMES.facette, c.classement.meta, { ...varsListe(items), M: `${meilleur()} ${c.produit[0]}`, q: c.produit[1], de_q: `de ${c.produit[1]}`, Q: tete.endsWith('?') ? tete : `${quel()} ${c.produit[0]} choisir ?` }, slug)
    return { meta: meta(titreHub(tete, f, items, niche.siteName), c.classement.description, chemin, true, undefined, a), page: <ClassementC c={c} f={f} /> }
  }
  if (slug === c.guide.slug) return pilierC(c, chemin)
  if (autresPiliersC().some((g) => g.slug === slug)) return pilierC(c, chemin, slug)
  if (slug === c.indexMarques.slug) return { meta: meta(c.indexMarques.titre, c.indexMarques.description, chemin, false, undefined, auto(FORMES.generique, c.indexMarques.meta, { titre: c.indexMarques.titre, description: c.indexMarques.description }, slug)), page: <MarquesIndexC c={c} f={f} /> }
  if (slug === c.autres.slug && (f.autresAmazon ?? []).length) return { meta: meta(c.autres.titre, c.autres.description, chemin, false, undefined, auto(FORMES.amazon, undefined, { titre: c.autres.titre, description: c.autres.description, ng: (f.autresAmazon ?? []).length }, slug)), page: <AutresC c={c} f={f} /> }
  const u = usagesServis(c, f).find((x) => x.slug === slug)
  const titreU = (x: PageUsageC) => (x.requete ? titreFacette(x.requete, f, listeUsage(f, x), niche.siteName) : titreHub(x.titre, f, listeUsage(f, x), niche.siteName))
  // Image de partage des facettes : leur carte réponse (09/12/2026).
  const avecCarte = (m: Page['meta'], x: PageUsageC) => {
    const cf = carteFacette(listeUsage(f, x), x)
    if (!cf) return m
    const img = imageCarte(x.slug, cf)
    return { ...m, openGraph: { ...(m.openGraph ?? {}), images: [img] }, twitter: { card: 'summary_large_image' as const, images: [img.url] } }
  }
  if (u) {
    // Sous-hub sous 3 modèles notés : servi, mais noindex et hors plan du site (propriétaire, 10/12/2026).
    const m = avecCarte(meta(titreU(u), u.description, chemin, true, undefined, auto(FORMES.facette, u.meta, varsFacette(u, listeUsage(f, u)), slug)), u)
    return { meta: usageIndexable(f, u) ? m : { ...m, robots: { index: false, follow: true } }, page: <UsageC c={c} f={f} u={u} /> }
  }
  // Hub par budget : servi dès qu'il a un modèle à montrer, noindex sous 3 modèles notés (propriétaire, 06/12/2026).
  const b = budgetsServis(c, f).find((x) => x.slug === slug)
  if (b) {
    const m = avecCarte(meta(titreU(b), b.description, chemin, true, undefined, auto(FORMES.facette, c.budgets?.meta, varsFacette(b, listeUsage(f, b), b.budget), slug)), b)
    return { meta: budgetIndexable(f, b) ? m : { ...m, robots: { index: false, follow: true } }, page: <UsageC c={c} f={f} u={b} /> }
  }
  const r = reculsServis(c, f).find((x) => x.slug === slug)
  if (r) {
    // Pages « recul » (plafond, courte focale…) : mêmes formes que les facettes (15/12/2026).
    const a = auto(FORMES.facette, r.meta, varsFacette({ ...r, requete: undefined } as unknown as PageUsageC, listeRecul(f, r)), slug)
    return { meta: meta(titreHub(r.titre, f, listeRecul(f, r), niche.siteName), r.description, chemin, true, undefined, a), page: <ReculC c={c} f={f} r={r} /> }
  }
  const m = marquesServiesC(c, f).find((x) => adresseMarqueC(c, x.id) === chemin)
  if (m && m.notes) {
    // Titre et méta écrits par la niche s'ils existent (le « dès » calculé ne compte que les modèles notés).
    const titre = m.titre ? avecSite(m.titre, niche.siteName) : titreHub(estNl() ? `Beste ${m.nom}-${c.produit[0]}: welke kiezen?` : `${meilleur()} ${c.produit[0]} ${m.nom} : ${lequel()} choisir ?`, f, produitsMarqueC(f, m.nom), niche.siteName)
    const description = m.description ?? (estNl() ? `${m.nom}-${c.produit[1]} vergeleken: ${profilC().criteresMarque}.` : `Comparatif des ${c.produit[1]} ${m.nom} : ${profilC().criteresMarque} et prix du jour.`)
    const conf = c.marques.find((x) => x.id === m.id)
    const a = auto(FORMES.marque, conf?.meta, { ...varsListe(produitsMarqueC(f, m.nom)), marque: m.nom, M: `${meilleur()} ${c.produit[0]} ${m.nom}` }, chemin)
    return { meta: meta(titre, description, chemin, true, undefined, a), page: <MarqueC c={c} f={f} id={m.id} /> }
  }
  // Marque sans modèle noté : page utile au visiteur, mais trop mince pour Google (règle des 500 mots, 05/12/2026).
  if (m) return { meta: { ...meta(`${majC(c.produit[0])} ${m.nom} : les modèles sur Amazon`, `Les ${m.autres} ${c.produit[1]} ${m.nom} vendus sur Amazon.fr : photo, prix relevé chaque nuit, définition et format. Sans note tant que la fiche officielle n’est pas lue.`, chemin), robots: { index: false, follow: true } }, page: <MarqueC c={c} f={f} id={m.id} /> }
  return null
}

export const pairesProduitC = () =>
  gabaritC
    ? [
        ...produitsA(gabaritC.f).map((x) => ({ article: x.p.categorie, produit: x.p.id })),
        ...guidesC().map((g) => ({ article: GUIDES, produit: g.slug })),
        ...themesC().map((t) => ({ article: GUIDES, produit: t.t.slug })),
        ...duelsC().map((t) => ({ article: COMPARATIF, produit: slugDuel(t.d) })),
      ]
    : []

export function produitPageC(categorie: string, id: string): Page | null {
  if (!gabaritC) return null
  if (categorie === GUIDES) return themePageC(id) ?? guidePageC(id)
  if (categorie === COMPARATIF) return duelPageC(id)
  const { c, f } = gabaritC
  const x = produitA(f, id)
  if (!x || x.p.categorie !== categorie) return null
  const nbTests = presseC(f, x).length
  // Description du résultat Google : prix du jour, points forts et défauts, tests de la presse s'il y en a (07/12/2026).
  const description = profilC().descFiche?.({ nom: x.nom, categorie: x.p.categorie, nbTests }) ?? `Avis ${x.nom} : prix du jour par marchand, points forts et défauts face aux autres modèles${nbTests ? `, ${nbTests} test${nbTests > 1 ? 's' : ''} de la presse résumé${nbTests > 1 ? 's' : ''}` : ''}, ${profilC().finDescFiche}.`
  const marque = c.marques.find((m) => m.nom === x.p.marque)
  const ariane = [
    { nom: 'Accueil', url: SITE_URL },
    { nom: majC(c.produit[1]), url: `${SITE_URL}/${c.classement.slug}` },
    ...(marque ? [{ nom: marque.nom, url: `${SITE_URL}${adresseMarqueC(c, marque.id)}` }] : []),
  ]
  const jsonLd = jsonLdFicheC(f, x, { nom: niche.siteName, url: SITE_URL }, description, ariane)
  const mp = meilleurPrix(x.p)
  const varsF: VarsMeta = { nom: x.nom, nomCourt: x.p.modele, marque: x.p.marque, il: profilC().feminin ? 'elle' : 'il', prix: mp?.prix ? euros(mp.prix) : null, chez: mp?.prix ? (mp.marchand === 'Fnac' ? 'la Fnac' : mp.marchand) : null }
  const m = meta(titreFiche(f, x, niche.siteName), description, x.href, true, x.p, auto(FORMES.fiche, undefined, varsF, x.p.id))
  // Image de partage propre à la fiche (profil.carteFiche) : carte réponse au format large.
  const carte = profilC().carteFiche ? cartesReponseC().find((y) => y.slug === slugCarteFiche(x.p.id))?.carte : undefined
  const img = carte ? imageCarte(slugCarteFiche(x.p.id), carte) : null
  return {
    meta: img ? { ...m, openGraph: { title: String((m.title as { absolute: string }).absolute), description: m.description ?? description, url: `${SITE_URL}${x.href}`, siteName: niche.siteName, type: 'website', images: [img] }, twitter: { card: 'summary_large_image', images: [img.url] } } : m,
    page: (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonScript(jsonLd) }} />
        <FicheC c={c} f={f} x={x} />
      </>
    ),
  }
}

/** Thèmes et duels en noindex (sous 500 mots) : hors plan du site. */
const mincesC = () => [...promosC().filter((p) => !p.indexable).map((p) => `/${p.slug}`), ...themesC().filter((t) => !t.indexable).map((t) => `/${GUIDES}/${t.t.slug}`), ...duelsC().filter((t) => !t.indexable).map((t) => adresseDuel(t.d))]

/** Plan du site du gabarit C (jamais servi tant que le site n'est pas indexable). */
/**
 * Toutes les cartes réponse du site : guides, page « Bien choisir » et facettes « Meilleur … » (09/12/2026).
 * chemin = adresse de la page ; slug = nom du fichier image (/img/reponse/<slug>.png).
 */
/** `large` : format large seulement (image de partage d'une fiche, jamais affichée dans la page). */
type CarteDePageC = { slug: string; chemin: string; carte: CarteReponse; large?: boolean }
const slugCarteFiche = (id: string) => `fiche-${id}`
export const cartesReponseC = parReleve((): CarteDePageC[] => listerCartesReponseC())
function listerCartesReponseC(): CarteDePageC[] {
  // Quel Robot Tondeuse (gabarit A) : cartes des pages Promo + marque et Idée cadeau (lib/promos-qrt.ts, 12/12/2026).
  if (!gabaritC) return siteActif.id === 'robot-tondeuse' ? cartesPromosQrt() : []
  const { c, f } = gabaritC
  const guides = guidesC().flatMap((g) => {
    const carte = carteReponseDe(g.carteReponse)
    return carte ? [{ slug: g.slug, chemin: `/${GUIDES}/${g.slug}`, carte }] : []
  })
  const piliers = piliersC().flatMap((g) => {
    const carte = carteReponseDe(g.carteReponse)
    return carte ? [{ slug: g.slug, chemin: `/${g.slug}`, carte }] : []
  })
  const facettes = [...usagesServis(c, f), ...budgetsServis(c, f)].flatMap((u) => {
    const carte = carteFacette(listeUsage(f, u), u)
    return carte ? [{ slug: u.slug, chemin: `/${u.slug}`, carte }] : []
  })
  const promos = promosC().map((p) => ({ slug: p.slug, chemin: `/${p.slug}`, carte: p.carte }))
  const carteFiche = profilC().carteFiche
  const fiches = carteFiche
    ? produitsA(f).flatMap((x) => {
        const carte = carteFiche(x)
        return carte ? [{ slug: slugCarteFiche(x.p.id), chemin: x.href, carte, large: true }] : []
      })
    : []
  const vus = new Set<string>()
  return [...guides, ...piliers, ...facettes, ...promos, ...fiches].filter((x) => (vus.has(x.slug) ? false : (vus.add(x.slug), true)))
}

/** Images du plan du site (cartes réponse, 08/12/2026) : adresse de la page → adresses des images. */
export const imagesSitemapC = (): Map<string, string[]> => new Map(cartesReponseC().map((x) => [`${SITE_URL}${x.chemin}`, [`${SITE_URL}${cheminCarteReponse(x.slug)}`]]))

export const urlsSitemapC = () => {
  if (!gabaritC) return []
  const { c, f } = gabaritC
  const minces = new Set(mincesC())
  const exclus = new Set([...marquesMincesC(c, f), ...budgetsMincesC(c, f), ...usagesMincesC(c, f)])
  const px = prixServi()
  const guidesOk = nbGuidesC() >= MIN_GUIDES_INDEX
  const racine = slugsRacineGC().filter((s) => !exclus.has(s) && (s !== px?.slug || px.indexable) && (s !== GUIDES || guidesOk) && !minces.has(`/${s}`))
  return ['/', ...racine.map((s) => `/${s}`), ...pairesProduitC().map((p) => `/${p.article}/${p.produit}`).filter((u) => !minces.has(u))].map((u) => `${SITE_URL}${u === '/' ? '' : u}`)
}
