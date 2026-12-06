/**
 * Inscription à la lettre du site actif via l'API Brevo (contacts). Depuis le 06/12/2026, commun aux sites du moteur :
 * une liste par site, numéro dans niches/<site>/email.ts (QRT : liste n° 6 « Quel Robot Tondeuse », compte partagé
 * avec Toutou Gourmet).
 * La clé vient de l'environnement du serveur (BREVO_API_KEY), jamais du code ni du dépôt.
 * Le numéro de liste est fixé dans le code (il n'est pas secret) : copier par erreur les réglages de
 * Toutou ne peut pas inscrire un lecteur sur la liste de Toutou.
 * Aucun e-mail n'est envoyé d'ici : le contact est seulement ajouté à la liste.
 */

import { siteActif } from '@/niches'

export const BREVO_LIST_ID_QRT = 6

/** Liste Brevo du site actif, ou null si elle n'existe pas encore (formulaires masqués). */
export const listeDuSite = (): number | null => (siteActif.email.lettre ? siteActif.email.listeBrevo : null)

const API = 'https://api.brevo.com/v3'
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i

export function isNewsletterConfigured(): boolean {
  return Boolean(process.env.BREVO_API_KEY) && listeDuSite() !== null
}

export function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && email.length <= 254 && EMAIL.test(email)
}

export type SubscribeResult = 'ok' | 'invalid' | 'off' | 'error'

export async function subscribe(email: string, source: string): Promise<SubscribeResult> {
  if (!isValidEmail(email)) return 'invalid'
  const key = process.env.BREVO_API_KEY
  const liste = listeDuSite()
  if (!key || liste === null) return 'off'
  const body = {
    email,
    attributes: { SOURCE: `${siteActif.id === 'robot-tondeuse' ? 'qrt' : siteActif.id}:${source}`.slice(0, 80), OPT_IN: true },
    listIds: [liste],
    updateEnabled: true,
  }
  try {
    const res = await fetch(`${API}/contacts`, {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    })
    if (res.ok) return 'ok'
    console.error(`[brevo] status=${res.status}`)
    return 'error'
  } catch (err) {
    console.error('[brevo] fetch failed', err instanceof Error ? err.message : err)
    return 'error'
  }
}

/** Textes du formulaire de la lettre pour le site actif (à passer à <InscriptionLettre>). */
export function propsLettre() {
  const e = siteActif.email
  return { lettre: e.lettre ?? 'la lettre du site', site: e.expediteur, rythme: e.rythme }
}
