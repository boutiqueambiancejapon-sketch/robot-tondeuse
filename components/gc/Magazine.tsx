/**
 * components/gc/Magazine.tsx — mise en page « magazine » du blog du gabarit C (propriétaire, 06/12/2026) : une grande
 * carte à la une et des cartes en bento, la rubrique en pastille, les photos des modèles cités (relevé Amazon, servies
 * telles quelles), puis la liste des derniers articles. Tout est rendu côté serveur.
 */
import Image from 'next/image'
import Link from 'next/link'
import { dateFr } from '@/lib/ga/donnees'
import { GUIDES } from '@/lib/gc/guides'
import type { LienTheme, ThemeServi } from '@/lib/gc/themes'
import { insecables } from '@/lib/gc/insecables'

export const recents = (items: LienTheme[]) => [...items].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

function Visuel({ it, grande }: { it: LienTheme; grande?: boolean }) {
  const imgs = (it.images ?? []).slice(0, it.duel ? 2 : grande ? 3 : 1)
  return (
    <div className={`mag-visuel t-${it.theme?.slug ?? 'autre'}${it.duel ? ' duel' : ''}`} aria-hidden="true">
      {imgs.map((src, i) => (
        <Image key={src} src={src} alt="" width={240} height={240} loading="lazy" unoptimized className={`i${i}`} />
      ))}
      {it.duel && imgs.length === 2 ? <span className="vs">vs</span> : null}
    </div>
  )
}

export function CarteMag({ it, taille = 'petite', desc = false }: { it: LienTheme; taille?: 'grande' | 'moyenne' | 'petite'; desc?: boolean }) {
  return (
    <article className={`mag-carte ${taille}`}>
      <Visuel it={it} grande={taille === 'grande'} />
      <div className="mag-corps">
        <p className="mag-meta">
          {it.theme ? <span className={`mag-pastille t-${it.theme.slug}`}>{it.theme.nom}</span> : null}
          {it.minutes ? <span>{it.minutes} min</span> : null}
        </p>
        <h3>
          <Link href={it.href}>{it.titre}</Link>
        </h3>
        {taille !== 'petite' || desc ? <p className="mag-desc">{it.description}</p> : null}
      </div>
    </article>
  )
}

/** À la une : la plus récente en grand, les quatre suivantes autour. */
/** desc : description sur les petites cartes aussi (page de rubrique, où le texte compte pour la règle des 500 mots). */
export function Bento({ items, desc = false }: { items: LienTheme[]; desc?: boolean }) {
  const [une, ...reste] = items
  if (!une) return null
  return (
    <div className="mag-bento">
      <CarteMag it={une} taille="grande" />
      {reste.slice(0, 4).map((it) => (
        <CarteMag key={it.href} it={it} desc={desc} />
      ))}
    </div>
  )
}

export function Rubriques({ themes, actif }: { themes: ThemeServi[]; actif?: string }) {
  return (
    <nav className="mag-rubriques" aria-label="Rubriques du blog">
      <Link href={`/${GUIDES}`} aria-current={actif ? undefined : 'page'}>Tout</Link>
      {themes.map(({ t, items }) => (
        <Link key={t.slug} href={`/${GUIDES}/${t.slug}`} aria-current={actif === t.slug ? 'page' : undefined}>
          {t.nom} <span>{items.length}</span>
        </Link>
      ))}
    </nav>
  )
}

/** Une rangée par rubrique : trois cartes, défilantes sur mobile. */
export function RangeeTheme({ s }: { s: ThemeServi }) {
  return (
    <section className="mag-rangee" aria-labelledby={`r-${s.t.slug}`}>
      <div className="mag-rangee-tete">
        <h2 id={`r-${s.t.slug}`}>{insecables(s.t.nom)}</h2>
        <Link href={`/${GUIDES}/${s.t.slug}`}>Tout voir ({s.items.length}) ›</Link>
      </div>
      <p className="mag-rangee-intro">{s.t.intro[0]}</p>
      <div className="mag-defile">
        {recents(s.items).slice(0, 3).map((it) => (
          <CarteMag key={it.href} it={it} taille="moyenne" />
        ))}
      </div>
    </section>
  )
}

export function Derniers({ items, n = 8 }: { items: LienTheme[]; n?: number }) {
  return (
    <section className="mag-derniers" aria-labelledby="derniers">
      <h2 id="derniers">Derniers articles</h2>
      <ol className="mag-liste">
        {recents(items).slice(0, n).map((it) => (
          <li key={it.href}>
            <span className="mag-date">{it.date ? dateFr(it.date) : ''}</span>
            {it.theme ? <span className={`mag-pastille t-${it.theme.slug}`}>{it.theme.nom}</span> : null}
            <Link href={it.href}>{it.titre}</Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
