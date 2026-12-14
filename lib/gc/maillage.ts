/**
 * lib/gc/maillage.ts — bloc « Tout sur <Marque> » du gabarit C (propriétaire, 13/12/2026) : relie la page de la marque,
 * ses pages Promo et Black Friday, les avis (fiches) de ses deux modèles les mieux notés et ses duels, plus les hubs des
 * bons plans. Seules les pages servies et indexables sont liées (marque avec modèles notés, promos au-dessus du seuil,
 * duels de 500 mots). Aucun mot de niche : les libellés viennent de la configuration du site (c.produit).
 */
import type { FichesSite } from '@/niches/types'
import type { LienMarque } from '@/components/marque/ToutSurMarque'
import { adresseMarqueC, marquesServiesC, produitsMarqueC } from './donnees'
import { adresseDuel, duelsServis, texteDuel, type DuelTexte } from './duels'
import { pagesPromoC, type PagePromoC } from './promos'
import type { SiteC } from './types'
import { fx } from '@/lib/i18n/langue'
import { tous } from '@/lib/gc/facettes'

type Memo = { promos: PagePromoC[]; duels: DuelTexte[] }
// Rangé par objet `fiches` : un nouveau relevé lu au rendu (docs/usine/prix-au-rendu.md) recalcule le bloc.
const memo = new WeakMap<FichesSite, Memo>()
const donnees = (c: SiteC, f: FichesSite): Memo => {
  let m = memo.get(f)
  if (!m) memo.set(f, (m = { promos: pagesPromoC(c, f), duels: duelsServis(c, f).map((s) => texteDuel(f, s)) }))
  return m
}

const sansMarque = (nom: string, marque: string) => nom.replace(new RegExp(`^${marque.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} `), '')

/** Liens du bloc pour une marque (nom affiché, ex. « Epson »), ou null si la marque n'a pas de page servie. */
export function liensMarqueC(c: SiteC, f: FichesSite, nom: string): { liens: LienMarque[]; hubs: LienMarque[] } | null {
  const m = marquesServiesC(c, f).find((x) => x.nom === nom)
  if (!m) return null
  const { promos, duels } = donnees(c, f)
  const [, des] = c.produit
  const promo = promos.find((p) => p.type === 'promo' && p.marque?.id === m.id && p.indexable)
  const bf = promos.find((p) => p.type === 'bf-marque' && p.marque?.id === m.id && p.indexable)
  const avis = produitsMarqueC(f, nom)
    .filter((x) => x.note.note !== null)
    .sort((a, b) => b.note.note! - a.note.note!)
    .slice(0, 2)
    .map((x) => ({ href: x.href, label: `Avis ${sansMarque(x.nom, nom)}` }))
  const ds = duels
    .filter((t) => t.indexable && (t.a.p.marque === nom || t.b.p.marque === nom))
    .slice(0, 2)
    .map((t) => ({ href: adresseDuel(t.d), label: `${t.a.nom} ou ${t.b.nom} ?` }))
  const liens: LienMarque[] = [
    // Page de la marque : indexable seulement avec des modèles notés (sinon noindex, jamais liée).
    ...(m.notes ? [{ href: adresseMarqueC(c, m.id), label: fx(`${tous()} les ${des} ${nom}`, `Alle ${nom}-${c.produit[1]}`) }] : []),
    ...(promo ? [{ href: `/${promo.slug}`, label: `Promo ${nom}` }] : []),
    ...(bf ? [{ href: `/${bf.slug}`, label: `Black Friday ${nom}` }] : []),
    ...avis,
    ...ds,
  ]
  const bfHub = promos.find((p) => p.type === 'bf' && p.indexable)
  const cadeau = promos.find((p) => p.type === 'cadeau' && p.indexable)
  const hubs: LienMarque[] = [
    ...(bfHub ? [{ href: `/${bfHub.slug}`, label: 'Black Friday' }] : []),
    ...(cadeau ? [{ href: `/${cadeau.slug}`, label: 'Idée cadeau' }] : []),
    { href: `/${c.indexMarques.slug}`, label: fx('Toutes les marques', 'Alle merken') },
    { href: `/${c.classement.slug}`, label: fx('Le classement', 'De ranglijst') },
  ]
  return { liens, hubs }
}
