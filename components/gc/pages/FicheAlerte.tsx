/**
 * Contenu de la fenêtre d'alerte prix d'une fiche du gabarit C (11/12/2026) : produit et prix du jour en tête, e-mail,
 * montant prérempli à −10 % (modifiable), « Me prévenir », réassurance, puis en petit « Suivre sans e-mail » (navigateur).
 * Alertes e-mail fermées (ALERTES_ENVOI absent) : seule l'option navigateur reste, la fenêtre s'appelle « Suivre le prix ».
 */
import Image from 'next/image'
import { AlerteForm } from '@/components/alertes/AlerteForm'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { produitAlerte } from '@/lib/server/alertes/produits'
import { euros } from '@/lib/ga/format'
import { chez } from '@/lib/gc/v2'
import { siteActif } from '@/niches'
import { AlerteModale } from '../AlerteModale'
import { Suivi } from '../FicheClient'

const jour = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')

/** Vrai si la fiche propose l'alerte par e-mail (sinon : suivi dans le navigateur seulement). */
export const alerteEmailFiche = (id: string) => alertesOuvertes() && Boolean(produitAlerte(id)?.meilleur)

/** Libellé des boutons qui ouvrent la fenêtre (bloc prix, barre collante). */
export const libelleAlerte = (id: string, court = false) =>
  alerteEmailFiche(id) ? (court ? 'Alerte prix' : 'Être prévenu d’une baisse de prix') : court ? 'Suivre le prix' : 'Suivre le prix de ce modèle'

export function FicheAlerte({ id, nom, img, prix, marchand, date }: { id: string; nom: string; img: string | null; prix: number; marchand: string; date: string }) {
  const email = alerteEmailFiche(id)
  const p = email ? produitAlerte(id)?.meilleur : null
  const e = siteActif.email
  const jourPrix = p ?? { prix, marchand, date }
  return (
    <AlerteModale titre={email ? 'Alerte prix' : 'Suivre le prix'} produit={p ? id : undefined} marchand={p?.marchand}>
      <div className="alerte-modale-produit">
        {img && <Image src={img} alt="" width={56} height={56} unoptimized />}
        <div>
          <b>{nom}</b>
          <span>
            Prix du jour&nbsp;: {euros(jourPrix.prix)} {chez(jourPrix.marchand)}, relevé le {jour(jourPrix.date)}
          </span>
        </div>
      </div>
      {p ? (
        <>
          <p className="alerte-modale-quoi">Un seul e-mail, le jour où le prix relevé passe sous votre montant, puis l’alerte s’arrête.</p>
          <AlerteForm outil="alerte-prix" cible={id} site={e.expediteur} lettre={e.lettre} bouton="Me prévenir" prix={p.prix} emailDabord />
          <div className="alerte-modale-sans">
            <p>Sans e-mail&nbsp;: ce navigateur garde le prix du jour, et la fiche vous dit à votre retour s’il a baissé.</p>
            <Suivi id={id} prix={prix} date={date} />
          </div>
        </>
      ) : (
        <div className="alerte-modale-sans seul">
          <p>Ce navigateur garde le prix du jour, sans e-mail ni compte. À votre retour, la fiche vous dit sous le prix s’il a baissé ou monté.</p>
          <Suivi id={id} prix={prix} date={date} />
        </div>
      )}
    </AlerteModale>
  )
}
