#!/usr/bin/env node
/**
 * Contrôle du rythme des pages servies (07/12/2026, élargi le 09/12/2026 à TOUS les types de pages de contenu : guides,
 * page « Bien choisir », piliers, hubs, classement, marques, prix, duels, fiches). Origine : /choisir-matelas est sortie
 * en monobloc (6 sections titre + 2 paragraphes, aucun bloc) parce que ce contrôle ne lisait que les guides de /guides.
 *
 * Règles, sur le <main> de chaque page :
 *  1. jamais 3 paragraphes de suite ;
 *  2. jamais 2 sections (H2) de suite « nues » : ni bande colorée numérotée, ni bloc visuel (image, graphe, tableau,
 *     carte produit, encadré, outil, liste stylée, formulaire) ;
 *  3. H1 servi par le serveur ;
 *  4. guides et piliers (corps .g-prose) : bandes, encart « modèle conseillé », « 3 modèles », FAQ en H3, listes stylées ;
 *  5. toute question de FAQ (<summary>) est un H3.
 * Usage : node scripts/rythme-check.mjs <base> [<chemin>…] ; sans chemin, parcourt le site depuis l'accueil (liens internes).
 * Code de sortie 1 si une page échoue.
 */
const [base, ...chemins] = process.argv.slice(2)
if (!base) {
  console.error('usage : node scripts/rythme-check.mjs <base> [<chemin>…]')
  process.exit(2)
}
const racine = base.replace(/\/$/, '')
const prefixe = new URL(racine).pathname.replace(/\/$/, '')
const lire = async (p) => {
  const r = await fetch(racine + p, { headers: { 'user-agent': 'rythme-check' }, redirect: 'follow' })
  return { code: r.status, html: r.headers.get('content-type')?.includes('text/html') ? await r.text() : '' }
}
// Pages sans contenu éditorial : mentions, formulaires, tableaux de bord, redirections marchandes.
const EXCLUS = /^\/(go|api|img|admin|dashboard|alerte|_next)(\/|$)|^\/(mentions-legales|confidentialite)\/?$|\.[a-z0-9]{2,4}$/i
const liens = (html) =>
  [...html.matchAll(/href="([^"#?]+)/g)]
    .map((m) => m[1])
    .filter((h) => h.startsWith('/') && !h.startsWith('//'))
    .map((h) => (prefixe && h.startsWith(prefixe + '/') ? h.slice(prefixe.length) : prefixe && h === prefixe ? '/' : h))
    .map((h) => (h.length > 1 ? h.replace(/\/$/, '') : h))
    .filter((h) => !EXCLUS.test(h))

// Bloc visuel dans un morceau de HTML (règle 2).
const VISUEL = /<(img|svg|table|figure|form|details|video|iframe)[\s>]|class="[^"]*\b(g-carte|g-carrousel|g-graphe|g-formule|g-retenir|g-reco|g-trois|carte|cartes|grille|outil|lt-|simu|echelle|comparatif|tableau|puces|nums|etapes|btn)\b/

function controler(p, code, html) {
  const d = html.search(/<main[\s>]/)
  if (d < 0) return null
  const main = html.slice(d, html.indexOf('</main>', d) + 7)
  const h2s = [...main.matchAll(/<h2[\s>]/g)].map((m) => m.index)
  const prose = main.includes('g-prose')
  const motsP = [...main.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, ' ')).join(' ').split(/\s+/).filter(Boolean).length
  // Page de contenu : 2 intertitres au moins, ou un corps de guide.
  if (h2s.length < 2 && !prose) return null
  const erreurs = []
  let max = 0
  // Paragraphes de texte = <p> sans classe (et le chapô). Les <p> à classe sont des lignes d'interface : date du relevé,
  // règle de la liste, crédits, lignes d'une carte produit (marque, prix, compatibilité)…
  const corps = main.replace(/<p class="(?!chapo\b)[^"]*"[^>]*>[\s\S]*?<\/p>/g, '<i></i>')
  for (const m of corps.matchAll(/(?:<p(?:\s[^>]*)?>(?:(?!<\/p>)[\s\S])*<\/p>\s*)+/g)) max = Math.max(max, (m[0].match(/<p[\s>]/g) ?? []).length)
  if (max >= 3) erreurs.push(`${max} paragraphes de suite`)
  // Sections : du H2 au H2 suivant ; « en bande » si le numéro de bande (g-num) précède le H2.
  let nuesDeSuite = 0
  let pire = 0
  let premiere = ''
  for (let i = 0; i < h2s.length; i++) {
    const seg = main.slice(h2s[i], h2s[i + 1] ?? main.length)
    const avant = main.slice(Math.max(0, h2s[i] - 300), h2s[i])
    const bande = /g-num/.test(avant)
    const texte = /<p[\s>]/.test(seg)
    const nue = texte && !bande && !VISUEL.test(seg.replace(/^<h2[\s\S]*?<\/h2>/, ''))
    nuesDeSuite = nue ? nuesDeSuite + 1 : 0
    if (nuesDeSuite > pire) {
      pire = nuesDeSuite
      premiere = (seg.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '').replace(/<[^>]+>/g, '').slice(0, 60)
    }
  }
  if (pire >= 2) erreurs.push(`${pire} sections de texte nues de suite (dès « ${premiere} »)`)
  if (!/<h1[\s>]/.test(main)) erreurs.push('pas de H1 servi')
  // Accordéons de FAQ seulement (le sommaire repliable n'est pas une question).
  const summaries = [...main.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].filter((m) => !/^\s*Sommaire\s*$/.test(m[1].replace(/<[^>]+>/g, '')))
  const faqSansH3 = summaries.filter((m) => !/<h3[\s>]/.test(m[1])).length
  if (faqSansH3) erreurs.push(`${faqSansH3} question(s) de FAQ sans H3`)
  if (prose) {
    const bandes = (main.match(/class="g-bande /g) ?? []).length
    if (bandes < 2) erreurs.push(`${bandes} bande(s) dans le corps`)
    if (!main.includes('class="g-reco"')) erreurs.push('pas d’encart « modèle conseillé »')
    if (!main.includes('class="g-trois"')) erreurs.push('pas de « 3 modèles »')
    const g = main.indexOf('class="g-grille"')
    const zone = g < 0 ? main : main.slice(g, main.indexOf('</aside>', main.indexOf('class="g-cote"', g)) + 8)
    const nues = [...zone.matchAll(/<(ul|ol)(\s[^>]*)?>/g)].filter((m) => !/class="[^"]*\b(puces|nums|etapes)\b/.test(m[2] ?? '')).length
    if (nues) erreurs.push(`${nues} liste(s) sans puce stylée`)
  }
  if (code !== 200) erreurs.push(`code ${code}`)
  return { p, erreurs, info: `${prose ? 'guide' : 'page'}, ${h2s.length} H2, ${motsP} mots` }
}

let liste = chemins.map((c) => c.replace(/\/$/, '') || '/')
const parcours = !liste.length
if (parcours) liste = ['/']
const vus = new Set(liste)
let ko = 0
let controlees = 0
for (let i = 0; i < liste.length; ) {
  // Lot de 6 au plus ; la liste grandit pendant le parcours, on avance de la taille réelle du lot.
  const lot = liste.slice(i, i + 6)
  i += lot.length
  const res = await Promise.all(lot.map(async (p) => ({ p, ...(await lire(p)) })))
  for (const { p, code, html } of res) {
    if (parcours) for (const h of liens(html)) if (!vus.has(h) && vus.size < 2000) {
        vus.add(h)
        liste.push(h)
      }
    const r = controler(p, code, html)
    if (!r && code !== 200 && !(parcours && code === 404)) {
      ko++
      console.log(`KO  ${p}  code ${code}`)
    }
    if (!r) continue
    controlees++
    if (r.erreurs.length) ko++
    if (r.erreurs.length || !parcours) console.log(`${r.erreurs.length ? 'KO ' : 'OK '} ${p}  (${r.info})${r.erreurs.length ? ' : ' + r.erreurs.join(' ; ') : ''}`)
  }
}
console.log(`${liste.length} page(s) lue(s), ${controlees} page(s) de contenu contrôlée(s), ${ko} refusée(s).`)
process.exit(ko || !controlees ? 1 : 0)
