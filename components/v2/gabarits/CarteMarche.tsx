/**
 * CarteMarche — un point par produit : prix en abscisse (échelle logarithmique), note sur 10 en ordonnée
 * (tasks/usine-produits.md § Positionnement, point 3). SVG rendu par le serveur, aucun JS. Produits de la page à la couleur
 * d'accent, le reste du marché en gris ; cercle vide = note provisoire. Survol : bulle native (<title>). Tableau en secours.
 * Calculs : lib/modele/carte-marche.ts. Styles : .g-carte de app/v2-gabarits.css.
 */
import Link from 'next/link'
import { CADRE, echelles, etiquettes, prixCourt, resumeCarte, type PointMarche } from '@/lib/modele/carte-marche'

type Props = {
  points: PointMarche[]
  /** « robots de l'article », « robots Kress » : nom des points en couleur, au pluriel. */
  vedettes: string
  /** « robots de la base » : nom des points gris. */
  autres: string
  /** Source et date des prix, écrites sous la carte. */
  source: string
  titre?: string
  id?: string
}

const fr = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
const bulle = (p: PointMarche) => `${p.nom} : ${fr(p.note)}/10${p.provisoire ? ' (provisoire)' : ''}, ${prixCourt(p.prix)}`

export function CarteMarche({ points, vedettes, autres, source, titre = 'La carte du marché', id = 'carte-marche' }: Props) {
  const v = points.filter((p) => p.vedette)
  const e = echelles(points)
  if (!e || v.length < 2) return null
  const decor = points.filter((p) => !p.vedette)
  const bas = CADRE.h - CADRE.b
  const provisoires = v.some((p) => p.provisoire)
  return (
    <section className="g-sec g-carte" aria-labelledby={id}>
      <h2 id={id} className="g-h2">
        {titre}
      </h2>
      <p className="g-meta">Prix en bas, note sur 10 à gauche. Les bonnes affaires sont en haut à gauche : bonne note, petit prix.</p>
      <figure className="g-carte__fig">
        <svg viewBox={`0 0 ${CADRE.w} ${CADRE.h}`} role="img" aria-label={resumeCarte(points, vedettes)} className="g-carte__svg">
          {e.gradY.map((n) => (
            <g key={`y${n}`}>
              <line x1={CADRE.l} x2={CADRE.w - CADRE.r} y1={e.y(n)} y2={e.y(n)} className="g-carte__grille" />
              <text x={CADRE.l - 6} y={e.y(n) + 4} textAnchor="end" className="g-carte__axe">
                {n}
              </text>
            </g>
          ))}
          {e.gradX.map((p) => (
            <text key={`x${p}`} x={e.x(p)} y={bas + 16} textAnchor={e.x(p) > CADRE.w - 30 ? 'end' : 'middle'} className="g-carte__axe">
              {prixCourt(p)}
            </text>
          ))}
          <line x1={CADRE.l} x2={CADRE.w - CADRE.r} y1={bas} y2={bas} className="g-carte__base" />
          {decor.map((p) => (
            <circle key={p.id} cx={e.x(p.prix)} cy={e.y(p.note)} r={3} className="g-carte__autre">
              <title>{bulle(p)}</title>
            </circle>
          ))}
          {v.map((p) => {
            const point = (
              <g className="g-carte__v">
                <circle cx={e.x(p.prix)} cy={e.y(p.note)} r={12} className="g-carte__cible" />
                <circle cx={e.x(p.prix)} cy={e.y(p.note)} r={5} className={p.provisoire ? 'g-carte__pt g-carte__pt--vide' : 'g-carte__pt'} />
                <title>{bulle(p)}</title>
              </g>
            )
            return p.href ? (
              <a key={p.id} href={p.href} aria-label={bulle(p)}>
                {point}
              </a>
            ) : (
              <g key={p.id}>{point}</g>
            )
          })}
          {etiquettes(v, e).map((t) => (
            <text key={t.id} x={t.x} y={t.y} textAnchor={t.ancre} className="g-carte__lbl">
              {t.texte}
            </text>
          ))}
        </svg>
        <ul className="g-carte__leg">
          <li>
            <span className="g-carte__puce" aria-hidden="true" /> {v.length} {vedettes}
          </li>
          {provisoires ? (
            <li>
              <span className="g-carte__puce g-carte__puce--vide" aria-hidden="true" /> note provisoire : un critère n’est pas publié
            </li>
          ) : null}
          {decor.length ? (
            <li>
              <span className="g-carte__puce g-carte__puce--autre" aria-hidden="true" /> {decor.length} autres {autres}
            </li>
          ) : null}
        </ul>
        <figcaption className="g-note">
          {source} L’axe des prix se resserre vers le haut : de 1 000 à 2 000 € prend autant de place que de 2 000 à 4 000 €. La note suit le barème public
          du site, qui compte aussi le prix : ce n’est pas un avis.
        </figcaption>
      </figure>
      <details className="g-carte__tab">
        <summary>Voir les chiffres de la carte</summary>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Modèle</th>
                <th scope="col">Note</th>
                <th scope="col">Prix</th>
              </tr>
            </thead>
            <tbody>
              {[...v]
                .sort((a, b) => b.note - a.note || a.prix - b.prix)
                .map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.href ? <Link href={p.href}>{p.nom}</Link> : p.nom}</th>
                    <td>
                      {fr(p.note)}/10{p.provisoire ? ' *' : ''}
                    </td>
                    <td>{prixCourt(p.prix)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {provisoires ? <p className="g-note">* Note provisoire : au moins un critère du barème n’est pas publié par la marque.</p> : null}
      </details>
    </section>
  )
}
