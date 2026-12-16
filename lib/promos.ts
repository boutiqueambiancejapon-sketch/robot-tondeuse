/**
 * lib/promos.ts — codes promo et offres Black Friday, marque par marque.
 * Source unique des pages /code-promo et /black-friday-robot-tondeuse.
 *
 * Règles : un code ou une offre n'entre ici qu'après contrôle (code saisi dans un panier, prix comparé
 * au plus bas des 30 jours précédents chez le même marchand). Rien d'inventé : sans donnée, les tableaux
 * restent vides et les pages l'écrivent. `checkedAt` est la date du dernier contrôle fait à la main :
 * elle ne se met jamais à jour toute seule.
 * `note` : une phrase sur les promotions de la marque, avec sa source (article du site ou page de la marque).
 * `releves` : prix lus sur la boutique officielle de la marque, à une date donnée. Ce ne sont pas des offres
 * confirmées (pas de plus bas des 30 jours) : la page les affiche datés, sans prix barré ni montant de remise.
 */
import fs from 'fs'
import path from 'path'
import { getProduct, getPrimaryLink } from '@/lib/products'

export type PromoCode = {
  code: string
  /** Ce que le code fait, tel que constaté dans le panier (ex. « 50 € de moins dès 900 € »). */
  effet: string
  /** Marchand où le code a été saisi. */
  store: string
  /** Date du contrôle, AAAA-MM-JJ. */
  verifiedAt: string
}

export type BlackFridayOffer = {
  /** Slug de la fiche dans content/produits. */
  slug: string
  store: string
  url: string
  /** Prix relevé, en euros. */
  price: number
  /** Plus bas prix des 30 jours précédents chez le même marchand, en euros. */
  lowest30d: number
  /** Date du relevé, AAAA-MM-JJ. */
  checkedAt: string
}

export type PrixReleve = {
  /** Slug de la fiche dans content/produits. */
  slug: string
  /** Page du produit sur la boutique officielle de la marque. */
  url: string
  /** Prix affiché ce jour-là, en euros. */
  price: number
  /** Prix de référence affiché par la marque le même jour. Non contrôlé : jamais barré, jamais soustrait. */
  reference?: number
  /** Cadeau annoncé par la marque avec ce prix, tel qu'écrit sur sa page. */
  cadeau?: string
  /** Date du relevé, AAAA-MM-JJ. */
  checkedAt: string
}

/** Code publié par la marque sur son site, lu à une date donnée, mais pas saisi dans un panier : jamais compté comme vérifié. */
export type CodeAnnonce = {
  code: string
  /** Ce que la marque promet, avec ses exclusions, tel qu'écrit sur sa page. */
  effet: string
  /** Fin de validité annoncée, AAAA-MM-JJ. */
  jusquau: string
  href: string
  source: string
}

export type PromoNote = { texte: string; href: string; source: string }

export type PromoBrand = {
  slug: string
  label: string
  /** Valeur de `categorie` dans content/produits/*.yaml. */
  categorie: string
  codes: PromoCode[]
  offers: BlackFridayOffer[]
  releves: PrixReleve[]
  /** Codes annoncés par la marque, non saisis dans un panier. */
  annonces: CodeAnnonce[]
  checkedAt: string
  note?: PromoNote
  /** Robots tondeuses ou robots de piscine : change le titre des sections et la page de repli. */
  univers: 'tondeuse' | 'piscine'
}

export type PromoRobot = {
  slug: string
  name: string
  /** Prix indicatif de la fiche, sans date de relevé. */
  prix: string
  image?: string
  url: string
  /** « chez Amazon », « sur husqvarna.com ». */
  ou: string
  partenaire: boolean
  /** Lien Amazon de la fiche, s'il existe (sinon recherche Amazon affiliée). */
  amazonUrl?: string
}

/** Date du dernier contrôle de toutes les marques. */
export const PROMOS_CHECKED_AT = '2026-12-16'

export const BLACK_FRIDAY = { year: 2026, date: '2026-11-27', cyberMonday: '2026-11-30' }

/** Relevés du 16/12/2026 : fiches produit des boutiques officielles de Dreame, Mammotion, Mova, Navimow, Ecovacs et Gardena. */
const DATE_RELEVES = '2026-12-16'
const releve = (slug: string, url: string, price: number, reference?: number, cadeau?: string): PrixReleve => ({
  slug, url, price, checkedAt: DATE_RELEVES, ...(reference ? { reference } : {}), ...(cadeau ? { cadeau } : {}),
})

/** Date du jour, AAAA-MM-JJ : un code annoncé disparaît après sa date de fin, même sans nouveau contrôle. */
const aujourdhui = (): string => new Date().toISOString().slice(0, 10)

const marque = (
  slug: string,
  label: string,
  note?: PromoNote,
  categorie = slug,
  suivi: { checkedAt?: string; releves?: PrixReleve[]; annonces?: CodeAnnonce[]; univers?: 'piscine' } = {},
): PromoBrand => ({
  slug, label, categorie, codes: [], offers: [],
  univers: suivi.univers ?? 'tondeuse',
  releves: suivi.releves ?? [],
  annonces: (suivi.annonces ?? []).filter((a) => a.jusquau >= aujourdhui()),
  checkedAt: suivi.checkedAt ?? PROMOS_CHECKED_AT,
  ...(note ? { note } : {}),
})

export const PROMO_BRANDS: PromoBrand[] = [
  marque('dreame', 'Dreame', {
    texte: 'Le Black Friday de Dreame a pris fin le 30 novembre 2026. Le 16 décembre, sa page d’accueil annonce « jusqu’à 850 € de réduction » du 7 au 27 décembre, et 5 % de moins pour deux produits de sa sélection, 10 % pour trois. Ce jour-là, l’A1 Pro reste à 1 099 € sur sa fiche, son prix normal ; l’A2 et l’A3 AWD Pro 3500 sont en rupture.',
    href: 'https://fr.dreametech.com/',
    source: 'la page d’accueil et les fiches produit de Dreame, lues le 16 décembre 2026',
  }, 'dreame', {
    releves: [
      releve('dreame-a1-pro', 'https://fr.dreametech.com/products/robot-tondeuse-dreame-a1-pro', 1099),
      releve('dreame-a2-3000', 'https://fr.dreametech.com/products/a2', 1999),
      releve('dreame-a3-awd-pro-3500', 'https://fr.dreametech.com/products/dreame-robot-tondeuse-a3-awd-pro-3500', 2599),
    ],
  }),
  marque('husqvarna', 'Husqvarna', {
    texte: 'Le code BF2026 de Husqvarna a pris fin le 30 novembre 2026. Le 16 décembre, sa page « Offres en cours » ne donne aucun code ni prix de robot lisible chez nous. Elle propose la location d’un robot tondeuse « dès 41,99 € par mois » et 5 % contre une inscription à sa lettre (10 % le 2 décembre) : nous n’avons pas vérifié si cette remise vaut pour un robot.',
    href: 'https://www.husqvarna.com/fr/offres-en-cours/',
    source: 'la page « Offres en cours » de Husqvarna, lue le 16 décembre 2026',
  }),
  marque('worx', 'Worx', undefined, 'worx', { checkedAt: '2026-11-28' }),
  marque('gardena', 'Gardena', {
    texte: 'La « Cyber Week » de Gardena a pris fin le 30 novembre 2026. Le 16 décembre, sa boutique vend de nouveau le Sileno sense 400 m², en stock, à 999,99 €, sans remise affichée.',
    href: 'https://www.gardena.com/fr/outils-jardin/entretien-pelouses/tondeuses-robots/tondeuse-robot-smart-sileno-sense-400-m/970818050.html',
    source: 'la fiche du Sileno sense 400 sur la boutique Gardena, lue le 16 décembre 2026',
  }, 'gardena', {
    releves: [
      releve('gardena-smart-sileno-sense-400', 'https://www.gardena.com/fr/outils-jardin/entretien-pelouses/tondeuses-robots/tondeuse-robot-smart-sileno-sense-400-m/970818050.html', 999.99),
    ],
  }),
  marque('segway-navimow', 'Segway Navimow', {
    texte: 'La « prolongation des offres Black Friday » de Navimow a pris fin le 6 décembre 2026. Le 16 décembre, sa page d’offres annonce toujours « jusqu’à 800 € de remise » pour « anticiper le printemps », sans date de fin, avec un « prix garanti pendant 30 jours ». L’i210 LiDAR Pro reste à 1 599 € (1 199 € le 30 novembre) et l’i105E à 699 €, comme le 7 décembre.',
    href: 'https://fr.navimow.com/pages/black-friday',
    source: 'la page d’offres et les fiches produit de Navimow, lues le 16 décembre 2026',
  }, 'segway', {
    releves: [
      releve('segway-navimow-i105e', 'https://fr.navimow.com/products/navimow-i1-robot-lawn-mower', 699, 799),
      releve('segway-navimow-i210-lidar-pro', 'https://fr.navimow.com/products/navimow-i2-lidar-pro-robot-lawn-mower', 1599),
    ],
  }),
  marque('mammotion', 'Mammotion', {
    texte: 'Les offres Black Friday de Mammotion ont pris fin le 30 novembre 2026. Le 16 décembre, ses trois robots suivis gardent leur prix du 2 décembre, et le Luba 3 AWD 5000 reste en rupture. Le Luba 4 AWD est en vente sur sa boutique française : 2 799 € pour 3 000 m², 3 299 € pour 6 000 m², la version 12 000 m² à 3 999 € en rupture. Sa boutique promet jusqu’à 50 € sur une première commande aux membres, sans montant précis pour un robot.',
    href: 'https://fr.mammotion.com/',
    source: 'la boutique Mammotion, lue le 16 décembre 2026',
  }, 'mammotion', {
    releves: [
      releve('mammotion-luba-mini-2-awd-1000', 'https://fr.mammotion.com/products/robot-tondeuse-luba-mini-2-awd-1000', 1299, 1499),
      releve('mammotion-luba-3-awd-3000', 'https://fr.mammotion.com/products/robot-tondeuse-luba-3-awd', 2249, 2699),
      releve('mammotion-luba-3-awd-5000', 'https://fr.mammotion.com/products/robot-tondeuse-luba-3-awd', 2699, 3199),
    ],
  }),
  marque('stiga', 'Stiga', {
    texte: 'Le Black Friday de Stiga a pris fin le 30 novembre 2026. Le 16 décembre, sa page « Robot promo » vend toujours des packs robot A + couvercle de station à 100 € de moins que la somme affichée, par exemple 1 098 € au lieu de 1 198 € pour l’A 6v, sans date de fin. Nous n’avons pas relevé le prix des 30 jours précédents. Stiga promet aussi 10 % sur un premier achat contre une inscription à sa lettre.',
    href: 'https://www.stiga.com/fr/robot-promo',
    source: 'la page « Robot promo » de Stiga, lue le 2 et le 16 décembre 2026',
  }),
  marque('bosch', 'Bosch', {
    texte: 'Bosch publiait le code BLACKFRIDAY26, valable du 13 novembre au 2 décembre 2026, pour une sélection d’outils 18 V. Aucun robot Indego ne figurait parmi les outils affichés et nous n’avons pas essayé le code sur un robot. Le 16 décembre, la page de cette offre n’existe plus.',
    href: 'https://www.bosch-diy.com/fr/fr/',
    source: 'la page « Semaines Black Friday » de Bosch, relue le 2 décembre 2026, introuvable le 16 décembre',
  }),
  marque('ecovacs', 'Ecovacs', {
    texte: 'Le Black Friday d’Ecovacs a pris fin le 30 novembre 2026. Le 16 décembre, le Goat A1600 LiDAR Pro est toujours à 1 499 € sur sa boutique, contre 799 € le 30 novembre, et nous n’y avons lu aucun code pour un robot tondeuse.',
    href: 'https://www.ecovacs.com/fr/shop/goat-robotic-lawn-mower',
    source: 'la boutique Ecovacs, lue le 16 décembre 2026',
  }, 'ecovacs', {
    releves: [
      releve('ecovacs-goat-a1600-lidar-pro', 'https://www.ecovacs.com/fr/shop/goat-robotic-lawn-mower/goat-a1600-lidar-pro', 1499),
    ],
  }),
  marque('mova', 'Mova', {
    texte: 'Le 16 décembre 2026, le LiDAX Ultra 800 est revenu à 949 € sur la boutique Mova (599 € le 2 décembre). Les « Offres de Noël » de la marque, du 7 au 27 décembre, ajoutent un garage pour 1 € à l’achat d’un LiDAX Ultra 1200 ou 1600, d’un Viax 250 ou d’un A1 Pro, et doublent les points de fidélité. Ce jour-là, le LiDAX Ultra 1200 est à 1 099 € et le Viax 250 à 579 €, leur prix du 2 décembre.',
    href: 'https://fr.mova.tech/pages/best-offers',
    source: 'la page « Meilleures offres » et les fiches produit de Mova, lues le 16 décembre 2026',
  }, 'mova', {
    releves: [
      releve('mova-viax-250', 'https://fr.mova.tech/products/robot-tondeuse-viax-250', 579),
      releve('mova-lidax-ultra-800', 'https://fr.mova.tech/products/robot-tondeuse-lidax-ultra', 949),
      releve('mova-lidax-ultra-1200', 'https://fr.mova.tech/products/robot-tondeuse-lidax-ultra', 1099),
    ],
  }),
  marque('einhell', 'Einhell', {
    texte: 'La « Black Friday Week » d’Einhell n’apparaît plus depuis le 1er décembre : le 16 décembre, sa page « Promotions » ne range toujours aucun robot Freelexo. Le 30 novembre, elle affichait le Freelexo 1200 LCD BT à 299,95 €, le CAM 500 à 349,95 € et le Smart 750 à 599,95 €, tous trois « indisponibles à la vente sur le site ».',
    href: 'https://www.einhell.fr/promotions/',
    source: 'la page « Promotions » d’Einhell, lue le 30 novembre, le 2 et le 16 décembre 2026',
  }),
  marque('sunseeker', 'Sunseeker', {
    texte: 'Le site français de Sunseeker ne vend pas en ligne : sa page « Où acheter » renvoie vers Amazon, Leroy Merlin, Castorama, Darty, Bricomarché, Brico Dépôt, ManoMano et Joybuy. Le 16 décembre, nous n’y avons lu ni code ni offre de la marque.',
    href: 'https://sunseekertech.com/fr/where-to-buy',
    source: 'le site français de Sunseeker, lu le 16 décembre 2026',
  }),
  marque('yard-force', 'Yard Force', undefined, 'yard-force', { checkedAt: '2026-12-02' }),
  marque('beatbot', 'Beatbot', {
    texte: 'Le 16 décembre 2026, la page « Offre spéciale de Noël » de Beatbot annonce « jusqu’à 35 % de réduction », sans date de fin, et 50 € de plus contre une inscription à sa lettre ; nous n’y avons lu aucun code utilisable. Le 5 décembre, la boutique n’affichait aucun code public. Elle donne un coupon de 5 % aux plus de 55 ans, après vérification de l’âge : il vaut pour un robot, pas pour les accessoires, et ne se cumule pas avec une autre promotion. Une entreprise qui a un numéro de TVA peut acheter hors taxe, soit 17 % de moins sur le prix payé selon Beatbot. Le quiz de sa page d’accueil promet un « code surprise » : nous ne l’avons pas joué.',
    href: 'https://fr.beatbot.com/pages/beabot-pool-robot-senior-discount',
    source: 'la boutique française de Beatbot (pages « Offre spéciale de Noël », lue le 16 décembre 2026, « Remise exclusive pour seniors » et « Offre d’exonération fiscale », lues le 5 décembre 2026)',
  }, 'beatbot', { checkedAt: '2026-12-16', univers: 'piscine' }),
  marque('aiper', 'Aiper', {
    texte: 'Le 16 décembre 2026, le site français d’Aiper n’affiche aucun code. Le 5 décembre, il n’affichait aucun prix sur les fiches lues. Il promet « jusqu’à 60 € de réduction » sur un premier achat contre une inscription à sa lettre, « jusqu’à 300 € » pour la reprise d’un ancien appareil et des bons « jusqu’à 80 € » avec ses points de fidélité. Aucune de ces remises n’est chiffrée pour un robot précis.',
    href: 'https://aiper.com/fr/where-to-buy',
    source: 'le site français d’Aiper (accueil, « Où acheter » et fiche du Scuba X1 Pro Max), lu le 5 et le 16 décembre 2026',
  }, 'aiper', { checkedAt: '2026-12-16', univers: 'piscine' }),
  marque('wybot', 'Wybot', {
    texte: 'Le 5 décembre 2026, nous n’avons trouvé aucune boutique française de Wybot. Son site officiel, wybotpool.com, est en anglais avec des prix en dollars, et sa « Holiday Season Sale » vise les acheteurs américains. Nous n’y avons lu aucun code valable pour la France.',
    href: 'https://www.wybotpool.com/',
    source: 'le site officiel de Wybot, lu le 5 décembre 2026',
  }, 'wybot', { checkedAt: '2026-12-05', univers: 'piscine' }),
  marque('dolphin', 'Dolphin', {
    texte: 'Le 6 décembre 2026, la boutique en ligne de Maytronics, qui fabrique les robots Dolphin, n’affiche aucun code. Elle vend le S400 à 999 €, l’Explorer E70 à 1 399 €, le Liberty 100 et le Pool Up à 479 €, avec la livraison offerte pour un robot. Elle affiche à côté un prix plus élevé, sans date de fin : nous n’avons pas pu vérifier ce prix d’avant. Les deux offres de bon d’achat chez les revendeurs (jusqu’à 130 € sur les gammes S, M et Zenit, jusqu’à 100 € sur les gammes EON et Liberty) ont pris fin le 31 mai et le 31 août 2026.',
    href: 'https://www.maytronics.com/fr-fr/shop.html',
    source: 'la boutique en ligne de Maytronics et ses deux pages « Offre bon d’achat », lues le 6 décembre 2026',
  }, 'dolphin', { checkedAt: '2026-12-06', univers: 'piscine' }),
  marque('zodiac', 'Zodiac', {
    texte: 'Le 16 décembre 2026, le site français de Zodiac ne vend pas en ligne et n’affiche aucun prix : il renvoie vers ses revendeurs. Sa page « Promos » ne liste aucune offre ce jour-là, et nous n’y avons lu aucun code.',
    href: 'https://www.zodiac-poolcare.fr/promotions',
    source: 'le site français de Zodiac (pages « Promos » et « Robots de piscine sans fil »), lu le 6 et le 16 décembre 2026',
  }, 'zodiac', { checkedAt: '2026-12-16', univers: 'piscine' }),
]

/** Marques de robots tondeuses (page mère, compte des marques suivies). */
export const PROMO_TONDEUSES = PROMO_BRANDS.filter((b) => b.univers === 'tondeuse')
/** Marques de robots de piscine, listées à part sur la page mère. */
export const PROMO_PISCINE = PROMO_BRANDS.filter((b) => b.univers === 'piscine')

export function getPromoBrand(slug: string): PromoBrand | undefined {
  return PROMO_BRANDS.find((b) => b.slug === slug)
}

const ou = (store: string, url: string): string => {
  if (store.toLowerCase() === 'amazon') return 'chez Amazon'
  try {
    return `sur ${new URL(url).hostname.replace(/^www\./, '')}`
  } catch {
    return 'chez le marchand'
  }
}

/** « 899-1 399 € » → « 899 à 1 399 € », avec des espaces insécables. */
const prixLisible = (prix: string): string => prix.replace(/(\d)\s*-\s*(\d)/g, '$1 à $2').replace(/ /g, ' ')

let robotsParCategorie: Map<string, PromoRobot[]> | null = null

/** Robots d'une marque présents dans content/produits, avec leur prix indicatif et leur lien marchand. */
export function getBrandRobots(brand: PromoBrand): PromoRobot[] {
  if (!robotsParCategorie) {
    robotsParCategorie = new Map()
    const dir = path.join(process.cwd(), 'content/produits')
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort() : []
    for (const file of files) {
      const slug = file.slice(0, -5)
      const product = getProduct(slug)
      const url = product ? getPrimaryLink(product) : ''
      if (!product || !url) continue
      const store = product.links?.find((l) => l.url === url)?.store ?? ''
      const liste = robotsParCategorie.get(product.categorie) ?? []
      liste.push({
        slug,
        name: product.name,
        prix: prixLisible(product.prix),
        ...(product.image ? { image: product.image } : {}),
        url,
        ou: ou(store, url),
        partenaire: store.toLowerCase() === 'amazon',
        amazonUrl: product.links?.find((l) => l.store.toLowerCase() === 'amazon')?.url,
      })
      robotsParCategorie.set(product.categorie, liste)
    }
  }
  return robotsParCategorie.get(brand.categorie) ?? []
}

/** Prix haut d'une fourchette « 1 599-1 899 € » → 1899 (0 si illisible). */
function prixHaut(prix: string): number {
  const nombres = prix.replace(/[\s\u00a0\u202f]/g, '').match(/\d+/g)
  return nombres ? Math.max(...nombres.map(Number)) : 0
}

/** Les robots les plus haut de gamme d'une marque (prix indicatif le plus élevé d'abord). */
export function getTopRobots(robots: PromoRobot[], n = 3): PromoRobot[] {
  return [...robots].sort((a, b) => prixHaut(b.prix) - prixHaut(a.prix)).slice(0, n)
}

/** Marques qui ont au moins une fiche robot : seules celles-ci ont une page Black Friday. */
export function getBlackFridayBrands(): PromoBrand[] {
  return PROMO_BRANDS.filter((b) => getBrandRobots(b).length > 0)
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

/** « 2026-11-15 » → « 15 novembre 2026 » (sans fuseau horaire). */
export function dateFr(iso: string): string {
  const [a, m, j] = iso.split('-').map(Number)
  return `${j === 1 ? '1er' : j} ${MOIS[m - 1]} ${a}`
}

/** « 2026-11-15 » → « novembre 2026 ». */
export function moisAnnee(iso: string): string {
  const [a, m] = iso.split('-').map(Number)
  return `${MOIS[m - 1]} ${a}`
}
