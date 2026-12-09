/**
 * Guide (article de blog) du gabarit C, à /guides/<slug> : fil d'Ariane, H1, chapô, « En bref », sommaire, corps MDX,
 * questions fréquentes, guides liés ; achat poussé dans la colonne collante (ordinateur) et la barre du bas (iPhone).
 * JSON-LD Article, BreadcrumbList et FAQPage : lib/gc/guides.ts jsonLdGuide. Tout est rendu côté serveur.
 */
import Link from 'next/link'
import { altCarteReponse, CARTE_REPONSE_TAILLE, carteReponseDe, cheminCarteReponse, FORMATS_CARTE } from '@/lib/gc/carte-reponse'
import { dateFr } from '@/lib/ga/donnees'
import { GUIDES, guidesLies, jsonLdGuide, produitPousse, type Guide } from '@/lib/gc/guides'
import { extractToc } from '@/lib/toc'
import type { FichesSite } from '@/niches/types'
import { corpsGuide } from '../guide-mdx'
import { profilDeFiches } from '@/lib/gc/profil'
import { FicheRecap, ModelesParEmail } from '@/components/alertes/Alertes'
import { idsTroisModeles, TroisModeles } from '../GuideBlocs'
import { sectionsRecap } from '@/lib/recap/fiche'
import { BarreAchatGuide, CarteAchatGuide } from './GuideAchat'
import type { ThemeServi } from '@/lib/gc/themes'
import type { ThemeGuidesC } from '@/lib/gc/types'
import { EnBrefGuide, FaqGuide, ListeGuides, SommaireCote, SommaireHaut } from './GuideParties'
import { Bento, CarteMag, Derniers, RangeeTheme, recents, Rubriques } from '../Magazine'
import { insecables } from '@/lib/gc/insecables'

/** `pilier` : page servie à la racine (« Bien choisir ») avec ce gabarit ; fil d'Ariane Accueil › nom. */
/** Dossier de l'aperçu statique (APERCU_BASE) : next/image ne l'ajoute pas à une adresse en texte (même règle que lib/gc/cartes.ts). */
const BASE_APERCU = process.env.APERCU_BASE && /^\/[a-z0-9-]+$/.test(process.env.APERCU_BASE) ? process.env.APERCU_BASE : ''

type Props = { f: FichesSite; g: Guide; content: string; tous: Guide[]; siteUrl: string; siteName: string; theme: ThemeGuidesC | null; pilier?: { chemin: string; nom: string } }

export async function GuideArticleC({ f, g, content, tous, siteUrl, siteName, theme, pilier }: Props) {
  const toc = extractToc(content)
  const achat = produitPousse(f, g.produits)
  // CRO (08/12/2026) : le modèle poussé par la barre d'achat revient en encart dans le premier tiers du corps.
  const corps = await corpsGuide(content, f, { produits: g.produits, graphe: g.graphe, reco: achat?.x.p.id })
  const trois = idsTroisModeles(f, g.produits)
  const recap = contenuRecap(g, content)
  const carte = carteReponseDe(g.carteReponse)
  // Guides liés : d'abord ceux du même thème, puis les plus récents.
  const lies = guidesLies([...tous.filter((x) => x.theme === g.theme), ...tous.filter((x) => x.theme !== g.theme)], g.slug)
  const maj = g.updatedAt ?? g.publishedAt
  return (
    <main id="main-content" className={achat ? 'g-avec-barre' : undefined}>
      {jsonLdGuide(g, { siteUrl, siteName, theme, pilier, carte: carte ? { url: cheminCarteReponse(g.slug), alt: altCarteReponse(carte) } : null }).map((j) => (
        <script key={String(j['@type'])} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j).replace(/</g, "\\u003c") }} />
      ))}
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / {pilier ? pilier.nom : <Link href={`/${GUIDES}`}>Guides</Link>}
          {theme && (
            <>
              {' '}
              / <Link href={`/${GUIDES}/${theme.slug}`}>{theme.nom}</Link>
            </>
          )}
        </nav>
        <div className="g-grille">
          <article className="g-corps">
            {/* Titre dans la colonne de gauche : le sommaire collant de droite monte à sa hauteur (pas de vide à côté du H1). */}
            <header className="g-tete">
              <h1>{insecables(g.h1 ?? g.title)}</h1>
              {carte && (
                // Carré sur iPhone, large au-delà : même dessin que l'image de partage, réponse lisible à 390 px.
                <picture>
                  <source media="(max-width: 640px)" srcSet={`${BASE_APERCU}${cheminCarteReponse(g.slug, 'carre')}`} width={FORMATS_CARTE.carre.width} height={FORMATS_CARTE.carre.height} />
                  {/* eslint-disable-next-line @next/next/no-img-element -- <picture> : next/image ne gère pas deux formats d'image */}
                  <img className="g-carte-reponse" src={`${BASE_APERCU}${cheminCarteReponse(g.slug)}`} alt={altCarteReponse(carte)} width={CARTE_REPONSE_TAILLE.width} height={CARTE_REPONSE_TAILLE.height} fetchPriority="high" />
                </picture>
              )}
              <p className="chapo">{g.chapo ?? g.description}</p>
              <p className="maj">
                {pilier && !g.updatedAt ? 'Prix relevés le ' : 'Mis à jour le '}
                {dateFr(maj)}
                {g.readingTimeMin ? ` · ${g.readingTimeMin} min de lecture` : ''}
              </p>
            </header>
            <EnBrefGuide points={g.aiSummary ?? []} />
            <SommaireHaut toc={toc} />
            <div className="prose g-prose">{corps}</div>
            <TroisModeles f={f} ids={g.produits} hub={hubGuide(g.hub)} titre={profilDeFiches(f).titreTroisGuide ?? '3 modèles pour votre pièce'} formulaire={<ModelesParEmail ids={trois} />} />
            <FaqGuide faq={g.faq ?? []} sujet={g.faqSujet} />
            <FicheRecap slug={g.slug} contenu={recap} />
          </article>
          <aside className="g-cote">
            <SommaireCote toc={toc} />
            {achat && <CarteAchatGuide x={achat.x} offre={achat.offre} />}
          </aside>
        </div>
        {lies.length > 0 && (
          <section className="sect">
            <h2>À lire ensuite</h2>
            <ListeGuides guides={lies} />
          </section>
        )}
      </div>
      {achat && <BarreAchatGuide x={achat.x} offre={achat.offre} />}
    </main>
  )
}

/** Hub de fin de guide (frontmatter `hub: "/adresse|texte"`), ou null. */
function hubGuide(h?: string): { href: string; texte: string } | null {
  const [href, texte] = (h ?? '').split('|').map((x) => x.trim())
  return href?.startsWith('/') && texte ? { href, texte } : null
}

/** Ce que contient la fiche récap PDF, en chiffres tirés du guide (même règle que lib/recap/fiche.ts). */
function contenuRecap(g: Guide, content: string): string[] {
  const n = sectionsRecap(content).length
  const r = g.aiSummary?.length ?? 0
  const q = g.faq?.length ?? 0
  return [r ? `les ${r} points essentiels du guide` : '', n ? `${n} étapes à cocher, une par partie du guide` : '', q ? `${q} questions fréquentes et leurs réponses` : ''].filter(Boolean)
}

/** /guides : magazine (06/12/2026) : rubriques, à la une en bento, une rangée par rubrique, derniers articles. */
export function GuidesIndexC({ guides, themes, titre, intro }: { guides: Guide[]; themes: ThemeServi[]; titre: string; intro: string }) {
  const sansTheme = guides.filter((g) => !themes.some((t) => t.t.slug === g.theme))
  const tous = themes.flatMap((x) => x.items)
  return (
    <main id="main-content">
      <div className="wrap liste mag">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / Guides
        </nav>
        <header className="g-tete">
          <h1>{insecables(titre)}</h1>
          <p className="chapo">{intro}</p>
        </header>
        <Rubriques themes={themes} />
        <Bento items={recents(tous.filter((x) => !x.duel)).concat(recents(tous.filter((x) => x.duel)))} />
        {themes.map((x) => (
          <RangeeTheme key={x.t.slug} s={x} />
        ))}
        <Derniers items={tous} />
        {sansTheme.length > 0 && <ListeGuides guides={sansTheme} />}
      </div>
    </main>
  )
}

/** /guides/<theme> : intro du thème et liste de ses articles (et des duels pour « Comparer »). */
export function ThemeC({ s, siteUrl, tous = [] }: { s: ThemeServi; siteUrl: string; tous?: ThemeServi[] }) {
  const url = `${siteUrl}/${GUIDES}/${s.t.slug}`
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: s.t.titre, description: s.t.description, url, inLanguage: 'fr-FR', mainEntity: { '@type': 'ItemList', itemListElement: s.items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.titre, url: `${siteUrl}${x.href}` })) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Accueil', item: siteUrl }, { name: 'Guides', item: `${siteUrl}/${GUIDES}` }, { name: s.t.nom, item: url }].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) },
  ]
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="wrap liste">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / <Link href={`/${GUIDES}`}>Guides</Link> / {s.t.nom}
        </nav>
        <header className="g-tete">
          <h1>{insecables(s.t.titre)}</h1>
          <p className="chapo">{s.t.intro[0]}</p>
        </header>
        {tous.length ? <Rubriques themes={tous} actif={s.t.slug} /> : null}
        <Bento items={recents(s.items)} desc />
        {s.items.length > 5 ? (
          <div className="mag-grille">
            {recents(s.items).slice(5).map((it) => (
              <CarteMag key={it.href} it={it} taille="moyenne" />
            ))}
          </div>
        ) : null}
        {/* Suite de l'intro sous les cartes : comptée par la règle des 500 mots comme le texte du corps. */}
        <div className="prose">
          {s.t.intro.slice(1).map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </div>
    </main>
  )
}
