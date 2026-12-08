'use client'
/**
 * Formulaire d'alerte e-mail commun aux sites du moteur (alerte prix, offres flash). Jamais en fenêtre surgissante :
 * il est posé dans la page, sous les prix ou sous un classement. Case de consentement jamais cochée d'avance, case
 * « lettre » facultative et séparée, champ piège caché. Rien ne part avant le clic dans l'e-mail de confirmation.
 */
import { useId, useState, type FormEvent } from 'react'
import Link from 'next/link'

type Statut = 'repos' | 'envoi' | 'ok' | 'invalide' | 'consentement' | 'cible' | 'erreur'
const MESSAGES: Partial<Record<Statut, string>> = {
  invalide: 'Cette adresse e-mail ne semble pas valide.',
  consentement: 'Cochez la case d’accord pour continuer.',
  cible: 'Ce prix n’est pas possible : choisissez un montant sous le prix du jour.',
  erreur: 'La demande n’est pas passée. Réessayez dans quelques minutes.',
}

const eur = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n)} €`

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
}

export function AlerteForm({ outil: outilDefaut, outils, cible, site, lettre, bouton, prix, libelles }: AlerteFormProps) {
  const id = useId()
  const [outil, setOutil] = useState<OutilForm>(outils?.[0] ?? outilDefaut)
  const [email, setEmail] = useState('')
  const [choix, setChoix] = useState<'actuel' | 'moins10' | 'choisi'>('moins10')
  const [seuil, setSeuil] = useState('')
  const [accord, setAccord] = useState(false)
  const [abo, setAbo] = useState(false)
  const [website, setWebsite] = useState('')
  const [statut, setStatut] = useState<Statut>('repos')

  async function envoyer(e: FormEvent) {
    e.preventDefault()
    if (!accord) return setStatut('consentement')
    setStatut('envoi')
    try {
      const res = await fetch('/api/alerte', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ outil, cible, choix, seuil: Number(seuil.replace(/\s/g, '').replace(',', '.')), email, consentement: true, lettre: abo, website }),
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
        Presque fini : un e-mail de confirmation vient de partir vers {email}.{' '}
        {outil === 'comparatif' ? 'Le comparatif part dès que vous cliquez sur son lien.' : outil === 'fiche-guide' ? 'La fiche récap part dès que vous cliquez sur son lien.' : 'L’alerte démarre quand vous cliquez sur son lien.'} Sans clic, la demande est effacée dans 7 jours.
      </p>
    )

  return (
    <form onSubmit={envoyer} noValidate className="alerte-form">
      {outil === 'alerte-prix' && prix ? (
        <fieldset className="alerte-seuil">
          <legend>Me prévenir quand le prix</legend>
          <label>
            <input type="radio" name={`${id}-choix`} checked={choix === 'actuel'} onChange={() => setChoix('actuel')} /> descend sous {eur(prix)}
          </label>
          <label>
            <input type="radio" name={`${id}-choix`} checked={choix === 'moins10'} onChange={() => setChoix('moins10')} /> baisse de 10&nbsp;% ({eur(Math.floor(prix * 0.9))} ou moins)
          </label>
          <label>
            <input type="radio" name={`${id}-choix`} checked={choix === 'choisi'} onChange={() => setChoix('choisi')} /> atteint mon prix
          </label>
          {choix === 'choisi' && (
            <label className="alerte-champ">
              <span>Mon prix en euros</span>
              <input type="text" inputMode="numeric" autoComplete="off" value={seuil} onChange={(e) => setSeuil(e.target.value)} placeholder={String(Math.floor(prix * 0.85))} />
            </label>
          )}
        </fieldset>
      ) : null}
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
        <span>Votre adresse e-mail</span>
        <input type="email" required autoComplete="email" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden value={website} onChange={(e) => setWebsite(e.target.value)} />
      <label className="alerte-case">
        <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} />
        <span>
          {UNIQUE(outil) ? <>J’accepte de recevoir cet e-mail de {site}. Il part une fois, puis mon adresse est effacée.</> : <>J’accepte de recevoir les e-mails de {site} pour cette alerte. Je peux l’arrêter en un clic.</>} Détails dans la <Link href="/confidentialite">politique de confidentialité</Link>.
        </span>
      </label>
      {lettre ? (
        <label className="alerte-case">
          <input type="checkbox" checked={abo} onChange={(e) => setAbo(e.target.checked)} />
          <span>Facultatif : recevoir aussi {lettre}, une fois par mois au plus.</span>
        </label>
      ) : null}
      <button type="submit" disabled={statut === 'envoi'} className="alerte-btn">
        {statut === 'envoi' ? 'Envoi…' : bouton}
      </button>
      {MESSAGES[statut] && (
        <p role="alert" className="alerte-err">
          {MESSAGES[statut]}
        </p>
      )}
    </form>
  )
}
