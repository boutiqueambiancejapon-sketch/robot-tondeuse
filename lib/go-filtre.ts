/**
 * Filtre des liens partenaires /go/ (décision du propriétaire, 28/11/2026, modèle Toutou Gourmet).
 * Avant de renvoyer chez le marchand : préchargement → 204 ; robot déclaré, navigateur sans langue → 403 ;
 * rafale d'une même adresse (plus de 8 clics en 10 minutes, ou plus de 3 vers le même lien) → 429.
 * La personne reste chez nous, le marchand ne reçoit rien. Les refus restent dans les journaux du serveur.
 * Compteur en mémoire du serveur : il repart de zéro à chaque redémarrage, c'est voulu (aucune base).
 * 05/12/2026 : contrôles du filtre des sites voyage (moteur Neko, 29/11) ajoutés. ~370 clics de robots en 4 jours passaient
 * encore vers Amazon (ordinateurs à Singapour, au Brésil, aux États-Unis), presque tous ouverts sans page d'origine :
 * navigateur sans Sec-Fetch-Mode ou Chrome d'avant 2022 → 403 ; Referer d'un autre site sur un clic interne → 403 ;
 * lien ouvert hors de nos pages → page « Continuer vers le partenaire » (un humain clique, un robot s'arrête là).
 */
import { NextResponse } from 'next/server'

const BOT = /bot|crawl|spider|slurp|curl|wget|python|httpclient|okhttp|go-http|java\/|headless|phantom|puppeteer|playwright|selenium|preview|facebookexternalhit|scrapy|axios|node-fetch|libwww|semrush|ahrefs|mj12|petal|bytespider|gptbot|claude|perplexity|ccbot/i
const WINDOW = 10 * 60_000
const MAX_PAR_ADRESSE = 8
const MAX_PAR_LIEN = 3
const hits = new Map<string, number[]>()

export const GO_HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }

function refuse(status: 403 | 429): NextResponse {
  const body =
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Lien partenaire</title>' +
    '<body style="font:16px system-ui;max-width:520px;margin:15vh auto;padding:0 20px"><h1 style="font-size:20px">Lien momentanément indisponible</h1>' +
    '<p>Trop de clics en peu de temps depuis cette connexion. Réessayez dans quelques minutes, ou <a href="/">revenez au site</a>.</p></body></html>'
  return new NextResponse(body, { status, headers: { ...GO_HEADERS, 'Content-Type': 'text/html; charset=utf-8' } })
}

const bare = (x: string) => x.replace(/^www\./, '').replace(/:\d+$/, '').toLowerCase()
const attr = (x: string) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Lien ouvert hors de nos pages (adresse copiée, autre site, robot) : un bouton à cliquer, rien n'est envoyé au marchand. */
function confirmer(href: string): NextResponse {
  const body =
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Lien partenaire</title>' +
    '<body style="font:16px system-ui;max-width:520px;margin:15vh auto;padding:0 20px"><h1 style="font-size:20px">Vous quittez le site</h1><p>Ce lien mène chez notre partenaire.</p>' +
    `<p><a href="${attr(href)}" rel="nofollow" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111;color:#fff;text-decoration:none;white-space:nowrap">Continuer vers le partenaire</a></p>` +
    '<p><a href="/">Revenir au site</a></p></body></html>'
  return new NextResponse(body, { status: 403, headers: { ...GO_HEADERS, 'Content-Type': 'text/html; charset=utf-8' } })
}

/** Réponse de refus, ou null si le clic peut partir chez le marchand. `lien` identifie le lien cliqué. */
// Agents IA qui agissent pour une vraie personne (propriétaire, 07/12/2026) : ils passent vers le partenaire.
const PERSON_AGENT = /ChatGPT-User|Claude-User|Perplexity-User|MistralAI-User|Gemini-User|Google-Agent|meta-externalfetcher|meta-externalagent|DuckAssistBot|OAI-Operator/i
export function filtreClic(req: Request, lien: string, now = Date.now()): NextResponse | null {
  const h = req.headers
  if (/prefetch|prerender/i.test(h.get('sec-purpose') ?? h.get('purpose') ?? '') || h.get('next-router-prefetch')) {
    return new NextResponse(null, { status: 204, headers: GO_HEADERS })
  }
  const ua = h.get('user-agent') ?? ''
  if (PERSON_AGENT.test(ua)) return null
  if (!ua || BOT.test(ua) || !h.get('accept-language')) return refuse(403)
  if (!h.get('sec-fetch-mode')) return refuse(403)
  const chrome = /Chrome\/(\d+)/.exec(ua)?.[1]
  if (chrome && Number(chrome) < 100) return refuse(403)
  const site = h.get('sec-fetch-site') ?? ''
  const url = new URL(req.url)
  const host = bare(h.get('x-forwarded-host') ?? h.get('host') ?? url.host)
  let refHost = ''
  try { refHost = bare(new URL(h.get('referer') ?? '').host) } catch { refHost = '' }
  if (site === 'same-origin' || site === 'same-site') { if (refHost && refHost !== host) return refuse(403) }
  else return confirmer(`${url.pathname}${url.search}`)
  const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'inconnu'
  const mine = (hits.get(ip) ?? []).filter((x) => now - x < WINDOW)
  const same = (hits.get(`${ip}|${lien}`) ?? []).filter((x) => now - x < WINDOW)
  if (mine.length >= MAX_PAR_ADRESSE || same.length >= MAX_PAR_LIEN) return refuse(429)
  hits.set(ip, [...mine, now])
  hits.set(`${ip}|${lien}`, [...same, now])
  if (hits.size > 20_000) for (const [k, v] of hits) if (now - (v[v.length - 1] ?? 0) > WINDOW) hits.delete(k)
  return null
}

/** Pour les tests uniquement. */
export function _resetFiltre(): void {
  hits.clear()
}
