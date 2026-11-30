/**
 * AutresModeles — sous la grille de /robots-tondeuses : les robots de la base sans photo ni fiche Amazon (consigne du
 * propriétaire, 30/11/2026 : « aucun produit sans photo »). Ils ne sont plus en carte ; on les garde ici, rangés par marque,
 * avec un lien vers leur fiche quand elle existe. Repliée par défaut pour ne pas allonger la page sur téléphone.
 */
import Link from 'next/link'

type Modele = { id: string; nom: string; href?: string; marque: string }

export function AutresModeles({ modeles }: { modeles: Modele[] }) {
  if (!modeles.length) return null
  const parMarque = new Map<string, Modele[]>()
  for (const m of modeles) parMarque.set(m.marque, [...(parMarque.get(m.marque) ?? []), m])
  return (
    <details className="cr-autres">
      <summary>Autres modèles, non vendus sur Amazon ({modeles.length})</summary>
      <p className="g-meta">
        Introuvables sur Amazon.fr à ce jour : pas de photo ni de bouton d’achat, donc pas de carte. Leur fiche reste lisible.
      </p>
      <ul>
        {[...parMarque].map(([marque, liste]) => (
          <li key={marque}>
            <b>{marque}</b> :{' '}
            {liste.map((m, i) => (
              <span key={m.id}>
                {i ? ', ' : ''}
                {m.href ? <Link href={m.href}>{m.nom.replace(`${marque} `, '')}</Link> : m.nom.replace(`${marque} `, '')}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </details>
  )
}
