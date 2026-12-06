// Relevé Amazon d'un site du moteur (gabarit A, depuis le 30/11/2026) : prix ET adresse de la photo principale de
// chaque version (ASIN) de niches/<site>/catalogue.json, dans la MÊME demande getItems (aucun appel en plus).
// Rien n'est téléchargé : seules les adresses sont écrites dans niches/<site>/amazon.json, réécrit en entier.
// Le site ignore un relevé de plus de 24 heures (lib/ga/amazon.ts). Usage (clés chargées par systemd, jamais affichées) :
//   flock -w 600 /run/lock/amazon-api.lock node scripts/amazon-niche.mjs robot-aspirateur
// Depuis le 02/12/2026 : si niches/<site>/recherche-amazon.json existe, une recherche (searchItems) liste aussi une fois
// par semaine TOUS les modèles vendus sur Amazon.fr (accessoires écartés) dans `autres` ; leurs photos et prix sont
// ensuite relevés chaque nuit avec ceux du catalogue (mêmes paquets de 10, mêmes pauses).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { RESSOURCES, lireReponse, paquets } from './lib/photos-amazon.mjs'
import { RESSOURCES_RECHERCHE, VERSION_RECHERCHE, garderArticle, lireRecherche, rechercheDue } from './lib/recherche-amazon.mjs'
import { lireRegles, releverAccessoires } from './lib/accessoires-amazon.mjs'

const site = process.argv[2]
if (!/^[a-z0-9-]+$/.test(site ?? '')) { console.error('Usage : node scripts/amazon-niche.mjs <site>'); process.exit(1) }
for (const v of ['AMAZON_CREATORS_ID', 'AMAZON_CREATORS_SECRET', 'AMAZON_PARTNER_TAG']) {
  if (!process.env[v]) { console.error(`Variable ${v} absente : rien n'est écrit.`); process.exit(1) }
}
const CATALOGUE = new URL(`../niches/${site}/catalogue.json`, import.meta.url)
const SORTIE = new URL(`../niches/${site}/amazon.json`, import.meta.url)
const RECHERCHE = new URL(`../niches/${site}/recherche-amazon.json`, import.meta.url)
const duCatalogue = [...new Set(JSON.parse(readFileSync(CATALOGUE, 'utf8')).flatMap((p) => (p.versions ?? []).map((v) => v.asin).concat(p.asin ?? [])))].filter(Boolean)
const avant = existsSync(SORTIE) ? JSON.parse(readFileSync(SORTIE, 'utf8')) : {}
let autres = avant.autres ?? null
const pause = (ms) => new Promise((s) => setTimeout(s, ms))

const jeton = await fetch('https://api.amazon.co.uk/auth/o2/token', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ grant_type: 'client_credentials', client_id: process.env.AMAZON_CREATORS_ID, client_secret: process.env.AMAZON_CREATORS_SECRET, scope: 'creatorsapi::default' }),
}).then((r) => r.json())
if (!jeton.access_token) { console.error("Jeton Amazon refusé : rien n'est écrit."); process.exit(1) }

const appel = async (route, corps) => {
  let r
  for (let essai = 0; essai < 4; essai++) {
    r = await fetch(`https://creatorsapi.amazon/catalog/v1/${route}`, {
      method: 'POST',
      headers: { authorization: `Bearer ${jeton.access_token}`, 'content-type': 'application/json', 'x-marketplace': 'www.amazon.fr' },
      body: JSON.stringify({ ...corps, marketplace: 'www.amazon.fr', partnerTag: process.env.AMAZON_PARTNER_TAG }),
    })
    if (r.status !== 429) break
    await pause(20000)
  }
  return r
}

if (existsSync(RECHERCHE) && (process.env.RECHERCHE === '1' || rechercheDue(autres))) {
  const regles = JSON.parse(readFileSync(RECHERCHE, 'utf8'))
  const trouves = new Map()
  let appels = 0
  let refus = 0
  for (const requete of regles.requetes) {
    const generique = /^(vid[ée]oprojecteur|mini)/i.test(requete)
    for (const itemPage of generique ? regles.pagesGenerique : regles.pagesMarque) {
      const r = await appel('searchItems', { keywords: requete, itemPage, resources: RESSOURCES_RECHERCHE })
      appels++
      if (!r.ok) { refus++; await pause(2500); break }
      const lus = lireRecherche(await r.json().catch(() => ({})), requete)
      for (const a of lus) if (garderArticle(a, regles) && !trouves.has(a.asin)) trouves.set(a.asin, a)
      await pause(2500)
      if (lus.length < 10) break
    }
  }
  if (trouves.size && refus <= appels / 4) {
    const date = new Date().toISOString().slice(0, 16) + 'Z'
    autres = { version: VERSION_RECHERCHE, trouve: date, modeles: [...trouves.values()].map((m) => ({ asin: m.asin, titre: m.titre, marque: m.marque, parent: m.parent, noeud: m.noeud, rang: m.rang, requete: m.requete })).sort((a, b) => a.asin.localeCompare(b.asin)) }
    console.log(`Recherche : ${trouves.size} modèles gardés (${appels} demandes, ${refus} refusées).`)
  } else console.error(`Recherche sans résultat (${appels} demandes, ${refus} refusées) : liste précédente gardée.`)
}
const asins = [...new Set([...duCatalogue, ...(autres?.modeles ?? []).map((m) => m.asin)])]

const produits = {}
let echecs = 0
for (const lot of paquets(asins)) {
  const r = await appel('getItems', { itemIds: lot, itemIdType: 'ASIN', resources: RESSOURCES })
  if (!r.ok) { echecs++; console.error(`Paquet de ${lot.length} ASIN : réponse ${r.status}`); continue }
  for (const [asin, v] of Object.entries(lireReponse(await r.json().catch(() => ({}))))) produits[asin] = { image: v.image, prix: v.prix ?? null }
  await pause(1500)
}
const n = Object.keys(produits).length
if (!n && echecs) { console.error("Aucune réponse exploitable : rien n'est écrit."); process.exit(1) }
// Accessoires du site (niches/<site>/accessoires/recherche.json, 06/12/2026) : une panne ici ne bloque jamais le relevé principal.
let accessoires = avant.accessoires ?? null
const reglesAcc = lireRegles(site)
if (reglesAcc) {
  try { accessoires = await releverAccessoires({ regles: reglesAcc, appel, avant: accessoires, pause }) } catch (e) { console.error(`Accessoires en échec : ${e?.message ?? e}`) }
}
writeFileSync(SORTIE, JSON.stringify({ releve: new Date().toISOString().slice(0, 16) + 'Z', produits, ...(autres ? { autres } : {}), ...(accessoires ? { accessoires } : {}) }, null, 1) + '\n')
console.log(`${n} ASIN sur ${asins.length} avec photo (${echecs} paquet(s) en échec).`)
