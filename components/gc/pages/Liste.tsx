/**
 * Pages de liste du gabarit C, boutique V2 : fil d'Ariane, titre et chapeau avec Pop à la loupe, puis la grille de
 * cartes (filtrable sur le classement et la liste Amazon), contenu en plus et sections de texte.
 */
import { classeListe } from '../Listes'
import { insecables } from '@/lib/gc/insecables'
import Link from 'next/link'
import type { SectionC } from '@/lib/gc/types'
import { Mascotte } from '../Mascotte'
import { Photo, creditsAmbiance, type PhotoAmbiance } from '../Ambiance'
import { fx } from '@/lib/i18n/langue'

export function TeteListe({ ariane, titre, intro, maj, regles = [], perimetre, photo }: { ariane: React.ReactNode; titre: string; intro: string; maj?: string; regles?: string[]; /** Phrase écrite par la niche, à la place de « Règle : … » (10/12/2026). */ perimetre?: string; photo?: PhotoAmbiance }) {
  return (
    <>
      <nav className="ariane" aria-label={fx('Fil d’Ariane', 'Kruimelpad')}>
        <Link href="/">{fx('Accueil', 'Home')}</Link> / {ariane}
      </nav>
      <div className="tete">
        <div>
          <h1>{insecables(titre)}</h1>
          <p className="chapo">{insecables(intro)}</p>
          {/* Règle, relevé et crédit : petite liste à pastilles, pas 3 paragraphes de suite (règle du rythme, 09/12/2026). */}
          {(regles.length > 0 || perimetre || maj || photo) && (
            <ul className="puces maj-liste">
              {perimetre ? <li>{insecables(perimetre)}</li> : regles.length > 0 && <li>Règle : {regles.join(' ; ')}.</li>}
              {maj && <li>{maj}</li>}
              {photo && <li>{creditsAmbiance([photo])}</li>}
            </ul>
          )}
        </div>
        {photo ? <Photo p={photo} className="lt-arche tete-photo" priority sizes="200px" /> : <Mascotte pose="loupe" />}
      </div>
    </>
  )
}

/**
 * Sections de texte des pages du gabarit C : toujours en bandes colorées numérotées (fonds alternés), jamais un monobloc
 * (propriétaire, 09/12/2026 : règle du rythme sur tous les types de pages). `depart` : numéro de la première bande.
 */
export function Sections({ sections, depart = 1 }: { sections: SectionC[]; depart?: number }) {
  if (!sections.length) return null
  return (
    <div className="h-sections">
      {sections.map((s, i) => (
        <section key={s.h2} className={`h-bande h-bande-${(i + depart - 1) % 2 ? 'b' : 'a'}`}>
          <span className="g-num" aria-hidden="true">
            {String(i + depart).padStart(2, '0')}
          </span>
          <h2>{insecables(s.h2)}</h2>
          <Paragraphes p={s.p} />
          {s.liste?.length ? (
            <ul className={classeListe(false, s.liste)}>
              {s.liste.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  )
}

/**
 * Jamais 3 paragraphes de suite dans une bande (règle du rythme) : au-delà de 2, des phrases courtes (200 signes au plus)
 * passent en liste stylée après la première ; sinon le plus court des 2e et 3e paragraphes d'une suite devient un encadré
 * « À retenir », comme dans les guides (lib/gc/rythme.ts).
 */
export function Paragraphes({ p }: { p: string[] }) {
  if (p.length < 3) return <>{p.map((x) => <p key={x.slice(0, 40)}>{insecables(x)}</p>)}</>
  if (p.every((x) => x.length <= 200)) {
    const reste = p.slice(1)
    return (
      <>
        <p>{insecables(p[0])}</p>
        <ul className={classeListe(false, reste)}>
          {reste.map((x) => (
            <li key={x.slice(0, 40)}>{insecables(x)}</li>
          ))}
        </ul>
      </>
    )
  }
  const encadres = new Set<number>()
  let suite = 0
  p.forEach((x, i) => {
    suite = encadres.has(i - 1) ? 1 : suite + 1
    if (suite === 3) {
      const j = p[i - 1]!.length < x.length && !encadres.has(i - 1) ? i - 1 : i
      encadres.add(j)
      suite = j === i ? 0 : 1
    }
  })
  return (
    <>
      {p.map((x, i) =>
        encadres.has(i) ? (
          <aside key={x.slice(0, 40)} className="g-retenir" aria-label="À retenir">
            <p className="g-eti">À retenir</p>
            <p>{x}</p>
          </aside>
        ) : (
          <p key={x.slice(0, 40)}>{x}</p>
        ),
      )}
    </>
  )
}

export function PageListe({ children, barre }: { children: React.ReactNode; barre?: boolean }) {
  return (
    <main id="main-content" className={barre ? 'g-avec-barre' : undefined}>
      <div className="wrap liste">{children}</div>
    </main>
  )
}
