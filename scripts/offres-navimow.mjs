// Flux Awin « Navimow FR » (boutique officielle Segway Navimow, mission du propriétaire du 13/12/2026).
// Appelé par scripts/offres-awin.mjs à chaque relevé (deux fois par jour) : les prix Navimow entrent dans
// content/offres/offres.json sous la clé du robot (`nom:<marque modèle>`, la même que Cdiscount et Fnac),
// marchand `navimow`. Seuls les robots seuls et en stock sont gardés : ni pack, ni garage, ni kit de lames, ni
// reconditionné, ni extension de garantie. Les accessoires en stock entrent sous `acc:navimow:<référence>`.
// L'adresse du flux contient une clé : lue dans ~/.config/toutou/awin-qrt-feed.url, jamais écrite ni affichée.
import { existsSync, readFileSync, renameSync, writeFileSync, mkdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { homedir } from 'node:os'

const ADRESSE = `${homedir()}/.config/toutou/awin-qrt-feed.url`
const CACHE = `${homedir()}/.cache/qrt-feeds/navimow.csv.gz`

/** Même clé que scripts/offres-awin.mjs et lib/offres-releves.ts. */
const cle = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ').trim()

/** Lignes qui ne sont pas « le robot seul » : packs, garages, kits, lames, reconditionnés, garanties. */
const PAS_SEUL = /pack|s[ée]r[ée]nit|garage|kit|lames|remis [àa] neuf|reconditionn|occasion|protection|seel|offert|extension|garantie|\+/i

/**
 * Modèle de robot lu dans le titre du flux : la variante après le dernier « - » (Shopify : « Produit - Variante »),
 * sinon le titre entier. Rend la clé du modèle sans la marque (« i205 awd », « i210 lidar pro », « x315 », « i105e »).
 */
export function modeleNavimow(titre) {
  const parts = titre.split(' - ')
  const essais = parts.length > 1 ? [parts.at(-1), titre] : [titre]
  for (const t of essais) {
    const m = ` ${cle(t)} `.match(/ (i10[58])e? | (i2\d\d) (awd|lidar pro|lidar) | (x[34]\d\d) /)
    if (!m) continue
    if (m[1]) return `${m[1]}e`
    if (m[2]) return `${m[2]} ${m[3]}`
    return m[4]
  }
  return null
}

/** Pièces détachées : le titre nomme la pièce ou les robots compatibles (« Batterie … pour i220 LiDAR »). */
const PIECE = /\b(pour|for|batterie|disque|adaptateur|c[âa]ble|roue|antenne|bandes?|chargeur|station)\b/i

export const robotSeul = (titre) => !PAS_SEUL.test(titre) && !PIECE.test(titre.split(' - ')[0])

/** Même règle que nomRobot (lib/radar.ts) : « Segway Navimow » + « Navimow i205 AWD » → « Segway Navimow i205 AWD ». */
export function nomRobot(r) {
  const mots = r.marque.split(' ')
  return mots.at(-1).toLowerCase() === r.modele.split(' ')[0].toLowerCase() ? [...mots.slice(0, -1), r.modele].join(' ') : `${r.marque} ${r.modele}`
}

/** Lecture CSV avec guillemets (champs à virgules, guillemets doublés, retours à la ligne dans un champ). */
export function lireCsv(texte) {
  const lignes = []
  let ligne = [], cur = '', q = false
  for (let i = 0; i < texte.length; i++) {
    const ch = texte[i]
    if (q) {
      if (ch === '"' && texte[i + 1] === '"') { cur += '"'; i++ } else if (ch === '"') q = false; else cur += ch
    } else if (ch === '"') q = true
    else if (ch === ',') { ligne.push(cur); cur = '' }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && texte[i + 1] === '\n') i++
      ligne.push(cur); cur = ''
      if (ligne.some((c) => c !== '')) lignes.push(ligne)
      ligne = []
    } else cur += ch
  }
  if (cur !== '' || ligne.length) { ligne.push(cur); lignes.push(ligne) }
  const [tete, ...corps] = lignes
  const noms = (tete ?? []).map((h) => h.replace(/^﻿/, ''))
  return corps.map((l) => Object.fromEntries(noms.map((h, i) => [h, l[i] ?? ''])))
}

const montant = (s) => {
  const n = parseFloat(String(s ?? '').replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : null
}

/** Prix payé ce jour : le prix soldé s'il est dans sa période (ou sans période), sinon le prix normal. */
export function prixDuJour(l, maintenant = new Date()) {
  const normal = montant(l.price)
  const solde = montant(l.sale_price)
  if (solde === null || normal === null || solde >= normal) return normal
  const [debut, fin] = String(l.sale_price_effective_date ?? '').split('/')
  const t = maintenant.getTime()
  if (debut && Date.parse(debut) > t) return normal
  if (fin && Date.parse(fin) < t) return normal
  return solde
}

/**
 * Lignes du flux → offres Navimow : { 'nom:<clé robot>': { navimow }, 'acc:navimow:<réf>': { navimow } }.
 * `robots` : catalogue (data/robots-tondeuses.json) ; un robot du flux sans fiche au catalogue est rendu dans `sansFiche`.
 */
export function releverNavimow(lignes, robots, jour, maintenant = new Date()) {
  const parModele = new Map()
  for (const r of robots) {
    if (!/navimow/i.test(`${r.marque} ${r.modele}`)) continue
    const m = modeleNavimow(r.modele)
    if (m) parModele.set(m, nomRobot(r))
  }
  const offres = {}
  const sansFiche = new Set()
  for (const l of lignes) {
    if (!/navimow/i.test(`${l.brand} ${l.advertiser_name}`)) continue
    if (l.condition && l.condition !== 'new') continue
    if (l.availability !== 'in_stock') continue
    const prix = prixDuJour(l, maintenant)
    const url = l.aw_deep_link
    if (!prix || !url) continue
    const titre = l.title.replace(/\s+/g, ' ').trim()
    const offre = { prix, url, nom: titre.slice(0, 140), date: jour }
    if (l.image_link) offre.image = l.image_link
    const modele = modeleNavimow(titre)
    if (modele && robotSeul(titre) && !/^seel/i.test(titre) && prix >= 300) {
      const nom = parModele.get(modele)
      if (!nom) { sansFiche.add(modele); continue }
      const k = `nom:${cle(nom)}`
      if (!offres[k] || prix < offres[k].navimow.prix) offres[k] = { navimow: offre }
      continue
    }
    // Accessoires : pièces Navimow (batteries, disques, câbles, roues, antennes, bandes), sans les garanties Seel ni les packs.
    if (modele && PAS_SEUL.test(titre)) continue
    if (/seel|protection produit|product protection/i.test(titre)) continue
    const ref = cle(l.mpn || l.id).replace(/ /g, '-')
    offres[`acc:navimow:${ref}`] = { navimow: offre }
  }
  return { offres, sansFiche: [...sansFiche] }
}

/** Télécharge le flux du jour dans le cache (700 o par robot, ~20 Ko compressé). Rend le chemin, ou null sans flux. */
export async function telechargerNavimow() {
  if (!existsSync(ADRESSE)) return null
  const url = readFileSync(ADRESSE, 'utf8').trim()
  try {
    const rep = await fetch(url, { signal: AbortSignal.timeout(120_000) })
    if (!rep.ok) throw new Error(`code ${rep.status}`)
    const brut = Buffer.from(await rep.arrayBuffer())
    if (!gunzipSync(brut).toString('utf8', 0, 200).includes('aw_deep_link')) throw new Error('fichier inattendu')
    mkdirSync(CACHE.replace(/\/[^/]+$/, ''), { recursive: true, mode: 0o700 })
    writeFileSync(`${CACHE}.new`, brut)
    renameSync(`${CACHE}.new`, CACHE)
    return CACHE
  } catch (e) {
    // Jamais l'adresse dans le message : elle contient la clé.
    console.error(`Navimow : flux non téléchargé (${e instanceof Error ? e.message.replace(/https?:\S+/g, '…') : 'erreur'})`)
    return null
  }
}

/** Relevé complet : rend les offres du jour, ou null (pas de flux : on garde alors les offres Navimow du relevé précédent). */
export async function offresNavimow(jour) {
  const fichier = await telechargerNavimow()
  if (!fichier) return null
  const lignes = lireCsv(gunzipSync(readFileSync(fichier)).toString('utf8'))
  const robots = JSON.parse(readFileSync('data/robots-tondeuses.json', 'utf8'))
  const { offres, sansFiche } = releverNavimow(lignes, robots, jour)
  if (sansFiche.length) console.error(`Navimow : robots du flux sans fiche au catalogue : ${sansFiche.join(', ')}`)
  return offres
}
