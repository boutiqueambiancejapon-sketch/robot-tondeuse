/**
 * Menu « Choisir un robot » (préversion du 29/11/2026, à valider par le propriétaire avant toute mise en ligne).
 * Chaque lien robot mène à la page collection filtrée, et le nombre affiché est celui des cartes de cette page :
 * il est compté dans la base que lit /robots-tondeuses, jamais écrit à la main.
 */
import { MARQUES_PRINCIPALES, requete, type GroupeFiltre } from '@/lib/collection-robots'
import { cartesRobots, groupes, pagesPubliees } from './collection-robots'
import { pagesAccessoires } from '@/lib/accessoires/pages'

export type LienMenu = { href: string; label: string; n?: number }
export type GroupeMenu = { titre: string; liens: LienMenu[] }
export type OngletMenu = {
  id: string
  label: string
  carte?: { href: string; titre: string; texte: string }
  groupes: GroupeMenu[]
}
export type DonneesMenu = { onglets: OngletMenu[]; index: LienMenu[]; total: number }

const COLLECTION = '/robots-tondeuses'


/** Duels entre robots chers (priorité du 18/11). Pas de « les plus cherchés » tant qu'on n'a pas les chiffres de Google. */
const DUELS: LienMenu[] = [
  { href: '/mammotion-luba-3-awd-vs-segway-navimow-x4-comparatif', label: 'Luba 3 AWD ou Navimow X4' },
  { href: '/dreame-a3-awd-pro-5000-vs-husqvarna-automower-450x-nera-comparatif', label: 'Dreame A3 AWD Pro ou 450X NERA' },
  { href: '/husqvarna-automower-430x-nera-vs-mammotion-luba-3-awd-3000-comparatif', label: '430X NERA ou Luba 3 AWD 3000' },
  { href: '/segway-navimow-i220-lidar-vs-mammotion-luba-3-awd-3000-comparatif', label: 'Navimow i220 LiDAR ou Luba 3 AWD 3000' },
  { href: '/dreame-a2-3000-vs-mammotion-luba-3-awd-3000-comparatif', label: 'Dreame A2 3000 ou Luba 3 AWD 3000' },
]

export function menuV3(): DonneesMenu {
  const cartes = cartesRobots()
  const accessoires: LienMenu[] = pagesAccessoires().filter((x) => x.indexable).map((x) => ({ href: `/${x.p.slug}`, label: x.p.court }))
  const g = groupes()
  const marquesPubliees = pagesPubliees()
  const compte = (cle: string) => cartes.filter((c) => c.cles.includes(cle)).length
  const filtre = (groupe: string, option: string): string => `${COLLECTION}${requete({ choix: { [groupe]: [option] }, tri: 'note' }, g)}`
  const option = (groupe: string, id: string, label?: string): LienMenu => {
    const o = (g.find((x) => x.id === groupe) as GroupeFiltre).options.find((x) => x.id === id)
    if (!o) throw new Error(`Filtre inconnu : ${groupe}:${id}`)
    return { href: filtre(groupe, id), label: label ?? o.label, n: compte(`${groupe}:${id}`) }
  }
  const tous = (groupe: string, libelles: Record<string, string> = {}) =>
    (g.find((x) => x.id === groupe) as GroupeFiltre).options.map((o) => option(groupe, o.id, libelles[o.id]))
  const marques = (g.find((x) => x.id === 'marque') as GroupeFiltre).options
  const lienMarque = (nom: string): LienMenu => {
    const o = marques.find((m) => m.label === nom)
    if (!o) throw new Error(`Marque absente de la base : ${nom}`)
    return { href: marquesPubliees[`marque:${o.id}`] ?? filtre('marque', o.id), label: nom, n: compte(`marque:${o.id}`) }
  }

  const robots: OngletMenu = {
    id: 'robots',
    label: 'Robots tondeuses',
    carte: { href: COLLECTION, titre: `Le classement, ${cartes.length} robots comparés`, texte: 'Tous les robots de la base, notés sur 10 avec le même barème.' },
    groupes: [
      { titre: 'Surface', liens: tous('surface') },
      { titre: 'Guidage', liens: tous('guidage') },
      { titre: 'Terrain', liens: tous('pente', { '35': 'Pente de 35 % et plus', '45': 'Pente de 45 % et plus', '70': 'Pente de 70 % et plus' }) },
      { titre: 'Budget', liens: tous('budget') },
      { titre: 'Marque', liens: [...MARQUES_PRINCIPALES.map(lienMarque), { href: '/marques', label: 'Toutes les marques' }] },
      {
        titre: 'Besoin',
        liens: [
          option('bruit', 'silencieux', 'Silencieux'),
          option('surface', 'jusqua-500', 'Petit jardin'),
          option('budget', 'plus-1500', 'Haut de gamme, dès 1 500 €'),
        ],
      },
      // Accessoires (abris…) : seulement les pages ouvertes à Google, jamais une page vide.
      ...(accessoires.length ? [{ titre: 'Accessoires', liens: accessoires }] : []),
      { titre: 'Comparer', liens: [{ href: '/comparer', label: 'Le comparateur' }, ...DUELS, { href: '/comparatifs', label: 'Tous les comparatifs' }] },
      {
        titre: 'Promos',
        liens: [
          { href: '/deals', label: 'Bons plans vérifiés' },
          { href: '/code-promo', label: 'Codes promo' },
          { href: '/black-friday-robot-tondeuse', label: 'Black Friday' },
        ],
      },
    ],
  }
  const autoportees: OngletMenu = {
    id: 'autoportees',
    label: 'Autoportées',
    groupes: [
      {
        titre: 'Tracteurs et autoportées',
        liens: [
          { href: '/meilleur-tracteur-tondeuse', label: 'Les meilleurs tracteurs tondeuses' },
          { href: '/tracteur-tondeuse', label: 'Bien choisir son tracteur' },
          { href: '/quel-tracteur-tondeuse-pour-2000m2', label: 'Pour 2 000 m²' },
          { href: '/quel-tracteur-tondeuse-pour-3000m2', label: 'Pour 3 000 m²' },
          { href: '/quel-tracteur-tondeuse-pour-5000m2', label: 'Pour 5 000 m²' },
          { href: '/robot-tondeuse-ou-tracteur-tondeuse', label: 'Robot ou tracteur ?' },
        ],
      },
    ],
  }
  const piscine: OngletMenu = {
    id: 'piscine',
    label: 'Robots de piscine',
    groupes: [
      {
        titre: 'Robots de piscine',
        liens: [
          { href: '/robot-piscine/meilleur-robot-piscine', label: 'Les meilleurs robots de piscine' },
          { href: '/robot-piscine', label: 'Tous les articles piscine' },
        ],
      },
    ],
  }
  const mag: OngletMenu = {
    id: 'mag',
    label: 'Le Mag’',
    groupes: [
      {
        titre: 'Bien choisir',
        liens: [
          { href: '/comment-choisir-robot-tondeuse', label: 'Choisir son robot tondeuse' },
          { href: '/superficie', label: 'Mesurer ma pelouse' },
          { href: '/calculateur-rentabilite-robot-tondeuse', label: 'Robot ou tondeuse : le coût' },
        ],
      },
      {
        titre: 'Entretien',
        liens: [
          { href: '/comment-entretenir-son-robot-tondeuse-guide-complet', label: 'Entretenir son robot' },
          { href: '/comment-hiverner-son-robot-tondeuse', label: 'Hiverner son robot' },
          { href: '/fiche-hivernage-robot-tondeuse', label: 'La fiche hivernage' },
        ],
      },
      {
        titre: 'Gazon',
        liens: [
          { href: '/calendrier-du-gazon', label: 'Le calendrier du gazon' },
          { href: '/quel-gazon-semer-pour-robot-tondeuse', label: 'Quel gazon semer' },
          { href: '/blog', label: 'Tous les articles' },
        ],
      },
    ],
  }
  const onglets = [robots, autoportees, piscine, mag]
  // Recherche : les pages du menu et les robots qui ont leur avis publié. Pas d'ancre « # » dans le menu (propriétaire,
  // 29/11) : une version de gamme (« #v=… ») mène à la page de la gamme, sous son propre nom.
  const vus = new Set<string>()
  const index: LienMenu[] = []
  for (const l of [
    ...onglets.flatMap((o) => o.groupes.flatMap((x) => x.liens)),
    ...cartes.filter((c) => c.href).map((c) => ({ href: (c.href as string).split('#')[0], label: c.nom })),
  ]) {
    const cle = `${l.href} ${l.label}`
    if (vus.has(cle)) continue
    vus.add(cle)
    index.push({ href: l.href, label: l.label })
  }
  return { onglets, index, total: cartes.length }
}
