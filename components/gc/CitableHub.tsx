/**
 * Bloc « source citable » des hubs du gabarit C (pilote du 16/12/2026, pages listées dans SiteC.citables).
 * `jeuHub` : le jeu de données d'une liste (note au barème, caractéristiques des fiches, prix et date du relevé) ;
 * `SectionCitableHub` : la section pour les sites sans comparatif à badges (vidéoprojecteur, TV). Rien d'inventé :
 * une ligne n'entre que si le modèle a un prix relevé, la colonne Note disparaît si aucun modèle n'est noté.
 */
import Link from 'next/link'
import { euros, noteFr, type ProduitA } from '@/lib/ga/donnees'
import { avecPrix, offresV2, prixV2 } from '@/lib/gc/v2'
import { profilC } from '@/lib/gc/profil'
import type { FichesSite, ProduitCatalogue } from '@/niches/types'
import { SourceCitable } from '@/components/citable/SourceCitable'
import { dateCourte, type JeuCitable } from '@/lib/citable'
import { estNl, fx } from '@/lib/i18n/langue'
import { niche } from '@/niche.config'
import { insecables } from '@/lib/gc/insecables'

/** Les modèles d'une liste qui ont un prix relevé, notés d'abord (par note), puis par prix ; 8 au plus. */
export function lignesHub(f: FichesSite, items: ProduitA[], n = 8): ProduitA[] {
  const prix = (x: ProduitA) => prixV2(f, x.p) ?? Infinity
  const l = items.filter((x) => avecPrix(offresV2(f, x.p))[0])
  return [...l.filter((x) => x.note.note !== null).sort((a, b) => (b.note.note ?? 0) - (a.note.note ?? 0) || prix(a) - prix(b)), ...l.filter((x) => x.note.note === null).sort((a, b) => prix(a) - prix(b))].slice(0, n)
}

export function jeuHub(f: FichesSite, xs: ProduitA[], colonnes: (p: ProduitCatalogue) => [string, string][], titre: string): JeuCitable | null {
  if (xs.length < 3) return null
  const notes = xs.some((x) => x.note.note !== null)
  const cols = colonnes(xs[0]!.p).map(([k]) => k)
  const rangs = xs.map((x) => {
    const o = avecPrix(offresV2(f, x.p))[0]!
    const note = notes ? [x.note.note !== null ? `${noteFr(x.note.note)}/10` : '–'] : []
    return { o, l: [x.nom, ...note, ...colonnes(x.p).map(([, v]) => String(v)), euros(o.prix as number).replace(/\s€$/, "\u00a0€"), o.marchand, o.date ? dateCourte(o.date, estNl() ? 'nl' : 'fr') : '–'] }
  })
  const dates = rangs.map((r) => r.o.date?.slice(0, 10)).filter((d): d is string => Boolean(d)).sort()
  if (!dates.length) return null
  return {
    titre,
    description: notes
      ? fx(`Note sur 10 calculée par ${niche.siteName} selon son barème, à partir des fiches officielles des fabricants ; prix relevés chez les marchands.`, `Score op 10 berekend door ${niche.siteName} volgens zijn puntensysteem, op basis van de officiële fiches; prijzen gecontroleerd bij de winkels.`)
      : fx(`Caractéristiques lues sur les fiches officielles et prix relevés chez les marchands par ${niche.siteName}.`, `Kenmerken uit de officiële fiches en prijzen gecontroleerd bij de winkels door ${niche.siteName}.`),
    date: dates[dates.length - 1]!,
    debut: dates[0],
    colonnes: [fx('Modèle', 'Model'), ...(notes ? [fx('Note', 'Score')] : []), ...cols, fx('Prix', 'Prijs'), fx('Marchand', 'Winkel'), fx('Relevé le', 'Gecontroleerd op')],
    lignes: rangs.map((r) => r.l),
  }
}

/** Section des hubs sans comparatif à badges : H2, tableau citable (modèle lié à sa fiche), boutons et Dataset. */
export function SectionCitableHub({ f, items, nom, chemin }: { f: FichesSite; items: ProduitA[]; nom: string; chemin: string }) {
  const xs = lignesHub(f, items)
  const titre = xs.some((x) => x.note.note !== null) ? fx(`${nom} : notes et prix relevés`, `${nom}: scores en prijzen`) : fx(`${nom} : prix relevés et caractéristiques`, `${nom}: prijzen en kenmerken`)
  const specs = (p: ProduitCatalogue): [string, string][] => [[fx('Caractéristiques', 'Kenmerken'), profilC().specs(p)]]
  const jeu = jeuHub(f, xs, specs, titre)
  if (!jeu) return null
  const hrefs = new Map(xs.map((x) => [x.nom, x.href]))
  const tableau = (
    <div className="defile">
      <table className="tableau citable-tableau">
        <thead>
          <tr>
            {jeu.colonnes.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jeu.lignes.map((l) => (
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
  )
  return (
    <section className="h-bande h-bande-b citable-hub" aria-labelledby="h-citable">
      <h2 id="h-citable">{insecables(titre)}</h2>
      <SourceCitable jeu={jeu} chemin={chemin} titre={false}>
        {tableau}
      </SourceCitable>
    </section>
  )
}
