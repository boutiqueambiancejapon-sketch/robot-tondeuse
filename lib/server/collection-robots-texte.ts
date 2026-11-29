import 'server-only'
/**
 * Textes de /robots-tondeuses tirés des chiffres de la base (aide au choix « si… alors… » et questions fréquentes).
 * Chaque nombre est compté dans data/robots-tondeuses.json au moment de la construction : rien d'écrit à la main.
 */
import { garde } from '@/lib/collection-robots'
import { euros } from '@/lib/gabarits'
import type { CarteRobot } from './collection-robots'

export type Branche = { si: string; alors: string; href: string; lien: string }

const nb = (cartes: CarteRobot[], choix: Record<string, string[]>) => cartes.filter((c) => garde(c.cles, choix)).length

export function arbreChoix(cartes: CarteRobot[]): Branche[] {
  return [
    {
      si: 'Votre pelouse fait moins de 500 m² et elle est plate',
      alors: `un robot à câble ou à caméra suffit ; ${nb(cartes, { surface: ['jusqua-500'], budget: ['moins-1000'] })} modèles de cette taille coûtent moins de 1 000 €.`,
      href: '?surface=jusqua-500&tri=prix',
      lien: 'Voir les petits terrains, du moins cher au plus cher',
    },
    {
      si: 'Le terrain monte à plus de 45 % par endroits',
      alors: `gardez les ${nb(cartes, { pente: ['45'] })} robots qui annoncent au moins 45 % ; au-delà de 70 %, il en reste ${nb(cartes, { pente: ['70'] })}.`,
      href: '?pente=45',
      lien: 'Voir les robots pour pentes',
    },
    {
      si: 'Une bonne part du jardin est sous les arbres ou contre des murs hauts',
      alors: `évitez le GPS RTK seul, qui perd le signal satellite sous les feuillages ; prenez un LiDAR (${nb(cartes, { guidage: ['lidar'] })} modèles) ou une caméra.`,
      href: '?guidage=lidar',
      lien: 'Voir les robots LiDAR',
    },
    {
      si: 'Les voisins sont à quelques mètres de la pelouse',
      alors: `filtrez « silencieux » : ${nb(cartes, { bruit: ['silencieux'] })} robots annoncent 58 dB(A) ou moins. Les autres ne publient pas toujours leur bruit.`,
      href: '?bruit=silencieux',
      lien: 'Voir les robots silencieux',
    },
    {
      si: 'Vous dépassez 2 000 m²',
      alors: `regardez la surface avant le prix : ${nb(cartes, { surface: ['plus-2000'] })} robots annoncent plus de 2 000 m², et un modèle trop juste tourne tous les jours sans finir.`,
      href: '?surface=plus-2000&tri=note',
      lien: 'Voir les grands terrains',
    },
  ]
}

export function questionsCollection(cartes: CarteRobot[]): { q: string; a: string }[] {
  const notes = cartes.filter((c) => c.note !== null).length
  const enVente = cartes.filter((c) => c.achat).length
  const prix = cartes.map((c) => c.prix?.montant).filter((p): p is number => Boolean(p)).sort((a, b) => a - b)
  return [
    {
      q: 'Comment la note sur 10 est-elle calculée ?',
      a: `Avec le même barème public pour chaque robot : surface, pente, bruit, autonomie, connexion et prix, lus sur la fiche du fabricant. ${notes} robots sur ${cartes.length} ont une note ; les autres publient trop peu de chiffres pour être notés.`,
    },
    {
      q: 'Le site a-t-il essayé ces robots ?',
      a: 'Non. Nous n’essayons pas les robots. La note et le radar viennent des caractéristiques publiées par les marques, et chaque chiffre de la fenêtre « Plus d’infos » donne sa source.',
    },
    {
      q: 'Pourquoi certains robots sont-ils « hors stock » ?',
      a: `Nous ne trouvons pas ces modèles chez nos marchands partenaires (Amazon, Cdiscount, Fnac). ${enVente} robots sur ${cartes.length} y sont en vente aujourd’hui. Le prix public de la marque reste affiché avec sa date.`,
    },
    {
      q: 'Les prix sont-ils à jour ?',
      a: `Chaque prix porte sa date de relevé. ${prix.length >= 2 ? `Ils vont de ${euros(prix[0])} à ${euros(prix[prix.length - 1])}. ` : ''}Pour Amazon, nous n’écrivons pas de prix : Amazon interdit d’afficher un prix vieux de plus de 24 heures, et le bouton mène au prix du jour.`,
    },
    {
      q: 'Que montre le petit radar de chaque carte ?',
      a: 'La position du robot parmi tous ceux de la base, sur 6 axes : surface, pente, silence, autonomie, connexion et prix. Un axe sans point veut dire que la marque ne publie pas le chiffre. Ce n’est pas un avis.',
    },
    {
      q: 'Comment comparer deux robots en détail ?',
      a: 'Touchez « Comparer » sur 2 à 4 cartes, puis le bouton de la barre en bas : leurs radars se superposent et seul ce qui les sépare reste dans le tableau.',
    },
  ]
}
