/**
 * Photo produit du gabarit A : adresse Amazon servie telle quelle (unoptimized : jamais copiée ni redimensionnée chez nous,
 * règle du Partenariat Amazon). Sans relevé de moins de 24 h : l'initiale de la marque, jamais une image inventée.
 */
import Image from 'next/image'

export function PhotoA({ src, nom, marque, taille = 160, prioritaire = false }: { src: string | null | undefined; nom: string; marque: string; taille?: number; prioritaire?: boolean }) {
  if (!src) return <span className="ph ph-vide" aria-hidden="true">{marque.slice(0, 1)}</span>
  return <Image className="ph" src={src} alt={`Photo du ${nom} (Amazon)`} width={taille} height={taille} unoptimized priority={prioritaire} />
}
