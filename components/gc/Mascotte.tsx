/**
 * Mascotte du site dans le gabarit C (composant serveur) : celle du profil de la niche (lib/gc/profil.ts), sinon Pop.
 * Pop.tsx reste sans import du site actif : un composant client (Criteres.tsx) y lit ses icônes.
 */
import { profilC } from '@/lib/gc/profil'
import { Pop } from './Pop'

export function Mascotte({ pose = 'lunettes', className = 'pop' }: { pose?: 'lunettes' | 'loupe' | 'telecommande'; className?: string }) {
  const M = profilC().Mascotte
  return M ? <>{M({ pose, className })}</> : <Pop pose={pose} className={className} />
}
