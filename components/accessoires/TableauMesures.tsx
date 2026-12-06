/**
 * Tableau des mesures publiées des produits du site face aux accessoires de la page : dimensions (abris) ou poids
 * (supports). Seuls les produits mesurés par leur fabricant y entrent ; sources en texte, sans lien sortant.
 */
import Link from 'next/link'
import type { ArticleAffiche } from '@/lib/accessoires/calcul'
import type { Principal, RubriqueAccessoires } from '@/lib/accessoires/types'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

export function TableauMesures({ r, articles, principaux, marque }: { r: RubriqueAccessoires; articles: ArticleAffiche[]; principaux: Principal[]; marque?: string }) {
  const dim = r.compat?.mode === 'dimensions'
  const lignes = principaux.filter((p) => (!marque || p.marque === marque) && (dim ? p.longueur_cm && p.largeur_cm && p.hauteur_cm : p.poids_kg))
  if (!lignes.length) return null
  const marge = r.compat?.mode === 'dimensions' ? `${r.compat.marge_cm} cm de marge en longueur et en largeur, ${r.compat.margeHaut_cm} cm en hauteur` : `une charge annoncée au moins ${r.compat?.marge_pct ?? 0} % au-dessus du poids`
  return (
    <section>
      <h2>{dim ? `Mesures publiées des modèles et ${r.des} qui conviennent` : `Poids publié des modèles et ${r.des} qui conviennent`}</h2>
      <p>Règle de calcul : {marge}. Sans mesure dans le titre du vendeur, un article n’est compté pour aucun modèle.</p>
      <div className="acc-defile">
        <table className="acc-tableau">
          <thead>
            <tr><th scope="col">Modèle</th><th scope="col">{dim ? 'L × l × H' : 'Poids'}</th><th scope="col">{r.des.charAt(0).toUpperCase() + r.des.slice(1)} qui conviennent</th></tr>
          </thead>
          <tbody>
            {lignes.map((p) => (
              <tr key={p.id}>
                <th scope="row"><Link href={p.href}>{p.nom}</Link></th>
                <td>{dim ? `${nf.format(p.longueur_cm!)} × ${nf.format(p.largeur_cm!)} × ${nf.format(p.hauteur_cm!)} cm` : `${nf.format(p.poids_kg!)} kg`}</td>
                <td>{articles.filter((a) => a.compatibles.some((c) => c.id === p.id)).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="acc-doux">Mesures lues sur la fiche officielle de chaque fabricant{lignes[0]?.source ? ` (${[...new Set(lignes.map((p) => p.source?.lu_le).filter(Boolean))].map((d) => new Date(d!).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' })).join(', ')})` : ''}.</p>
    </section>
  )
}
