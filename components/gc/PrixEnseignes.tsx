/**
 * <PrixEnseignes /> dans un guide MDX du gabarit C (18/12/2026) : bloc « source citable » des plus gros écarts de prix
 * entre les deux enseignes du site, tiré du relevé du jour (lib/gc/prix-enseignes.ts). Rendu serveur, modèle lié à sa
 * fiche, boutons Copier / Intégrer / Citer et JSON-LD Dataset. Rien si moins de 3 écarts.
 */
import Link from 'next/link'
import { produitsA } from '@/lib/ga/donnees'
import { avecPrix, offresV2 } from '@/lib/gc/v2'
import { jeuPrixEnseignes } from '@/lib/gc/prix-enseignes'
import { SourceCitable } from '@/components/citable/SourceCitable'
import { niche } from '@/niche.config'
import { estNl } from '@/lib/i18n/langue'
import type { FichesSite } from '@/niches/types'

export function PrixEnseignes({ f, chemin, sujet, n }: { f: FichesSite; chemin: string; sujet?: string; n?: string }) {
  const lignes = produitsA(f).map((x) => ({ nom: x.nom, href: x.href, offres: avecPrix(offresV2(f, x.p)) }))
  const jeu = jeuPrixEnseignes(lignes, { n: Number(n) || 8, langue: estNl() ? 'nl' : 'fr', site: niche.siteName, sujet: sujet ?? niche.siteName })
  if (!jeu) return null
  const { hrefs, ...donnees } = jeu
  return (
    <SourceCitable jeu={donnees} chemin={chemin}>
      <div className="defile">
        <table className="tableau citable-tableau">
          <thead>
            <tr>
              {donnees.colonnes.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {donnees.lignes.map((l) => (
              <tr key={String(l[0])}>
                <th scope="row">
                  <Link href={hrefs.get(String(l[0])) ?? chemin}>{l[0]}</Link>
                </th>
                {l.slice(1).map((v, k) => (
                  <td key={k}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SourceCitable>
  )
}
