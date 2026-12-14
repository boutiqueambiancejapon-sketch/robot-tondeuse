/**
 * GET /api/alerte/confirmer?j=<jeton> — lien de l'e-mail de confirmation. Active l'alerte, ajoute le contact à la liste
 * du site seulement si la case facultative « lettre » était cochée, puis renvoie vers /alerte?etat=…
 */
import { NextResponse } from 'next/server'
import { SIGNUP_EVENT } from '@/lib/dashboard/events'
import { choisirComparatif } from '@/lib/alertes/regles'
import { emailComparatif, emailFicheGuide } from '@/lib/alertes/textes'
import { lignesRecap, nomFichierRecap } from '@/lib/recap/fiche'
import { pdfRecap } from '@/lib/recap/pdf'
import { confirmer, noterEnvoi, parJeton, type Abonnement } from '@/lib/server/alertes/base'
import { guideRecap, rubriqueDe } from '@/lib/server/alertes/demande'
import { ajouterALaListe, envoyer, siteAlertes, siteEmail, suivi, urlSite } from '@/lib/server/alertes/envoi'
import { marchandPartenaire, produitsAlerte } from '@/lib/server/alertes/produits'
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
    if (deja && UNIQUES[deja.outil] && deja.confirme_le && !deja.desinscrit_le && deja.site === siteAlertes())
      return vers(deja.email ? ((await envoyerUnique(deja)) ? UNIQUES[deja.outil]! : 'erreur') : UNIQUES[deja.outil]!)
    return vers(deja?.confirme_le && !deja.desinscrit_le ? 'deja' : 'invalide')
  }
  if (a.site !== siteAlertes()) return vers('invalide')
  if (a.lettre && a.email) await ajouterALaListe(a.email, a.outil)
  await recordEvent(request.headers, SIGNUP_EVENT, '/alerte', { source: a.outil, etape: 'confirmation' })
  if (UNIQUES[a.outil]) return vers((await envoyerUnique(a)) ? UNIQUES[a.outil]! : 'erreur')
  return vers('confirmee')
}

/** Outils envoyés une seule fois, juste après la confirmation (état de la page /alerte). */
const UNIQUES: Partial<Record<string, string>> = { comparatif: 'comparatif', 'fiche-guide': 'fiche' }

const envoyerUnique = (a: Abonnement) => (a.outil === 'fiche-guide' ? envoyerFiche(a) : envoyerComparatif(a))

/** Fiche récap d'un guide : PDF tiré du guide, joint à un seul e-mail, puis l'adresse est effacée. */
async function envoyerFiche(a: Abonnement): Promise<boolean> {
  const g = guideRecap(a.cible)
  if (!g || !a.email) return false
  const titre = g.meta.h1 ?? g.meta.title
  const urlGuide = `${urlSite()}/guides/${a.cible}`
  const lignes = lignesRecap({ titre, url: urlGuide, maj: g.meta.updatedAt ?? g.meta.publishedAt, resume: g.meta.aiSummary ?? [], faq: g.meta.faq ?? [], corps: g.content }, siteActif.email.expediteur)
  const fichier = nomFichierRecap(a.cible)
  const m = emailFicheGuide(siteEmail(), { titre, urlGuide: suivi(`/guides/${a.cible}`, 'fiche-guide'), fichier })
  if (!(await envoyer(a.email, m, 'fiche-guide', null, { nom: fichier, contenu: pdfRecap(lignes, `${siteActif.email.expediteur} · ${urlGuide}`) }))) return false
  await noterEnvoi(siteAlertes(), 'fiche-guide', a)
  return true
}

/** Comparatif : part tout de suite après la confirmation, une seule fois, puis l'adresse est effacée. */
async function envoyerComparatif(a: Abonnement): Promise<boolean> {
  const r = rubriqueDe(a.cible)
  const modeles = choisirComparatif(produitsAlerte(), a.cible)
  if (!r || !modeles.length || !a.email) return false
  const m = emailComparatif(siteEmail(), {
    rubrique: r.nom,
    modeles: modeles.map((p) => ({
      nom: p.nom,
      note: p.note as number,
      prix: p.meilleur!.prix,
      marchand: p.meilleur!.marchand,
      date: p.meilleur!.date,
      urlOffre: suivi(p.meilleur!.go, 'comparatif'),
      urlFiche: suivi(p.href, 'comparatif'),
      partenaire: marchandPartenaire(p.meilleur!.marchand),
    })),
    urlClassement: suivi(a.page && a.page.startsWith('/') ? a.page : '/', 'comparatif'),
  })
  if (!(await envoyer(a.email, m, 'comparatif', null))) return false
  await noterEnvoi(siteAlertes(), 'comparatif', a)
  return true
}
