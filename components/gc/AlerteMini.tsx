/**
 * Petit bouton « Alerte prix » (cloche Lucide + texte) des cartes produits du gabarit C : même hauteur que la case
 * « Comparer » à côté (retour du propriétaire, 11/12/2026). Mène à la fiche, où l'alerte s'ouvre en fenêtre.
 */
import { Bell } from 'lucide-react'

export function AlerteMini({ href }: { href: string }) {
  return (
    <a className="act-mini alerte-lien" href={href}>
      <Bell size={14} strokeWidth={2.2} aria-hidden="true" />
      Alerte prix
    </a>
  )
}
