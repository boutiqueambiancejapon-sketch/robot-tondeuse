import 'server-only'
/**
 * Envoi des e-mails d'alerte par Brevo (API transactionnelle), pour le site actif. La clé vient de l'environnement du
 * serveur (BREVO_API_KEY), jamais du code. Rien ne part sans les quatre conditions de `alertesOuvertes()`, dont
 * ALERTES_ENVOI=1 : l'interrupteur que pose Claude en session après l'accord du propriétaire et un e-mail d'essai.
 * Tant qu'il est éteint, les formulaires restent masqués : aucun visiteur n'attend un e-mail qui ne viendra pas.
 */
import { getPool } from '@/lib/server/db'
import { siteActif } from '@/niches'
import type { Email } from '@/lib/alertes/textes'

const API = 'https://api.brevo.com/v3'

/** Les formulaires s'affichent et les e-mails partent seulement si tout est réglé pour ce site. */
export function alertesOuvertes(): boolean {
  const e = siteActif.email
  return process.env.ALERTES_ENVOI === '1' && Boolean(process.env.BREVO_API_KEY) && Boolean(getPool()) && Boolean(e.adresse) && e.listeBrevo !== null
}

/** Adresse publique du site, pour les liens des e-mails. */
export const urlSite = () => process.env.NEXT_PUBLIC_SITE_URL ?? `https://${siteActif.site.domain}`

/** Lien d'un e-mail vers le site (fiche, classement ou /go/), marqué pour compter les clics par outil. */
export const suivi = (chemin: string, source: string) => `${urlSite()}${chemin}${chemin.includes('?') ? '&' : '?'}utm_source=${source}&utm_medium=email`

/** Envoie un e-mail ; true si Brevo l'accepte. `stop` : lien de désinscription en un clic (en-tête List-Unsubscribe). `piece` : fichier joint (fiche récap PDF). */
export async function envoyer(a: string, m: Email, tag: string, stop: string | null, piece?: { nom: string; contenu: Buffer }): Promise<boolean> {
  const key = process.env.BREVO_API_KEY
  const e = siteActif.email
  if (!alertesOuvertes() || !key || !e.adresse) return false
  const corps = {
    sender: { name: e.expediteur, email: e.adresse },
    to: [{ email: a }],
    subject: m.sujet,
    htmlContent: m.html,
    textContent: m.texte,
    tags: [`${siteActif.id}:${tag}`],
    ...(piece ? { attachment: [{ name: piece.nom, content: piece.contenu.toString('base64') }] } : {}),
    ...(stop ? { headers: { 'List-Unsubscribe': `<${stop}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } } : {}),
  }
  try {
    const res = await fetch(`${API}/smtp/email`, {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(corps),
      cache: 'no-store',
    })
    if (!res.ok) console.error(`[alertes] brevo smtp status=${res.status}`)
    return res.ok
  } catch (err) {
    console.error('[alertes] brevo smtp', err instanceof Error ? err.message : err)
    return false
  }
}

/** Ajoute le contact à la liste du site (seulement si la case facultative « lettre » était cochée). */
export async function ajouterALaListe(a: string, source: string): Promise<boolean> {
  const key = process.env.BREVO_API_KEY
  const liste = siteActif.email.listeBrevo
  if (!key || liste === null) return false
  try {
    const res = await fetch(`${API}/contacts`, {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ email: a, attributes: { SOURCE: `${siteActif.id}:${source}`.slice(0, 80), OPT_IN: true }, listIds: [liste], updateEnabled: true }),
      cache: 'no-store',
    })
    return res.ok
  } catch {
    return false
  }
}
