/**
 * AutresFiches — Server Component. En bas du classement général : les robots qui ont une page « Avis » tirée de la base
 * (/avis-<id>) et que le classement ne cite pas. Règle de l'Architecte produits : chaque avis est relié depuis au moins un
 * classement. Liste (pas de tableau) pour rester lisible à 390 px. Rien si tous les avis sont déjà cités.
 */
import Link from 'next/link'
import { noteFr, noteObjective } from '@/lib/note-objective'
import type { ProduitCite } from '@/lib/produits-cites'
import { BASE, gammeDe, robotDe, slugsAvisBase } from '@/lib/server/avis-base'
import { sourcePrix } from '@/lib/carte-marche-robots'
import { robotCite } from './PodiumArticle'
import { citeDans } from '@/lib/lien-exact'

/** Classement qui porte la liste : le classement général du site. */
export const CLASSEMENT_GLOBAL = 'meilleur-robot-tondeuse-2026'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

export function AutresFiches({ produits, contenu }: { produits: ProduitCite[]; contenu: string }) {
  const cites = new Set(produits.map(robotCite).map((r) => r?.id))
  const lignes = slugsAvisBase()
    .filter((slug) => !citeDans(contenu, slug))
    .map((slug) => ({ slug, r: robotDe(slug) }))
    .filter((x): x is { slug: string; r: (typeof BASE)[number] } => Boolean(x.r) && !cites.has(x.r?.id))
    .map((x) => ({ ...x, n: noteObjective(x.r) }))
    .sort((a, b) => (b.n.note ?? 0) - (a.n.note ?? 0) || (b.r.prix_eur ?? 0) - (a.r.prix_eur ?? 0))
  if (lignes.length === 0) return null

  return (
    <section className="sec" aria-labelledby="autres-fiches">
      <h2 id="autres-fiches" className="h-md">
        Les {lignes.length} autres robots qui ont une fiche
      </h2>
      <p>
        Absents de ce classement, ces modèles ont chacun leur page : note sur 10 tirée de la fiche officielle, radar face aux rivaux et
        limites. Classés par note. Le site n’a pas essayé ces robots.
      </p>
      <ul>
        {lignes.map(({ slug, r, n }) => (
          <li key={slug}>
            <Link href={`/${slug}`} className="lnk">
              {gammeDe(slug)?.nom ?? `${r.marque} ${r.modele}`}
            </Link>
            {' : '}
            {n.note !== null ? `${noteFr(n.note)}/10${n.confiance < 100 ? ' (provisoire)' : ''}` : 'sans note'}
            {r.prix_eur ? `, ${nf.format(r.prix_eur)} €` : ''}
            {r.surface_m2 ? `, ${nf.format(r.surface_m2)} m²` : ''}
          </li>
        ))}
      </ul>
      <p>
        <small>{sourcePrix(lignes.map((x) => x.r))}</small>
      </p>
    </section>
  )
}
