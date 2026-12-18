/**
 * Quel Robot Tondeuse au format du gabarit C (mission du propriétaire du 18/12/2026, tasks/gabarit-c-qrt.md, lot 2).
 * Rien n'est recopié : data/robots-tondeuses.json reste la seule base, convertie ici en ProduitCatalogue. La note sur 10
 * reste exactement celle de lib/note-objective.ts (test tests/unit/qrt-gc-fiches.test.ts, robot par robot) : le barème
 * commun lit trois valeurs dérivées de la base (repères de navigation, connexion d'origine, prix public pour 100 m²).
 * Prix affichés : Cdiscount, Fnac et Navimow du flux Awin (content/offres/offres.json, lu au rendu) ; Amazon sans prix
 * (règle du 28/11/2026 : le visiteur voit le prix du jour en cliquant).
 */
import type { Bareme, Caracteristique, FichesSite, OffreMarchand, ProduitCatalogue } from '../types'
import { CRITERES } from '@/lib/bareme'
import { connexionDe, CONFIANCE_MIN_NOTE, NOTE_MAX_INCOMPLETE, navigationDe } from '@/lib/note-objective'
import { nomRobot, type RobotCatalogue } from '@/lib/radar'
import { cleNom } from '@/lib/offres-releves'
import { offresQrt, photosAmazonQrt } from '@/lib/releves-qrt'
import { choisirPhoto, type RelevePhotosAmazon } from '@/lib/photos-produits'
import { etatDansReleve } from '@/lib/amazon-etat'
import hebergees from './photos-hebergees.json'
import adresses from './adresses-fiches.json'
import { robots } from './catalogue'


/** Robot de la base avec les champs que la note n'utilise pas (affichés sur la fiche). */
type RobotBase = RobotCatalogue & {
  transmission?: string | null
  largeur_coupe_cm?: number | null
  hauteur_coupe_mm?: [number, number] | null
  zones_max?: number | null
  ip?: string | null
  poids_kg?: number | null
  sources?: { url: string; lu_le: string; note?: string }[]
}

/** Catégorie (premier segment d'adresse) réservée : le gabarit C ne sert aucune fiche /robot-tondeuse/<id> sur QRT (lot 3). */
export const CATEGORIE_QRT = 'robot-tondeuse'

const PTS_NAVIGATION = { 'sans-fil-multi': 30, 'sans-fil-simple': 22, 'fil-guide': 14, 'fil-aleatoire': 6 } as const
const PTS_CONNEXION = { '4g': 15, wifi: 10, bluetooth: 4, aucune: 0 } as const
const texteCritere = (id: string, points: number) => CRITERES.find((c) => c.id === id)?.paliers.find((p) => p.points === points)?.texte ?? ''

export const caracteristiquesQrt: Caracteristique[] = [
  { id: 'surface_m2', label: 'Surface maximale annoncée', unite: 'm²' },
  { id: 'pente_pct', label: 'Pente maximale annoncée', unite: '%' },
  { id: 'guidage', label: 'Guidage' },
  { id: 'bruit_db', label: 'Bruit annoncé', unite: 'dB' },
  { id: 'autonomie_min', label: 'Autonomie', unite: 'min' },
  { id: 'connectivite', label: 'Connexion' },
  { id: 'largeur_coupe_cm', label: 'Largeur de coupe', unite: 'cm' },
  { id: 'hauteur_coupe', label: 'Hauteur de coupe' },
  { id: 'zones_max', label: 'Zones de tonte' },
  { id: 'transmission', label: 'Transmission' },
  { id: 'ip', label: 'Protection' },
  { id: 'poids_kg', label: 'Poids', unite: 'kg' },
  { id: 'prix_public_eur', label: 'Prix public de la marque', unite: '€' },
  // Valeurs dérivées lues par le barème (jamais affichées seules) :
  { id: 'note_navigation', label: 'Navigation' },
  { id: 'note_connexion', label: 'Connexion d’origine' },
  { id: 'prix_100m2', label: 'Prix pour 100 m²', unite: '€' },
]

/** Barème de lib/bareme.ts au format commun : mêmes paliers, mêmes maxima, mêmes règles (prix requis, plafond 9,0). */
export const baremeQrt: Bareme = {
  confianceMin: CONFIANCE_MIN_NOTE,
  requis: 'prix_100m2',
  plafondIncomplet: NOTE_MAX_INCOMPLETE,
  criteres: [
    { id: 'navigation', titre: 'Navigation', champ: 'note_navigation', max: 30, sens: 'haut', paliers: [30, 22, 14, 6].map((p) => ({ des: p, points: p })), texte: (v) => texteCritere('navigation', v), manque: 'trajet sur câble non précisé' },
    { id: 'prixParSurface', titre: 'Prix pour 100 m² de surface annoncée', champ: 'prix_100m2', max: 25, sens: 'bas', paliers: [{ des: 60, points: 25 }, { des: 90, points: 20 }, { des: 130, points: 15 }, { des: 180, points: 10 }, { des: Number.MAX_VALUE, points: 5 }], texte: (v) => texteCritere('prixParSurface', v <= 60 ? 25 : v <= 90 ? 20 : v <= 130 ? 15 : v <= 180 ? 10 : 5), manque: 'prix public non publié' },
    { id: 'pente', titre: 'Pente maximale annoncée', champ: 'pente_pct', max: 15, sens: 'haut', paliers: [{ des: 70, points: 15 }, { des: 45, points: 12 }, { des: 35, points: 9 }, { des: 25, points: 6 }, { des: Number.MIN_VALUE, points: 3 }], texte: (v) => texteCritere('pente', v >= 70 ? 15 : v >= 45 ? 12 : v >= 35 ? 9 : v >= 25 ? 6 : 3), manque: 'pente non publiée' },
    { id: 'bruit', titre: 'Bruit annoncé par la marque', champ: 'bruit_db', max: 15, sens: 'bas', paliers: [{ des: 55, points: 15 }, { des: 58, points: 12 }, { des: 60, points: 9 }, { des: 62, points: 6 }, { des: Number.MAX_VALUE, points: 3 }], texte: (v) => texteCritere('bruit', v <= 55 ? 15 : v <= 58 ? 12 : v <= 60 ? 9 : v <= 62 ? 6 : 3), manque: 'bruit non publié' },
    { id: 'connexion', titre: 'Connexion', champ: 'note_connexion', max: 15, sens: 'haut', paliers: [15, 10, 4, 0].map((p) => ({ des: p, points: p })), texte: (v) => texteCritere('connexion', v), manque: 'connexion non publiée' },
  ],
}

const GUIDAGE: Record<string, string> = { fil: 'câble périphérique', rtk: 'RTK', lidar: 'LiDAR', vision: 'caméra' }
const CONNEXION: Record<string, string> = { wifi: 'Wi-Fi', bluetooth: 'Bluetooth', '4g': '4G' }
const hote = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '')
  } catch {
    return 'fiche officielle'
  }
}
/** Une valeur absente ou à 0 n'est pas publiée (même lecture que lib/note-objective.ts) : null, jamais 0. */
const nb = (v: number | null | undefined) => (v ? v : null)

type Releve = { prix: number; url: string; date: string }
type Releves = Record<string, { cdiscount?: Releve; fnac?: Releve; navimow?: Releve }>

/** Offres du flux Awin d'un robot (clé du robot complétée par la clé « nom: », comme lib/offres-releves.ts), adresses brutes. */
function offresDe(r: RobotCatalogue, tous: Releves): OffreMarchand[] {
  const c = cleNom(nomRobot(r))
  const parNom = tous[`nom:${c}`] ?? (c.startsWith('navimow ') ? tous[`nom:segway ${c}`] : undefined)
  const parSlug = tous[r.id]
  const v = parSlug && parNom ? { ...parNom, ...Object.fromEntries(Object.entries(parSlug).filter(([, x]) => x)) } : (parSlug ?? parNom)
  const liste: OffreMarchand[] = []
  const ajoute = (marchand: string, o?: Releve) => {
    if (o && o.prix > 0 && o.date) liste.push({ marchand, prix: o.prix, url: o.url, date: o.date, ...(marchand === 'Navimow' ? { stock: true } : {}) })
  }
  ajoute('Cdiscount', v?.cdiscount)
  ajoute('Fnac', v?.fnac)
  ajoute('Navimow', v?.navimow)
  return liste.sort((a, b) => a.prix - b.prix)
}

export function produitQrt(r: RobotBase, tous: Releves = {}): ProduitCatalogue {
  const nav = navigationDe(r.guidage)
  const cnx = connexionDe(r.connectivite)
  const prixPublic = nb(r.prix_eur)
  const surface = nb(r.surface_m2)
  return {
    id: r.id,
    marque: r.marque,
    modele: r.modele,
    categorie: CATEGORIE_QRT,
    // Fiche en ligne du robot (avis MDX, /avis-<id> ou version d'une gamme) ; sans page, aucune adresse inventée.
    ...((adresses as Record<string, string>)[r.id] ? { href: (adresses as Record<string, string>)[r.id] } : {}),
    caracteristiques: {
      surface_m2: surface,
      pente_pct: nb(r.pente_pct),
      guidage: r.guidage ? r.guidage.split('+').map((g) => GUIDAGE[g] ?? g).join(' + ') : null,
      bruit_db: nb(r.bruit_db),
      autonomie_min: nb(r.autonomie_min),
      connectivite: r.connectivite?.length ? r.connectivite.map((x) => CONNEXION[x] ?? x).join(', ') : null,
      largeur_coupe_cm: nb(r.largeur_coupe_cm),
      hauteur_coupe: r.hauteur_coupe_mm ? `${r.hauteur_coupe_mm[0]} à ${r.hauteur_coupe_mm[1]} mm` : null,
      zones_max: nb(r.zones_max),
      transmission: r.transmission ?? null,
      ip: r.ip ?? null,
      poids_kg: nb(r.poids_kg),
      prix_public_eur: prixPublic,
      note_navigation: nav ? PTS_NAVIGATION[nav] : null,
      note_connexion: cnx ? PTS_CONNEXION[cnx] : null,
      prix_100m2: prixPublic && surface ? (prixPublic / surface) * 100 : null,
    },
    // Prix du jour : le flux (offres). Le prix public de la marque ne s'affiche jamais comme prix du jour.
    prix_eur: null,
    prix_lu_le: null,
    prix_source: null,
    asin: r.asin ?? null,
    // Libellé affiché : le site lu (« fr.dreametech.com »), jamais la note de travail interne du catalogue.
    sources: (r.sources ?? []).map((s) => ({ label: hote(s.url), url: s.url, lu_le: s.lu_le })),
    offres: offresDe(r, tous),
  }
}

/** Photos hébergées (public/images/produits, liste tenue par le test qrt-gc-fiches) : lisibles sans accès aux fichiers. */
const HEBERGEES: ReadonlySet<string> = new Set(hebergees)
const HEURE_MS = 3_600_000

/**
 * Ligne Amazon comme dans l'ancien rendu (19/12/2026) : prix et date du dernier relevé de moins de 24 h (lib/amazon-etat.ts) ;
 * pas de ligne Amazon après 7 relevés sans prix (hors stock) s'il reste un autre marchand ; sans ASIN, le bouton mène à la recherche Amazon du modèle.
 */
function amazonQrt(r: RobotBase, releve: unknown, maintenant: number, autres: number): Partial<ProduitCatalogue> {
  if (!r.asin) return { amazonRecherche: `https://www.amazon.fr/s?k=${encodeURIComponent(nomRobot(r))}` }
  const e = etatDansReleve(releve as Parameters<typeof etatDansReleve>[0], r.asin, maintenant)
  if (e.horsStock) return autres ? { asin: null } : {}
  return e.prix ? { prix_eur: e.prix, prix_lu_le: e.date, prix_source: 'Amazon' } : {}
}

/** Fiches de QRT pour le gabarit C, recalculées à chaque nouveau relevé (flux, photos Amazon) et une fois par heure. */
let memo: { o: unknown; a: unknown; heure: number; fiches: FichesSite } | null = null
export function fichesQrt(maintenant = Date.now()): FichesSite {
  const o = offresQrt()
  const a = photosAmazonQrt()
  // Une photo Amazon de plus de 24 h doit disparaître même sans nouveau relevé : recalcul au moins chaque heure.
  const heure = Math.floor(maintenant / HEURE_MS)
  if (memo && memo.o === o && memo.a === a && memo.heure === heure) return memo.fiches
  const tous = o as Releves
  const photos = a as RelevePhotosAmazon
  const fiches: FichesSite = {
    // Tous les robots, arrêtés compris : même base que le rang des fiches en ligne (« rang 4 sur 153 notés, 190 analysés »).
    catalogue: (robots as RobotBase[]).map((r) => {
      const p = produitQrt(r, tous)
      // Photo : hébergée chez nous, sinon Amazon de moins de 24 h (lib/photos-produits.ts), sinon aucune.
      const ph = choisirPhoto([r.id], HEBERGEES, photos, maintenant)
      const q = { ...p, ...amazonQrt(r, a, maintenant, p.offres?.length ?? 0) }
      return ph ? { ...q, image: ph.src, imageSource: ph.origine === 'amazon' ? 'Amazon' : null } : q
    }),
    caracteristiques: caracteristiquesQrt,
    bareme: baremeQrt,
    collections: [],
    heures: {},
  }
  memo = { o, a, heure, fiches }
  return fiches
}
