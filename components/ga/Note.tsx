/** Note sur 10 du gabarit A ; sans note (moins de 60 % des points publiés), « — » et la raison, jamais un chiffre deviné. */
import { noteFr } from '@/lib/ga/format'

export function NoteA({ note, classe = 'sc' }: { note: number | null; classe?: string }) {
  if (note === null) return <span className={classe} title="Trop peu de caractéristiques publiées pour noter">—<small>/10</small></span>
  return (
    <span className={classe}>
      {noteFr(note)}
      <small>/10</small>
    </span>
  )
}
