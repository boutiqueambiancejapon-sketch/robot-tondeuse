/**
 * Photos d'ambiance de Quelle TV choisir (API officielle Unsplash, scripts/tv-be/photos-unsplash.py, 13/12/2026) :
 * webp 1 200 px servis par le site (public/images/tv-be/), auteur crédité en bas de l'accueil. Ce ne sont pas des clients.
 */
import type { PhotoAmbiance } from '@/components/gc/Ambiance'
import donnees from './photos.json'
import { L } from './outils'

type Brute = { src: string; auteur: string; largeur: number; hauteur: number }
const D = donnees as Record<string, Brute>

const ALT: Record<string, [string, string]> = {
  salon: ['Salon clair avec un canapé face à un téléviseur posé sur un meuble bas', 'Lichte woonkamer met een zetel tegenover een tv op een laag meubel'],
  noel: ['Salon de Noël le soir : feu de cheminée et téléviseur allumé', 'Kerstsfeer ’s avonds: haardvuur en een tv die aanstaat'],
  film: ['Salon tamisé le soir, téléviseur allumé face au canapé', 'Gedimde woonkamer ’s avonds, de tv staat aan tegenover de zetel'],
  match: ['Des amis regardent un match à la télévision en plein jour', 'Vrienden kijken overdag samen naar een match op tv'],
  'petit-salon': ['Petit salon lumineux avec un téléviseur sur un meuble en bois', 'Kleine, lichte woonkamer met een tv op een houten meubel'],
  famille: ['Un père et son fils regardent la télévision dans le canapé', 'Een vader en zijn zoon kijken tv in de zetel'],
  mur: ['Téléviseur fixé au mur au-dessus d’un meuble bas', 'Tv aan de muur boven een laag meubel'],
  telecommande: ['Une main tient la télécommande devant un écran allumé', 'Een hand houdt de afstandsbediening voor een scherm dat aanstaat'],
  'meuble-tv': ['Téléviseur mural dans un salon sobre', 'Tv aan de muur in een sobere woonkamer'],
  canape: ['Deux personnes regardent un film dans le canapé', 'Twee mensen kijken een film vanuit de zetel'],
}

/** Photo par nom (salon, noel, film…), avec texte de remplacement dans la langue du site. */
export const photoTv = (nom: keyof typeof ALT): PhotoAmbiance => {
  const p = D[nom]!
  const [fr, nl] = ALT[nom]!
  return { src: p.src, alt: L(fr, nl), auteur: p.auteur, largeur: p.largeur, hauteur: p.hauteur }
}
