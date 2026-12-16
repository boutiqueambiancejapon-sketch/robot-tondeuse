// Convertit les photos officielles du flux Mon Lit Cabane (liste écrite par flux-monlitcabane.py) en webp 800 px,
// ≤ 120 Ko, dans public/images/literie/produits, et met à jour niches/literie/photos-produits.json.
// Usage : node scripts/literie/flux-monlitcabane-photos.cjs <dossier cache> [chemin de sharp] [marchand, Mon Lit Cabane par défaut]
const path = require('path')
const fs = require('fs')
const racine = path.resolve(__dirname, '../..')
const cache = process.argv[2]
const sharp = require(process.argv[3] || path.join(racine, 'node_modules/sharp'))
const marchand = process.argv[4] || 'Mon Lit Cabane'
const { date, photos } = JSON.parse(fs.readFileSync(path.join(cache, 'a-convertir.json')))
const table = path.join(racine, 'niches/literie/photos-produits.json')
const t = JSON.parse(fs.readFileSync(table))
;(async () => {
  let n = 0
  for (const [id, c] of Object.entries(photos)) {
    try {
      let q = 80, buf, info
      for (;;) {
        ;({ data: buf, info } = await sharp(c.fichier, { animated: false }).flatten({ background: '#ffffff' }).resize({ width: 800, withoutEnlargement: true }).webp({ quality: q }).toBuffer({ resolveWithObject: true }))
        if (buf.length <= 120 * 1024 || q <= 40) break
        q -= 8
      }
      if (info.width < 300) { console.error('Photo trop petite, ignorée :', id, info.width); continue }
      fs.writeFileSync(path.join(racine, 'public/images/literie/produits', `${id}.webp`), buf)
      t[id] = { src: `/images/literie/produits/${id}.webp`, marchand, largeur: info.width, hauteur: info.height, origine: c.origine, origine_flux: c.origine, lu_le: date }
      n++
    } catch (e) { console.error('Conversion en échec :', id, e.message) }
  }
  const tri = Object.fromEntries(Object.keys(t).sort().map((k) => [k, t[k]]))
  fs.writeFileSync(table, JSON.stringify(tri, null, 1) + '\n')
  console.log(`${n} photos converties sur ${Object.keys(photos).length}.`)
})()
