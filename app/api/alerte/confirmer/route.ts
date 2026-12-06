/**
 * GET /api/alerte/confirmer?j=<jeton> — lien de l'e-mail de confirmation. Active l'alerte, ajoute le contact à la liste
 * du site seulement si la case facultative « lettre » était cochée, puis renvoie vers /alerte?etat=…
 */
import { NextResponse } from 'next/server'
import { SIGNUP_EVENT } from '@/lib/dashboard/events'
import { choisirComparatif } from '@/lib/alertes/regles'
import { emailComparatif } from '@/lib/alertes/textes'
import { confirmer, noterEnvoi, parJeton, type Abonnement } from '@/lib/server/alertes/base'
import { rubriques } from '@/lib/server/alertes/demande'
import { ajouterALaListe, envoyer, suivi, urlSite } from '@/lib/server/alertes/envoi'
import { produitsAlerte } from '@/lib/server/alertes/produits'
import { recordEvent } from '@/lib/server/events'
import { siteActif } from '@/niches'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const vers = (etat: string) => NextResponse.redirect(`${urlSite()}/alerte?etat=${etat}`, { status: 303, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } })

export async function GET(request: Request) {
  const jeton = new URL(request.url).searchParams.get('j') ?? ''
  const a = await confirmer(jeton)
  if (!a) {
    const deja = await parJeton(jeton)
    // Comparatif déjà confirmé : renvoyé seulement s'il n'est jamais parti (adresse encore là), sinon « déjà envoyé ».
    if (deja?.outil === 'comparatif' && deja.confirme_le && !deja.desinscrit_le && deja.site === siteActif.id)
      return vers(deja.email ? ((await envoyerComparatif(deja)) ? 'comparatif' : 'erreur') : 'comparatif')
    return vers(deja?.confirme_le && !deja.desinscrit_le ? 'deja' : 'invalide')
  }
  if (a.site !== siteActif.id) return vers('invalide')
  if (a.lettre && a.email) await ajouterALaListe(a.email, a.outil)
  await recordEvent(request.headers, SIGNUP_EVENT, '/alerte', { source: a.outil, etape: 'confirmation' })
  if (a.outil === 'comparatif') return vers((await envoyerComparatif(a)) ? 'comparatif' : 'erreur')
  return vers('confirmee')
}

/** Comparatif : part tout de suite après la confirmation, une seule fois, puis l'adresse est effacée. */
async function envoyerComparatif(a: Abonnement): Promise<boolean> {
  const r = rubriques().find((x) => x.id === a.cible)
  const modeles = choisirComparatif(produitsAlerte(), a.cible)
  if (!r || !modeles.length || !a.email) return false
  const m = emailComparatif(siteActif.email, {
    rubrique: r.nom,
    modeles: modeles.map((p) => ({ nom: p.nom, note: p.note as number, prix: p.meilleur!.prix, marchand: p.meilleur!.marchand, date: p.meilleur!.date, urlOffre: suivi(p.meilleur!.go, 'comparatif'), urlFiche: suivi(p.href, 'comparatif') })),
    urlClassement: suivi(a.page && a.page.startsWith('/') ? a.page : '/', 'comparatif'),
  })
  if (!(await envoyer(a.email, m, 'comparatif', null))) return false
  await noterEnvoi(siteActif.id, 'comparatif', a)
  return true
}
