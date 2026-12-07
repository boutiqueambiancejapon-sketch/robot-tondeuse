#!/usr/bin/env node
// Plan du site soumis à la Search Console par l'API, avec le compte de service du serveur (étape 6 de lancer-site.sh).
//   node scripts/usine/soumettre-sitemap.mjs <domaine>              liste la propriété et ses plans du site (lecture)
//   node scripts/usine/soumettre-sitemap.mjs <domaine> --appliquer  soumet https://<domaine>/sitemap.xml
// Clé : fichier GSC_KEY_FILE (jamais affiché, jamais dans le dépôt). Pour soumettre, le compte de service doit être
// « Propriétaire » de la propriété (geste du propriétaire dans la Search Console). Gratuit, un seul appel.
import { createSign } from 'node:crypto'
import { readFileSync } from 'node:fs'

const domaine = process.argv[2]
const appliquer = process.argv.includes('--appliquer')
if (!domaine || domaine.startsWith('--')) {
  console.error('Usage : node scripts/usine/soumettre-sitemap.mjs <domaine> [--appliquer]')
  process.exit(2)
}
const fichier = process.env.GSC_KEY_FILE || '/srv/sites/robot-tondeuse/shared/gsc-key.json'
let cle
try {
  cle = JSON.parse(readFileSync(fichier, 'utf8'))
} catch {
  console.error(`Clé du compte de service illisible (${fichier}).`)
  process.exit(1)
}
const b64 = (s) => Buffer.from(s).toString('base64url')
const maintenant = Math.floor(Date.now() / 1000)
const scope = `https://www.googleapis.com/auth/webmasters${appliquer ? '' : '.readonly'}`
const corps = `${b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64(JSON.stringify({ iss: cle.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: maintenant, exp: maintenant + 600 }))}`
const signature = createSign('RSA-SHA256').update(corps).sign(cle.private_key)
const rep = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${corps}.${b64(signature)}` }),
})
if (!rep.ok) {
  console.error(`Google refuse le jeton (${rep.status}).`)
  process.exit(1)
}
const { access_token: jeton } = await rep.json()
const api = (chemin, init = {}) =>
  fetch(`https://searchconsole.googleapis.com/webmasters/v3/${chemin}`, { ...init, headers: { Authorization: `Bearer ${jeton}` } })

const sites = (await (await api('sites')).json()).siteEntry ?? []
const propriete = sites.find((s) => s.siteUrl === `sc-domain:${domaine}`) ?? sites.find((s) => s.siteUrl === `https://${domaine}/`)
console.log(`Compte de service : ${cle.client_email}`)
if (!propriete) {
  console.log(`Propriété ${domaine} absente : le propriétaire l'ajoute dans la Search Console et invite ce compte (droit Propriétaire).`)
  process.exit(1)
}
console.log(`Propriété ${propriete.siteUrl} (droit : ${propriete.permissionLevel})`)
const enc = encodeURIComponent(propriete.siteUrl)
const plan = `https://${domaine}/sitemap.xml`
if (appliquer) {
  const r = await api(`sites/${enc}/sitemaps/${encodeURIComponent(plan)}`, { method: 'PUT' })
  console.log(r.ok ? `Plan du site soumis : ${plan}` : `Soumission refusée (${r.status}) : il faut le droit « Propriétaire ».`)
  if (!r.ok) process.exit(1)
}
const liste = (await (await api(`sites/${enc}/sitemaps`)).json()).sitemap ?? []
for (const s of liste) console.log(`- ${s.path} : envoyé ${s.lastSubmitted ?? '?'}, lu ${s.lastDownloaded ?? 'jamais'}, ${s.errors ?? 0} erreur(s)`)
if (!liste.length) console.log('Aucun plan du site connu de Google.')
