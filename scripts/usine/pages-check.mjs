#!/usr/bin/env node
/**
 * Garde-fous du moteur produits sur les pages SERVIES (propriétaire, 07/12/2026 ; cahier des charges
 * ~/docs/erreurs-a-ne-plus-refaire.md, « À faire dans les moteurs »). Lit le plan du site (sitemap.xml) et contrôle
 * chaque page :
 *   titre    : <title> ≤ 65 signes ; ni « (2026) », ni « : comparatif », ni « comparés », ni « classés/notés sur 10 »,
 *              ni « rangés par thème », ni « guide ultime », ni « tout ce qu'il faut savoir », ni « Découvrez » ;
 *              pas de « ce qui / ce que » dans le titre ni le H1 ; H1 sans « : comparatif ». Titre-étiquette (ni chiffre
 *              ni question) : alerte (l'accroche ne se mesure pas).
 *   copy     : « notre test », « nos tests », « nous avons testé », « testé par nos soins », « we tested » ; « ce qui / ce
 *              que » et intertitres-étiquettes (« Pour qui, et pour qui pas », « Notre avis », « Conclusion »…) en H2/H3.
 *   emoji    : aucun emoji dans l'en-tête, le contenu ni le pied de page (icônes Lucide).
 *   rythme   : jamais 3 paragraphes de suite sans bloc visuel dans le contenu (main).
 *   visuel   : une page indexable sans aucune image dans le contenu = erreur (image produit, carrousel, graphe svg…).
 *   faq      : chaque question de FAQ en H3 dans <summary>, icône stylée (faq-q), JSON-LD FAQPage = questions affichées.
 *   fiche    : H1 « Avis … », ni « verdict », « analyse », « méthodologie », « test chiffré »… ; intertitre vide (« Le »).
 *   alerte-ancre : fiche dont l'alerte prix fait défiler la page au lieu d'ouvrir sa fenêtre (11/12/2026).
 *   mots     : page indexable sous 500 mots dans le contenu = erreur (noindex obligatoire, règle moteur produits).
 * Chaque règle est « dur » (bloque) ou « alerte » (liste seulement). Une règle neuve trop bruyante passe en alerte ici,
 * avec la liste, jusqu'à correction des pages : voir MODE plus bas.
 * Usage : node scripts/usine/pages-check.mjs <base> [--site <site>] [--max N]
 * --site : lit la dette connue du site (scripts/usine/dette.json) : ces pages passent en alerte, jamais une page neuve.
 * Code de sortie 1 si une règle dure échoue.
 */
// dur = bloque la mise en ligne ; alerte = liste seulement. Passer une règle en « dur » dès que les sites sont propres.
export const MODE = {
  'titre-long': 'dur',
  'titre-formule': 'dur',
  'titre-etiquette': 'alerte',
  'h1-formule': 'dur',
  'copy-test': 'dur',
  'copy-ce-qui-titre': 'dur',
  'copy-ce-qui-intertitre': 'alerte',
  'intertitre-etiquette': 'alerte',
  emoji: 'dur',
  rythme: 'alerte',
  'sans-image': 'alerte',
  'moins-500-mots': 'alerte',
  'faq-h3': 'dur',
  'faq-h2-sujet': 'alerte',
  'copy-methode': 'dur',
  'intertitre-vide': 'dur',
  'fiche-h1': 'dur',
  'alerte-ancre': 'dur',
  http: 'dur',
}

import { controlerFaq, MOTS_METHODE } from './regles-fiche.mjs'

const FORMULES = /\(\s*20\d\d\s*\)|:\s*comparatif\b|\bcompar[ée]e?s?\b|\b(class|not)[ée]e?s sur 10\b|rang[ée]e?s par th[èe]me|guide ultime|tout ce qu.il faut savoir|\bd[ée]couvrez\b/i
const CE_QUI = /\bce (qui|que|qu')/i
const TEST = /\bnotre test\b|\bnos tests\b|\bnous avons test[ée]|\btest[ée]e?s? par nos soins|\bwe tested\b/i
const ETIQUETTES = /^(pour qui,? et pour qui pas|pour qui \?|les limites [àa] conna[iî]tre|notre avis|faq|conclusion|en conclusion|introduction|points forts et points faibles)\s*\.?$/i
// Emoji pictographiques (hors ©, ®, ™, chiffres et flèches typographiques).
const EMOJI = /(?![©®™←-⇿•…])\p{Extended_Pictographic}/u

const ent = (s) => s.replace(/&nbsp;|&#160;|&#xa0;/gi, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&rsquo;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
const texte = (h) => ent(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<template[\s\S]*?<\/template>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const mots = (t) => (t.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length

// Adresse du site et nombre de pages, posés par le lancement direct (plus bas).
let base = ''
let max = Infinity

async function lire(p) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(base + p, { headers: { 'user-agent': 'pages-check' }, redirect: 'manual' })
      return { code: r.status, html: r.status === 200 ? await r.text() : '' }
    } catch (e) {
      if (i === 2) return { code: String(e).slice(0, 40), html: '' }
    }
  }
}

/** Contrôle d'une page déjà lue. Renvoie une liste [règle, détail]. Exporté pour les tests. */
/** Sites à métas automatiques (metasAuto, lib/gc/metas-auto.ts) : titres de 60 à 70 signes validés par le propriétaire le
 *  14/12/2026 ; les autres sites gardent 65 au plus (règle du 06/12/2026). */
export const TITRE_70 = new Set(['literie', 'videoprojecteur', 'robot-tondeuse'])

export function controler(html, maxTitre = 65) {
  const out = []
  const titre = ent((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim())
  const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)
  const h1 = texte(html.match(/<h1[\s>][\s\S]*?<\/h1>/i)?.[0] ?? '')
  const i = html.search(/<main[\s>]/i)
  const main = i >= 0 ? html.slice(i, html.lastIndexOf('</main>') + 7) : html
  const corps = texte(main)
  if (titre.length > maxTitre) out.push(['titre-long', `${titre.length} signes : « ${titre} »`])
  if (FORMULES.test(titre)) out.push(['titre-formule', `« ${titre} »`])
  if (CE_QUI.test(titre) || CE_QUI.test(h1)) out.push(['copy-ce-qui-titre', `« ${CE_QUI.test(titre) ? titre : h1} »`])
  if (!noindex && titre && !/\d|\?/.test(titre)) out.push(['titre-etiquette', `ni chiffre ni question : « ${titre} »`])
  if (/:\s*comparatif\b/i.test(h1)) out.push(['h1-formule', `H1 « ${h1} »`])
  const t = TEST.exec(corps)
  if (t) out.push(['copy-test', `« …${corps.slice(Math.max(0, t.index - 40), t.index + 40)}… »`])
  for (const m of main.matchAll(/<h([23])[\s>][\s\S]*?<\/h\1>/gi)) {
    const h = texte(m[0])
    if (CE_QUI.test(h)) out.push(['copy-ce-qui-intertitre', `H${m[1]} « ${h} »`])
    if (ETIQUETTES.test(h)) out.push(['intertitre-etiquette', `H${m[1]} « ${h} »`])
  }
  // FAQ (07/12/2026) : questions en H3 dans le résumé, icône stylée, JSON-LD identique ; H2 « … sur <sujet> » en alerte.
  for (const d of controlerFaq(main + (html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? []).join(''), { sujet: true })) out.push([d.startsWith('H2') ? 'faq-h2-sujet' : 'faq-h3', d])
  for (const m of main.matchAll(/<h([23])[\s>][\s\S]*?<\/h\1>/gi)) {
    const h = texte(m[0])
    if (!h || /^(le|la|les|l'|l’|du|des|un|une|au|aux)$/i.test(h)) out.push(['intertitre-vide', `H${m[1]} « ${h} »`])
  }
  // Fiche « page avis » (07/12/2026) : H1 « Avis … », aucune phrase de méthode ; « test » seulement dans la section presse.
  if (/data-page="fiche-avis"/.test(main)) {
    if (!/^Avis \S/.test(h1)) out.push(['fiche-h1', `H1 « ${h1} »`])
    const hors = texte(main.replace(/<section[^>]*aria-labelledby="presse"[\s\S]*?<\/section>/, '').replace(/<p class="fh-sources[^"]*">[^<]*<\/p>/, ''))
    const mm = MOTS_METHODE.exec(hors) ?? /\btests?\b/i.exec(hors)
    if (mm) out.push(['copy-methode', `« …${hors.slice(Math.max(0, mm.index - 40), mm.index + 40)}… »`])
    // Alerte prix en fenêtre (retour du propriétaire, 11/12/2026) : aucun lien qui fait défiler vers le bas de la fiche,
    // et tout bouton d'alerte a sa fenêtre <dialog id="alerte-prix"> dans la page.
    if (/href="#alerte/.test(main)) out.push(['alerte-ancre', 'lien d’alerte vers une ancre (la page défile au lieu d’ouvrir la fenêtre)'])
  }
  // Tout bouton d'alerte, sur toute page (classements de Quel Robot Tondeuse : une fenêtre par robot, 11/12/2026), a sa
  // fenêtre : sans valeur, <dialog id="alerte-prix"> ; avec une valeur, le <dialog data-cle="<valeur>">.
  // Attribut HTML seulement (espace devant, guillemet après le =) : pas les données React de la page (\"data-ouvre-alerte\":…).
  for (const m of html.matchAll(/\sdata-ouvre-alerte="([^"]*)"/g)) {
    const v = m[1] === 'true' ? '' : m[1]
    const ok = v ? html.includes(`data-cle="${v}"`) : /<dialog[^>]*id="alerte-prix"/.test(html)
    if (!ok) out.push(['alerte-ancre', `bouton d’alerte « ${v || 'fiche'} » sans sa fenêtre <dialog>`])
  }
  const zones = [html.match(/<header[\s>][\s\S]*?<\/header>/i)?.[0] ?? '', main, html.match(/<footer[\s>][\s\S]*?<\/footer>/i)?.[0] ?? '']
  for (const z of zones) {
    const e = EMOJI.exec(texte(z))
    if (e) { out.push(['emoji', `« ${e[0]} » (U+${e[0].codePointAt(0).toString(16).toUpperCase()})`]); break }
  }
  // Rythme : plus longue suite de <p> frères (séparés seulement par des espaces) dans le contenu.
  let suite = 0
  for (const m of main.matchAll(/(?:<p(?:\s[^>]*)?>(?:(?!<\/p>)[\s\S])*<\/p>\s*)+/g)) {
    const ps = [...m[0].matchAll(/<p(?:\s[^>]*)?>((?:(?!<\/p>)[\s\S])*)<\/p>/g)].filter((x) => texte(x[1]).length >= 60)
    suite = Math.max(suite, ps.length)
  }
  if (suite >= 3) out.push(['rythme', `${suite} paragraphes de suite sans bloc visuel`])
  if (!noindex) {
    if (!/<img[\s>]|<picture[\s>]/i.test(main)) out.push(['sans-image', 'aucune image dans le contenu'])
    const n = mots(corps)
    if (n < 500) out.push(['moins-500-mots', `${n} mots dans le contenu`])
  }
  return out
}

async function plan() {
  const { html } = await lire('/sitemap.xml')
  const locs = [...html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(ent(m[1])).pathname)
  return [...new Set(['/', ...locs])].slice(0, max)
}

const principal = import.meta.url === `file://${process.argv[1]}`
if (principal) {
  const args = process.argv.slice(2)
  base = (args.find((a, i) => !a.startsWith('--') && !['--max', '--site'].includes(args[i - 1])) ?? '').replace(/\/$/, '')
  if (!base) {
    console.error('usage : node scripts/usine/pages-check.mjs <base> [--max N]')
    process.exit(2)
  }
  max = args.includes('--max') ? Number(args[args.indexOf('--max') + 1]) : Infinity
  const site = args.includes('--site') ? args[args.indexOf('--site') + 1] : null
  const pages = await plan()
  const res = new Map()
  let k = 0
  const travail = async () => {
    while (k < pages.length) {
      const p = pages[k++]
      const { code, html } = await lire(p)
      res.set(p, code === 200 ? controler(html, TITRE_70.has(site) ? 70 : 65) : [['http', `HTTP ${code}`]])
    }
  }
  await Promise.all(Array.from({ length: 6 }, travail))
  const parRegle = new Map()
  for (const [p, l] of res) for (const [r, d] of l) (parRegle.get(r) ?? parRegle.set(r, []).get(r)).push(`${p} : ${d}`)
  const fs = await import('fs')
  let dette = {}
  try { dette = site ? JSON.parse(fs.readFileSync(new URL('./dette.json', import.meta.url), 'utf8'))[site] ?? {} : {} } catch {}
  let durs = 0
  for (const r of Object.keys(MODE)) {
    const connus = new Set((dette[r] ?? []).map((x) => `/${x.replace(/^\//, '')}`))
    const l = (parRegle.get(r) ?? []).map((x) => (connus.has(x.split(' : ')[0]) ? `${x} [dette]` : x))
    const dur = MODE[r] === 'dur'
    if (dur) durs += l.filter((x) => !x.endsWith('[dette]')).length
    console.log(`${l.some((x) => dur && !x.endsWith('[dette]')) ? '✗' : l.length ? '!' : '✓'} ${r} (${MODE[r]}) : ${l.length} page(s)`)
    for (const x of l.slice(0, dur ? 40 : 12)) console.log(`    ${x}`)
    if (l.length > (dur ? 40 : 12)) console.log(`    … et ${l.length - (dur ? 40 : 12)} autre(s)`)
  }
  console.log(`pages-check : ${pages.length} pages, ${durs} erreur(s) bloquante(s).`)
  process.exit(durs ? 1 : 0)
}
