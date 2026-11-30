/** Prix Amazon daté du gabarit A (relevé de moins de 24 h), sinon rien d'affiché à la place d'un prix. */
import { dateFr, euros } from '@/lib/ga/format'

export function PrixA({ prix, date, court = false }: { prix: number | null | undefined; date: string | null | undefined; court?: boolean }) {
  if (!prix || !date) return <span className="prix">prix sur Amazon</span>
  return (
    <span className="prix">
      {euros(prix)}
      {!court && <small> · Amazon, {dateFr(date)}</small>}
    </span>
  )
}
