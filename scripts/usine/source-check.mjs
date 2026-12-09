#!/usr/bin/env node
/**
 * Garde-fous du moteur produits sur les SOURCES (propriétaire, 07/12/2026) : tourne avant la construction, dans
 * scripts/usine/pre-deploy.sh. Mêmes règles que scripts/usine/pages-check.mjs (pages servies), appliquées à ce qui
 * existe avant le build :
 *   - articles MDX du site (QRT : content/articles ; vidéoprojecteur : niches/videoprojecteur/articles) : titre du
 *     frontmatter (≤ 65 signes, formules interdites, « ce qui / ce que »), « notre test » dans le texte, emoji,
 *     intertitres « ce qui / ce que » et intertitres-étiquettes, moins de 500 mots ;
 *   - code de l'interface (app, components, lib, niches) : aucun emoji pictographique dans un fichier .tsx/.ts servi.
 *   - FAQ : aucune question de FAQ directement dans un <summary> (« faq-sans-h3 », components/faq/Faq.tsx).
 * Dette connue : scripts/usine/dette.json liste, par site et par règle, les pages déjà fautives au 07/12/2026 ; elles
 * passent en alerte (avec la liste) le temps que le rédacteur du site les corrige. Une page NOUVELLE fautive bloque.
 * Usage : node scripts/usine/source-check.mjs <site>   (code de sortie 1 si une règle dure échoue)
 */
import fs from 'fs'
import path from 'path'

const site = process.argv[2]
if (!site) {
  console.error('usage : node scripts/usine/source-check.mjs <site>')
  process.exit(2)
}
const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..')
const DOSSIERS = { 'robot-tondeuse': ['content/articles'], videoprojecteur: ['niches/videoprojecteur/articles'], literie: ['niches/literie/articles'], 'robot-aspirateur': [] }
const MODE = {
  'titre-long': 'dur',
  'titre-formule': 'dur',
  'copy-ce-qui-titre': 'dur',
  'copy-test': 'dur',
  emoji: 'dur',
  'copy-ce-qui-intertitre': 'alerte',
  'intertitre-etiquette': 'alerte',
  'moins-500-mots': 'alerte',
  'faq-sans-h3': 'dur',
  // Couverture des guides (propriétaire, 09/12/2026) : sans image générée, la carte montre le repli dessiné.
  'couverture-absente': 'alerte',
}
const FORMULES = /\(\s*20\d\d\s*\)|:\s*comparatif\b|\bcompar[ée]e?s?\b|\b(class|not)[ée]e?s sur 10\b|rang[ée]e?s par th[èe]me|guide ultime|tout ce qu.il faut savoir|\bd[ée]couvrez\b/i
const CE_QUI = /\bce (qui|que|qu')/i
const TEST = /\bnotre test\b|\bnos tests\b|\bnous avons test[ée]|\btest[ée]e?s? par nos soins|\bwe tested\b/i
const ETIQUETTES = /^(pour qui,? et pour qui pas|pour qui \?|les limites [àa] conna[iî]tre|notre avis|faq|conclusion|en conclusion|introduction|points forts et points faibles)\s*\.?$/i
// Mêmes exceptions que pages-check : ©, ®, ™ et flèches typographiques (« ↔ » du calculateur, 07/12/2026).
const EMOJI = /(?![©®™←-⇿•…])\p{Extended_Pictographic}/u

const dette = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(racine, 'scripts/usine/dette.json'), 'utf8'))[site] ?? {} } catch { return {} }
})()
const fautes = []
const noter = (regle, cle, detail) => fautes.push({ regle, cle, detail, connu: (dette[regle] ?? []).includes(cle) })

for (const d of DOSSIERS[site] ?? []) {
  const dir = path.join(racine, d)
  if (!fs.existsSync(dir)) continue
  const fichiers = fs.readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith('.mdx'))
  for (const f of fichiers) {
    const src = fs.readFileSync(path.join(dir, String(f)), 'utf8')
    const slug = path.basename(String(f), '.mdx')
    const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
    if (/^(draft|brouillon):\s*true/m.test(fm)) continue
    const corps = src.slice(fm.length + 8)
    const titre = (fm.match(/^(?:seoTitle|title):\s*["']?(.*?)["']?\s*$/m)?.[1] ?? '').replace(/\\"/g, '"')
    const seo = fm.match(/^seoTitle:\s*["']?(.*?)["']?\s*$/m)?.[1]
    const t = seo ?? titre
    if (t.length > 65) noter('titre-long', slug, `${t.length} signes : « ${t} »`)
    // Formules et « ce qui / ce que » : titre Google (seoTitle) ET titre affiché en H1 (title).
    for (const x of new Set([t, titre])) {
      if (FORMULES.test(x)) noter('titre-formule', slug, `« ${x} »`)
      if (CE_QUI.test(x)) noter('copy-ce-qui-titre', slug, `« ${x} »`)
    }
    const x = TEST.exec(corps)
    if (x) noter('copy-test', slug, `« …${corps.slice(Math.max(0, x.index - 40), x.index + 40).replace(/\s+/g, ' ')}… »`)
    const e = EMOJI.exec(corps)
    if (e) noter('emoji', slug, `« ${e[0]} »`)
    for (const m of corps.matchAll(/^#{2,3}\s+(.+)$/gm)) {
      const h = m[1].replace(/[*_`]/g, '').trim()
      if (CE_QUI.test(h)) noter('copy-ce-qui-intertitre', slug, `« ${h} »`)
      if (ETIQUETTES.test(h)) noter('intertitre-etiquette', slug, `« ${h} »`)
    }
    const texte = corps.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').replace(/[#*_|>`-]/g, ' ')
    const n = (texte.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length
    if (!/^noindex:\s*true/m.test(fm) && n < 500) noter('moins-500-mots', slug, `${n} mots`)
  }
}

// Emoji dans le code de l'interface (commun à tous les sites).
for (const d of ['app', 'components', 'lib', 'niches']) {
  for (const f of fs.readdirSync(path.join(racine, d), { recursive: true })) {
    const s = String(f)
    if (!/\.(tsx?|jsx?)$/.test(s) || /(^|\/)(admin|dashboard|tableau-de-bord)\//.test(`${d}/${s}`) || /lib\/og\//.test(`${d}/${s}`)) continue
    const src = fs.readFileSync(path.join(racine, d, s), 'utf8')
    const e = EMOJI.exec(src)
    if (e) noter('emoji', `${d}/${s}`, `« ${e[0]} » ligne ${src.slice(0, e.index).split('\n').length}`)
  }
}

// Couvertures des guides (09/12/2026) : un guide d'un site qui a un registre de couvertures sans image générée.
{
  const reg = path.join(racine, 'niches', site, 'couvertures.json')
  const dir = path.join(racine, 'niches', site, 'articles')
  if (fs.existsSync(reg) && fs.existsSync(dir)) {
    const r = JSON.parse(fs.readFileSync(reg, 'utf8'))
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mdx'))) {
      const slug = f.replace(/\.mdx$/, '')
      if (/^(draft|brouillon):\s*true/m.test(fs.readFileSync(path.join(dir, f), 'utf8'))) continue
      if (!r[slug] || !fs.existsSync(path.join(racine, 'public/images', site, 'guides', `${slug}.webp`))) noter('couverture-absente', slug, `lancer node scripts/gc/couvertures-guides.mjs ${site} --slug ${slug} (une image)`)
    }
  }
}

// FAQ (propriétaire, 07/12/2026) : aucune question posée directement dans un <summary> ; tout passe par
// components/faq/Faq.tsx (H3 dans le résumé, icône stylée, JSON-LD identique).
for (const d of ['app', 'components']) {
  for (const f of fs.readdirSync(path.join(racine, d), { recursive: true })) {
    const s = String(f)
    if (!s.endsWith('.tsx')) continue
    const src = fs.readFileSync(path.join(racine, d, s), 'utf8')
    const m = /<summary[^>]*>\s*\{[^}]*\b(q|question)\b/.exec(src)
    if (m) noter('faq-sans-h3', `${d}/${s}`, `ligne ${src.slice(0, m.index).split('\n').length}`)
  }
}

let durs = 0
for (const r of Object.keys(MODE)) {
  const l = fautes.filter((f) => f.regle === r)
  const bloque = l.filter((f) => MODE[r] === 'dur' && !f.connu)
  durs += bloque.length
  const signe = bloque.length ? '✗' : l.length ? '!' : '✓'
  console.log(`${signe} ${r} (${MODE[r]}) : ${l.length} cas${bloque.length ? `, ${bloque.length} bloquant(s)` : l.some((f) => f.connu) ? ' (dette connue)' : ''}`)
  for (const f of [...bloque, ...l.filter((f) => !bloque.includes(f))].slice(0, bloque.length ? 40 : 8)) console.log(`    ${f.cle} : ${f.detail}${f.connu ? ' [dette]' : ''}`)
}
console.log(`source-check ${site} : ${durs} erreur(s) bloquante(s).`)
process.exit(durs ? 1 : 0)
