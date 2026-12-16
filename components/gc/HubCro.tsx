/**
 * Blocs de conversion des listes du gabarit C (propriétaire, 08/12/2026 : « c'est plat, 0 CRO »), activés par
 * `profil.listes` : modèle conseillé dans le premier tiers, outil intégré, comparatif à badges, produits qui vont avec
 * (carrousel), 3 modèles en fin de page avec envoi par e-mail, barre d'achat collante. Les cartes reçoivent le modèle
 * tel que la liste le voit (prix dans la taille de la page). Badges calculés sur la liste, jamais inventés.
 */
import Link from 'next/link'
import { euros, noteFr, type ProduitA } from '@/lib/ga/donnees'
import { carteProduit } from '@/lib/gc/cartes'
import { avecPrix, offresV2, prixV2, type OffreV2 } from '@/lib/gc/v2'
import type { ListesC } from '@/lib/gc/profil'
import type { FichesSite } from '@/niches/types'
import { ModelesParEmail } from '@/components/alertes/Alertes'
import { Carte } from './Carte'
import { CarteModele } from './GuideBlocs'
import { BarreAchatGuide } from './pages/GuideAchat'
import { insecables } from '@/lib/gc/insecables'
import { SourceCitable } from '@/components/citable/SourceCitable'
import { fx } from '@/lib/i18n/langue'
import { jeuHub } from './CitableHub'

const prix = (f: FichesSite, x: ProduitA) => prixV2(f, x.p)
const avecOffre = (f: FichesSite, xs: ProduitA[]) => xs.filter((x) => avecPrix(offresV2(f, x.p))[0])
const parNote = (f: FichesSite) => (a: ProduitA, b: ProduitA) => (b.note.note ?? -1) - (a.note.note ?? -1) || (prix(f, a) ?? Infinity) - (prix(f, b) ?? Infinity)
const parPrix = (f: FichesSite) => (a: ProduitA, b: ProduitA) => (prix(f, a) ?? Infinity) - (prix(f, b) ?? Infinity)

/** Le modèle mis en avant : le mieux noté avec un prix, sinon le moins cher (et l'étiquette le dit). */
export function choixReco(f: FichesSite, items: ProduitA[]): { x: ProduitA; offre: OffreV2; eti: string } | null {
  const l = avecOffre(f, items)
  // Un modèle noté sous 6/10 n'est pas « conseillé » : on montre alors le moins cher, et l'étiquette le dit.
  const notes = l.filter((x) => x.note.note !== null && x.note.note >= 6).sort(parNote(f))
  const x = notes[0] ?? [...l].sort(parPrix(f))[0]
  if (!x) return null
  return { x, offre: avecPrix(offresV2(f, x.p))[0]!, eti: notes[0] ? `Le mieux noté de la liste, ${noteFr(x.note.note!)}/10` : 'Le moins cher de la liste' }
}

/** Les 3 modèles de fin de page : notés d'abord, puis les moins chers. */
export function troisListe(f: FichesSite, items: ProduitA[]): ProduitA[] {
  const l = avecOffre(f, items)
  const notes = l.filter((x) => x.note.note !== null).sort(parNote(f))
  const reste = l.filter((x) => x.note.note === null).sort(parPrix(f))
  return [...notes, ...reste].slice(0, 3)
}

export function RecoListe({ f, items }: { f: FichesSite; items: ProduitA[] }) {
  const r = choixReco(f, items)
  if (!r) return null
  return <CarteModele f={f} x={r.x} reco={r.eti} />
}

/** Badges calculés sur la liste : mieux noté, moins cher, plus long essai, plus longue garantie, badge du marchand. */
function badges(f: FichesSite, items: ProduitA[], L: ListesC) {
  const l = avecOffre(f, items)
  const max = (k: string) => Math.max(...items.map((x) => (typeof x.p.caracteristiques[k] === 'number' ? (x.p.caracteristiques[k] as number) : -1)))
  const notes = l.filter((x) => x.note.note !== null).sort(parNote(f))
  const bas = [...l].sort(parPrix(f))[0]
  const essaiDe = (p: ProduitA['p']) => (L.essaiDe ? L.essaiDe(p) : typeof p.caracteristiques.essai_nuits === 'number' ? p.caracteristiques.essai_nuits : null)
  const essai = Math.max(-1, ...items.map((x) => essaiDe(x.p) ?? -1))
  const gar = max('garantie_ans')
  const n = (k: string, v: number) => items.filter((x) => x.p.caracteristiques[k] === v).length
  const nEssai = items.filter((x) => essaiDe(x.p) === essai).length
  return (x: ProduitA) =>
    [
      notes[0] === x ? 'Mieux noté' : null,
      bas === x ? 'Prix le plus bas' : null,
      essai > 0 && essaiDe(x.p) === essai && nEssai <= 3 ? `${essai} nuits d’essai` : null,
      gar > 0 && x.p.caracteristiques.garantie_ans === gar && n('garantie_ans', gar) <= 3 ? `Garantie ${gar} ans` : null,
      L.badgeMarchand?.(x.p) ?? null,
    ].filter((b): b is string => Boolean(b))
}

/**
 * Comparatif en tableau des 6 premiers (notés d'abord), avec badges et prix de la liste. `citable` (adresse de la page) :
 * le tableau passe dans le bloc « source citable » (boutons Copier, Intégrer, Citer et JSON-LD Dataset, 16/12/2026).
 */
export function ComparatifListe({ f, items, L, titre, citable }: { f: FichesSite; items: ProduitA[]; L: ListesC; titre: string; citable?: string }) {
  const l = avecOffre(f, items)
  const xs = [...l.filter((x) => x.note.note !== null).sort(parNote(f)), ...l.filter((x) => x.note.note === null).sort(parPrix(f))].slice(0, 6)
  if (xs.length < 3) return null
  const b = badges(f, items, L)
  const cols = L.colonnes(xs[0]!.p).map(([k]) => k)
  const tableau = (
    <div className="defile">
      <table className="tableau h-tableau">
        <thead>
          <tr>
            <th scope="col">{fx('Modèle', 'Model')}</th>
            <th scope="col">{fx('Note', 'Score')}</th>
            {cols.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
            <th scope="col">{fx('Prix', 'Prijs')}</th>
          </tr>
        </thead>
        <tbody>
          {xs.map((x) => {
            const o = avecPrix(offresV2(f, x.p))[0]!
            const bx = b(x)
            return (
              <tr key={x.p.id}>
                <td>
                  <Link href={x.href}>{x.nom}</Link>
                  {bx.length > 0 && (
                    <span className="h-badges">
                      {bx.map((t) => (
                        <span key={t} className="h-badge">
                          {t}
                        </span>
                      ))}
                    </span>
                  )}
                </td>
                <td>{x.note.note !== null ? `${noteFr(x.note.note)}/10` : '–'}</td>
                {L.colonnes(x.p).map(([k, v]) => (
                  <td key={k}>{v}</td>
                ))}
                <td className="h-prix">
                  <strong>{euros(o.prix as number)}</strong>
                  <a className="h-voir" rel="sponsored nofollow noopener" target="_blank" href={o.go}>
                    {fx('Voir', 'Bekijk')}
                  </a>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
  const jeu = citable ? jeuHub(f, xs, L.colonnes, titre) : null
  return (
    <section className="h-bande h-bande-b" aria-labelledby="h-comparatif">
      <h2 id="h-comparatif">{insecables(titre)}</h2>
      {jeu ? (
        <SourceCitable jeu={jeu} chemin={citable!} titre={false}>
          {tableau}
        </SourceCitable>
      ) : (
        tableau
      )}
      <p className="maj">{fx('Badges calculés sur cette liste ; « Nouveauté » est le badge affiché par le marchand.', 'Badges berekend op deze lijst; „Nieuw” is de badge van de winkel.')}</p>
    </section>
  )
}

export function ComplementListe({ f, c }: { f: FichesSite; c: { titre: string; texte: string; items: ProduitA[]; href?: string } }) {
  if (c.items.length < 3) return null
  return (
    <section className="h-bande h-bande-a" aria-labelledby="h-complement">
      <h2 id="h-complement">{insecables(c.titre)}</h2>
      <p>{c.texte}</p>
      <div className="g-defile" role="list">
        {c.items.slice(0, 10).map((x) => (
          <div role="listitem" key={x.p.id}>
            <Carte d={{ ...carteProduit(f, x), cmp: false }} />
          </div>
        ))}
      </div>
      {c.href && (
        <p className="g-trois-hub">
          <Link className="btn btn-ligne" href={c.href}>
            Voir toute la liste
          </Link>
        </p>
      )}
    </section>
  )
}

export function TroisListe({ f, items, titre }: { f: FichesSite; items: ProduitA[]; titre: string }) {
  const xs = troisListe(f, items)
  if (xs.length < 3) return null
  return (
    <section className="g-trois" id="trois-modeles" aria-labelledby="trois-modeles-titre">
      <h2 id="trois-modeles-titre">{insecables(titre)}</h2>
      <p className="g-trois-intro">{xs.every((x) => x.note.note !== null) ? 'Les 3 mieux notés de cette page, avec leur prix relevé.' : 'Les mieux notés de cette page, puis les moins chers, avec leur prix relevé.'}</p>
      <div className="g-trois-liste">
        {xs.map((x) => (
          <CarteModele key={x.p.id} f={f} x={x} />
        ))}
      </div>
      <ModelesParEmail ids={xs.map((x) => x.p.id)} />
    </section>
  )
}

export function OutilListe({ titre, children }: { titre: string; children: React.ReactNode }) {
  if (!children) return null
  return (
    <section className="h-bande h-bande-a h-outil" aria-label={titre}>
      {children}
    </section>
  )
}

export function BarreListe({ f, items }: { f: FichesSite; items: ProduitA[] }) {
  const r = choixReco(f, items)
  return r ? <BarreAchatGuide x={r.x} offre={r.offre} /> : null
}

/** Sections de texte en bandes colorées numérotées (même rythme que les guides) : le composant commun des pages. */
export { Sections as SectionsBandes } from './pages/Liste'
