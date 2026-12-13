/**
 * Contenu de la fenêtre d'alerte prix d'une fiche du gabarit C (11/12/2026) : produit et prix du jour en tête, e-mail,
 * montant prérempli à −10 % (modifiable), « Me prévenir », réassurance, puis en petit « Suivre sans e-mail » (navigateur).
 * Alertes e-mail fermées (ALERTES_ENVOI absent) : seule l'option navigateur reste, la fenêtre s'appelle « Suivre le prix ».
 */
import Image from 'next/image'
import { AlerteForm } from '@/components/alertes/AlerteForm'
import { alertePrixVisible } from '@/components/alertes/Alertes'
import { produitAlerte } from '@/lib/server/alertes/produits'
import { dateFr, euros } from '@/lib/ga/format'
import { chez } from '@/lib/gc/v2'
import { siteActif } from '@/niches'
import { AlerteModale } from '../AlerteModale'
import { Suivi } from '../FicheClient'
import { fx } from '@/lib/i18n/langue'

/** Vrai si la fiche propose l'alerte par e-mail (sinon : suivi dans le navigateur seulement). */
export const alerteEmailFiche = alertePrixVisible

/** Libellé des boutons qui ouvrent la fenêtre (bloc prix, barre collante). */
export const libelleAlerte = (id: string, court = false) =>
  alerteEmailFiche(id) ? (court ? fx('Alerte prix', 'Prijsalarm') : fx('Être prévenu d’une baisse de prix', 'Verwittig mij bij een prijsdaling')) : court ? fx('Suivre le prix', 'Prijs volgen') : fx('Suivre le prix de ce modèle', 'Prijs van dit model volgen')

/** `cle`, `principale`, `classe` : voir AlerteModale (plusieurs fenêtres sur une page, habillage du gabarit). */
export function FicheAlerte({
  id,
  nom,
  img,
  prix,
  marchand,
  date,
  cle,
  principale,
  classe,
}: {
  id: string
  nom: string
  img: string | null
  prix: number
  marchand: string
  date: string
  cle?: string
  principale?: boolean
  classe?: string
}) {
  const email = alerteEmailFiche(id)
  const p = email ? produitAlerte(id)?.meilleur : null
  const e = siteActif.email
  const jourPrix = p ?? { prix, marchand, date }
  return (
    <AlerteModale titre={email ? fx('Alerte prix', 'Prijsalarm') : fx('Suivre le prix', 'Prijs volgen')} produit={p ? id : undefined} marchand={p?.marchand} cle={cle} principale={principale} classe={classe}>
      <div className="alerte-modale-produit">
        {img && <Image src={img} alt="" width={56} height={56} unoptimized />}
        <div>
          <b>{nom}</b>
          <span>
            {fx('Prix du jour\u00a0: ', 'Prijs van vandaag: ')}
            {euros(jourPrix.prix)} {chez(jourPrix.marchand)}
            {fx(', relevé le ', ', gecontroleerd op ')}
            {dateFr(jourPrix.date)}
          </span>
        </div>
      </div>
      {p ? (
        <>
          <p className="alerte-modale-quoi">{fx('Un seul e-mail, le jour où le prix relevé passe sous votre montant, puis l’alerte s’arrête.', 'Eén e-mail, op de dag dat de prijs onder uw bedrag zakt; daarna stopt het alarm.')}</p>
          <AlerteForm outil="alerte-prix" cible={id} site={e.expediteur} lettre={e.lettre} bouton={fx('Me prévenir', 'Verwittig mij')} prix={p.prix} emailDabord />
          <div className="alerte-modale-sans">
            <p>{fx('Sans e-mail\u00a0: ce navigateur garde le prix du jour, et la fiche vous dit à votre retour s’il a baissé.', 'Zonder e-mail: deze browser onthoudt de prijs van vandaag, en bij uw terugkeer ziet u of hij gezakt is.')}</p>
            <Suivi id={id} prix={prix} date={date} />
          </div>
        </>
      ) : (
        <div className="alerte-modale-sans seul">
          <p>{fx('Ce navigateur garde le prix du jour, sans e-mail ni compte. À votre retour, la fiche vous dit sous le prix s’il a baissé ou monté.', 'Deze browser onthoudt de prijs van vandaag, zonder e-mail of account. Komt u terug, dan ziet u onder de prijs of hij gezakt of gestegen is.')}</p>
          <Suivi id={id} prix={prix} date={date} />
        </div>
      )}
    </AlerteModale>
  )
}
