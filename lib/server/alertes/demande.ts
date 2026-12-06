import 'server-only'
/**
 * Lecture d'une demande d'alerte (POST /api/alerte) : outil, cible connue du site, seuil possible. Rien d'autre n'est gardé.
 */
import { estOutil, seuilDe, type ChoixSeuil, type Outil } from '@/lib/alertes/regles'
import { quoiAlertePrix, quoiComparatif, quoiOffresFlash } from '@/lib/alertes/textes'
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
    const r = rubriques().find((x) => x.id === cible)
    if (!r) return 'cible'
    return { outil: 'offres-flash', cible, choix: null, seuil: null, prixDepart: null, email, lettre, quoi: quoiOffresFlash(r.nom) }
  }
  if (d.outil === 'comparatif') {
    const r = rubriques().find((x) => x.id === cible)
    if (!r) return 'cible'
    return { outil: 'comparatif', cible, choix: null, seuil: null, prixDepart: null, email, lettre, quoi: quoiComparatif(r.nom) }
  }
  return 'cible'
}
