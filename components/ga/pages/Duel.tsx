/** Duel du gabarit A : 2 gammes côte à côte, radar superposé, tableau des seules différences, verdict tiré des chiffres. */
import Link from 'next/link'
import { axesA, valeurA, type ProduitA } from '@/lib/ga/donnees'
import { euros, noteFr } from '@/lib/ga/format'
import type { FichesSite } from '@/niches/types'
import { BoutonAmazon } from '../Lien'
import { NoteA } from '../Note'
import { PhotoA } from '../Photo'
import { RadarA } from '../Radar'

/** Titre du duel, 65 signes au plus (règle du propriétaire) : question complète, puis sans « lequel choisir », puis sans
 *  la marque répétée dans le second nom. */
export const titreDuel = (x: ProduitA, y: ProduitA) => {
  const court = y.p.marque && y.nom.startsWith(`${x.p.marque} `) && x.p.marque === y.p.marque ? y.nom.slice(x.p.marque.length + 1) : y.nom
  return [`${x.nom} ou ${y.nom} : lequel choisir ?`, `${x.nom} ou ${y.nom} ?`].find((t) => t.length <= 65) ?? `${x.nom} ou ${court} ?`
}

function verdict(x: ProduitA, y: ProduitA): string {
  const nx = x.note.note
  const ny = y.note.note
  if (nx === null || ny === null) return `Pas de verdict chiffré : ${nx === null ? x.nom : y.nom} publie trop peu de caractéristiques pour être noté.`
  if (nx === ny) return `Même note (${noteFr(nx)}/10) : départagez-les au prix et à la hauteur sous vos meubles.`
  const [g, p] = nx > ny ? [x, y] : [y, x]
  const ecart = g.p.prix_eur && p.p.prix_eur ? g.p.prix_eur - p.p.prix_eur : null
  const prix = ecart === null ? '' : ecart > 0 ? ` Il coûte ${euros(ecart)} de plus sur Amazon.` : ` Il coûte aussi ${euros(-ecart)} de moins sur Amazon.`
  return `Le ${g.nom} est mieux noté : ${noteFr(g.note.note as number)}/10 contre ${noteFr(p.note.note as number)}/10.${prix}`
}

export function DuelA({ f, x, y }: { f: FichesSite; x: ProduitA; y: ProduitA }) {
  const lignes = f.caracteristiques
    .map((c) => ({ label: c.label, a: valeurA(f, x.p, c.id) ?? 'non publié', b: valeurA(f, y.p, c.id) ?? 'non publié' }))
    .filter((l) => l.a !== l.b)
  const series = [x.serie, y.serie].filter((s): s is NonNullable<typeof s> => s !== null)
  return (
    <main className="wrap" id="main-content">
      <p className="crumb">
        <Link href="/">Accueil</Link> › Duel
      </p>
      <h1 className="h1-page">{titreDuel(x, y)}</h1>
      <p className="intro">{verdict(x, y)}</p>
      <div className="duel">
        {[x, y].map((z) => (
          <div key={z.p.id} className="duel-c">
            <PhotoA src={z.p.image} nom={z.nom} marque={z.p.marque} taille={200} />
            <Link href={z.href}>
              <b>{z.nom}</b>
            </Link>
            <NoteA note={z.note.note} />
            <span className="meta">{z.p.prix_eur ? euros(z.p.prix_eur) : 'prix sur Amazon'}</span>
            <BoutonAmazon asin={z.p.asin as string} texte="Voir sur Amazon" classe="btn petit" />
          </div>
        ))}
      </div>
      {series.length === 2 && <RadarA axes={axesA(f)} series={series} total={f.catalogue.length} titre="Les deux robots sur le même radar" />}
      <table className="spec">
        <caption className="k">Seulement ce qui diffère</caption>
        <thead>
          <tr>
            <th scope="col"> </th>
            <th scope="col">{x.p.modele}</th>
            <th scope="col">{y.p.modele}</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.label}>
              <th scope="row">{l.label}</th>
              <td>{l.a}</td>
              <td>{l.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
