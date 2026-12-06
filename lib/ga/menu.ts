/** Groupes du menu iPhone du gabarit A : pages du site, situations (collections ouvertes), marques, avec leurs nombres. */
import type { GroupeMenu } from '@/components/ga/Menu'
import type { FichesSite } from '@/niches/types'
import { adresseMarque, collectionsA, INDEX_MARQUES, marquesServies, produitsMarque } from './adresses'
import { budgetsIndexablesA } from './budgets'
import type { SiteA } from './types'

export function groupesMenu(a: SiteA, f: FichesSite): GroupeMenu[] {
  const modeles = (n: number) => `${n} modèle${n > 1 ? 's' : ''}`
  return [
    { titre: 'Choisir', liens: [...a.nav.filter((l) => l.href !== `/${INDEX_MARQUES}`), ...a.classements.slice(1).map((c) => ({ href: `/${c.slug}`, label: c.titre.split(' : ')[0] }))] },
    ...(budgetsIndexablesA(a, f).length ? [{ titre: 'Budget', liens: budgetsIndexablesA(a, f).map((h) => ({ href: `/${h.slug}`, label: h.court, detail: modeles(h.notes.length) })) }] : []),
    { titre: 'Votre situation', liens: collectionsA(f).map((c) => ({ href: `/${c.categorie}/${c.def.id}`, label: c.def.label, detail: modeles(c.nombre) })) },
    { titre: 'Marques', liens: marquesServies(a, f).map((m) => ({ href: adresseMarque(a, m.id), label: m.nom, detail: modeles(produitsMarque(f, m.nom).length) })) },
  ]
}
