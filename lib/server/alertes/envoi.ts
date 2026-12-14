import 'server-only'
/**
 * Envoi des e-mails d'alerte par Brevo (API transactionnelle), pour le site actif. La clé vient de l'environnement du
 * serveur (BREVO_API_KEY), jamais du code. Rien ne part sans les quatre conditions de `alertesOuvertes()`, dont
 * ALERTES_ENVOI=1 : l'interrupteur que pose Claude en session après l'accord du propriétaire et un e-mail d'essai.
 * Tant qu'il est éteint, les formulaires restent masqués : aucun visiteur n'attend un e-mail qui ne viendra pas.
 */
import { getPool } from '@/lib/server/db'
import { siteActif } from '@/niches'
import { estNl } from '@/lib/i18n/langue'
import type { Email, SiteEmail } from '@/lib/alertes/textes'

const API = 'https://api.brevo.com/v3'

/**
 * Mode essai (11/12/2026) : ALERTES_ESSAI=<dossier> remplace Brevo par l'écriture de chaque e-mail dans ce dossier
 * (HTML, texte, en-têtes). Aucun appel réseau, aucune liste touchée. Sert à vérifier le circuit complet avant d'ouvrir
 * l'envoi (scripts/alertes/essai.sh) ; ne peut qu'empêcher un envoi, jamais en provoquer un.
 */
const dossierEssai = () => process.env.ALERTES_ESSAI || null

async function ecrireEssai(dossier: string, a: string, m: Email, tag: string, stop: string | null): Promise<boolean> {
  const { mkdir, writeFile } = await import('node:fs/promises')
  const { join } = await import('node:path')
  await mkdir(dossier, { recursive: true })
  const base = join(dossier, `${new Date().toISOString().replace(/[:.]/g, '-')}-${siteAlertes()}-${tag}`)
  const e = siteActif.email
  const entete = { de: `${e.expediteur} <${e.adresse}>`, a, sujet: m.sujet, tag: `${siteAlertes()}:${tag}`, listUnsubscribe: stop }
  await writeFile(`${base}.html`, `<!-- ${JSON.stringify(entete).replace(/--/g, '- -')} -->\n${m.html}\n`)
  await writeFile(`${base}.txt`, `${m.texte}\n`)
  await writeFile(`${base}.json`, `${JSON.stringify(entete, null, 2)}\n`)
  return true
}

/**
 * Clé du site dans la base des alertes : un site bilingue (Quelle TV choisir) a une construction par langue, chacune avec
 * ses abonnés, pour que la tâche de nuit du site NL n'écrive jamais en français (et l'inverse). Site monolingue : son id.
 */
export const siteAlertes = () => (estNl() ? `${siteActif.id}-nl` : siteActif.id)

/** Les formulaires s'affichent et les e-mails partent seulement si tout est réglé pour ce site. */
export function alertesOuvertes(): boolean {
  const e = siteActif.email
  return process.env.ALERTES_ENVOI === '1' && Boolean(process.env.BREVO_API_KEY) && Boolean(getPool()) && Boolean(e.adresse) && e.listeBrevo !== null
}

/** Adresse publique du site, pour les liens des e-mails. */
export const urlSite = () => process.env.NEXT_PUBLIC_SITE_URL ?? `https://${siteActif.site.domain}`

/** Réglages e-mail du site actif avec son adresse publique (logo et lien du bandeau des e-mails). */
export const siteEmail = (): SiteEmail => ({ ...siteActif.email, url: urlSite() })

/** Photo d'un produit pour un e-mail : adresse complète (photo marchand) ou chemin du site rendu complet. */
export const photoEmail = (photo: string | null): string | null => (!photo ? null : /^https:\/\//.test(photo) ? photo : photo.startsWith('/') ? `${urlSite()}${photo}` : null)

/** Lien d'un e-mail vers le site (fiche, classement ou /go/), marqué pour compter les clics par outil. */
export const suivi = (chemin: string, source: string) => `${urlSite()}${chemin}${chemin.includes('?') ? '&' : '?'}utm_source=${source}&utm_medium=email`

/** Envoie un e-mail ; true si Brevo l'accepte. `stop` : lien de désinscription en un clic (en-tête List-Unsubscribe). `piece` : fichier joint (fiche récap PDF). */
export async function envoyer(a: string, m: Email, tag: string, stop: string | null, piece?: { nom: string; contenu: Buffer }): Promise<boolean> {
  const key = process.env.BREVO_API_KEY
  const e = siteActif.email
  if (!alertesOuvertes() || !key || !e.adresse) return false
  const essai = dossierEssai()
  if (essai) return ecrireEssai(essai, a, m, tag, stop)
  const corps = {
    sender: { name: e.expediteur, email: e.adresse },
    to: [{ email: a }],
    subject: m.sujet,
    htmlContent: m.html,
    textContent: m.texte,
    tags: [`${siteAlertes()}:${tag}`],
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
  if (dossierEssai()) return true
  try {
    const res = await fetch(`${API}/contacts`, {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ email: a, attributes: { SOURCE: `${siteAlertes()}:${source}`.slice(0, 80), OPT_IN: true }, listIds: [liste], updateEnabled: true }),
      cache: 'no-store',
    })
    return res.ok
  } catch {
    return false
  }
}
