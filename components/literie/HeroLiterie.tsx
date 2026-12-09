/**
 * Haut de l'accueil de Quel matelas choisir, DA finale « Nuit douce + photos » validée le 08/12/2026 (literie-da/final.html) :
 * ciel de nuit étoilé (étoiles fixes) avec photo d'ambiance, lune et Lolo, puis le simulateur dans un carnet. Les bandes
 * de conversion qui suivent sont dans components/gc/AccueilCro.tsx (données : profil.accueilCro).
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { AMBIANCE } from '@/niches/literie/ambiance'
import { Etoiles, Photo } from '@/components/gc/Ambiance'
import { Dodo } from './Dodo'
import { insecables } from '@/lib/gc/insecables'

export function HeroLiterie({ titre, texte, classement, outil }: { titre: string; texte: string; classement: string; outil: ReactNode }) {
  return (
    <div className="lt-nuit">
      <Etoiles />
      <section className="lt-hero">
        <div className="wrap">
          <div className="lt-scene">
            <svg className="lt-lune" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="40" style={{ fill: 'var(--c-mais)' }} />
              <circle cx="66" cy="40" r="36" style={{ fill: 'var(--c-nuit)' }} />
            </svg>
            <Photo p={AMBIANCE.couple} className="lt-scene-ph" priority sizes="(min-width: 900px) 45vw, 80vw" />
            <Dodo pose="lunettes" className="lt-lolo" />
          </div>
          <div className="lt-hero-txt">
            <h1>{insecables(titre)}</h1>
            <p className="chapo">{texte}</p>
            <p className="lt-acts">
              <a className="btn btn-achat" href="#simulateur">
                Trouver ma fermeté
              </a>
              <Link className="btn lt-btn-nuit3" href={classement}>
                Le classement
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="lt-outil" id="simulateur" aria-label="Simulateur de fermeté">
        <div className="wrap">
          <div className="lt-carnet">{outil}</div>
        </div>
      </section>
    </div>
  )
}

