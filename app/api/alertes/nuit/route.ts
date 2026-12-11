/**
 * POST /api/alertes/nuit — tâche de nuit des alertes du site, appelée par le serveur après le relevé des prix
 * (en-tête Authorization: Bearer <ALERTES_JETON>, réglé dans l'environnement du site, jamais dans le dépôt).
 * 1. Efface les demandes non confirmées de plus de 7 jours. 2. Garde le meilleur prix du jour de chaque produit.
 * 3. Alerte prix : un e-mail, une seule fois, quand le prix passe sous le seuil. 4. Offres flash : un e-mail par abonné
 * quand des modèles notés baissent d'au moins 15 % (10 % pendant un événement daté), un même modèle au plus tous les 7 jours.
 * Sans ALERTES_ENVOI=1, seules les étapes 1 et 2 tournent (l'historique se remplit avant l'ouverture).
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { EVENEMENTS } from '@/lib/alertes/evenements'
import { baisseFlash, cibleContient, DELAI_FLASH_JOURS, doitAlerter, evenementDuJour, retenirOffre } from '@/lib/alertes/regles'
import { emailAlertePrix, emailOffresFlash } from '@/lib/alertes/textes'
import { actives, basePrete, dernierFlash, historique, menage, noterEnvoi, noterPrix } from '@/lib/server/alertes/base'
import { rubriqueDe, rubriques } from '@/lib/server/alertes/demande'
import { alertesOuvertes, envoyer, photoEmail, siteEmail, suivi, urlSite } from '@/lib/server/alertes/envoi'
import { marchandPartenaire, produitAlerte, produitsAlerte } from '@/lib/server/alertes/produits'
import { siteActif } from '@/niches'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

function autorise(request: Request): boolean {
  const attendu = process.env.ALERTES_JETON ?? ''
  const recu = (request.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '')
  if (attendu.length < 24 || recu.length !== attendu.length) return false
  return timingSafeEqual(Buffer.from(recu), Buffer.from(attendu))
}

export async function POST(request: Request) {
  if (!autorise(request)) return new NextResponse('Refusé', { status: 403 })
  if (!(await basePrete())) return NextResponse.json({ statut: 'sans-base' }, { status: 503 })
  const site = siteActif.id
  const jour = new Date().toISOString().slice(0, 10)
  const bilan = { efface: await menage(), prix: 0, alertes: 0, flash: 0, emailsFlash: 0, envoi: alertesOuvertes() }

  const produits = produitsAlerte()
  for (const p of produits) {
    if (!p.meilleur) continue
    await noterPrix(site, p.id, jour, p.meilleur.prix, p.meilleur.marchand)
    bilan.prix++
  }
  if (!bilan.envoi) return NextResponse.json(bilan)

  for (const a of await actives(site, 'alerte-prix')) {
    const p = produitAlerte(a.cible)
    if (!p?.meilleur || a.seuil === null || !a.email || !doitAlerter({ choix: a.choix ?? 'actuel', seuil: a.seuil }, p.meilleur.prix)) continue
    const stop = `${urlSite()}/api/alerte/stop?j=${a.jeton}`
    // Ancien prix barré : seulement le prix relevé le jour de la demande (prix_depart, daté), jamais un prix public non vérifié.
    const avant = a.prix_depart !== null && a.cree_le && a.prix_depart > p.meilleur.prix ? { prix: a.prix_depart, date: a.cree_le } : null
    const m = emailAlertePrix(siteEmail(), {
      nom: p.nom,
      prix: p.meilleur.prix,
      marchand: p.meilleur.marchand,
      date: p.meilleur.date,
      seuil: a.seuil,
      urlOffre: suivi(p.meilleur.go, 'alerte-prix'),
      urlFiche: suivi(p.href, 'alerte-prix'),
      urlStop: stop,
      photo: photoEmail(p.photo),
      avant,
      partenaire: marchandPartenaire(p.meilleur.marchand),
    })
    if (await envoyer(a.email, m, 'alerte-prix', stop)) {
      await noterEnvoi(site, 'alerte', a)
      bilan.alertes++
    }
  }

  const evenement = evenementDuJour(EVENEMENTS, jour)
  const flash: { id: string; categorie: string; marque: string | null; nom: string; prix: number; reference: number; marchand: string; date: string; url: string; partenaire: boolean }[] = []
  for (const p of produits) {
    if (p.note === null || !p.meilleur) continue
    const b = baisseFlash(await historique(site, p.id), jour, p.meilleur.prix)
    if (!retenirOffre(b, evenement) || !b) continue
    const dernier = await dernierFlash(site, p.id)
    if (dernier && Date.now() - dernier.getTime() < DELAI_FLASH_JOURS * 86_400_000) continue
    flash.push({
      id: p.id,
      categorie: p.categorie,
      marque: p.marque,
      nom: p.nom,
      prix: p.meilleur.prix,
      reference: b.reference,
      marchand: p.meilleur.marchand,
      date: p.meilleur.date,
      url: suivi(p.meilleur.go, 'offres-flash'),
      partenaire: marchandPartenaire(p.meilleur.marchand),
    })
  }
  if (flash.length) {
    const noms = new Map(rubriques().map((r) => [r.id, r.nom]))
    const abonnes = await actives(site, 'offres-flash')
    for (const a of abonnes) {
      const offres = flash.filter((o) => cibleContient(a.cible, o)).slice(0, 8)
      if (!offres.length || !a.email) continue
      const stop = `${urlSite()}/api/alerte/stop?j=${a.jeton}`
      const m = emailOffresFlash(siteEmail(), { rubrique: noms.get(a.cible) ?? rubriqueDe(a.cible)?.nom ?? a.cible, evenement: evenement?.nom ?? null, offres, urlStop: stop })
      if (await envoyer(a.email, m, 'offres-flash', stop)) {
        await noterEnvoi(site, 'flash-email', a)
        bilan.emailsFlash++
      }
    }
    for (const o of flash) await noterEnvoi(site, 'flash', { id: 0, outil: 'offres-flash', cible: `${o.categorie}#${o.id}` })
    bilan.flash = flash.length
  }
  return NextResponse.json(bilan)
}
