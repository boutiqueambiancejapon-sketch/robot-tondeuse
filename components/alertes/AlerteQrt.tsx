/**
 * Alerte prix de Quel Robot Tondeuse (demande du propriétaire, 11/12/2026) : la même fenêtre que les fiches du gabarit C
 * (components/gc/AlerteModale.tsx + FicheAlerte), aux couleurs de l'Atelier Vert (.alerte-modale-a, app/alertes.css).
 * - Avis (MDX ou /avis-<id>) : bouton sous le prix du jour + barre d'achat collante ; fenêtre « principale » (id alerte-prix),
 *   toujours là dès que le robot a un prix relevé : sans envoi d'e-mail (ALERTES_ENVOI absent), elle propose le suivi
 *   dans le navigateur seulement.
 * - Classements et guides : petit bouton « Alerte prix » sur chaque encart produit (ProductCTA), une fenêtre par robot
 *   (id alerte-prix-<id>), seulement quand l'alerte e-mail est ouverte (comme les cartes du gabarit C).
 * Prix : le meilleur prix relevé du jour, toutes enseignes (Amazon de moins de 24 h, Fnac et Cdiscount du flux Awin).
 */
import { SuiviRappel } from '@/components/gc/FicheClient'
import { FicheAlerte, libelleAlerte } from '@/components/gc/pages/FicheAlerte'
import { slugFiche } from '@/lib/notes-fiches'
import { CATALOGUE } from '@/lib/radar-fiche'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { produitAlerte } from '@/lib/server/alertes/produits'

const enAdresse = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/**
 * Robot de la base cité par son nom dans un encart : d'abord la correspondance de la note des cartes (NoteLigne), puis
 * l'adresse du nom égale à l'id du robot (« Mammotion Yuka Mini 2 1000 »), ou qui le prolonge par une référence
 * (« Worx Landroid Vision M800 WR208E » → worx-landroid-vision-m800). Jamais d'à-peu-près : sinon, pas de bouton.
 */
export function robotDuNom(nom: string): string | null {
  const id = slugFiche(nom)
  if (id && CATALOGUE.some((r) => r.id === id)) return id
  const s = enAdresse(nom)
  if (CATALOGUE.some((r) => r.id === s)) return s
  return (
    CATALOGUE.map((r) => r.id)
      // Le reste doit être une référence seule (« wr208e ») : « Stiga Estate 384 M » n'est pas l'Estate 384.
      .filter((i) => s.startsWith(`${i}-`) && /^[a-z]{2}\d{3}[a-z]$/.test(s.slice(i.length + 1)))
      .sort((a, b) => b.length - a.length)[0] ?? null
  )
}

/** Le robot a-t-il un prix relevé du jour (sinon : ni bouton, ni fenêtre) ? */
const aUnPrix = (id: string) => Boolean(produitAlerte(id)?.meilleur)

/** Fenêtre principale d'un avis : id du robot, ou null s'il n'a aucun prix relevé. */
export const alerteAvis = (id: string | null | undefined): string | null => (id && aUnPrix(id) ? id : null)

/** Robots des encarts d'un article qui reçoivent le bouton « Alerte prix » (alerte e-mail ouverte seulement). */
export function alertesCartes(noms: string[]): string[] {
  if (!alertesOuvertes()) return []
  return [...new Set(noms.map(robotDuNom).filter((id): id is string => Boolean(id && aUnPrix(id))))]
}

/** La fenêtre d'un robot ; `principale` : celle de l'avis (id alerte-prix). */
export function FenetreAlerteQrt({ id, principale = false }: { id: string; principale?: boolean }) {
  const p = produitAlerte(id)
  if (!p?.meilleur) return null
  const m = p.meilleur
  return <FicheAlerte id={id} nom={p.nom} img={p.photo} prix={m.prix} marchand={m.marchand} date={m.date} cle={id} principale={principale} classe="alerte-modale-a" />
}

/** Cloche des boutons d'alerte (aucune flèche dans les boutons : consigne du propriétaire). */
export function Cloche() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

/** Sous le prix du jour d'un avis : bouton qui ouvre la fenêtre, puis le rappel du prix suivi dans ce navigateur. */
export function BoutonAlerteAvis({ id }: { id: string }) {
  const p = produitAlerte(id)
  if (!p?.meilleur) return null
  return (
    <div className="alerte-ouvre-l">
      <button type="button" className="alerte-ouvre" data-ouvre-alerte={id} aria-haspopup="dialog">
        <Cloche />
        {libelleAlerte(id)}
      </button>
      <SuiviRappel id={id} prix={p.meilleur.prix} />
    </div>
  )
}

/** Petit bouton d'un encart produit (classements, guides). */
export function BoutonAlerteCarte({ id }: { id: string }) {
  return (
    <button type="button" className="alerte-ouvre alerte-ouvre-carte" data-ouvre-alerte={id} aria-haspopup="dialog">
      <Cloche />
      {libelleAlerte(id, true)}
    </button>
  )
}
