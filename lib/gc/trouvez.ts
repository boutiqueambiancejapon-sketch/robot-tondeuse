/**
 * Bloc « Trouvez le vôtre » de l'accueil du gabarit C (retour du propriétaire, 11/12/2026, sur « Choisir par critère » :
 * « pas très fan ») : 3 onglets au plus, 4 à 6 cartes chacun, puis « Tout voir ». Les onglets reprennent les groupes
 * du panneau des critères (mêmes adresses, mêmes comptes) : la niche choisit lesquels dans profil.trouvez, jamais deux
 * fois le même lien. Le nombre de chaque carte est celui que montre la page d'arrivée (contrôlé par
 * ~/tools/pw/trouvez-comptes.js sur le site construit).
 */
import type { FichesSite } from '@/niches/types'
import { produitsA, classementA } from '@/lib/ga/donnees'
import { adresseFiltreC, adresseMarqueC, budgetsServis, listeRecul, listeUsage, marquesServiesC, produitsMarqueC, reculsServis, tientRegleC, usagesServis } from './donnees'
import { photos } from './cartes'
import { pagePrixC } from './prix'
import { profilC } from './profil'
import { prixV2 } from './v2'
import type { SiteC } from './types'
import { groupesCriteres } from '@/components/gc/Entete'
import { fx } from '@/lib/i18n/langue'

export type CarteTrouvez = { href: string; label: string; n: number; detail?: string; icone?: string; photo?: string }
export type OngletTrouvez = { id: string; titre: string; cartes: CarteTrouvez[]; tout: { href: string; label: string } }
/** Choix de la niche : groupe du panneau (titre), titre de l'onglet, icône Lucide de chaque carte (dans l'ordre). */
/** plus : pages ajoutées à la fin de l'onglet (slug de hub ou ancre du classement « techno=latex »), comptées comme les autres. */
/** cartes : par libellé du panneau, icône Lucide, libellé plus court et ligne de détail. */
export type OngletChoixC = { groupe: string; titre?: string; cartes?: Record<string, { icone?: string; label?: string; detail?: string }>; plus?: { lien: string; label: string; icone?: string }[] } | { marques: true; titre?: string }

const MAX = 6

export function ongletsTrouvez(c: SiteC, f: FichesSite): OngletTrouvez[] {
  const P = profilC()
  const choix: OngletChoixC[] = P.trouvez ?? [{ groupe: 'Budget' }, { groupe: 'Où le poser', titre: 'Pièce et usage', cartes: { 'Courte focale, ultra comprise': { icone: 'Ruler' }, 'Ultra courte focale': { icone: 'PanelBottom' }, 'Longue focale (salon)': { icone: 'Sofa' }, 'Sur pied orientable': { icone: 'Projector' }, Portable: { icone: 'Backpack' } } }, { marques: true }]
  const groupes = groupesCriteres(c, f, false)
  const vus = new Set<string>()
  // Nombre affiché = celui de la page d'arrivée : une page hub (usage, budget) montre listeUsage, une page recul listeRecul ; un filtre du classement
  // (#type=salon) montre le compte du panneau. La page « prix » n'est pas une liste : pas de carte.
  const hubs = new Map([...usagesServis(c, f), ...budgetsServis(c, f)].map((u) => [`/${u.slug}`, u]))
  const reculs = new Map(reculsServis(c, f).map((r) => [`/${r.slug}`, r]))
  // Filtre du classement (#public=adulte) : compté dans la liste du classement (literie : matelas seulement), pas dans
  // tout le catalogue (lits et sommiers compris), avec le même test que les filtres de la page.
  const classes = produitsA(f).filter((x) => (c.classement.regles ?? []).every((r) => tientRegleC(f, x.p, r)))
  const testAncre = (k: string, v: string) => {
    if (k === 'budget') return (x: (typeof classes)[number]) => P.budget(prixV2(f, x.p)) === v
    const filtre = P.filtres.find((y) => y.nom === k)
    return filtre ? (x: (typeof classes)[number]) => filtre.test(f, x.p, v) : null
  }
  const compte = (href: string) => {
    const u = hubs.get(href)
    if (u) return listeUsage(f, u).length
    const r = reculs.get(href)
    if (r) return listeRecul(f, r).length
    const [chemin, ancre] = href.split('#')
    const [k, v] = (ancre ?? '').split('=')
    const t = chemin === `/${c.classement.slug}` && k && v ? testAncre(k, v) : null
    return t ? classes.filter(t).length : 0
  }
  const prix = pagePrixC(c, f)?.slug
  // « Tout voir » : le classement, avec le nombre qu'il affiche (literie : 13 matelas, pas les 148 produits du catalogue).
  const liste = { href: `/${c.classement.slug}`, label: fx(`Les ${classes.length} ${c.produit[1]} du classement`, `De ${classes.length} ${c.produit[1]} uit de ranglijst`) }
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
      out.push({ id: 'marque', titre: o.titre ?? fx('Marque', 'Merk'), cartes, tout: { href: `/${c.indexMarques.slug}`, label: fx('Toutes les marques', 'Alle merken') } })
      continue
    }
    const g = groupes.find((x) => x.titre === o.groupe)
    if (!g) continue
    const ajouts = (o.plus ?? []).map((x) => ({ href: x.lien.includes('=') ? adresseFiltreC(c, f, x.lien) : `/${x.lien}`, label: x.label, n: 0, icone: x.icone }))
    const cartes = [...g.liens.map((l) => ({ ...l, ...o.cartes?.[l.label] })), ...ajouts]
      .map((l) => ({ ...l, n: compte(l.href) }))
      .filter((l) => l.n > 0 && l.href.startsWith('/') && !vus.has(l.href) && !(prix && l.href === `/${prix}`))
      .slice(0, MAX)
    cartes.forEach((l) => vus.add(l.href))
    if (cartes.length >= 2) out.push({ id: o.groupe.toLowerCase().replace(/[^a-z]+/g, '-'), titre: o.titre ?? g.titre, cartes, tout: liste })
  }
  return out
}
