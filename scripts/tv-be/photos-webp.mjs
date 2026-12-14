#!/usr/bin/env node
/**
 * Photos marchands de Quelle TV choisir servies par le site en webp (13/12/2026, demande du propriétaire : ≤ 120 Ko,
 * page en moins de 2,5 s en 4G sur iPhone). Les enseignes livrent des JPEG jusqu'à 2 048 px (≈ 350 Ko chez Coolblue).
 *   node scripts/tv-be/photos-webp.mjs        → public/images/tv-be/produits/<id>-<marchand>.webp + niches/tv-be/photos-produits.json
 * Seulement les TV comparées (vendues dans les deux enseignes) ; une photo déjà convertie n'est pas retéléchargée.
 * 640 px de côté au plus, qualité baissée jusqu'à passer sous 120 Ko. Repli : la photo du marchand (niches/tv-be/index.ts).
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const NICHE = join(RACINE, 'niches', 'tv-be')
const SORTIE = join(RACINE, 'public', 'images', 'tv-be', 'produits')
const MAX = 120 * 1024
mkdirSync(SORTIE, { recursive: true })

const releve = JSON.parse(readFileSync(join(NICHE, 'offres.json'), 'utf8')).produits
const compares = Object.entries(releve).filter(([, ms]) => Object.values(ms).filter((o) => o.prix > 0).length >= 2)
const carte = {}
let faites = 0
let gardees = 0
let poids = 0
for (const [id, ms] of compares) {
  for (const [m, o] of Object.entries(ms)) {
    if (!o.image) continue
    const fichier = join(SORTIE, `${id}-${m}.webp`)
    if (!existsSync(fichier)) {
      const r = await fetch(o.image, { headers: { 'User-Agent': 'Mozilla/5.0 (photos quelle-tv-choisir)' } })
      if (!r.ok) {
        console.error(`échec ${r.status} ${id} ${m}`)
        continue
      }
      const brut = Buffer.from(await r.arrayBuffer())
      let q = 78
      let sortie
      do {
        sortie = await sharp(brut).resize(640, 640, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#ffffff' }).webp({ quality: q }).toBuffer()
        q -= 8
      } while (sortie.length > MAX && q > 30)
      writeFileSync(fichier, sortie)
      faites++
    } else gardees++
    poids = Math.max(poids, statSync(fichier).size)
    ;(carte[id] ??= {})[m] = `/images/tv-be/produits/${id}-${m}.webp`
  }
}
writeFileSync(join(NICHE, 'photos-produits.json'), `${JSON.stringify(carte, null, 1)}\n`)
console.log(`${compares.length} TV comparées · ${faites} photos converties, ${gardees} déjà là · la plus lourde : ${Math.round(poids / 1024)} Ko`)
