/**
 * EtiquettesFiltres — filtres actifs au-dessus de la grille, chacun retirable d'un toucher (« Mammotion × »).
 * Boutons : sans JavaScript, ils sont cachés (.cr-js) ; l'adresse filtrée reste lisible dans les boutons repliés.
 */
import type { GroupeFiltre } from '@/lib/collection-robots'

type Props = {
  groupes: GroupeFiltre[]
  choix: Record<string, string[]>
  onRetirer: (g: GroupeFiltre, o: string) => void
}

export function EtiquettesFiltres({ groupes, choix, onRetirer }: Props) {
  const actifs = groupes.flatMap((g) => (choix[g.id] ?? []).map((id) => ({ g, id, label: g.options.find((o) => o.id === id)?.label ?? id })))
  if (!actifs.length) return null
  return (
    <ul className="cr-actifs cr-js" aria-label="Filtres choisis">
      {actifs.map(({ g, id, label }) => (
        <li key={`${g.id}:${id}`}>
          <button type="button" onClick={() => onRetirer(g, id)} aria-label={`Retirer le filtre ${label}`}>
            {label}
            <span aria-hidden="true">×</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
