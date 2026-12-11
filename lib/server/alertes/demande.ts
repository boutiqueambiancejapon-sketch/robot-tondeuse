import 'server-only'
/**
 * Lecture d'une demande d'alerte (POST /api/alerte) : outil, cible connue du site, seuil possible. Rien d'autre n'est gardé.
 */
import { cibleContient, estOutil, idsSelection, marqueDe, SELECTION, seuilDe, type ChoixSeuil, type Outil } from '@/lib/alertes/regles'
import { quoiAlertePrix, quoiComparatif, quoiFicheGuide, quoiOffresFlash } from '@/lib/alertes/textes'
import { dossierGuides, dossierPages, guideDe } from '@/lib/gc/guides'
import { isValidEmail } from '@/lib/newsletter/brevo'
import { siteActif } from '@/niches'
import { produitAlerte, produitsAlerte } from './produits'

export type DemandeLue = { outil: Outil; cible: string; choix: ChoixSeuil | null; seuil: number | null; prixDepart: number | null; email: string; lettre: boolean; quoi: string }

/** Rubriques des offres flash : tout le site, ou une catégorie de fiches. */
export function rubriques(): { id: string; nom: string }[] {
  const e = siteActif.email
  const cats = [...new Set(produitsAlerte().map((p) => p.categorie))]
  return [{ id: 'tout', nom: `les ${e.produits} notés de ${e.expediteur}` }, ...(cats.length > 1 ? cats.map((c) => ({ id: c, nom: `la rubrique « ${c} »` })) : [])]
}

const et = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : (l[0] ?? ''))

/** Rubrique d'une cible : tout le site, une catégorie, ou une sélection de modèles connus et notés (`selection:a,b,c`). */
export function rubriqueDe(cible: string): { id: string; nom: string } | null {
  if (cible.startsWith(SELECTION)) {
    const ids = idsSelection(cible)
    const ps = ids.map((id) => produitAlerte(id))
    if (!ids.length || ps.some((p) => !p || p.note === null)) return null
    return { id: cible, nom: `ces ${ps.length} ${siteActif.email.produits} : ${et(ps.map((p) => p!.nom))}` }
  }
  const m = marqueDe(cible)
  if (m !== null) {
    const ps = produitsAlerte().filter((p) => p.note !== null && cibleContient(cible, p))
    return ps.length ? { id: cible, nom: `les ${siteActif.email.produits} ${ps[0].marque} notés de ${siteActif.email.expediteur}` } : null
  }
  return rubriques().find((x) => x.id === cible) ?? null
}

/** Guide du site actif pour la fiche récap (cible = slug du guide), ou null. */
export function guideRecap(slug: string) {
  if (!/^[a-z0-9-]{3,100}$/.test(slug)) return null
  return guideDe(dossierGuides(siteActif.id), slug) ?? guideDe(dossierPages(siteActif.id), slug)
}

export function lireDemande(d: Record<string, unknown>): DemandeLue | 'invalide' | 'consentement' | 'cible' {
  if (d.consentement !== true) return 'consentement'
  const email = String(d.email ?? '').trim()
  if (!isValidEmail(email) || !estOutil(d.outil)) return 'invalide'
  const lettre = d.lettre === true && siteActif.email.lettre !== null
  const cible = typeof d.cible === 'string' ? d.cible.slice(0, 120) : ''
  if (d.outil === 'alerte-prix') {
    const p = produitAlerte(cible)
    if (!p?.meilleur) return 'cible'
    const choix: ChoixSeuil = d.choix === 'moins10' || d.choix === 'choisi' ? d.choix : 'actuel'
    const seuil = seuilDe(choix, p.meilleur.prix, typeof d.seuil === 'number' ? d.seuil : Number(d.seuil))
    if (seuil === null) return 'cible'
    return { outil: 'alerte-prix', cible, choix, seuil, prixDepart: p.meilleur.prix, email, lettre, quoi: quoiAlertePrix(p.nom, choix, seuil) }
  }
  if (d.outil === 'offres-flash') {
    const r = rubriqueDe(cible)
    if (!r) return 'cible'
    return { outil: 'offres-flash', cible, choix: null, seuil: null, prixDepart: null, email, lettre, quoi: quoiOffresFlash(r.nom) }
  }
  if (d.outil === 'comparatif') {
    const r = rubriqueDe(cible)
    if (!r) return 'cible'
    return { outil: 'comparatif', cible, choix: null, seuil: null, prixDepart: null, email, lettre, quoi: quoiComparatif(r.nom) }
  }
  if (d.outil === 'fiche-guide') {
    const g = guideRecap(cible)
    if (!g) return 'cible'
    return { outil: 'fiche-guide', cible, choix: null, seuil: null, prixDepart: null, email, lettre, quoi: quoiFicheGuide(g.meta.h1 ?? g.meta.title) }
  }
  return 'cible'
}
