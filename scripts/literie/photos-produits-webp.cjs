// Convertit les photos produits en webp 800 px de large, ≤ 120 Ko ; écrit dims.json (largeur, hauteur).
const sharp = require(process.env.HOME + '/.cache/qrt-wt/literie-20261208/node_modules/sharp')
const fs = require('fs'); const H = process.env.HOME + '/tmp/literie'
const choix = JSON.parse(fs.readFileSync(H + '/photos-src/choix.json'))
;(async () => {
  const dims = {}
  for (const [id, c] of Object.entries(choix)) {
    const out = `${H}/photos-webp/${id}.webp`
    let q = 80, buf, info
    for (;;) {
      ;({ data: buf, info } = await sharp(c.fichier, { animated: false }).flatten({ background: '#ffffff' }).resize({ width: 800, withoutEnlargement: true }).webp({ quality: q }).toBuffer({ resolveWithObject: true }))
      if (buf.length <= 120 * 1024 || q <= 40) break
      q -= 8
    }
    fs.writeFileSync(out, buf); dims[id] = { w: info.width, h: info.height, ko: Math.round(buf.length / 1024), q }
  }
  fs.writeFileSync(H + '/photos-webp/dims.json', JSON.stringify(dims, null, 1))
  const v = Object.values(dims); console.log(v.length, 'webp ; max', Math.max(...v.map((d) => d.ko)), 'Ko ; largeur <800 :', Object.entries(dims).filter(([, d]) => d.w < 800).map(([k, d]) => k + ':' + d.w).join(' '))
})()
