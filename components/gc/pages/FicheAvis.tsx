/**
 * Blocs de la fiche « page avis » du gabarit C (propriétaire, 07/12/2026) : en-tête (H1 « Avis … », ligne des sources,
 * note, pastilles), points forts et défauts, « Faut-il acheter … ? » et tests publiés par la presse. Textes : lib/gc/avis.ts.
 * Le mot « test » n'apparaît que dans la section presse ; jamais d'essai du site.
 */
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { datePresse, du, fautAcheterC, le, pastillesC, pointsC, sourceLigneC } from '@/lib/gc/avis'
import { dateFr, noteFr } from '@/lib/ga/format'
import type { FichesSite, TestPresse } from '@/niches/types'
import { Non, Oui } from '../Pop'

export function EnteteAvis({ f, x, presse }: { f: FichesSite; x: ProduitA; presse: TestPresse[] }) {
  const ligne = sourceLigneC(x, presse)
  const notes = produitsA(f).filter((y) => y.note.note !== null).length
  return (
    <div className="fh-titre">
      <div className="marque doux">{x.p.marque}</div>
      <h1>Avis {x.nom}</h1>
      {ligne && <p className="fh-sources doux">{ligne}</p>}
      <div className="fh-note">
        {x.note.note !== null ? (
          <>
            <span className="fh-chiffre num">
              <b>{noteFr(x.note.note)}</b>/10
            </span>
            <span className="doux">{x.rang ? `${x.rang === 1 ? '1er' : `${x.rang}e`} sur ${notes} modèles notés` : 'au barème du site'}</span>
          </>
        ) : (
          <span className="doux">Pas de note : trop de chiffres non publiés</span>
        )}
      </div>
      <ul className="pastilles" aria-label="Points clés">
        {pastillesC(x).map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  )
}

export function PointsAvis({ f, x }: { f: FichesSite; x: ProduitA }) {
  const { forts, defauts } = pointsC(f, x)
  if (!forts.length && !defauts.length) return null
  return (
    <section className="fh-points" aria-labelledby="points">
      <h2 id="points">Quels sont ses points forts et ses défauts&nbsp;?</h2>
      <div className="pf">
        {forts.length > 0 && (
          <ul className="pf-liste pf-plus" aria-label="Points forts">
            {forts.map((t) => (
              <li key={t}>
                <Oui />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
        {defauts.length > 0 && (
          <ul className="pf-liste pf-moins" aria-label="Défauts">
            {defauts.map((t) => (
              <li key={t}>
                <Non />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function AcheterAvis({ f, x, pour, contre }: { f: FichesSite; x: ProduitA; pour: string | null; contre: string | null }) {
  const a = fautAcheterC(f, x)
  // Le modèle moins cher et mieux noté est déjà cité dans la réponse : pas une deuxième fois dans « Passez votre chemin si ».
  const non = a.comparaison && contre?.startsWith('Vous voulez dépenser moins') ? null : contre
  return (
    <section className="sect" aria-labelledby="acheter">
      <h2 id="acheter">Faut-il acheter {le(x.nom)}&nbsp;?</h2>
      <p className="marge">
        {a.intro}
        {a.comparaison ? ` ${a.comparaison}` : ''}
      </p>
      <div className="pourqui">
        {pour && (
          <div>
            <Oui />
            <h3>Achetez-le si</h3>
            <p>{pour}</p>
          </div>
        )}
        {non && (
          <div>
            <Non />
            <h3>Passez votre chemin si</h3>
            <p>{non}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export function PresseAvis({ x, presse }: { x: ProduitA; presse: TestPresse[] }) {
  if (!presse.length) return null
  return (
    <section className="sect" aria-labelledby="presse">
      <h2 id="presse">Que disent les tests {du(x.nom)}&nbsp;?</h2>
      <ul className="presse">
        {presse.map((t) => {
          const pub = datePresse(t.date)
          return (
            <li key={t.url}>
              <div className="presse-tete">
                <b>{t.media}</b>
                {t.note && <span className="presse-note num">{t.note}</span>}
              </div>
              <p>{t.resume}</p>
              <p className="presse-pied doux">
                <a href={t.url} rel="nofollow noopener noreferrer" target="_blank">
                  Lire le test sur {t.media}
                </a>
                {pub ? ` · publié ${/^\d/.test(pub) ? 'le ' : 'en '}${pub}` : ''} · lu le {dateFr(t.lu_le)}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
