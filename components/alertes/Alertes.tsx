/**
 * Encadrés d'alerte e-mail du moteur, posés dans la page (jamais en fenêtre surgissante). Server Components : rien ne
 * s'affiche tant que les alertes du site ne sont pas ouvertes (lib/server/alertes/envoi.ts), ni pour un produit sans
 * prix du jour. L'ancre #alerte-prix sert au lien de la barre d'achat.
 */
import { AlerteForm } from './AlerteForm'
import { TAILLE_COMPARATIF } from '@/lib/alertes/regles'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { produitAlerte } from '@/lib/server/alertes/produits'
import { siteActif } from '@/niches'

/** Vrai si la fiche de ce produit montre l'alerte prix (pour le lien de la barre d'achat). */
export const alertePrixVisible = (id: string) => alertesOuvertes() && Boolean(produitAlerte(id)?.meilleur)

export function AlertePrix({ id }: { id: string }) {
  if (!alertesOuvertes()) return null
  const p = produitAlerte(id)
  if (!p?.meilleur) return null
  const e = siteActif.email
  return (
    <section className="alerte" id="alerte-prix" aria-labelledby="alerte-prix-titre">
      <h2 id="alerte-prix-titre">Prévenez-moi quand le prix baisse</h2>
      <p>
        Prix du jour : {new Intl.NumberFormat('fr-FR').format(p.meilleur.prix)}&nbsp;€ chez {p.meilleur.marchand}. Un seul e-mail, le jour où le prix passe sous votre seuil, puis l’alerte s’arrête.
      </p>
      <AlerteForm outil="alerte-prix" cible={p.id} site={e.expediteur} lettre={e.lettre} bouton="Créer l’alerte prix" prix={p.meilleur.prix} />
    </section>
  )
}

/**
 * Sous un classement ou un hub : un seul formulaire, deux choix. Le comparatif par e-mail (une fois, sans abonnement)
 * ou les vraies baisses de prix d'une rubrique (« tout » par défaut).
 */
export function OffresFlash({ cible = 'tout' }: { cible?: string }) {
  if (!alertesOuvertes()) return null
  const e = siteActif.email
  return (
    <section className="alerte" id="offres-flash" aria-labelledby="offres-flash-titre">
      <h2 id="offres-flash-titre">Recevoir ce comparatif par e-mail</h2>
      <p>
        Les {TAILLE_COMPARATIF} {e.produits} les mieux notés, avec leur prix du jour, dans votre boîte. Ou bien un e-mail seulement quand un {e.produit} noté ici baisse d’au moins 15&nbsp;% sur 30 jours, ou pendant les grandes promotions (Black Friday, soldes, French Days, Prime Day). Aucune autre publicité.
      </p>
      <AlerteForm outil="comparatif" outils={['comparatif', 'offres-flash']} cible={cible} site={e.expediteur} lettre={e.lettre} bouton="Recevoir par e-mail" />
    </section>
  )
}
