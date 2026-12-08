/**
 * lib/recap/pdf.ts — petit PDF texte (A4) sans dépendance, pour la fiche récap des guides (lead magnet du 08/12/2026).
 * Polices standard Helvetica et Helvetica-Bold en WinAnsiEncoding (accents français, guillemets, euro). Pas d'image, pas
 * de couleur imposée hors gris et noir. Fonction pure : testée dans tests/unit/recap.test.ts.
 */

export type LigneRecap = { texte: string; style?: 'titre' | 'sous' | 'h2' | 'case' | 'puce' | 'texte' | 'petit' }

// Caractères Unicode hors Latin-1 présents dans les textes du site, vers leur code WinAnsi.
const WINANSI: Record<string, number> = { '€': 0x80, '‚': 0x82, '„': 0x84, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, 'œ': 0x9c, 'Œ': 0x8c, '™': 0x99 }

/** Texte → octets WinAnsi échappés pour une chaîne PDF ; espaces fines et insécables deviennent des espaces simples. */
export function versWinAnsi(s: string): string {
  let out = ''
  for (const ch of s.replace(/[   ]/g, ' ').replace(/[‐‑]/g, '-')) {
    let c = WINANSI[ch] ?? ch.codePointAt(0) ?? 63
    if (c > 255 || (c < 32 && c !== 9)) c = 63
    if (c === 40 || c === 41 || c === 92) out += '\\' + String.fromCharCode(c)
    else if (c < 128) out += String.fromCharCode(c)
    else out += '\\' + c.toString(8).padStart(3, '0')
  }
  return out
}

const TAILLES = { titre: 20, sous: 11, h2: 14, case: 11, puce: 11, texte: 11, petit: 9 } as const
const LARGEUR = 595
const HAUTEUR = 842
const MARGE = 56

/** Coupe un texte en lignes d'au plus `max` points (largeur moyenne Helvetica ≈ 0,5 em, un peu plus en gras). */
export function couper(texte: string, taille: number, max: number, gras = false): string[] {
  const parLigne = Math.max(10, Math.floor(max / (taille * (gras ? 0.56 : 0.5))))
  const lignes: string[] = []
  let cur = ''
  for (const mot of texte.split(/\s+/).filter(Boolean)) {
    if (!cur) cur = mot
    else if ((cur + ' ' + mot).length <= parLigne) cur += ' ' + mot
    else {
      lignes.push(cur)
      cur = mot
    }
  }
  if (cur) lignes.push(cur)
  return lignes
}

/** Construit le PDF : une ou plusieurs pages A4, pied de page numéroté. */
export function pdfRecap(lignes: LigneRecap[], pied: string): Buffer {
  const pages: string[][] = [[]]
  let y = HAUTEUR - MARGE
  const ecrire = (op: string) => pages[pages.length - 1].push(op)
  const place = (h: number) => {
    if (y - h < MARGE + 24) {
      pages.push([])
      y = HAUTEUR - MARGE
    }
  }
  for (const l of lignes) {
    const style = l.style ?? 'texte'
    const t = TAILLES[style]
    const gras = style === 'titre' || style === 'h2'
    const retrait = style === 'case' || style === 'puce' ? 20 : 0
    const avant = style === 'h2' ? 14 : style === 'titre' ? 0 : 4
    const morceaux = couper(l.texte, t, LARGEUR - 2 * MARGE - retrait, gras)
    const hauteur = avant + morceaux.length * t * 1.35
    place(hauteur)
    y -= avant
    morceaux.forEach((m, i) => {
      y -= t * 1.35
      if (i === 0 && style === 'case') ecrire(`0.4 G 0.8 w ${MARGE + 2} ${y - 1} 9 9 re S`)
      if (i === 0 && style === 'puce') ecrire(`0 g ${MARGE + 4} ${y + 2} 4 4 re f`)
      const gris = style === 'sous' || style === 'petit' ? '0.35 g' : '0 g'
      ecrire(`BT ${gris} /${gras ? 'F2' : 'F1'} ${t} Tf ${MARGE + retrait} ${y.toFixed(1)} Td (${versWinAnsi(m)}) Tj ET`)
    })
  }
  const n = pages.length
  const objets: string[] = []
  // 1 catalogue, 2 pages, 3 et 4 polices, 5 infos, puis par page : contenu (6 + 2i) et page (7 + 2i).
  const kids = pages.map((_, i) => `${7 + i * 2} 0 R`).join(' ')
  objets.push('<< /Type /Catalog /Pages 2 0 R >>')
  objets.push(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`)
  objets.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
  objets.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
  objets.push('<< /Producer (Fiche recap) >>')
  pages.forEach((ops, i) => {
    const flux = [...ops, `BT 0.35 g /F1 8 Tf ${MARGE} 30 Td (${versWinAnsi(`${pied} · page ${i + 1}/${n}`)}) Tj ET`].join('\n')
    objets.push(`<< /Length ${Buffer.byteLength(flux, 'latin1')} >>\nstream\n${flux}\nendstream`)
    objets.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LARGEUR} ${HAUTEUR}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${5 + i * 2 + 1} 0 R >>`)
  })
  let pdf = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'
  const pos: number[] = []
  objets.forEach((o, i) => {
    pos.push(Buffer.byteLength(pdf, 'latin1'))
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`
  })
  const xref = Buffer.byteLength(pdf, 'latin1')
  pdf += `xref\n0 ${objets.length + 1}\n0000000000 65535 f \n${pos.map((p) => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}`
  pdf += `trailer\n<< /Size ${objets.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  return Buffer.from(pdf, 'latin1')
}
