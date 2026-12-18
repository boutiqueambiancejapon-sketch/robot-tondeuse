/**
 * Corps MDX d'un guide du gabarit C. Compilation minimale : pas les encarts de QRT (pièces de robot tondeuse,
 * calendrier du gazon) de components/blog/compile-article. Mêmes liens et mêmes ancres de H2 que les articles de QRT
 * (lien interne, lien marchand affilié, sinon texte simple ; ancre = lib/toc.ts).
 * Rythme (07/12/2026) : le texte passe d'abord par lib/gc/rythme.ts (bandes, formules, cartes, carrousel, graphe,
 * « À retenir »), dont les balises sont servies par components/gc/GuideBlocs.tsx.
 */
import type { ReactNode } from 'react'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { mdxComponents } from '@/components/blog/mdx-components'
import { rythmer, type OptionsRythme } from '@/lib/gc/rythme'
import { profilDeFiches } from '@/lib/gc/profil'
import type { FichesSite } from '@/niches/types'
import { ListeNums, ListePuces } from './Listes'
import { ARetenir, Bande, CalculImageGuide, CarrouselGuide, CarteGuide, Etape, Formule, GrapheGuide, GraphePrixGuide } from './GuideBlocs'
import { insecablesNoeud } from '@/lib/gc/insecables'
import { PrixEnseignes } from './PrixEnseignes'
import { CaracsCitable } from './CaracsCitable'

function composants(f: FichesSite | null, chemin = '/') {
  return {
    a: mdxComponents.a,
    h2: ({ children }: { children: ReactNode }) => mdxComponents.h2({ children: insecablesNoeud(children) }),
    // Listes stylées (07/12/2026) : jamais la puce par défaut du navigateur.
    ul: ListePuces,
    ol: ListeNums,
    table: ({ children }: { children: ReactNode }) => (
      <div className="defile">
        <table className="tableau">{children}</table>
      </div>
    ),
    // Citation Markdown (« > ») : même encadré coloré que « À retenir », jamais un liseré sur le côté.
    blockquote: ARetenir,
    Bande,
    Formule,
    Etape,
    ARetenir,
    CarteGuide: (p: { id?: string; reco?: string }) => (f ? <CarteGuide f={f} {...p} /> : null),
    CarrouselGuide: (p: { ids?: string }) => (f ? <CarrouselGuide f={f} {...p} /> : null),
    GrapheGuide: (p: { champ?: string; ids?: string }) => (f ? <GrapheGuide f={f} {...p} /> : null),
    GraphePrix: (p: { ids?: string; tailles?: string }) => (f ? <GraphePrixGuide f={f} {...p} /> : null),
    CalculImage: (p: { liens?: string }) => (f ? <CalculImageGuide f={f} {...p} /> : null),
    // Bloc « source citable » des écarts de prix entre les deux enseignes du site (18/12/2026).
    PrixEnseignes: (p: { sujet?: string; n?: string }) => (f ? <PrixEnseignes f={f} chemin={chemin} {...p} /> : null),
    // Bloc « source citable » d'une caractéristique du catalogue avec le prix du jour (18/12/2026).
    CaracsCitable: (p: { champ?: string; titre?: string; ordre?: string; ids?: string }) => (f ? <CaracsCitable f={f} chemin={chemin} {...p} /> : null),
    // Outils propres à la niche (lib/gc/profil.ts) : échelle de fermeté, simulateur… sur Quel matelas choisir.
    ...(profilDeFiches(f).mdx?.(f) ?? {}),
  }
}

/** `opts.chemin` : adresse de la page (lien du bloc « source citable »). */
export async function corpsGuide(source: string, f: FichesSite | null = null, opts: OptionsRythme & { chemin?: string } = {}): Promise<ReactNode> {
  const { content } = await compileMDX({ source: rythmer(source, f, opts), options: { mdxOptions: { remarkPlugins: [remarkGfm] } }, components: composants(f, opts.chemin) })
  return content
}
