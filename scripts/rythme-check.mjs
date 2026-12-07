#!/usr/bin/env node
/**
 * Contrôle du rythme des guides du gabarit C sur les pages servies (07/12/2026) : refuse une page dont le corps
 * (.g-prose) publie 3 paragraphes de suite sans bloc visuel, ou dont le H1 et le premier paragraphe ne sont pas
 * dans le HTML du serveur. Usage : node scripts/rythme-check.mjs <base> [<chemin>…] ; sans chemin, lit /guides et
 * contrôle chaque guide qui y est lié. Code de sortie 1 si une page échoue.
 */
const [base, ...chemins] = process.argv.slice(2)
if (!base) {
  console.error('usage : node scripts/rythme-check.mjs <base> [<chemin>…]')
  process.exit(2)
}
const lire = async (p) => {
  const r = await fetch(base + p, { headers: { 'user-agent': 'rythme-check' } })
  return { code: r.status, html: await r.text() }
}
let liste = chemins
if (!liste.length) {
  const { html } = await lire('/guides')
  liste = [...new Set([...html.matchAll(/href="(\/guides\/[a-z0-9-]+)"/g)].map((m) => m[1]))]
  // Les pages de thème (/guides/<theme>) n'ont pas de corps .g-prose : écartées plus bas.
}
let ko = 0
let vus = 0
for (const p of liste) {
  const { code, html } = await lire(p)
  const i = html.indexOf('class="prose g-prose"')
  if (i < 0) continue
  vus++
  const fin = html.indexOf('id="questions"', i)
  const corps = html.slice(i, fin > 0 ? fin : undefined)
  let max = 0
  for (const m of corps.matchAll(/(?:<p(?:\s[^>]*)?>(?:(?!<\/p>)[\s\S])*<\/p>\s*)+/g)) max = Math.max(max, (m[0].match(/<p[\s>]/g) ?? []).length)
  const h1 = /<h1[\s>]/.test(html)
  const p1 = /<p[\s>][^<]{40,}/.test(corps)
  const ok = code === 200 && max < 3 && h1 && p1
  if (!ok) ko++
  console.log(`${ok ? 'OK ' : 'KO '} ${p}  code ${code}, plus longue suite ${max} paragraphe(s), H1 ${h1 ? 'oui' : 'non'}, 1er paragraphe ${p1 ? 'oui' : 'non'}`)
}
console.log(`${vus} guide(s) contrôlé(s), ${ko} refusé(s).`)
process.exit(ko || !vus ? 1 : 0)
