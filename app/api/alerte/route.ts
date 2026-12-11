/**
 * POST /api/alerte — demande d'alerte e-mail (alerte prix, offres flash), commune aux sites du moteur.
 * Corps JSON : { outil, cible, choix?, seuil?, email, consentement: true, lettre?, website (piège, vide) }.
 * La demande est gardée en attente et un e-mail de confirmation part : rien d'autre avant le clic (double confirmation).
 * 200 ok · 400 invalide, consentement ou cible · 503 alertes fermées sur ce site · 502 envoi refusé.
 */
import { NextResponse } from 'next/server'
import { SIGNUP_EVENT } from '@/lib/dashboard/events'
import { emailConfirmation } from '@/lib/alertes/textes'
import { enregistrer } from '@/lib/server/alertes/base'
import { lireDemande } from '@/lib/server/alertes/demande'
import { alertesOuvertes, envoyer, photoEmail, siteEmail, urlSite } from '@/lib/server/alertes/envoi'
import { produitAlerte } from '@/lib/server/alertes/produits'
import { recordEvent, refererPath } from '@/lib/server/events'
import { siteActif } from '@/niches'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
const reply = (status: number, statut: string) => NextResponse.json({ statut }, { status, headers: HEADERS })

export async function POST(request: Request) {
  let data: Record<string, unknown>
  try {
    data = (await request.json()) as Record<string, unknown>
  } catch {
    return reply(400, 'invalide')
  }
  if (typeof data.website === 'string' && data.website.length > 0) return reply(200, 'ok')
  if (!alertesOuvertes()) return reply(503, 'ferme')
  const d = lireDemande(data)
  if (typeof d === 'string') return reply(400, d)
  const page = refererPath(request.headers)
  const jeton = await enregistrer({ site: siteActif.id, ...d, page })
  if (!jeton) return reply(503, 'ferme')
  // Alertes suivies (prix, promos) : lien d'arrêt dès la confirmation. Envois uniques (comparatif, fiche) : rien à arrêter.
  const suivie = d.outil === 'alerte-prix' || d.outil === 'offres-flash'
  const stop = suivie ? `${urlSite()}/api/alerte/stop?j=${jeton}` : undefined
  // Alerte prix : la confirmation montre le produit (photo, prix du jour, seuil demandé).
  const p = d.outil === 'alerte-prix' ? produitAlerte(d.cible) : null
  const carte = p?.meilleur ? { nom: p.nom, photo: photoEmail(p.photo), prix: p.meilleur.prix, marchand: p.meilleur.marchand, date: p.meilleur.date, seuil: d.seuil } : undefined
  const ok = await envoyer(d.email, emailConfirmation(siteEmail(), d.quoi, `${urlSite()}/api/alerte/confirmer?j=${jeton}`, stop, carte), 'confirmation', null)
  if (!ok) return reply(502, 'erreur')
  await recordEvent(request.headers, SIGNUP_EVENT, page, { source: d.outil, etape: 'demande' })
  return reply(200, 'ok')
}
