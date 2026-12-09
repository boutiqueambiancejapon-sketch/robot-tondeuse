/**
 * Pages de liste du gabarit C, boutique V2 : fil d'Ariane, titre et chapeau avec Pop à la loupe, puis la grille de
 * cartes (filtrable sur le classement et la liste Amazon), contenu en plus et sections de texte.
 */
import { classeListe } from '../Listes'
import Link from 'next/link'
import type { SectionC } from '@/lib/gc/types'
import { Mascotte } from '../Mascotte'
import { Photo, creditsAmbiance, type PhotoAmbiance } from '../Ambiance'

export function TeteListe({ ariane, titre, intro, maj, regles = [], photo }: { ariane: React.ReactNode; titre: string; intro: string; maj?: string; regles?: string[]; photo?: PhotoAmbiance }) {
  return (
    <>
      <nav className="ariane" aria-label="Fil d’Ariane">
        <Link href="/">Accueil</Link> / {ariane}
      </nav>
      <div className="tete">
        <div>
          <h1>{titre}</h1>
          <p className="chapo">{intro}</p>
          {regles.length > 0 && <p className="maj">Règle : {regles.join(' ; ')}.</p>}
          {maj && <p className="maj">{maj}</p>}
          {photo && <p className="maj">{creditsAmbiance([photo])}</p>}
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
          <h2>{s.h2}</h2>
          {s.p.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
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

export function PageListe({ children, barre }: { children: React.ReactNode; barre?: boolean }) {
  return (
    <main id="main-content" className={barre ? 'g-avec-barre' : undefined}>
      <div className="wrap liste">{children}</div>
    </main>
  )
}
