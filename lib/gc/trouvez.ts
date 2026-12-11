/**
 * Bloc « Trouvez le vôtre » de l'accueil du gabarit C (retour du propriétaire, 11/12/2026, sur « Choisir par critère » :
 * « pas très fan ») : 3 onglets au plus, 4 à 6 cartes chacun, puis « Tout voir ». Les onglets reprennent les groupes
 * du panneau des critères (mêmes adresses, mêmes comptes) : la niche choisit lesquels dans profil.trouvez, jamais deux
 * fois le même lien. Le nombre de chaque carte est celui que montre la page d'arrivée (contrôlé par
 * ~/tools/pw/trouvez-comptes.js sur le site construit).
 */
import type { FichesSite } from '@/niches/types'
import { produitsA, classementA } from '@/lib/ga/donnees'
import { adresseMarqueC, budgetsServis, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, reculsServis, usagesServis } from './donnees'
import { photos } from './cartes'
import { pagePrixC } from './prix'
import { profilC } from './profil'
import type { SiteC } from './types'
import { groupesCriteres } from '@/components/gc/Entete'

export type CarteTrouvez = { href: string; label: string; n: number; detail?: string; icone?: string; photo?: string }
export type OngletTrouvez = { id: string; titre: string; cartes: CarteTrouvez[]; tout: { href: string; label: string } }
/** Choix de la niche : groupe du panneau (titre), titre de l'onglet, icône Lucide de chaque carte (dans l'ordre). */
export type OngletChoixC = { groupe: string; titre?: string; icones?: string[] } | { marques: true; titre?: string }

const MAX = 6

export function ongletsTrouvez(c: SiteC, f: FichesSite): OngletTrouvez[] {
  const P = profilC()
  const choix: OngletChoixC[] = P.trouvez ?? [{ groupe: 'Budget' }, { groupe: 'Où le poser', titre: 'Pièce et usage', icones: ['Ruler', 'PanelBottom', 'Sofa', 'Projector', 'Backpack'] }, { marques: true }]
  const groupes = groupesCriteres(c, f, false)
  const liste = { href: `/${c.classement.slug}`, label: `Les ${produitsA(f).length} ${c.produit[1]}` }
  const vus = new Set<string>()
  // Nombre affiché = celui de la page d'arrivée : une page hub (usage, budget) montre listeUsage, une page recul listeRecul ; un filtre du classement
  // (#type=salon) montre le compte du panneau. La page « prix » n'est pas une liste : pas de carte.
  const hubs = new Map([...usagesServis(c, f), ...budgetsServis(c, f)].map((u) => [`/${u.slug}`, u]))
  const reculs = new Map(reculsServis(c, f).map((r) => [`/${r.slug}`, r]))
  const compte = (href: string, n: number) => {
    const u = hubs.get(href)
    const r = reculs.get(href)
    return u ? listeUsage(f, u).length : r ? listeRecul(f, r).length : n
  }
  const prix = pagePrixC(c, f)?.slug
  const out: OngletTrouvez[] = []
  for (const o of choix.slice(0, 3)) {
    if ('marques' in o) {
      const tous = classementA(f)
      const cartes = marquesServiesC(c, f)
        .filter((m) => m.notes > 0)
        .sort((a, b) => b.notes - a.notes || b.autres - a.autres)
        .slice(0, MAX)
        .map((m) => {
          const top = tous.find((x) => x.p.marque === m.nom && photos(x)[0])
          // La page marque liste les modèles notés ; les modèles Amazon sans note n'y sont pas comptés (XGIMI : 10, pas 12).
          return { href: adresseMarqueC(c, m.id), label: m.nom, n: produitsMarqueC(f, m.nom).length, photo: top ? photos(top)[0]?.src : undefined }
        })
      out.push({ id: 'marque', titre: o.titre ?? 'Marque', cartes, tout: { href: `/${c.indexMarques.slug}`, label: 'Toutes les marques' } })
      continue
    }
    const g = groupes.find((x) => x.titre === o.groupe)
    if (!g) continue
    const cartes = g.liens
      .map((l, i) => ({ ...l, n: compte(l.href, l.n), icone: o.icones?.[i] }))
      .filter((l) => l.n > 0 && l.href.startsWith('/') && !vus.has(l.href) && !(prix && l.href === `/${prix}`))
      .slice(0, MAX)
    cartes.forEach((l) => vus.add(l.href))
    if (cartes.length >= 2) out.push({ id: o.groupe.toLowerCase().replace(/[^a-z]+/g, '-'), titre: o.titre ?? g.titre, cartes, tout: liste })
  }
  return out
}
