'use client'
/**
 * Formulaire d'alerte e-mail commun aux sites du moteur (alerte prix, offres flash). Jamais en fenêtre qui surgit seule :
 * il est posé dans la page, ou dans la fenêtre d'alerte prix que le visiteur ouvre lui-même (fiches du gabarit C). Case de consentement jamais cochée d'avance, case
 * « lettre » facultative et séparée, champ piège caché. Rien ne part avant le clic dans l'e-mail de confirmation.
 */
import { useId, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { euros } from '@/lib/ga/format'
import { seuilPropose } from '@/lib/alertes/regles'
import { estNl, fx } from '@/lib/i18n/langue'

type Statut = 'repos' | 'envoi' | 'ok' | 'invalide' | 'consentement' | 'cible' | 'erreur'
const MESSAGES: Partial<Record<Statut, string>> = {
  invalide: fx('Cette adresse e-mail ne semble pas valide.', 'Dit e-mailadres lijkt niet geldig.'),
  consentement: fx('Cochez la case d’accord pour continuer.', 'Vink het akkoord aan om verder te gaan.'),
  cible: fx('Ce montant n’est pas possible : choisissez un prix sous le prix du jour.', 'Dit bedrag kan niet: kies een prijs onder de prijs van vandaag.'),
  erreur: fx('La demande n’est pas passée. Réessayez dans quelques minutes.', 'De aanvraag is niet gelukt. Probeer het over enkele minuten opnieuw.'),
}

/** Réassurance sous le bouton de l'alerte prix (demande du propriétaire, 11/12/2026). */
export const RASSURANCE = fx('Double confirmation par e-mail, désinscription en un clic, et votre adresse ne sert à rien d’autre.', 'Dubbele bevestiging per e-mail, uitschrijven in één klik, en uw adres dient voor niets anders.')


type OutilForm = 'alerte-prix' | 'offres-flash' | 'comparatif' | 'fiche-guide'

const CHOIX_OUTILS: Record<Exclude<OutilForm, 'alerte-prix'>, string> = {
  comparatif: 'ce comparatif, une seule fois (aucun abonnement)',
  'offres-flash': 'les vraies baisses de prix sur ces modèles',
  'fiche-guide': 'la fiche récap du guide en PDF, une seule fois',
}

/** Outils envoyés une seule fois (aucun abonnement) : texte d'accord et message de fin propres. */
const UNIQUE = (o: OutilForm) => o === 'comparatif' || o === 'fiche-guide'

export type AlerteFormProps = {
  outil: OutilForm
  /** Classements et hubs : le visiteur choisit entre ces outils (le premier est coché). */
  outils?: Exclude<OutilForm, 'alerte-prix'>[]
  cible: string
  site: string
  /** Nom de la lettre du site, ou null : pas de case lettre. */
  lettre: string | null
  bouton: string
  /** Alerte prix : prix du jour (meilleure enseigne). */
  prix?: number
  /** Libellés des choix, à la place de ceux par défaut (ex. « ces 3 modèles » sous le calculateur). */
  libelles?: Partial<Record<Exclude<OutilForm, 'alerte-prix'>, string>>
  /** Fenêtre d'alerte prix : le champ e-mail avant le montant (ordre demandé par le propriétaire, 11/12/2026). */
  emailDabord?: boolean
}

export function AlerteForm({ outil: outilDefaut, outils, cible, site, lettre, bouton, prix, libelles, emailDabord }: AlerteFormProps) {
  const id = useId()
  const [outil, setOutil] = useState<OutilForm>(outils?.[0] ?? outilDefaut)
  const [email, setEmail] = useState('')
  const [seuil, setSeuil] = useState(prix ? String(seuilPropose(prix)) : '')
  const [accord, setAccord] = useState(false)
  const [abo, setAbo] = useState(false)
  const [website, setWebsite] = useState('')
  const [statut, setStatut] = useState<Statut>('repos')

  async function envoyer(e: FormEvent) {
    e.preventDefault()
    const montant = Number(seuil.replace(/\s/g, '').replace(',', '.'))
    if (outil === 'alerte-prix' && prix && !(montant > 0 && montant < prix)) return setStatut('cible')
    if (!accord) return setStatut('consentement')
    setStatut('envoi')
    try {
      const res = await fetch('/api/alerte', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          outil,
          cible,
          choix: 'choisi',
          seuil: montant,
          email,
          consentement: true,
          lettre: abo,
          website,
        }),
        credentials: 'omit',
      })
      const data = (await res.json().catch(() => ({}))) as { statut?: string }
      if (res.ok) return setStatut('ok')
      setStatut(data.statut === 'invalide' || data.statut === 'cible' || data.statut === 'consentement' ? data.statut : 'erreur')
    } catch {
      setStatut('erreur')
    }
  }

  if (statut === 'ok')
    return (
      <p role="status" className="alerte-ok">
        {estNl() ? (
          <>Bijna klaar: er is een bevestigingsmail vertrokken naar {email}. Het alarm start zodra u op de link klikt. Zonder klik wissen we de aanvraag na 7 dagen.</>
        ) : (
          <>
        Presque fini : un e-mail de confirmation vient de partir vers {email}.{' '}
        {outil === 'comparatif'
          ? 'Le comparatif part dès que vous cliquez sur son lien.'
          : outil === 'fiche-guide'
            ? 'La fiche récap part dès que vous cliquez sur son lien.'
            : 'L’alerte démarre quand vous cliquez sur son lien.'}{' '}
        Sans clic, la demande est effacée dans 7 jours.
          </>
        )}
      </p>
    )

  const champSeuil =
    outil === 'alerte-prix' && prix ? (
      <label className="alerte-champ alerte-sous">
        <span>{fx('Prévenez-moi quand le prix passe sous', 'Verwittig mij als de prijs zakt onder')}</span>
        <span className="alerte-montant">
          <input type="text" inputMode="numeric" autoComplete="off" aria-describedby={`${id}-jour`} value={seuil} onChange={(e) => setSeuil(e.target.value)} />
          <span aria-hidden="true">€</span>
        </span>
        <small id={`${id}-jour`}>{fx(`Proposé : 10\u00a0% sous le prix du jour (${euros(prix)}). Modifiable.`, `Voorstel: 10\u00a0% onder de prijs van vandaag (${euros(prix)}). Aanpasbaar.`)}</small>
      </label>
    ) : null

  return (
    <form onSubmit={envoyer} noValidate className="alerte-form">
      {emailDabord ? null : champSeuil}
      {outils && outils.length > 1 ? (
        <fieldset className="alerte-seuil">
          <legend>Je veux recevoir</legend>
          {outils.map((o) => (
            <label key={o}>
              <input type="radio" name={`${id}-outil`} checked={outil === o} onChange={() => setOutil(o)} /> {libelles?.[o] ?? CHOIX_OUTILS[o]}
            </label>
          ))}
        </fieldset>
      ) : null}
      <label className="alerte-champ">
        <span>{fx('Votre adresse e-mail', 'Uw e-mailadres')}</span>
        <input type="email" required autoComplete="email" placeholder={fx('vous@exemple.fr', 'u@voorbeeld.be')} value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {emailDabord ? champSeuil : null}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden value={website} onChange={(e) => setWebsite(e.target.value)} />
      <label className="alerte-case">
        <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} />
        <span>
          {estNl() ? (
            <>
              Ik ga akkoord met e-mails van {site} voor dit alarm. Ik kan het in één klik stoppen. Meer in het <Link href="/privacybeleid">privacybeleid</Link>.
            </>
          ) : UNIQUE(outil) ? (
            <>J’accepte de recevoir cet e-mail de {site}. Il part une fois, puis mon adresse est effacée.</>
          ) : (
            <>J’accepte de recevoir les e-mails de {site} pour cette alerte. Je peux l’arrêter en un clic.</>
          )}
          {estNl() ? null : (
            <>
              {' '}
              Détails dans la <Link href="/confidentialite">politique de confidentialité</Link>.
            </>
          )}
        </span>
      </label>
      {lettre ? (
        <label className="alerte-case">
          <input type="checkbox" checked={abo} onChange={(e) => setAbo(e.target.checked)} />
          <span>{fx(`Facultatif : recevoir aussi ${lettre}, une fois par mois au plus.`, `Optioneel: ook ${lettre} ontvangen, hoogstens één keer per maand.`)}</span>
        </label>
      ) : null}
      <button type="submit" disabled={statut === 'envoi'} className="alerte-btn">
        {statut === 'envoi' ? fx('Envoi…', 'Versturen…') : bouton}
      </button>
      {outil === 'alerte-prix' ? <p className="alerte-rassure">{RASSURANCE}</p> : null}
      {MESSAGES[statut] && (
        <p role="alert" className="alerte-err">
          {MESSAGES[statut]}
        </p>
      )}
    </form>
  )
}
