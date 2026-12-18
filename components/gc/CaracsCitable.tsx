/**
 * <CaracsCitable champ="systeme" … /> dans un guide MDX du gabarit C (18/12/2026) : bloc « source citable » d'une
 * caractéristique lue sur les fiches officielles (catalogue), avec le prix le plus bas du relevé du jour
 * (lib/gc/caracs-citable.ts). Rendu serveur, modèle lié à sa fiche, boutons Copier / Intégrer / Citer, JSON-LD Dataset.
 * Rien si moins de 3 modèles ont à la fois la valeur et un prix daté.
 */
import Link from 'next/link'
import { produitsA, valeurA } from '@/lib/ga/donnees'
import { avecPrix, offresV2 } from '@/lib/gc/v2'
import { jeuCaracs } from '@/lib/gc/caracs-citable'
import { SourceCitable } from '@/components/citable/SourceCitable'
import { niche } from '@/niche.config'
import type { FichesSite } from '@/niches/types'

type Props = { f: FichesSite; chemin: string; champ?: string; titre?: string; ordre?: string; ids?: string }

export function CaracsCitable({ f, chemin, champ = '', titre, ordre, ids }: Props) {
  const label = f.caracteristiques.find((c) => c.id === champ)?.label
  if (!label) return null
  const choisis = ids ? new Set(ids.split(',').map((x) => x.trim())) : null
  const lignes = produitsA(f).filter((x) => !choisis || choisis.has(x.p.id)).map((x) => ({ nom: x.nom, href: x.href, valeur: valeurA(f, x.p, champ), offres: avecPrix(offresV2(f, x.p)) }))
  const jeu = jeuCaracs(lignes, {
    titre: titre ?? `${label} et prix du jour`,
    description: `${label} lu sur la fiche officielle de chaque modèle, prix le plus bas relevé par ${niche.siteName} chez les marchands suivis, hors frais de livraison.`,
    colonne: label,
    ordre: ordre?.split('|'),
  })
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
