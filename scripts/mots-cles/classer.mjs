// Classe les exports Semrush d'une niche dans les familles du moteur (scripts/mots-cles/familles.mjs) et écrit le plan :
// volume par famille, sous-groupes (marque, palier de prix, persona, caractéristique), requêtes de tête de chaque groupe.
//   node scripts/mots-cles/classer.mjs <site> <export.csv> [export2.csv …] > plan.md
// La niche fournit niches/<site>/mots-cles.json : { "tete": [...], "marques": [...], "accessoires": [...] } (minuscules).
import { readFileSync } from 'node:fs'
import { familleDe, FAMILLES } from './familles.mjs'

const [site, ...fichiers] = process.argv.slice(2)
if (!site || !fichiers.length) { console.error('Usage : node scripts/mots-cles/classer.mjs <site> <export.csv> …'); process.exit(1) }
const niche = JSON.parse(readFileSync(new URL(`../../niches/${site}/mots-cles.json`, import.meta.url), 'utf8'))

/** Lecteur CSV minimal (guillemets doubles, virgules dans les champs). */
function lignes(texte) {
  const out = []; let champ = '', ligne = [], q = false
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i]
    if (q) { if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++ } else if (c === '"') q = false; else champ += c }
    else if (c === '"') q = true
    else if (c === ',') { ligne.push(champ); champ = '' }
    else if (c === '\n') { ligne.push(champ); out.push(ligne); ligne = []; champ = '' }
    else if (c !== '\r') champ += c
  }
  if (champ || ligne.length) { ligne.push(champ); out.push(ligne) }
  return out
}

const vol = new Map()
for (const f of fichiers) {
  const [tete, ...rows] = lignes(readFileSync(f, 'utf8'))
  const k = tete.indexOf('Keyword'), v = tete.indexOf('Volume') >= 0 ? tete.indexOf('Volume') : tete.indexOf('Search Volume')
  for (const r of rows) if (r[k]) vol.set(r[k], Math.max(vol.get(r[k]) ?? 0, Number(r[v]) || 0))
}

const groupes = new Map()
const ajoute = (fam, sous, req, v) => {
  const g = groupes.get(fam) ?? { total: 0, sous: new Map() }
  g.total += v
  const s = g.sous.get(sous) ?? { total: 0, req: [] }
  s.total += v; s.req.push([req, v])
  g.sous.set(sous, s); groupes.set(fam, g)
}
const palier = (q) => { const m = /(\d[\d ]*) ?(€|euros?)/.exec(q) ?? /moins de (\d+)/.exec(q); return m ? `${m[1].replace(/ /g, '')} €` : /pas cher|petit prix|premier prix|bon march/.test(q) ? 'pas cher' : /rapport qualit/.test(q) ? 'rapport qualité-prix' : 'autre' }
for (const [q, v] of vol) {
  const { famille, marque, terme } = familleDe(q, niche)
  const sous = famille === 'marque' || famille === 'avis' ? (marque ?? 'générique') : famille === 'budget' ? palier(q) : famille === 'accessoire' ? niche.accessoires.find((a) => q.normalize('NFD').replace(/[̀-ͯ]/g, '').includes(a)) : famille === 'tete' ? '—' : (terme ?? '—')
  ajoute(famille, sous, q, v)
}

const total = [...vol.values()].reduce((a, b) => a + b, 0)
const fmt = (n) => n.toLocaleString('fr-FR')
console.log(`# Plan de mots-clés : ${site}\n\n${fmt(vol.size)} requêtes, ${fmt(total)} recherches par mois (${fichiers.length} export(s) Semrush).\n`)
const ordre = [...groupes.entries()].sort((a, b) => b[1].total - a[1].total)
for (const [fam, g] of ordre) {
  const page = FAMILLES.find((f) => f.id === fam)?.page ?? 'à classer à la main'
  console.log(`## ${fam} : ${fmt(g.total)} recherches/mois (${Math.round((g.total / total) * 100)} %)\nPage du moteur : ${page}\n`)
  for (const [s, d] of [...g.sous.entries()].sort((a, b) => b[1].total - a[1].total).slice(0, 15)) {
    const top = d.req.sort((a, b) => b[1] - a[1]).slice(0, 5).map(([r, v]) => `${r} ${fmt(v)}`).join(' ; ')
    console.log(`- ${s === '—' ? '' : `**${s}** (${fmt(d.total)}) : `}${top}`)
  }
  console.log('')
}
