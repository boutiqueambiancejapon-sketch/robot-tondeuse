// Relevé de nuit des photos Amazon (règle du propriétaire, 28/11/2026, tasks/usine-produits.md § Photos).
// Pour chaque modèle de data/robots-tondeuses.json qui a un ASIN : une seule demande getItems par paquet de 10,
// qui rapporte le prix ET l'adresse de la photo principale (images.primary.large). Rien n'est téléchargé :
// seule l'adresse est écrite dans content/offres/photos-amazon.json, réécrit en entier à chaque relevé.
// Le site ignore les adresses de plus de 24 heures (lib/photos-produits.ts) : sans relevé, il montre l'initiale de la marque.
// Lancé par deploy/qrt-photos-amazon.sh (clés du coffre chargées par systemd, jamais affichées) :
//   flock -w 600 /run/lock/amazon-api.lock node scripts/photos-amazon.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { existsSync } from 'node:fs'
import { RESSOURCES, compterSansPrix, construireReleve, construireVeille, lireReponse, lireTitres, paquets } from './lib/photos-amazon.mjs'
import { lireRegles, releverAccessoires } from './lib/accessoires-amazon.mjs'

const BASE = new URL('../data/robots-tondeuses.json', import.meta.url)
const SORTIE = new URL('../content/offres/photos-amazon.json', import.meta.url)
const VEILLE = new URL('../niches/robot-tondeuse/amazon-veille.json', import.meta.url)
for (const v of ['AMAZON_CREATORS_ID', 'AMAZON_CREATORS_SECRET', 'AMAZON_PARTNER_TAG']) {
  if (!process.env[v]) { console.error(`Variable ${v} absente : rien n'est écrit.`); process.exit(1) }
}

const robots = JSON.parse(readFileSync(BASE, 'utf8')).filter((r) => r.asin)
// ASIN en veille (pas encore dans la base, jamais affichés) : relevés dans les mêmes paquets.
const veille = existsSync(VEILLE) ? (JSON.parse(readFileSync(VEILLE, 'utf8')).produits ?? []).filter((v) => v?.asin) : []
const asins = [...new Set([...robots.map((r) => r.asin), ...veille.map((v) => v.asin)])]
const jeton = await fetch('https://api.amazon.co.uk/auth/o2/token', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ grant_type: 'client_credentials', client_id: process.env.AMAZON_CREATORS_ID, client_secret: process.env.AMAZON_CREATORS_SECRET, scope: 'creatorsapi::default' }),
}).then((r) => r.json())
if (!jeton.access_token) { console.error("Jeton Amazon refusé : rien n'est écrit."); process.exit(1) }

const parAsin = {}
const titres = {}
const repondus = new Set()
let echecs = 0
for (const lot of paquets(asins)) {
  let r
  for (let essai = 0; essai < 4; essai++) {
    r = await fetch('https://creatorsapi.amazon/catalog/v1/getItems', {
      method: 'POST',
      headers: { authorization: `Bearer ${jeton.access_token}`, 'content-type': 'application/json', 'x-marketplace': 'www.amazon.fr' },
      body: JSON.stringify({ itemIds: lot, itemIdType: 'ASIN', marketplace: 'www.amazon.fr', partnerTag: process.env.AMAZON_PARTNER_TAG, resources: RESSOURCES }),
    })
    if (r.status !== 429) break
    await new Promise((s) => setTimeout(s, 20000))
  }
  if (!r.ok) { echecs++; console.error(`Paquet de ${lot.length} ASIN : réponse ${r.status}`); continue }
  const json = await r.json().catch(() => ({}))
  for (const a of lot) repondus.add(a)
  Object.assign(parAsin, lireReponse(json))
  Object.assign(titres, lireTitres(json))
  await new Promise((s) => setTimeout(s, 1500))
}

const releve = construireReleve(robots, parAsin)
const n = Object.keys(releve.produits).length
// Tout a échoué : on n'écrit rien (l'ancien fichier expire seul au bout de 24 heures).
if (!n && echecs) { console.error('Aucune réponse exploitable : rien n\'est écrit.'); process.exit(1) }
// Accessoires de Quel Robot Tondeuse (niches/robot-tondeuse/accessoires/recherche.json, 06/12/2026), gardés dans ce même
// fichier (le seul que le relevé de nuit enregistre pour ce site). Une panne ici ne bloque jamais les photos des robots.
const avant = existsSync(SORTIE) ? JSON.parse(readFileSync(SORTIE, 'utf8')) : {}
// Relevés de suite sans prix Amazon (robots de la base seulement) : « Hors stock sur Amazon » à partir de 7.
const sansPrixAmazon = compterSansPrix([...new Set(robots.map((r) => r.asin))], parAsin, repondus, avant.sansPrixAmazon)
let accessoires = avant.accessoires ?? null
const reglesAcc = lireRegles('robot-tondeuse')
if (reglesAcc) {
  const appel = async (route, corps) => {
    let r
    for (let essai = 0; essai < 4; essai++) {
      r = await fetch(`https://creatorsapi.amazon/catalog/v1/${route}`, {
        method: 'POST',
        headers: { authorization: `Bearer ${jeton.access_token}`, 'content-type': 'application/json', 'x-marketplace': 'www.amazon.fr' },
        body: JSON.stringify({ ...corps, marketplace: 'www.amazon.fr', partnerTag: process.env.AMAZON_PARTNER_TAG }),
      })
      if (r.status !== 429) break
      await new Promise((s) => setTimeout(s, 20000))
    }
    return r
  }
  try { accessoires = await releverAccessoires({ regles: reglesAcc, appel, avant: accessoires, pause: (ms) => new Promise((s) => setTimeout(s, ms)) }) } catch (e) { console.error(`Accessoires en échec : ${e?.message ?? e}`) }
}
const suivi = veille.length ? { veille: construireVeille(veille, parAsin, titres) } : {}
writeFileSync(SORTIE, JSON.stringify({ ...releve, sansPrixAmazon, ...suivi, ...(accessoires ? { accessoires } : {}) }, null, 2) + '\n')
console.log(`${n} photos Amazon sur ${robots.length} modèles avec ASIN (${echecs} paquet(s) en échec).`)
if (veille.length) console.log(`Veille : ${Object.values(suivi.veille.produits).filter((p) => p.trouve).length} ASIN trouvés sur ${veille.length}.`)
