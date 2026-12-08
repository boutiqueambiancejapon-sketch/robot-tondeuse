/**
 * Pages de liste du gabarit C, boutique V2 : fil d'Ariane, titre et chapeau avec Pop à la loupe, puis la grille de
 * cartes (filtrable sur le classement et la liste Amazon), contenu en plus et sections de texte.
 */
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

export function Sections({ sections }: { sections: SectionC[] }) {
  if (!sections.length) return null
  return (
    <div className="prose">
      {sections.map((s) => (
        <section key={s.h2} className="sect">
          <h2>{s.h2}</h2>
          {s.p.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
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
