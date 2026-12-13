/**
 * Liens vers les comparatifs « X vs Y » d'une fiche de Quelle TV choisir (13/12/2026) : tout duel où figure la série du
 * modèle (LG C6 en 55 pouces mène à « LG C6 vs Samsung S95H », écrit en 65 pouces). Rien si la série n'a pas de duel.
 */
import Link from 'next/link'
import duels from '@/niches/tv-be/duels.json'
import { fx } from '@/lib/i18n/langue'

/** Série d'une fiche : son identifiant sans la taille (« lg-c6-55 » → « lg-c6 »). */
const serieDe = (id: string) => id.replace(/-\d+$/, '')

export const duelsDe = (id: string) => duels.filter((d) => d.a.serie === serieDe(id) || d.b.serie === serieDe(id))

export function DuelsFiche({ id }: { id: string }) {
  const l = duelsDe(id)
  if (!l.length) return null
  return (
    <p className="tv-duels-fiche">
      {fx('Face à sa rivale : ', 'Tegenover de concurrent: ')}
      {l.map((d, i) => (
        <span key={d.slug}>
          {i ? ' · ' : ''}
          <Link href={`/${d.slug}`}>
            {d.a.nom} vs {d.b.nom} ({d.taille} {fx('pouces', 'inch')})
          </Link>
        </span>
      ))}
    </p>
  )
}
