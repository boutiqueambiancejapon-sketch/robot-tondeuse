#!/usr/bin/env node
/**
 * Passage au gabarit C (mission du 18/12/2026) : visite chaque adresse de l'ancien plan du site
 * (tasks/gabarit-c-qrt/adresses-avant.txt) sur une base donnée et refuse tout code autre que 200,
 * Puis vérifie chaque redirection écrite dans tasks/gabarit-c-qrt/redirections.txt (« /avant /apres code ») :
 * les 308 d'avant le gabarit C, et toute 301 ajoutée par le passage (documentée).
 * Usage : node scripts/qrt-gc/crawl-adresses.mjs http://127.0.0.1:3917 [--hote quel-robot-tondeuse.com]
 */
import { readFileSync, existsSync } from 'node:fs'

const base = (process.argv[2] || 'https://quel-robot-tondeuse.com').replace(/\/$/, '')
// Aperçu construit sous un dossier (APERCU_BASE=/qrt-gc) : la redirection pointe sous ce dossier, retiré avant comparaison.
const dossier = new URL(base).pathname.replace(/\/$/, '')
const iHote = process.argv.indexOf('--hote')
const hote = iHote > 0 ? process.argv[iHote + 1] : null
const lire = (f) => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : [])
const adresses = lire('tasks/gabarit-c-qrt/adresses-avant.txt')
const redirs = lire('tasks/gabarit-c-qrt/redirections.txt').map((l) => l.split(/\s+/))
const voulues = new Map(redirs.map(([a, b, c]) => [a, { b, c: Number(c) }]))
const erreurs = []
let ok = 0
for (const a of [...new Set([...adresses, ...voulues.keys()])]) {
  const res = await fetch(base + (dossier && a === '/' ? '' : a), { redirect: 'manual', headers: hote ? { host: hote } : {} }).catch((e) => ({ status: 0, headers: new Map(), e }))
  const loc = res.headers.get?.('location')?.replace(/^https?:\/\/[^/]+/, '') ?? null
  const vers = loc && dossier && loc.startsWith(dossier + '/') ? loc.slice(dossier.length) : loc
  const v = voulues.get(a)
  if (res.status === 200 && !v) ok++
  else if (v && res.status === v.c && vers === v.b) ok++
  else erreurs.push(`${res.status} ${a}${vers ? ' -> ' + vers : ''}`)
}
console.log(`${ok}/${new Set([...adresses, ...voulues.keys()]).size} adresses conformes sur ${base}`)
for (const e of erreurs) console.log('  ' + e)
process.exit(erreurs.length ? 1 : 0)
