import 'server-only'
/**
 * Produits du site actif vus par les alertes : nom, adresse de la fiche, note et meilleur prix du jour, toutes enseignes
 * (Amazon relevé de moins de 24 h, Fnac et Cdiscount du flux Awin). Sans code de niche : les sites à catalogue
 * (gabarits A et C) passent par `fiches`, Quel Robot Tondeuse par sa base de robots.
 */
import photosAmazon from '@/content/offres/photos-amazon.json'
import { produitsA } from '@/lib/ga/donnees'
import { enseignes } from '@/lib/gc/enseignes'
import { ficheNote } from '@/lib/fiche-note'
import { toGo } from '@/lib/go'
import { releveAmazonValide } from '@/lib/photos-produits'
import { BASE, hrefsRobots } from '@/lib/server/avis-base'
import { photoProduit } from '@/lib/server/photos-produits'
import { addAffiliateTag } from '@/lib/utils/affiliate'
import { profilC } from '@/lib/gc/profil'
import { siteActif } from '@/niches'

export type PrixAlerte = { prix: number; marchand: string; go: string; date: string }
/** `photo` : adresse de la photo pour les e-mails (complète, ou chemin du site à préfixer par l'adresse du site). */
export type ProduitAlerte = { id: string; nom: string; href: string; note: number | null; categorie: string; marque: string | null; meilleur: PrixAlerte | null; photo: string | null }

type ReleveQrt = { releve: string; produits: Record<string, { asin?: string; prix?: number }> }

let cache: { t: number; liste: ProduitAlerte[] } | null = null

export function produitsAlerte(maintenant = Date.now()): ProduitAlerte[] {
  if (cache && maintenant - cache.t < 10 * 60_000) return cache.liste
  const f = siteActif.fiches
  let liste: ProduitAlerte[]
  if (f) {
    liste = produitsA(f).map((x) => {
      const e = enseignes(x.p).find((o) => o.prix !== null && o.date)
      // Même ordre que la galerie de la fiche (lib/gc/cartes.ts photos(), pas importé : boucle d'imports) : Amazon, marchand, photo servie par le site.
      const photo = x.p.image ?? (x.p.offres ?? []).find((o) => o.image)?.image ?? (siteActif.gabaritC ? (profilC().photoProduit?.(x.p)?.src ?? null) : null)
      return {
        id: x.p.id,
        nom: x.nom,
        href: x.href,
        note: x.note.note,
        categorie: x.p.categorie,
        marque: x.p.marque ?? null,
        meilleur: e ? { prix: e.prix as number, marchand: e.marchand, go: e.go, date: (e.date as string).slice(0, 10) } : null,
        photo,
      }
    })
  } else {
    const rel = photosAmazon as ReleveQrt
    const amazonFrais = releveAmazonValide(rel.releve, maintenant)
    // hrefsRobots lit les avis une seule fois (hrefRobot les relit à chaque robot : 50 s pour la base).
    const hrefs = hrefsRobots(BASE.map((r) => r.id))
    liste = BASE.flatMap((r) => {
      const href = hrefs.get(r.id)
      if (!href) return []
      const fiche = ficheNote(r, BASE)
      const offres: PrixAlerte[] = fiche.offres.filter((o) => o.prix && o.date).map((o) => ({ prix: o.prix as number, marchand: o.marchand, go: toGo(o.url), date: (o.date as string).slice(0, 10) }))
      const a = rel.produits[r.id]
      if (amazonFrais && a?.prix && r.asin) offres.push({ prix: a.prix, marchand: 'Amazon', go: toGo(addAffiliateTag(`https://www.amazon.fr/dp/${r.asin}`)), date: rel.releve.slice(0, 10) })
      offres.sort((x, y) => x.prix - y.prix)
      return [{ id: r.id, nom: fiche.nom, href, note: fiche.note.note, categorie: 'robots', marque: r.marque ?? null, meilleur: offres[0] ?? null, photo: photoProduit(r.id)?.src ?? null }]
    })
  }
  cache = { t: maintenant, liste }
  return liste
}

export const produitAlerte = (id: string) => produitsAlerte().find((p) => p.id === id) ?? null

/**
 * Lien « Alerte prix » d’une carte (guides, carrousels, listes) vers la fiche : #alerte-prix y ouvre la fenêtre d’alerte
 * (gabarit C) ou mène au formulaire (gabarit A), ou null
 * tant que les alertes du site sont fermées ou que le produit n'a pas de prix du jour (aucun bouton qui mène à rien).
 */
export function lienAlertePrix(id: string, href: string | null, ouvertes: boolean): string | null {
  if (!ouvertes || !href) return null
  return produitAlerte(id)?.meilleur ? `${href}#alerte-prix` : null
}

/**
 * Le marchand a-t-il un lien partenaire actif sur ce site (niches/<site>/partenaires.ts) ? Sert à n'écrire « lien
 * partenaire » dans un e-mail que s'il est vrai (Tediber n'est pas partenaire de la literie, 11/12/2026). Le flux Awin
 * de Quel Robot Tondeuse (partenaire « Awin ») couvre la Fnac et Cdiscount. Inconnu = non.
 */
export function marchandPartenaire(marchand: string, partenaires = siteActif.partenaires): boolean {
  const n = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
  if (partenaires.some((p) => p.actif && n(p.nom) === n(marchand))) return true
  return ['fnac', 'cdiscount'].includes(n(marchand)) && partenaires.some((p) => p.actif && p.id === 'awin')
}
