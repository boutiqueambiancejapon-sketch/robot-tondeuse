/**
 * Photo produit du gabarit C : adresse Amazon servie telle quelle (unoptimized : jamais copiée ni redimensionnée chez
 * nous, règle du Partenariat Amazon). Sans photo Amazon : l'image du marchand du flux Awin, servie de même. Sans relevé de moins de 24 h : les deux premières lettres de la marque (maquette C).
 */
import Image from 'next/image'

export function PhotoC({ src, nom, marque, source = 'Amazon' }: { src: string | null | undefined; nom: string; marque: string; source?: string | null }) {
  if (!src) return <span className="ph-vide" aria-hidden="true">{marque.slice(0, 2)}</span>
  return <Image className="ph" src={src} alt={`Photo du ${nom} (${source ?? 'Amazon'})`} width={72} height={72} unoptimized />
}
