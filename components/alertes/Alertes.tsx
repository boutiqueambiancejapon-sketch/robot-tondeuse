/**
 * Encadrés d'alerte e-mail du moteur, posés dans la page (jamais en fenêtre surgissante). Server Components : rien ne
 * s'affiche tant que les alertes du site ne sont pas ouvertes (lib/server/alertes/envoi.ts), ni pour un produit sans
 * prix du jour. L'ancre #alerte-prix sert au lien de la barre d'achat.
 */
import { AlerteForm, RASSURANCE } from './AlerteForm'
import { cibleContient, cibleMarque, cibleSelection, TAILLE_COMPARATIF } from '@/lib/alertes/regles'
import { dateFr, euros } from '@/lib/ga/format'
import { chez } from '@/lib/gc/v2'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { produitAlerte, produitsAlerte } from '@/lib/server/alertes/produits'
import { siteActif } from '@/niches'
import { estNl } from '@/lib/i18n/langue'

/**
 * Comparatif et baisses de prix reposent sur les notes du barème : un site sans modèle noté (Quelle TV choisir) ne les
 * propose pas, sinon le visiteur attendrait un e-mail qui ne part jamais. Textes en français seulement : masqués en NL.
 */
const outilsNotes = () => !estNl() && produitsAlerte().some((p) => p.note !== null)


/** Vrai si la fiche de ce produit montre l'alerte prix (pour le lien de la barre d'achat). */
export const alertePrixVisible = (id: string) => alertesOuvertes() && Boolean(produitAlerte(id)?.meilleur)

export function AlertePrix({ id }: { id: string }) {
  if (!alertesOuvertes()) return null
  const p = produitAlerte(id)
  if (!p?.meilleur) return null
  const e = siteActif.email
  return (
    <section className="alerte alerte-prix" id="alerte-prix" aria-labelledby="alerte-prix-titre" data-produit={p.id} data-marchand={p.meilleur.marchand}>
      <h2 id="alerte-prix-titre">Être prévenu quand le prix baisse</h2>
      <p>
        Prix du jour&nbsp;: {euros(p.meilleur.prix)} {chez(p.meilleur.marchand)}, relevé le {dateFr(p.meilleur.date)}. Un seul e-mail, le jour où le prix relevé passe sous votre montant, puis l’alerte s’arrête.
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
  if (!alertesOuvertes() || !outilsNotes()) return null
  const e = siteActif.email
  return (
    <section className="alerte" id="offres-flash" aria-labelledby="offres-flash-titre">
      <h2 id="offres-flash-titre">Recevoir ce comparatif par e‑mail</h2>
      <p>
        Les {TAILLE_COMPARATIF} {e.produits} les mieux notés et leur prix du jour, en un seul e-mail. Ou bien les vraies baisses de prix&nbsp;: au moins 15&nbsp;% sur 30 jours, ou pendant les grandes promotions. Aucune autre publicité.
      </p>
      <AlerteForm outil="comparatif" outils={['comparatif', 'offres-flash']} cible={cible} site={e.expediteur} lettre={e.lettre} bouton="Recevoir par e-mail" />
    </section>
  )
}

/**
 * Fin de guide (CRO, 08/12/2026) : les 3 modèles montrés, par e-mail une fois, ou leurs vraies baisses de prix.
 * Cible `selection:a,b,c` (lib/alertes/regles.ts) ; rien ne s'affiche tant que les alertes du site sont fermées.
 */
export function ModelesParEmail({ ids }: { ids: string[] }) {
  if (!alertesOuvertes() || !ids.length || !outilsNotes()) return null
  const e = siteActif.email
  return (
    <div className="alerte" id="modeles-email">
      <h3 className="alerte-titre">Recevoir ces {ids.length} modèles par e-mail</h3>
      <p>Leur note et leur prix du jour en un seul e-mail, ou bien un e-mail seulement quand l’un d’eux baisse vraiment de prix (au moins 15&nbsp;% sur 30 jours, ou pendant les grandes promotions).</p>
      <AlerteForm
        outil="comparatif"
        outils={['comparatif', 'offres-flash']}
        libelles={{ comparatif: 'ces modèles et leur prix du jour, une seule fois (aucun abonnement)', 'offres-flash': 'un e-mail seulement quand l’un d’eux baisse vraiment de prix' }}
        cible={cibleSelection(ids)}
        site={e.expediteur}
        lettre={e.lettre}
        bouton="Recevoir par e-mail"
      />
    </div>
  )
}

/**
 * Fiche récap PDF d'un guide contre e-mail (lead magnet, 08/12/2026) : on dit exactement ce qu'elle contient (chiffres
 * tirés du guide), elle part une fois, sans abonnement. Masquée tant que les alertes du site sont fermées.
 */
export function FicheRecap({ slug, contenu }: { slug: string; contenu: string[] }) {
  if (!alertesOuvertes() || !contenu.length || estNl()) return null
  const e = siteActif.email
  return (
    <section className="alerte g-fiche-recap" id="fiche-recap" aria-labelledby="fiche-recap-titre">
      <h2 id="fiche-recap-titre">La fiche récap de ce guide, en PDF</h2>
      <p>Tirée de cette page, à imprimer ou à garder sur votre téléphone. Elle contient&nbsp;:</p>
      <ul className="puces">
        {contenu.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <AlerteForm outil="fiche-guide" cible={slug} site={e.expediteur} lettre={e.lettre} bouton="Recevoir la fiche en PDF" />
    </section>
  )
}

/**
 * Pages « Promo / Black Friday + marque » (demande du propriétaire, 11/12/2026) : les vraies baisses de prix des modèles
 * notés d'une marque (au moins 15 % sur 30 jours, 10 % pendant un événement daté), ou de tout le site sans marque.
 * Masqué tant que les alertes du site sont fermées, ou si la marque n'a aucun modèle noté.
 */
export function AlertePromos({ marque }: { marque?: string }) {
  if (!alertesOuvertes() || !outilsNotes()) return null
  const e = siteActif.email
  const cible = marque ? cibleMarque(marque) : 'tout'
  if (marque && !produitsAlerte().some((p) => p.note !== null && cibleContient(cible, p))) return null
  return (
    <section className="alerte" id="alerte-promos" aria-labelledby="alerte-promos-titre">
      <h2 id="alerte-promos-titre">Être prévenu des promos{marque ? ` ${marque}` : ''}</h2>
      <p>
        Un e-mail seulement quand un {e.produit} noté{marque ? ` de ${marque}` : ''} baisse vraiment&nbsp;: au moins 15&nbsp;% sous son plus haut prix des 30 derniers jours, ou 10&nbsp;% pendant les grandes promotions datées (Black Friday, soldes). Aucune autre publicité.
      </p>
      <AlerteForm outil="offres-flash" cible={cible} site={e.expediteur} lettre={e.lettre} bouton="Être prévenu des promos" />
      <p className="alerte-rassure">{RASSURANCE}</p>
    </section>
  )
}
