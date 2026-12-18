#!/usr/bin/env node
/**
 * Aperçu statique d'un site du moteur, pour l'iPhone du propriétaire (apercu.85-190-127-13.sslip.io/<dossier>/, noindex
 * par Caddy). Le site doit tourner en local, construit avec APERCU_BASE=/<dossier> (next.config.ts). Le script parcourt
 * les pages depuis l'accueil et le plan du site, écrit chaque page en <chemin>/index.html, copie .next/static, et
 * remplace les liens /go/ par l'adresse du marchand (les routes dynamiques n'existent pas dans un aperçu statique).
 *   node scripts/usine/apercu-statique.mjs <url locale, ex. http://localhost:3190> </dossier> <dossier de sortie>
 */
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const [local, base, sortie] = process.argv.slice(2)
if (!local || !/^\/[a-z0-9-]+$/.test(base ?? '') || !sortie) {
  console.error('usage : apercu-statique.mjs <url locale> </dossier> <sortie>')
  process.exit(2)
}
const decode = (t) => {
  try {
    return Buffer.from(t.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
  } catch {
    return null
  }
}
/** Liens absolus du site (« /x ») ramenés sous le dossier ; liens /go/ remplacés par l'adresse du marchand. */
/**
 * Image optimisée (/_next/image?url=…) : l'optimiseur ne connaît pas le dossier de l'aperçu (404). Dans l'aperçu
 * statique, on sert le fichier d'origine (QRT, 18/12/2026) : « /images/x.webp » sous le dossier, Amazon tel quel.
 */
const RE_IMG = new RegExp(`(?:${base ?? ''})?/_next/image\\?url=([^&"\\s]+)(?:&amp;|&)w=\\d+(?:(?:&amp;|&)q=\\d+)?`, 'g')
const origine = (u) => decodeURIComponent(u)
function images(html) {
  return html.replace(RE_IMG, (m, u) => {
    const o = origine(u)
    return o.startsWith('/') ? (o.startsWith(`${base}/`) ? o : `${base}${o}`) : o
  })
}
function reecrire(html) {
  return images(html)
    .replace(/(href|src|srcset|srcSet)="\/(?!\/)([^"]*)"/g, (m, a, p) => {
      const chemin = `/${p}`
      const sous = chemin.startsWith(`${base}/`) || chemin === base ? chemin : `${base}${chemin}`
      const go = sous.match(new RegExp(`^${base}/go/([A-Za-z0-9_-]+)`))
      if (go) {
        const u = decode(go[1])
        if (u && /^https:\/\//.test(u)) return `${a}="${u}"`
      }
      return `${a}="${sous}"`
    })
}
const vus = new Set()
const file = [`${base}`, `${base}/guides`]
const sitemap = await (await fetch(`${local}${base}/sitemap.xml`)).text()
for (const m of sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)) file.push(`${base}${m[1] || ''}`.replace(/\/$/, '') || base)
rmSync(sortie, { recursive: true, force: true })
mkdirSync(sortie, { recursive: true })
let pages = 0
let fichiers = 0
while (file.length) {
  const c = file.shift()
  if (vus.has(c)) continue
  vus.add(c)
  const r = await fetch(`${local}${c}`, { redirect: 'manual' })
  if (r.status !== 200) {
    console.log(r.status, c)
    continue
  }
  const type = r.headers.get('content-type') ?? ''
  const rel = c.slice(base.length) || '/'
  if (type.includes('text/html')) {
    const html = await r.text()
    const dossier = path.join(sortie, rel)
    mkdirSync(dossier, { recursive: true })
    writeFileSync(path.join(dossier, 'index.html'), reecrire(html))
    pages++
    // Fichiers des images optimisées, à copier comme les autres (voir images()).
    for (const m of html.matchAll(RE_IMG)) {
      const o = origine(m[1])
      if (o.startsWith('/')) {
        const p = o.startsWith(`${base}/`) ? o : `${base}${o}`
        if (!vus.has(p)) file.push(p)
      }
    }
    for (const m of html.matchAll(/(?:href|src|srcset|srcSet)="(\/[^"#?]*)/g)) {
      let p = m[1]
      if (p.startsWith('/_next/') || p.startsWith(`${base}/_next/`) || p.includes('/go/') || p.startsWith('/api/')) continue
      if (!p.startsWith(base)) p = `${base}${p}`
      if (!vus.has(p)) file.push(p.replace(/\/$/, '') || base)
    }
  } else {
    const f = path.join(sortie, rel)
    mkdirSync(path.dirname(f), { recursive: true })
    writeFileSync(f, Buffer.from(await r.arrayBuffer()))
    fichiers++
  }
}
// Construction rangée ailleurs que dans .next (NEXT_DIST_DIR, ex. préversion de QRT dans .next-gc).
cpSync(`${process.env.NEXT_DIST_DIR || '.next'}/static`, path.join(sortie, '_next/static'), { recursive: true })
console.log(`${pages} pages, ${fichiers} fichiers et .next/static copiés dans ${sortie}`)
