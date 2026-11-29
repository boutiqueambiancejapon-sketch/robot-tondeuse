/**
 * TriRobots — bouton replié « Trier ▾ » de la barre des filtres : note, prix ou surface, un seul choix.
 * Le champ appartient au formulaire GET `form` (tri par le serveur sans JavaScript).
 */
import type { Tri } from '@/lib/collection-robots'
import { Deroulant } from './Deroulant'

type Props = { tris: { id: Tri; label: string }[]; tri: Tri; form: string; onTrier: (t: Tri) => void }

export function TriRobots({ tris, tri, form, onTrier }: Props) {
  return (
    <Deroulant label="Trier" sorte="liste" droite className="cr-dd--tri">
      <fieldset className="cr-groupe">
        <legend className="sr-only">Trier par</legend>
        {tris.map((t) => (
          <label key={t.id} className={tri === t.id ? 'on' : undefined}>
            <input type="radio" name="tri" value={t.id} form={form} checked={tri === t.id} onChange={() => onTrier(t.id)} />
            <span>{t.label}</span>
          </label>
        ))}
      </fieldset>
    </Deroulant>
  )
}
