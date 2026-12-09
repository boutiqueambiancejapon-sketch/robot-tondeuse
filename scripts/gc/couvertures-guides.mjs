#!/usr/bin/env node
/**
 * scripts/gc/couvertures-guides.mjs — couverture 3:2 de chaque guide d'un site produits (propriétaire, 09/12/2026).
 * Photo réaliste de la scène + mascotte dessinée par-dessus, générée par Gemini avec la planche de référence du site.
 *
 * Usage : node scripts/gc/couvertures-guides.mjs <site> [--slug <slug>] [--reprise] [--max 3] [--essai]
 *  - Ne traite que les guides SANS couverture (public/images/<site>/guides/<slug>.webp absent) : une image par guide.
 *  - --reprise <slug> : refait UNE fois une image ratée (mascotte déformée, texte parasite) ; refusé si déjà repris.
 *  - --max : plafond d'appels payants par lancement (3 par défaut) ; --essai : affiche ce qui serait fait, sans appel.
 * Données du guide (frontmatter) : couverture: { scene: "<description française>", pose: "<pose de la mascotte>" }.
 * La scène sert d'invite ET de texte alternatif. Style figé : niches/<site>/couverture.md ; référence :
 * niches/<site>/couverture-ref.png. Registre : niches/<site>/couvertures.json (alt, taille, date, reprise).
 * Clé : GEMINI_API_KEY dans l'environnement ou ~/.config/toutou/gemini.env ; jamais affichée ni écrite dans le dépôt.
 */
import { readFile, writeFile, readdir, mkdir, access } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import matter from 'gray-matter'
import sharp from 'sharp'

const args = process.argv.slice(2)
const site = args[0]
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined }
const has = (n) => args.includes(`--${n}`)
if (!site || site.startsWith('--')) {
  console.error('Usage : node scripts/gc/couvertures-guides.mjs <site> [--slug s] [--reprise] [--max 3] [--essai]')
  process.exit(2)
}
const MODEL = opt('model') ?? 'gemini-3.1-flash-image'
const MAX = Number(opt('max') ?? 3)
const ROOT = process.cwd()
const NICHE = path.join(ROOT, 'niches', site)
const OUT = path.join(ROOT, 'public', 'images', site, 'guides')
const REGISTRE = path.join(NICHE, 'couvertures.json')
export const LARGEUR = 1200
export const HAUTEUR = 800
const POIDS_MAX = 150 * 1024

const existe = (f) => access(f).then(() => true, () => false)

async function cle() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim()
  const env = await readFile(path.join(homedir(), '.config/toutou/gemini.env'), 'utf8')
  const m = /^GEMINI_API_KEY=(.+)$/m.exec(env)
  if (!m) throw new Error('GEMINI_API_KEY absente')
  return m[1].trim()
}

async function style() {
  const doc = await readFile(path.join(NICHE, 'couverture.md'), 'utf8')
  const m = /```\n([\s\S]*?)```/.exec(doc)
  if (!m) throw new Error(`Invite de style introuvable dans niches/${site}/couverture.md`)
  return m[1].trim()
}

async function generer(k, invite, ref) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k },
    body: JSON.stringify({
      contents: [{ parts: [{ inlineData: { mimeType: 'image/png', data: ref.toString('base64') } }, { text: invite }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '3:2' } },
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message ?? `HTTP ${res.status}`)
  const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)
  if (!part) throw new Error(`pas d'image (${data.candidates?.[0]?.finishReason ?? 'raison inconnue'})`)
  return Buffer.from(part.inlineData.data, 'base64')
}

/** WebP 1200×800, qualité abaissée par paliers jusqu'à passer sous 150 Ko. */
async function webp(brut) {
  for (let q = 82; q >= 50; q -= 6) {
    const b = await sharp(brut).resize(LARGEUR, HAUTEUR, { fit: 'cover', position: 'centre' }).webp({ quality: q }).toBuffer()
    if (b.length <= POIDS_MAX) return b
  }
  throw new Error('image trop lourde même en qualité 50')
}

const registre = (await existe(REGISTRE)) ? JSON.parse(await readFile(REGISTRE, 'utf8')) : {}
const fichiers = (await readdir(path.join(NICHE, 'articles'))).filter((f) => f.endsWith('.mdx'))
const cible = opt('slug')
const reprise = has('reprise')
if (reprise && !cible) throw new Error('--reprise exige --slug')

const aFaire = []
for (const f of fichiers) {
  const slug = f.replace(/\.mdx$/, '')
  if (cible && slug !== cible) continue
  const { data } = matter(await readFile(path.join(NICHE, 'articles', f), 'utf8'))
  if (data.draft) continue
  const c = data.couverture
  if (!c?.scene || !c?.pose) { console.error(`✗ ${slug} : frontmatter couverture.scene et couverture.pose manquants (repli dessiné affiché)`); continue }
  const deja = await existe(path.join(OUT, `${slug}.webp`))
  if (deja && !reprise) continue
  if (reprise && registre[slug]?.reprise) { console.error(`✗ ${slug} : déjà repris une fois, plus de nouvel appel`); continue }
  aFaire.push({ slug, c })
}

if (aFaire.length > MAX) console.error(`! ${aFaire.length} guides sans couverture, ${MAX} traités (--max)`)
const lot = aFaire.slice(0, MAX)
if (!lot.length) { console.log('Aucune couverture à générer.'); process.exit(0) }
if (has('essai')) { lot.forEach((x) => console.log(`(essai) ${x.slug} : ${x.c.scene}`)); process.exit(0) }

const k = await cle()
const s = await style()
const ref = await readFile(path.join(NICHE, 'couverture-ref.png'))
await mkdir(OUT, { recursive: true })
let erreurs = 0
for (const { slug, c } of lot) {
  const invite = `${s}\n\nSCENE OF THIS GUIDE (French description): ${c.scene}\nMASCOT POSE: ${c.pose}\nASPECT RATIO: 3:2, landscape.`
  try {
    const b = await webp(await generer(k, invite, ref))
    await writeFile(path.join(OUT, `${slug}.webp`), b)
    // Copie JPEG pour l'image de partage (certains réseaux ne lisent pas le WebP).
    await writeFile(path.join(OUT, `${slug}.jpg`), await sharp(b).jpeg({ quality: 82, mozjpeg: true }).toBuffer())
    registre[slug] = { alt: c.scene, largeur: LARGEUR, hauteur: HAUTEUR, date: new Date().toISOString().slice(0, 10), modele: MODEL, ...(reprise ? { reprise: true } : registre[slug]?.reprise ? { reprise: true } : {}) }
    console.log(`✓ ${slug} (${Math.round(b.length / 1024)} Ko)`)
  } catch (e) {
    erreurs++
    console.error(`✗ ${slug} : ${e.message}`)
  }
}
await writeFile(REGISTRE, `${JSON.stringify(Object.fromEntries(Object.entries(registre).sort()), null, 2)}\n`)
process.exit(erreurs ? 1 : 0)
