/**
 * Squelette des pages de liste du gabarit C : bandeau coloré (fil, titre, intro, règles), cartes du classement,
 * contenu en plus (tableau des reculs), sections de texte. Une liste vide n'est jamais servie (lib/gc/donnees.ts).
 */
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import type { SectionC } from '@/lib/gc/types'
import { CarteC } from '../Carte'

export function ListeC({ titre, intro, regles = [], teinte = 'l1', items, avant, sections = [], note }: { titre: string; intro: string; regles?: string[]; teinte?: string; items: ProduitA[]; avant?: React.ReactNode; sections?: SectionC[]; note: string }) {
  return (
    <main id="main-content">
      <section className={`lhero ${teinte}`}>
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> › {titre.split(' : ')[0]}
          </p>
          <h1>{titre}</h1>
          <p>{intro}</p>
          {regles.length > 0 && (
            <div className="regles">
              {regles.map((r) => (
                <span key={r}>{r}</span>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="wrap sec">
        {items.length > 0 && (
          <>
            <p className="sub">
              {items.length} modèle{items.length > 1 ? 's' : ''}. {note}
            </p>
            <div className="cards">
              {items.map((x, i) => (
                <CarteC key={x.p.id} x={x} rang={x.rang && x.rang !== i + 1 ? `N° ${i + 1} ici · ${x.rang}${x.rang === 1 ? 'er' : 'e'} au classement` : undefined} />
              ))}
            </div>
          </>
        )}
        {avant}
        {sections.length > 0 && (
          <div className="prose">
            {sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {s.p.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
