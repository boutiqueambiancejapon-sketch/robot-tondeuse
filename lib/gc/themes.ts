/**
 * lib/gc/themes.ts — blog à thèmes du moteur produits (propriétaire, 06/12/2026). /guides devient un index par thème
 * (Choisir, Installer, Comprendre, Comparer, Usages), chaque thème a sa page /guides/<theme> (/gidsen/<theme> en néerlandais) (intro + liste), et chaque
 * article garde son adresse /guides/<slug>. Un thème sans article n'a ni adresse ni lien (rien vers une page vide).
 * Règle des 500 mots : une page de thème trop courte reste servie au visiteur, en noindex et hors plan du site.
 */
import type { Guide } from './guides'
import { GUIDES } from './adresse-guides'
import type { SiteC, ThemeGuidesC } from './types'
import type { Couverture } from './couvertures'

/** Plancher des pages indexables du moteur (règle des 500 mots, 05/12/2026). */
export const MIN_MOTS = 500
/** Mots comptés comme ~/tools/wordcount.py (lettres, chiffres, apostrophes). */
export const compterMots = (...textes: string[]) => textes.join(' ').match(/[A-Za-zÀ-ÿ0-9’']+/g)?.length ?? 0

/** Élément d'une liste de thème : un article, ou un duel pour le thème qui les accueille. */
/** Élément d'un thème du blog. images : photos des modèles cités (magazine, 06/12/2026) ; theme : rubrique d'origine. */
export type LienTheme = { href: string; titre: string; description: string; date?: string; images?: string[]; theme?: { slug: string; nom: string }; minutes?: number; duel?: boolean; couverture?: Couverture | null }

export const themesC = (c: SiteC): ThemeGuidesC[] => c.guides?.themes ?? []
export const themeDe = (c: SiteC, slug: string | undefined) => themesC(c).find((t) => t.slug === slug) ?? null

/** Thème qui reçoit les duels X vs Y (« comparer ») : le premier dont le slug est « comparer ». */
export const THEME_DUELS = 'comparer'

/** couv : couverture 3:2 du guide (lib/gc/couvertures.ts), prioritaire sur les photos des modèles. */
/**
 * piliers : pages MDX servies à la racine (niches/<site>/pages) dont le frontmatter porte `theme` (Quelle TV choisir,
 * 15/12/2026) : listées dans le thème à leur adresse /<slug>, sans changer d'adresse.
 */
export function elementsTheme(t: ThemeGuidesC, guides: Guide[], duels: LienTheme[], photo: (id: string) => string | null = () => null, couv: (slug: string) => Couverture | null = () => null, piliers: Guide[] = []): LienTheme[] {
  const theme = { slug: t.slug, nom: t.nom }
  const lien = (g: Guide, href: string): LienTheme => ({ href, titre: g.h1 ?? g.title, description: g.description, date: g.updatedAt ?? g.publishedAt, minutes: g.readingTimeMin, theme, images: (g.produits ?? []).map(photo).filter((i): i is string => Boolean(i)).slice(0, 3), couverture: couv(g.slug) })
  const articles: LienTheme[] = [
    ...guides.filter((g) => g.theme === t.slug).map((g) => lien(g, `/${GUIDES}/${g.slug}`)),
    ...piliers.filter((g) => g.theme === t.slug && !g.draft).map((g) => lien(g, `/${g.slug}`)),
  ]
  return t.slug === THEME_DUELS ? [...articles, ...duels.map((d) => ({ ...d, theme, duel: true }))] : articles
}

export type ThemeServi = { t: ThemeGuidesC; items: LienTheme[]; mots: number; indexable: boolean }

/** Thèmes qui ont au moins un élément, dans l'ordre du site, avec leur nombre de mots et leur indexation. */
export function themesServis(c: SiteC, guides: Guide[], duels: LienTheme[], photo?: (id: string) => string | null, couv?: (slug: string) => Couverture | null, piliers: Guide[] = []): ThemeServi[] {
  return themesC(c)
    .map((t) => {
      const items = elementsTheme(t, guides, duels, photo, couv, piliers)
      // Comme ~/tools/wordcount.py : le H1 et la première phrase d'intro sont dans <header>, donc pas comptés.
      const mots = compterMots(...t.intro.slice(1), ...items.flatMap((i) => [i.titre, i.description]))
      return { t, items, mots, indexable: mots >= MIN_MOTS }
    })
    .filter((x) => x.items.length > 0)
}
