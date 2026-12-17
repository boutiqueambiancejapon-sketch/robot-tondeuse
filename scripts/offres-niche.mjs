// Relève les prix Fnac et Cdiscount (flux Awin) des produits d'une niche et écrit niches/<niche>/offres.json.
// Usage : node scripts/offres-niche.mjs <niche> <flux-multi.csv.gz> [autres flux…]
// Le flux multi n'a chez Cdiscount que la catégorie « INFORMATIQUE » (aucun vidéoprojecteur, vu le 17/12/2026) : le flux
// Cdiscount complet (cdiscount.csv.gz, téléchargé par le relevé de QRT dans le même dossier) est donc lu aussi s'il est là.
// Ce flux n'a pas de colonne EAN : une ligne sans EAN est cherchée par marque et modèle exact, pour tous les modèles,
// sans le « detail » de l'EAN (pack) ; « exclure » (correspondances.json) écarte une version voisine nommée pareil.
// Correspondance : EAN de niches/<niche>/correspondances.json d'abord ; sans EAN, marque + modèle exact (aucun mot de
// variante juste après, aucun autre numéro au milieu). Accessoires écartés, prix sous 150 € écartés, occasion écartée.
// Photo : adresse de l'image du marchand (jamais téléchargée). Le flux est téléchargé par le serveur (~/.config/toutou/awin.env).
import { createReadStream, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createGunzip } from 'node:zlib'
import { createInterface } from 'node:readline'

const [niche, ...fluxDonnes] = process.argv.slice(2)
if (!niche || !fluxDonnes.length || !fluxDonnes.every((f) => existsSync(f))) {
  console.error('Usage : node scripts/offres-niche.mjs <niche> <flux-multi.csv.gz> [autres flux…]')
  process.exit(1)
}
const voisin = join(dirname(fluxDonnes[0]), 'cdiscount.csv.gz')
const fluxListe = existsSync(voisin) && !fluxDonnes.includes(voisin) ? [...fluxDonnes, voisin] : fluxDonnes
const dossier = `niches/${niche}`
const catalogue = JSON.parse(readFileSync(`${dossier}/catalogue.json`, 'utf8'))
const corr = existsSync(`${dossier}/correspondances.json`) ? JSON.parse(readFileSync(`${dossier}/correspondances.json`, 'utf8')) : {}
const MARCHANDS = { 'Fnac FR': 'fnac', 'Cdiscount FR': 'cdiscount' }
const PRIX_MIN = 150

export const cle = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ').trim()
const ACCESSOIRE = /\b(telecommandes?|lampes?|supports?|ecrans?|filtres?|sacs?|housses?|etuis?|cables?|fixations?|pieds?|trepieds?|batteries?|adaptateurs?|chargeurs?|lentilles?)\b/
const VARIANTES = new Set(['pro', 'plus', 'max', 'ultra', 'mini', 'lite', 'x', 'air', 'laser', 'gen', 's', 'w'])
// Accessoire : un mot de la liste dans les 3 premiers mots après « videoprojecteur », ou « pour / compatible » + marque.
const estAccessoire = (t) => {
  const mots = t.split(' ').filter((w) => !/^(videoprojecteur|projecteur|video)$/.test(w))
  return ACCESSOIRE.test(mots.slice(0, 3).join(' ')) || /\b(pour|compatibles?)\s+(videoprojecteurs?|projecteurs?|xgimi|epson|benq|samsung|hisense|nebula|valerion)\b/.test(t)
}

const parEan = new Map()
const parNom = []
for (const p of catalogue) {
  const c = corr[p.id]
  const avecEan = Boolean(c?.eans?.length)
  if (avecEan) for (const e of c.eans) parEan.set(e.replace(/^0+/, ''), p.id)
  const marques = [p.marque, ...(c?.alias ?? [])].map(cle)
  // avecEan : ce modèle n'est cherché par son nom que sur une ligne sans EAN (flux Cdiscount complet).
  parNom.push({ id: p.id, marques, mots: cle(p.modele).split(' '), avecEan, exclure: (c?.exclure ?? []).map(cle) })
}

function lireLigne(line) {
  const out = []
  let cur = '', q = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (q) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++ } else if (ch === '"') q = false; else cur += ch
    } else if (ch === '"') q = true
    else if (ch === ',') { out.push(cur); cur = '' } else cur += ch
  }
  out.push(cur)
  return out
}

/** Le titre contient la marque et le modèle exact, en mots entiers et d'un seul tenant, sans variante juste après. */
function nomExact(titre, n) {
  const t = titre.split(' ')
  if (n.exclure.some((x) => ` ${titre} `.includes(` ${x} `))) return false
  if (!n.marques.some((m) => ` ${titre} `.includes(` ${m} `))) return false
  for (let i = 0; i + n.mots.length <= t.length; i++) {
    if (!n.mots.every((w, k) => t[i + k] === w)) continue
    const apres = t[i + n.mots.length]
    if (apres && (VARIANTES.has(apres) || /^\d/.test(apres))) continue
    if (apres === 'hd' && n.mots.at(-1) === 'ultra') continue // « C2 - Ultra HD 4K » n'est pas le C2 Ultra
    return true
  }
  return false
}

const jour = new Date().toISOString().slice(0, 10)
const trouves = {}
const parFlux = {}
for (const flux of fluxListe) {
  const rl = createInterface({ input: createReadStream(flux).pipe(createGunzip()), crlfDelay: Infinity })
  let tete = null, tampon = ''
  for await (const brut of rl) {
    tampon = tampon ? `${tampon}\n${brut}` : brut
    if ((tampon.match(/"/g) || []).length % 2 === 1) continue // champ sur plusieurs lignes
    const row = lireLigne(tampon); tampon = ''
    if (!tete) { tete = Object.fromEntries(row.map((h, i) => [h, i])); continue }
    const marchand = MARCHANDS[row[tete.merchant_name]]
    if (!marchand) continue
    const nom = row[tete.product_name] || ''
    if (/reconditionn|occasion|seconde main/i.test(nom)) continue
    if (tete.condition !== undefined && row[tete.condition] && row[tete.condition] !== 'new') continue
    if (row[tete.in_stock] === '0' || row[tete.is_for_sale] === '0') continue
    const prix = parseFloat(row[tete.search_price])
    if (!prix || prix < PRIX_MIN) continue
    const titre = cle(nom)
    const ean = tete.ean === undefined ? '' : (row[tete.ean] || '').replace(/^0+/, '')
    let id = ean ? parEan.get(ean) : undefined
    const parEanTrouve = Boolean(id)
    if (!id) {
      if (estAccessoire(titre)) continue
      id = parNom.find((n) => (!n.avecEan || !ean) && nomExact(titre, n))?.id
    }
    if (!id) continue
    const meilleur = trouves[id]?.[marchand]
    if (meilleur && meilleur.prix <= prix) continue
    const image = row[tete.merchant_image_url] || row[tete.aw_image_url] || null
    // Livraison : frais du flux (0 = offerte, vide = non indiquée) ; stock : « en stock » seulement si le flux le dit.
    const frais = row[tete.delivery_cost] ?? ''
    const livraison = frais === '' || isNaN(parseFloat(frais)) ? null : parseFloat(frais)
    const stock = row[tete.in_stock] === '1' ? true : null
    parFlux[flux] = (parFlux[flux] ?? 0) + 1
    trouves[id] = { ...trouves[id], [marchand]: { prix, url: row[tete.aw_deep_link], nom: nom.slice(0, 140), image: image?.startsWith('https://') ? image : null, detail: parEanTrouve ? corr[id]?.detail : undefined, ean: (tete.ean === undefined ? null : row[tete.ean]) || null, date: jour, livraison, stock } }
  }
}

const produits = Object.fromEntries(Object.keys(trouves).sort().map((id) => [id, trouves[id]]))
writeFileSync(`${dossier}/offres.json`, `${JSON.stringify({ releve: `${new Date().toISOString().slice(0, 16)}Z`, produits }, null, 1)}\n`)
console.log(`${niche} : offres relevées le ${jour} pour ${Object.keys(produits).length} produits sur ${catalogue.length}`, Object.fromEntries(Object.entries(produits).map(([k, v]) => [k, Object.entries(v).map(([m, o]) => `${m} ${o.prix}`).join(' + ')])))
