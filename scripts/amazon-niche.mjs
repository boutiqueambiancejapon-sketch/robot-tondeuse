// Relevé Amazon d'un site du moteur (gabarit A, depuis le 30/11/2026) : prix ET adresse de la photo principale de
// chaque version (ASIN) de niches/<site>/catalogue.json, dans la MÊME demande getItems (aucun appel en plus).
// Rien n'est téléchargé : seules les adresses sont écrites dans niches/<site>/amazon.json, réécrit en entier.
// Le site ignore un relevé de plus de 24 heures (lib/ga/amazon.ts). Usage (clés chargées par systemd, jamais affichées) :
//   flock -w 600 /run/lock/amazon-api.lock node scripts/amazon-niche.mjs robot-aspirateur
import { readFileSync, writeFileSync } from 'node:fs'
import { RESSOURCES, lireReponse, paquets } from './lib/photos-amazon.mjs'

const site = process.argv[2]
if (!/^[a-z0-9-]+$/.test(site ?? '')) { console.error('Usage : node scripts/amazon-niche.mjs <site>'); process.exit(1) }
for (const v of ['AMAZON_CREATORS_ID', 'AMAZON_CREATORS_SECRET', 'AMAZON_PARTNER_TAG']) {
  if (!process.env[v]) { console.error(`Variable ${v} absente : rien n'est écrit.`); process.exit(1) }
}
const CATALOGUE = new URL(`../niches/${site}/catalogue.json`, import.meta.url)
const SORTIE = new URL(`../niches/${site}/amazon.json`, import.meta.url)
const asins = [...new Set(JSON.parse(readFileSync(CATALOGUE, 'utf8')).flatMap((p) => (p.versions ?? []).map((v) => v.asin).concat(p.asin ?? [])))].filter(Boolean)

const jeton = await fetch('https://api.amazon.co.uk/auth/o2/token', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ grant_type: 'client_credentials', client_id: process.env.AMAZON_CREATORS_ID, client_secret: process.env.AMAZON_CREATORS_SECRET, scope: 'creatorsapi::default' }),
}).then((r) => r.json())
if (!jeton.access_token) { console.error("Jeton Amazon refusé : rien n'est écrit."); process.exit(1) }

const produits = {}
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
  for (const [asin, v] of Object.entries(lireReponse(await r.json().catch(() => ({}))))) produits[asin] = { image: v.image, prix: v.prix ?? null }
  await new Promise((s) => setTimeout(s, 1500))
}
const n = Object.keys(produits).length
if (!n && echecs) { console.error("Aucune réponse exploitable : rien n'est écrit."); process.exit(1) }
writeFileSync(SORTIE, JSON.stringify({ releve: new Date().toISOString().slice(0, 16) + 'Z', produits }, null, 1) + '\n')
console.log(`${n} ASIN sur ${asins.length} avec photo (${echecs} paquet(s) en échec).`)
